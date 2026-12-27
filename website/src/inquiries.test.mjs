import test from 'node:test'
import assert from 'node:assert/strict'
import {once} from 'node:events'
import {createServer} from 'node:http'
import {mkdtemp, readdir, readFile, rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import sharp from 'sharp'
import {quotationService} from './inquiries.mjs'

const png=background=>sharp({create:{width:12,height:8,channels:4,background}}).png().toBuffer()
const logo=await png('gold'), preview=await png('black')
const contact={fullName:'Alex Test',email:'buyer@example.com',destination:'Italy',company:'Atelier',notes:'Sample order'}
const design={size:'100 g',finish:'Silver',gift:true,ink:'White',scale:85,logo:'atelier.png'}
const custom=()=>({...contact,id:crypto.randomUUID(),product:'custom-caviar-tins',quantity:2000,design})

async function setup(t){
  const folder=await mkdtemp(join(tmpdir(),'tin-quote-'))
  t.after(()=>rm(folder,{recursive:true,force:true}))
  const server=createServer().listen(0,'127.0.0.1')
  await once(server,'listening')
  t.after(()=>new Promise(resolve=>server.close(resolve)))
  const {port}=server.address()
  server.on('request',quotationService({port,live:false,folder,env:{}}))
  const origin='http://127.0.0.1:'+port, url=origin+'/api/quote'
  assert.deepEqual(await (await fetch(url)).json(),{mode:'preview'})
  async function send(details,files={},status=200,mode='preview'){
    const body=new FormData()
    body.set('details',JSON.stringify(details))
    for(const [key,data] of Object.entries(files))
      body.set(key,new Blob([data],{type:'image/png'}),key+'.png')
    const headers={origin,'X-TinCaviar-Request':'quote','X-TinCaviar-Mode':mode}
    const response=await fetch(url,{method:'POST',headers,body})
    const result=await response.json()
    assert.equal(response.status,status,result.error)
    if(status===200){
      assert.equal(result.ok,true)
      assert.equal(result.mode,'preview')
      assert.match(result.reference,/^TC-[0-9A-F]+$/)
    }else assert.ok(result.error)
    return result.reference
  }
  const mail=ref=>readFile(join(folder,ref+'.eml'),'utf8')
  return {send,mail,list:()=>readdir(folder)}
}

test('a custom quote includes both original images and all design choices, once across retries',async t=>{
  const {send,mail,list}=await setup(t)
  const details=custom()
  const submit=()=>send(details,{logo,preview})
  const [ref,retry]=await Promise.all([submit(),submit()])
  assert.equal(retry,ref)
  assert.equal(await submit(),ref)
  assert.deepEqual(await list(),[ref+'.eml'])
  const eml=await mail(ref)
  const parts=eml.split(/Content-Disposition: attachment; filename=/i)
  assert.equal(parts.length,3)
  for(const [name,data] of [['Customer-logo.png',logo],['TinCaviar-3D.png',preview]]){
    const part=parts.find(s=>s.startsWith(name))
    assert.ok(part,name)
    assert.deepEqual(Buffer.from(part.split(/\r?\n\r?\n/)[1].split(/\r?\n--/)[0],'base64'),data)
  }
  for(const field of ['buyer@example.com','Delivery country: Italy','Sample order','Quantity: 2000',
    'Fill weight: 100 g','Tin finish: Silver','Gift box: Yes','Artwork: atelier.png','Logo appearance: White','Logo size: 85%'])
    assert.ok(parts[0].includes(field),field)
})

test('logo transforms reach the quote and out-of-range values are rejected',async t=>{
  const {send,mail}=await setup(t)
  const request=extra=>({...custom(),design:{...design,x:.12,y:-.09,rotation:-17,scale:28,...extra}})
  const eml=await mail(await send(request(),{logo,preview}))
  assert.match(eml,/Logo rotation .*?-17/)
  assert.match(eml,/12\.00, -9\.00/)
  for(const params of [{x:2},{y:null},{rotation:181},{scale:9}]){
    await send(request(params),{logo,preview},422)
  }
})

test('only the two preview metals can be requested, independently of colour',async t=>{
  const {send,mail}=await setup(t)
  const request=material=>({...custom(),design:{...design,material}})
  for(const name of ['Tinplate','Aluminium']){
    const eml=await mail(await send(request(name),{logo,preview}))
    assert.ok(eml.includes('Tin material: '+name))
  }
  await send(request('Other'),{logo,preview},422)
})

test('stock quotes calculate the total without attachments',async t=>{
  const {send,mail}=await setup(t)
  const lines=[{size:'30 g',cartons:2},{size:'500 g',cartons:3}]
  const eml=await mail(await send({...contact,id:crypto.randomUUID(),product:'empty-caviar-tins',lines}))
  assert.match(eml,/Total tins: 1300/)
  assert.doesNotMatch(eml,/Content-Disposition: attachment/i)
})

test('a 10 g quotation uses 500 tins per carton',async t=>{
  const {send,mail}=await setup(t)
  const ref=await send({...contact,id:crypto.randomUUID(),product:'empty-caviar-tins',lines:[{size:'10 g',cartons:2}]})
  assert.match(await mail(ref),/Total tins: 1000/)
})

test('equipment inquiries accept the current catalogue IDs and reject unknown or retired IDs',async t=>{
  const {send,list}=await setup(t)
  const request=product=>({...contact,id:crypto.randomUUID(),product,quantity:1})
  for(const slug of ['digital-portion-scale','tin-utensil-sterilizer','original-tin-opening-key','caviar-sealing-moulds']){
    await send(request(slug),{},422)
  }
  assert.deepEqual(await list(),[])
  const products=[
    'vacuum-sealer-for-caviar-tins','caviar-repacking-equipment','digital-scale','tin-tool-sterilizer',
    'ot-caviar-tin-opener','refrigerated-workstation','insulated-cooler-box','cooling-packs'
  ]
  for(const product of products)await send(request(product))
  assert.equal((await list()).length,products.length)
})

test('missing or corrupt files and mismatched delivery mode produce no mail',async t=>{
  const {send,list}=await setup(t)
  const details=custom()
  await send(details,{logo,preview},409,'smtp')
  await send(details,{preview},422)
  await send(details,{logo},422)
  await send(details,{logo:Buffer.from('bad file'),preview},422)
  await send(details,{logo,preview:preview.subarray(0,20)},422)
  assert.deepEqual(await list(),[])
  await send(details,{logo,preview})
})

test('a customer can explicitly omit the 3D preview while retaining the logo',async t=>{
  const {send,mail}=await setup(t)
  const details={...custom(),design:{...design,withoutPreview:true}}
  await send(details,{logo,preview},422)
  const eml=await mail(await send(details,{logo}))
  // Quoted-printable text can have a soft line break even inside a sentence.
  assert.match(eml.replace(/=\r?\n/g,''),/Customer elected to send without it/)
  assert.match(eml,/filename=Customer-logo.png/)
  assert.doesNotMatch(eml,/filename=TinCaviar-3D.png/)
})

test('a custom tin without uploaded artwork still includes its preview',async t=>{
  const {send,mail}=await setup(t)
  const details={...custom(),design:{...design,logo:''}}
  await send(details,{logo,preview},422)
  const eml=await mail(await send(details,{preview}))
  assert.match(eml,/filename=TinCaviar-3D.png/)
  assert.doesNotMatch(eml,/filename=Customer-logo/)
})
