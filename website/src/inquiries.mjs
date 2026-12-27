import nodemailer from 'nodemailer'
import sharp from 'sharp'
import {mkdir, writeFile} from 'node:fs/promises'
import path from 'node:path'
import {requests} from './content/requests.mjs'
import {sizes} from './content/formats.mjs'

const products=new Map(requests.map(p=>[p.slug,p]))
const cartons=new Map(sizes)
const MiB=1024*1024
const maximum=16*MiB+32768
const email=/^[a-zA-Z0-9.!#$%&'*+/=?^_\x60{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/
const uuid=/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i
class Problem extends Error {
  constructor(status,message){super(message);this.status=status}
}
function check(valid,message='Please review the request and try again.',status=422){
  if(!valid)throw new Problem(status,message)
}
function field(value,max,required=false,multiline=false){
  if(value==null && !required)return ''
  check(typeof value==='string' && value.length<=max && (!required || value.trim().length))
  check(!(multiline?/[\x00-\x08\x0b\x0c\x0e-\x1f]/:/[\x00-\x1f]/).test(value))
  return value.trim()
}
async function multipart(req){
  const type=req.headers['content-type']||''
  check(/^multipart\/form-data;/i.test(type),'A form submission is required.',415)
  const limit='Your files exceed the upload limit. Choose a smaller logo.'
  check(!(Number(req.headers['content-length'])>maximum),limit,413)
  let length=0
  const chunks=[]
  for await (const chunk of req){
    length+=chunk.length
    check(length<=maximum,limit,413)
    chunks.push(chunk)
  }
  let fields,details
  try{
    fields=await new Response(Buffer.concat(chunks),{headers:{'Content-Type':type}}).formData()
    const json=fields.get('details')
    if(typeof json==='string' && json.length<=8192)details=JSON.parse(json)
  }catch{throw new Problem(400,'The request is incomplete. Please try again.')}
  const keys=[...fields.keys()]
  check(keys.every(k=>['details','logo','preview'].includes(k)) && new Set(keys).size===keys.length)
  check(details && typeof details.id==='string' && uuid.test(details.id))
  return {details,logo:fields.get('logo'),preview:fields.get('preview')}
}

async function attachment(file,preview=false){
  const invalid=preview?'The 3D preview could not be read. Please refresh it.':'Choose a valid PNG, JPEG or WebP logo and try again.'
  check(file instanceof File && file.size>0,invalid)
  check(file.size<=8*MiB,'Please keep each attachment under 8 MB.',413)
  const content=Buffer.from(await file.arrayBuffer())
  const magic=content.subarray(0,12).toString('hex')
  const format=magic.startsWith('89504e470d0a1a0a')?'png':
    magic.startsWith('ffd8ff')?'jpeg':/^52494646.{8}57454250/.test(magic)?'webp':null
  check(format && (!preview || format==='png'),invalid)
  // Process only bounded raster files, never a caller-provided URL, path or executable SVG.
  try{
    const img=sharp(content,{limitInputPixels:preview?4000000:25000000,failOn:'error'})
    const meta=await img.metadata()
    check(meta.format===format && meta.width<=8192 && meta.height<=8192 && !(meta.pages>1),invalid)
    await img.resize(1,1).toBuffer()
  }catch{throw new Problem(422,invalid)}
  return {filename:preview?'TinCaviar-3D.png':'Customer-logo.'+(format==='jpeg'?'jpg':format),
    contentType:'image/'+format,content}
}

async function prepare({details:d,logo,preview}){
  const product=products.get(d.product)
  check(product)
  const name=field(d.fullName,90,true)
  const reply=field(d.email,150,true)
  check(email.test(reply),'Please enter your business email address.')
  const company=field(d.company,100), destination=field(d.destination,80,true)
  const notes=field(d.notes,600,false,true)
  const reference='TC-'+d.id.replaceAll('-','').slice(0,14).toUpperCase()
  const lines=['TinCaviar quote request '+reference,'',product.name]
  const attachments=[]
  if(product.category==='tins'){
    check(Array.isArray(d.lines) && d.lines.length>0 && d.lines.length<=cartons.size)
    const seen=new Set()
    let total=0
    for(const row of d.lines){
      check(row && cartons.has(row.size) && !seen.has(row.size))
      check(Number.isSafeInteger(row.cartons) && row.cartons>=1 && row.cartons<=9999999)
      seen.add(row.size)
      const n=cartons.get(row.size)*row.cartons
      total+=n
      lines.push(row.size+' · '+row.cartons+' carton(s) · '+n+' tins')
    }
    lines.push('Total tins: '+total)
  }else{
    const preferred=field(d.preferred,100)
    if(preferred && !d.design)lines.push('Requested format: '+preferred)
    if(d.quantity!=null){
      check(Number.isSafeInteger(d.quantity) && d.quantity>0 && d.quantity<=999999999)
      lines.push('Quantity: '+d.quantity)
    }else check(!['custom','accessories'].includes(product.category),'Please enter a quantity.')
  }
  const design=d.design
  if(design){
    check(product.category==='custom' && cartons.has(design.size))
    check(['Gold','Silver','Black'].includes(design.finish) && typeof design.gift==='boolean')
    if(design.material!==undefined){
      check(['Tinplate','Aluminium'].includes(design.material))
      lines.push('Tin material: '+design.material)
    }
    const artwork=field(design.logo,300)
    check(Boolean(artwork)===Boolean(logo),'Your logo is missing. Please reselect it before sending.')
    check(!!preview !== (design.withoutPreview===true),'Please wait for the design preview and try again.')
    lines.push('Fill weight: '+design.size,'Tin finish: '+design.finish,'Gift box: '+(design.gift?'Yes':'No'))
    if(artwork){
      check(['Original','Gold foil','White'].includes(design.ink))
      check(Number.isInteger(design.scale) && design.scale>=10 && design.scale<=100)
      lines.push('Artwork: '+artwork,'Logo appearance: '+design.ink,'Logo size: '+design.scale+'%')
      if(design.rotation!==undefined){
        const {rotation,x,y}=design
        check(Number.isInteger(rotation) && Math.abs(rotation)<=180)
        check(Number.isFinite(x) && Number.isFinite(y) && Math.hypot(x,y)<=1)
        lines.push('Logo rotation (clockwise): '+rotation+'°','Offset from centre (% of print radius, right/down): '+(x*100).toFixed(2)+', '+(y*100).toFixed(2))
      }
      attachments.push(await attachment(logo))
    }else lines.push('No customer logo supplied.')
    if(preview)attachments.push(await attachment(preview,true))
    else lines.push('3D preview unavailable. Customer elected to send without it.')
    lines.push('Visual reference only. Confirm final specifications and artwork with the customer.')
  }else check(!logo && !preview,'Attachments require a custom design.')
  lines.push('','Delivery country: '+destination,'Name: '+name,'Email: '+reply)
  if(company)lines.push('Company: '+company)
  if(notes)lines.push('','Project details:',notes)
  return {reference,message:{subject:'['+reference+'] '+product.name,replyTo:{address:reply,name},
    text:lines.join('\n'),attachments,disableFileAccess:true,disableUrlAccess:true}}
}

export function quotationService({port,live=false,env=process.env,folder=path.resolve('.local-mail')}){
  const mode=live?'smtp':'preview'
  const recipient=live?(env.QUOTE_TO || 'info@tincaviar.com'):'info@tincaviar.com'
  const from=live?env.SMTP_FROM:'preview@tincaviar.invalid'
  const origins=live?[new URL(env.SITE_URL || 'https://tincaviar.com/').origin]:
    ['http://127.0.0.1:'+port,'http://localhost:'+port]
  const smtpPort=Number(env.SMTP_PORT||587)
  if(live && (!origins[0].startsWith('https://') || !env.SMTP_HOST || !env.SMTP_USER || !env.SMTP_PASS ||
    !email.test(from||'') || !email.test(recipient) || !Number.isInteger(smtpPort) || smtpPort<=0 || smtpPort>65535)){
    throw new Error('Provide valid SITE_URL, SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM and QUOTE_TO before running the mail service.')
  }
  const transport=nodemailer.createTransport(live?{
    host:env.SMTP_HOST,port:smtpPort,secure:smtpPort===465,requireTLS:true,
    auth:{user:env.SMTP_USER,pass:env.SMTP_PASS},
    connectionTimeout:8000,greetingTimeout:8000,socketTimeout:20000
  }:{streamTransport:true,buffer:true,newline:'windows'})
  const jobs=new Map(), limits=new Map()
  let busy=0
  async function send(input){
    const {reference,message}=await prepare(input)
    const info=await transport.sendMail({...message,from:{name:'TinCaviar enquiries',address:from},to:recipient})
    if(live){
      check(info.accepted?.length && !info.rejected?.length,'Mail was not accepted. Please try again.',502)
    }else{
      await mkdir(folder,{recursive:true,mode:0o700})
      const name=path.join(folder,reference+'.eml')
      // Repeated clicks/retries can never append a second preview for the same request.
      try{await writeFile(name,info.message,{mode:0o600,flag:'wx'})}
      catch(e){if(e.code!=='EEXIST')throw e}
    }
    return {ok:true,reference,mode}
  }
  return async (req,res)=>{
    const respond=(status,body)=>{
      res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'})
      res.end(JSON.stringify(body))
    }
    try{
      if(req.method==='GET')return respond(200,{mode})
      check(req.method==='POST','Use the quote form.',405)
      check(origins.includes(req.headers.origin) && req.headers['x-tincaviar-request']==='quote','Use the form on this website.',403)
      check(req.headers['x-tincaviar-mode']===mode,'The delivery setting changed. Refresh the page before sending.',409)
      const now=Date.now()
      for(const [id,job] of jobs)if(job.until<now)jobs.delete(id)
      for(const [addr,item] of limits)if(item.until<now)limits.delete(addr)
      const ip=(live && req.headers['x-real-ip']) || req.socket.remoteAddress
      const limit=limits.get(ip)||{count:0,until:now+600000}
      limits.set(ip,limit)
      check(++limit.count<=20 && busy<4,'Too many requests. Please try later.',429)
      busy++
      try{
        const input=await multipart(req)
        const id=input.details.id
        if(!jobs.has(id)){
          const result=send(input).catch(error=>{jobs.delete(id);throw error})
          jobs.set(id,{result,until:now+3600000})
        }
        respond(200,await jobs.get(id).result)
      }finally{busy--}
    }catch(error){
      if(error instanceof Problem)return respond(error.status,{error:error.message})
      console.error('Quote delivery failed:',error.code||'server error')
      respond(502,{error:'Unable to submit the request. Your design is still here. Please retry.'})
    }
  }
}
