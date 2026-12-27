import nodemailer from 'nodemailer'
import sharp from 'sharp'
import {mkdir, writeFile} from 'node:fs/promises'
import path from 'node:path'
import {baseURL} from './config.mjs'
import {requests} from './content/requests.mjs'
import {sizes} from './content/formats.mjs'
import {internationalPhone} from './phone.mjs'
import {boxLines,contacts,isPair,isSpecial,optionLines,quantityLimits,quoteEntry,quoteParts,quoteText,quoteUnit,totals} from './workshop/order.js'
import {validOption} from './workshop/options.js'
import {quotePdf} from './quote-pdf.mjs'

const staticCatalog=Object.fromEntries(requests.map(p=>[p.slug,p]))
const categories=new Set(requests.map(p=>p.category))
const standardSizes=new Map(sizes)
const MiB=1024*1024
// The whole list shares the original upload budget, including multipart overhead.
const attachmentLimit=24*MiB
const maximum=attachmentLimit+32768
const maxItems=100
const email=/^[a-zA-Z0-9.!#$%&'*+/=?^_\x60{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/
const uuid=/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i
class Problem extends Error {
  constructor(status,message){super(message);this.status=status}
}
function check(valid,message='Please review the request and try again.',status=422){
  if(!valid)throw new Problem(status,message)
}

// Only server configuration determines where the catalog comes from. Neither
// the request Host nor a form field can select an address or a destination.
function catalogEndpoint(env,live){
  if(!env.QUOTE_CATALOG || env.QUOTE_CATALOG==='static')return null
  if(env.QUOTE_CATALOG!=='wordpress' || !env.SITE_URL)throw Error('Set QUOTE_CATALOG to static or wordpress and configure SITE_URL for WordPress.')
  const site=new URL(baseURL('SITE_URL',env.SITE_URL))
  if(site.protocol!=='https:' && (live || !['127.0.0.1','localhost','[::1]'].includes(site.hostname))){
    throw Error('Use HTTPS for the WordPress SITE_URL. HTTP is for local previews only.')
  }
  return new URL('wp-json/tincaviar/v1/quote-catalog',site)
}

// Read one published snapshot per new request. Keep it local to this job:
// simultaneous submissions can straddle a catalog update.
async function publishedCatalog(endpoint){
  try{
    const response=await fetch(endpoint,{cache:'no-store',redirect:'error',signal:AbortSignal.timeout(5000)})
    check(response.ok && response.headers.get('content-type')?.includes('application/json'))
    const {products,cartons,recipient}=await response.json()
    check(typeof recipient==='string' && email.test(recipient) && Array.isArray(products))
    const catalog=Object.create(null)
    for(const {slug,name,category,tailored} of products){
      check(typeof slug==='string' && /^[a-z][a-z0-9-]*$/.test(slug) && !Object.hasOwn(catalog,slug))
      check(typeof name==='string' && name.trim() && !/[\x00-\x1f]/.test(name))
      check(categories.has(category) && typeof tailored==='boolean')
      catalog[slug]={slug,name,category,tailored}
    }
    const packs=new Map(Object.entries(cartons))
    check(packs.size===standardSizes.size)
    for(const [size,count] of packs){
      check(standardSizes.has(size) && Number.isSafeInteger(count) && count>0 && count<=999999)
    }
    return {catalog,packs,recipient}
  }catch{
    throw new Problem(503,'The published quote catalog is unavailable. Please try again later.')
  }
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
  let fields,details,json
  try{
    fields=await new Response(Buffer.concat(chunks),{headers:{'Content-Type':type}}).formData()
    json=fields.get('details')
    if(typeof json==='string' && json.length<=8192*maxItems)details=JSON.parse(json)
  }catch{throw new Problem(400,'The request is incomplete. Please try again.')}
  check(details && typeof details.id==='string' && uuid.test(details.id))
  const list=details.items!==undefined
  if(list){
    check(Array.isArray(details.items) && details.items.length>0 && details.items.length<=maxItems)
    check(!('product' in details || 'design' in details || 'lines' in details ||
      'boxQuantity' in details || 'boxNotes' in details))
  }
  const rows=list?details.items:[details]
  check(json.length<=8192*rows.length)
  const entries=rows.map(row=>{
    check(typeof row?.product==='string')
    if(row.part!==undefined){
      check(list && row.part==='box' && row.product==='caviar-gift-boxes' && row.design?.gift===true)
      // The product form can retain an empty preferred-format field.
      check(!field(row.preferred,100))
      check(Object.keys(row).every(k=>['part','product','quantity','title','notes','preferred','design'].includes(k)))
    }
    const pair=isPair(row)
    if(!pair)check(row.boxQuantity===undefined && row.boxNotes===undefined)
    return {row,pair,files:{}}
  })
  // An index is the position in the complete list, including non-design rows.
  // Only accept the exact field names for this request, in any multipart order.
  const seen=new Set()
  let bytes=0
  for(const [key,file] of fields){
    check(!seen.has(key))
    seen.add(key)
    if(key==='details')continue
    const match=(list?/^(logo|boxLogo|preview|boxPreview)-(0|[1-9]\d*)$/:/^(logo|boxLogo|preview)$/).exec(key)
    check(match && file instanceof File)
    const entry=entries[Number(match[2]||0)]
    check(entry?.row.design,'Attachments require a custom design.')
    if(match[1]==='boxPreview')check(entry.pair)
    bytes+=file.size
    check(bytes<=attachmentLimit,limit,413)
    entry.files[match[1]]=file
  }
  return {details,entries,list}
}

async function attachment(file,kind,number,shared=false){
  const preview=kind==='preview'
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
  const base=kind==='boxLogo'?'Customer-box-logo.':'Customer-logo.'
  const prefix=shared?'Items-'+number+'-'+(number+1)+'-':number?'Item-'+number+'-':''
  return {filename:prefix+(preview?'TinCaviar-3D.png':base+(format==='jpeg'?'jpg':format)),
    contentType:'image/'+format,content}
}

function quantity(n,limit=quantityLimits.units){
  if(n!=null)check(Number.isSafeInteger(n) && n>0 && n<=limit)
  return n
}

function singleStock(rows,lines,cartons){
  check(Array.isArray(rows) && rows.length>0 && rows.length<=cartons.size)
  const seen=new Set()
  let total=0
  for(const row of rows){
    check(row && cartons.has(row.size) && !seen.has(row.size))
    seen.add(row.size)
    const count=quantity(row.cartons,quantityLimits.cartons)
    check(count!=null)
    const n=cartons.get(row.size)*count
    total+=n
    lines.push(row.size+' · '+count+' carton(s) · '+n+' tins')
  }
  lines.push('Total tins: '+total)
}

function checkOptions(options){
  check(options && typeof options==='object' && !Array.isArray(options))
  for(const [key,value] of Object.entries(options))check(validOption(key,value))
}

function checkPlacement({ink,scale,rotation,x,y}){
  check(['Original','Gold foil','White'].includes(ink))
  check(Number.isInteger(scale) && scale>=10 && scale<=100)
  if(rotation!==undefined){
    check(Number.isInteger(rotation) && Math.abs(rotation)<=180)
    check(Number.isFinite(x) && Number.isFinite(y) && Math.hypot(x,y)<=1)
  }
}

function checkBoxPlacement(place){
  check(place && typeof place==='object' && place.rotation!==undefined)
  check(Object.keys(place).every(k=>['ink','scale','rotation','x','y'].includes(k)))
  checkPlacement(place)
}

// Editing only the tin can leave a previously matched box with its own
// artwork. A text-only match (including an empty brand) has no logo file.
function checkBoxMatch(design){
  const match=design.boxMatch
  check(design.gift && design.options?.boxMode==='match' && design.boxLogo===undefined)
  check(match && typeof match==='object' && !Array.isArray(match))
  if(Object.hasOwn(match,'brand')){
    check(Object.keys(match).length===1 && validOption('brand',match.brand))
  }else{
    const {logo,...placement}=match
    field(logo,300,true)
    checkBoxPlacement(placement)
  }
}

// A retained box has its own proof and, even when reusing the original
// artwork, a box logo only. No tin settings or files belong to this row.
async function addBox({row:{design},number,files:{logo,boxLogo,preview}},attachments){
  check(Object.keys(design).every(k=>['size','gift','boxLogo','boxPlacement','options'].includes(k)))
  check(standardSizes.has(design.size)||isSpecial(design.size))
  const artwork=field(design.boxLogo,300)
  const {options}=design
  checkOptions(options)
  const active=['boxMode','accessories','insert']
  check(active.every(key=>Object.hasOwn(options,key)))
  if(options.boxMode==='independent')active.push('boxColor','boxText','boxInk','boxScale')
  if(artwork && options.boxMode==='match'){
    checkBoxPlacement(design.boxPlacement)
  }else{
    check(design.boxPlacement===undefined)
    if(artwork){
      check(options.boxMode==='independent')
      active.push('boxOriginal')
    }else if(options.boxMode==='match')active.push('brand')
  }
  check(Object.keys(options).every(key=>active.includes(key)))
  check(!logo && preview && Boolean(artwork)===Boolean(boxLogo))
  if(boxLogo)attachments.push(await attachment(boxLogo,'boxLogo',number))
  attachments.push(await attachment(preview,'preview',number))
  return {...design,boxLogo:artwork}
}

async function addDesign({row,product,number,files:{logo,boxLogo,preview,boxPreview}},list,attachments){
  const {design}=row
  check(design.boxPlacement===undefined)
  check(product.category==='custom' && (standardSizes.has(design.size)||isSpecial(design.size)))
  check(['Gold','Silver','Black','Custom'].includes(design.finish) && typeof design.gift==='boolean')
  const options=design.options
  if(options!==undefined)checkOptions(options)
  if(design.boxSize!==undefined)check(design.gift && (standardSizes.has(design.boxSize)||isSpecial(design.boxSize)))
  if(design.boxMatch!==undefined)checkBoxMatch(design)
  if(design.finish==='Custom')check(options?.color)
  if(design.material!==undefined)check(['Tinplate','Aluminium'].includes(design.material))
  const artwork=field(design.logo,300)
  const boxArtwork=field(design.boxLogo,300)
  check(!boxArtwork || (design.gift && options?.boxMode==='independent'))
  check(Boolean(artwork)===Boolean(logo),'Your logo is missing. Please reselect it before sending.')
  check(Boolean(boxArtwork || design.boxMatch?.logo)===Boolean(boxLogo),'Reselect the gift box logo before sending.')
  // Only the single-product form offers an explicit preview opt-out.
  const omit=design.withoutPreview===true
  check(omit?!list && !preview:preview,'Please wait for the design preview and try again.')
  if(list && design.gift)check(boxPreview,'Please wait for the gift box preview and try again.')
  if(artwork){
    checkPlacement(design)
    attachments.push(await attachment(logo,'logo',number))
  }
  if(list)attachments.push(await attachment(preview,'preview',number))
  if(boxLogo)attachments.push(await attachment(boxLogo,'boxLogo',number+1))
  if(list && design.gift)attachments.push(await attachment(boxPreview,'preview',number+1))
  if(!list && preview)attachments.push(await attachment(preview,'preview',number,design.gift))
  const clean={...design,logo:artwork}
  if(!design.boxMatch)clean.boxLogo=boxArtwork
  if(list && design.rotation===undefined)Object.assign(clean,{rotation:0,x:0,y:0})
  return clean
}

// Keep the original single-product email, including its optional combined proof.
async function singleMessage(entry,reference,buyer,attachments,{catalog,packs}){
  const {row,product,pair,files}=entry
  entry.number=pair?1:0
  const lines=['TinCaviar quote request '+reference]
  if(pair)lines.push('Please quote tins and gift boxes separately.')
  lines.push('',(pair?'1. ':'')+product.name)
  if(product.category==='tins')singleStock(row.lines,lines,packs)
  else{
    const preferred=field(row.preferred,100)
    if(preferred && !row.design)lines.push('Requested format: '+preferred)
    if(row.quantity!=null)lines.push('Quantity: '+quantity(row.quantity))
    else check(!['custom','accessories'].includes(product.category),'Please enter a quantity.')
  }
  if(row.design){
    const d=await addDesign(entry,false,attachments)
    if(d.material)lines.push('Tin material: '+d.material)
    const finish=d.finish==='Custom'?'Custom '+d.options.color:d.finish
    lines.push('Fill weight: '+d.size,'Tin finish: '+finish)
    if(isSpecial(d.size))lines.push('Formato speciale. Misure e disponibilità da confermare.')
    lines.push(...optionLines({...d,gift:false}))
    if(d.logo){
      lines.push('Artwork: '+d.logo,'Logo appearance: '+d.ink,'Logo size: '+d.scale+'%')
      if(d.rotation!==undefined){
        lines.push('Logo rotation (clockwise): '+d.rotation+'°','Offset from centre (% of print radius, right/down): '+(d.x*100).toFixed(2)+', '+(d.y*100).toFixed(2))
      }
    }else lines.push('No tin logo supplied.')
    if(pair){
      const [,box]=quoteParts(row)
      const notes=field(box.notes,600,false,true)
      lines.push('','2. '+catalog[box.slug].name,'For tin item 1',
        'Quantity: '+(quantity(box.quantity)??'not specified'),...boxLines(d))
      if(notes)lines.push('Item notes:',notes)
      if(files.preview)lines.push('','Shared 3D preview for items 1 and 2: '+attachments.at(-1).filename)
    }
    if(!files.preview)lines.push('3D preview unavailable. Customer elected to send without it.')
    lines.push('Visual reference only. Confirm final specifications and artwork with the customer.')
  }
  lines.push('','Delivery country: '+buyer.destination,'Name: '+buyer.fullName)
  if(buyer.email)lines.push('Email: '+buyer.email)
  if(buyer.phone)lines.push('Phone: '+buyer.phone)
  if(buyer.company)lines.push('Company: '+buyer.company)
  if(buyer.notes)lines.push('','Project details:',buyer.notes)
  return {title:pair?'Lista preventivo (2)':product.name,text:lines.join('\n')}
}

// Use only validated fields, server-side catalogue data and decoded proofs
// for the shared list text and PDF. Multipart indexes always address input
// rows, while mail filenames follow each expanded product position.
async function listMessage(entries,buyer,attachments,{catalog,packs,recipient}){
  const rows=[]
  for(const entry of entries){
    const {row,product,files,pair}=entry
    entry.number=rows.length+1
    check(row.lines===undefined && row.items===undefined)
    check(row.design==null || typeof row.design==='object' && !Array.isArray(row.design))
    const item={slug:product.slug,unit:quoteUnit(product),title:field(row.title,84),
      notes:field(row.notes,600,false,true),preferred:field(row.preferred,100)}
    if(product.category==='tins'){
      check(packs.has(row.size) && !item.preferred)
      item.size=row.size
      item.quantity=quantity(row.quantity,quantityLimits.cartons)
    }else{
      check(!field(row.size,100))
      item.quantity=quantity(row.quantity)
    }
    if(row.design){
      item.design=row.part==='box'?await addBox(entry,attachments):await addDesign(entry,true,attachments)
      if(pair){
        item.boxQuantity=quantity(row.boxQuantity)
        item.boxNotes=field(row.boxNotes,600,false,true)
      }else{
        item.part=row.part||'tin'
        item.preview=files.preview
      }
    }
    rows.push(...quoteParts(item,{tin:files.preview,box:files.boxPreview}))
  }
  const items=rows.map(item=>quoteEntry(item,catalog,packs))
  const info={buyer,contacts,items,total:totals(rows.filter(item=>item.quantity!=null),packs)}
  const content=await quotePdf(info,recipient)
  attachments.push({filename:'TinCaviar-Richiesta.pdf',contentType:'application/pdf',content})
  return {title:'Lista preventivo ('+items.length+')',text:quoteText(info)}
}

async function prepare({details:d,entries,list},snapshot){
  for(const entry of entries){
    check(Object.hasOwn(snapshot.catalog,entry.row.product))
    if(entry.pair)check(Object.hasOwn(snapshot.catalog,'caviar-gift-boxes'))
    entry.product=snapshot.catalog[entry.row.product]
  }
  const name=field(d.fullName,90,true)
  const reply=field(d.email,150)
  const number=field(d.phone,40)
  check(reply || number,'Please enter an email address or a phone number.')
  check(!reply || email.test(reply),'Please enter your business email address.')
  const phone=number && internationalPhone(number)
  check(!number || phone,'Please enter a valid phone number including the country calling code.')
  const buyer={fullName:name,email:reply,phone,company:field(d.company,100),
    destination:field(d.destination,80,true),notes:field(d.notes,list?1800:600,false,true)}
  const reference='TC-'+d.id.replaceAll('-','').slice(0,14).toUpperCase()
  const attachments=[]
  const {title,text}=list?await listMessage(entries,buyer,attachments,snapshot):
    await singleMessage(entries[0],reference,buyer,attachments,snapshot)
  return {reference,message:{subject:'['+reference+'] '+title,replyTo:reply?{address:reply,name}:undefined,
    text,attachments,disableFileAccess:true,disableUrlAccess:true}}
}

export function quotationService({port,live=false,env=process.env,folder=path.resolve('.local-mail')}){
  const mode=live?'smtp':'preview'
  const endpoint=catalogEndpoint(env,live)
  const recipient=live && !endpoint && env.QUOTE_TO || 'info@tincaviar.com'
  const fallback={catalog:staticCatalog,packs:standardSizes,recipient}
  const from=live?env.SMTP_FROM:'preview@tincaviar.invalid'
  const origins=endpoint?[endpoint.origin]:live?[new URL(env.SITE_URL || 'https://tincaviar.com/').origin]:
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
    const snapshot=endpoint?await publishedCatalog(endpoint):fallback
    const {reference,message}=await prepare(input,snapshot)
    const info=await transport.sendMail({...message,from:{name:'TinCaviar enquiries',address:from},to:snapshot.recipient})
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
      // Allow the frontend to detect a deployment mismatch, never to opt
      // the server into using another catalog.
      check((req.url==='/api/quote?catalog=wordpress')===Boolean(endpoint),
        'The storefront and quote service use different catalogs.',409)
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
