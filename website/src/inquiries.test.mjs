import test from 'node:test'
import assert from 'node:assert/strict'
import {once} from 'node:events'
import {createServer} from 'node:http'
import {mkdtemp, readdir, readFile, rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import sharp from 'sharp'
import {decodePDFRawStream,PDFDocument} from 'pdf-lib'
import {quotationService} from './inquiries.mjs'
import {sizes} from './content/formats.mjs'
import {defaults} from './workshop/options.js'
import {keepPart,mergeDesign,quoteParts,quotePayload,quoteText} from './workshop/order.js'

const png=background=>sharp({create:{width:12,height:8,channels:4,background}}).png().toBuffer()
const fileContent=part=>Buffer.from(part.split(/\r?\n\r?\n/)[1].split(/\r?\n--/)[0],'base64')
const logo=await png('gold'), preview=await png('black'), boxPreview=await png('purple')
function messageText(body){
  const bytes=body.replace(/=\r?\n/g,'').replace(/=([0-9A-F]{2})/g,(_,hex)=>String.fromCharCode(parseInt(hex,16)))
  return Buffer.from(bytes,'latin1').toString('utf8')
}
async function listMail(eml){
  const [body,...files]=eml.split(/Content-Disposition: attachment; filename=/i)
  const part=files.pop()
  assert.match(part,/^TinCaviar-Richiesta\.pdf\r?\n/)
  assert(!files.some(s=>s.startsWith('TinCaviar-Richiesta.pdf')))
  const pdf=await PDFDocument.load(fileContent(part))
  assert(pdf.getPageCount()>0)
  const text=messageText(body)
  const plain=text.split(/\r?\n\r?\n/).slice(2).join('\n\n').split(/\r?\n--/)[0].replaceAll('\r\n','\n')
  // The shared layout emits WinAnsi strings and one header image per page.
  const commands=pdf.getPages().flatMap(page=>{
    const streams=page.node.Contents()
    return Array.from({length:streams.size()},(_,i)=>Buffer.from(decodePDFRawStream(streams.lookup(i)).decode()).toString('latin1'))
  }).join('\n')
  const pdfText=Array.from(commands.matchAll(/<([0-9A-F]+)> Tj/g),m=>Buffer.from(m[1],'hex').toString('latin1')).join('\n')
  const images=(commands.match(/\/Image-\d+ Do/g)||[]).length-pdf.getPageCount()
  assert.doesNotMatch(plain+'\n'+pdfText,/Shared 3D preview|For tin item|Con cofanetto|Solo lattina|Logo della lattina|Per lattina da|NaN|undefined/)
  return {text,files,plain,pdfText,images}
}
const contact={fullName:'Alex Test',email:'buyer@example.com',phone:'+44 20 7946 0958',destination:'Italy',company:'Atelier',notes:'Sample order'}
const design={size:'100 g',finish:'Silver',gift:true,ink:'White',scale:85,logo:'atelier.png'}
const custom=()=>({...contact,id:crypto.randomUUID(),product:'custom-caviar-tins',quantity:2000,design})

async function setup(t,env={}){
  const folder=await mkdtemp(join(tmpdir(),'tin-quote-'))
  t.after(()=>rm(folder,{recursive:true,force:true}))
  const server=createServer().listen(0,'127.0.0.1')
  await once(server,'listening')
  t.after(()=>new Promise(resolve=>server.close(resolve)))
  const {port}=server.address()
  server.on('request',quotationService({port,live:false,folder,env}))
  const host='http://127.0.0.1:'+port
  const origin=env.QUOTE_CATALOG==='wordpress'?new URL(env.SITE_URL).origin:host
  const url=host+'/api/quote'+(env.QUOTE_CATALOG==='wordpress'?'?catalog=wordpress':'')
  assert.deepEqual(await (await fetch(url)).json(),{mode:'preview'})
  async function send(details,files={},status=200,mode='preview',target=url){
    const body=new FormData()
    body.set('details',JSON.stringify(details))
    for(const [key,data] of Array.isArray(files)?files:Object.entries(files))
      body.append(key,new Blob([data],{type:'image/png'}),key+'.png')
    const headers={origin,'X-TinCaviar-Request':'quote','X-TinCaviar-Mode':mode}
    const response=await fetch(target,{method:'POST',headers,body})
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
  return {send,mail,url,list:()=>readdir(folder)}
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
  for(const [name,data] of [['Item-1-Customer-logo.png',logo],['Items-1-2-TinCaviar-3D.png',preview]]){
    const part=parts.find(s=>s.startsWith(name))
    assert.ok(part,name)
    assert.deepEqual(fileContent(part),data)
  }
  const message=messageText(parts[0])
  for(const field of ['buyer@example.com','Phone: '+contact.phone,'Delivery country: Italy','Sample order','1. Lattine personalizzate',
    'Fill weight: 100 g','Tin finish: Silver','Artwork: atelier.png','Logo appearance: White','Logo size: 85%',
    '2. Cofanetti regalo','Formato · 100 g','Grafica coordinata','Please quote tins and gift boxes separately.',
    'Shared 3D preview for items 1 and 2: Items-1-2-TinCaviar-3D.png'])assert.ok(message.includes(field),field)
  assert.equal(message.match(/Quantity: 2000/g)?.length,2)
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

test('a special-size design carries tin and gift box artwork, custom colours and finishing details',async t=>{
  const {send,mail}=await setup(t)
  const boxLogo=await png('green')
  const options={...defaults,closure:'vacuum',color:'#223344',colorRef:'Verde oliva',boxMode:'independent',boxText:'Riserva',
    brand:'Atelier',showWeight:true,seal:'strip',sealText:'Selezione',trace:'Lotto 12',other:'Due varianti'}
  const request=size=>({...custom(),boxQuantity:750,boxNotes:'Emboss the cover',
    design:{...design,size,finish:'Custom',options,boxLogo:'gift.webp'}})
  for(const size of ['125 g','200 g']){
    const ref=await send(request(size),{logo,boxLogo,preview})
    const eml=await mail(ref)
    const parts=eml.split(/Content-Disposition: attachment; filename=/i)
    assert.equal(parts.length,4)
    const art=parts.find(s=>s.startsWith('Item-2-Customer-box-logo.png'))
    assert.ok(art)
    assert.deepEqual(fileContent(art),boxLogo)
    const [tin,carton]=messageText(parts[0]).split('2. Cofanetti regalo')
    for(const text of ['Fill weight: '+size,'Formato speciale','Sottovuoto','Tin finish: Custom #223344','Verde oliva',
      'Fascia continua','Selezione','Lotto 12','Due varianti','Quantity: 2000'])assert(tin.includes(text),text)
    for(const text of ['Formato · '+size,'Riserva','gift.webp','Scala 70%','Quantity: 750','Emboss the cover']){
      assert(carton.includes(text),text)
      assert(!tin.includes(text),text)
    }
    assert.doesNotMatch(carton,/Sottovuoto|Lotto 12|Quantity: 2000/)
  }
  const boxOnly=request('125 g')
  boxOnly.design.logo=''
  const eml=await mail(await send(boxOnly,{boxLogo,preview}))
  assert.match(eml,/filename=Item-2-Customer-box-logo.png/)
  assert.doesNotMatch(eml,/filename=Item-1-Customer-logo.png/)
})

test('invalid customization data and inconsistent gift box files are refused before saving',async t=>{
  const {send,list}=await setup(t)
  const request=extra=>({...custom(),design:{...design,...extra}})
  for(const options of [null,[],{unknown:1},{seal:'constructor'},{boxScale:101},{showWeight:'yes'},{color:'#zzzzzz'},
    {brand:'a'.repeat(31)},{trace:'x\x00'},{accessories:'fork'}]){
    await send(request({options}),{logo,preview},422)
  }
  await send(request({finish:'Custom'}),{logo,preview},422)
  await send(request({size:'990 g'}),{logo,preview},422)
  const independent={boxLogo:'case.png',options:{boxMode:'independent'}}
  await send(request(independent),{logo,preview},422)
  await send(request(independent),{logo,preview,boxLogo:Buffer.from('bad')},422)
  await send(request({...independent,gift:false}),{logo,preview,boxLogo:logo},422)
  await send(request({...independent,options:{boxMode:'match'}}),{logo,preview,boxLogo:logo},422)
  await send(custom(),{logo,preview,boxLogo:logo},422)
  assert.deepEqual(await list(),[])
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
  assert.match(eml,/filename=Item-1-Customer-logo.png/)
  assert.doesNotMatch(eml,/TinCaviar-3D.png|Shared 3D preview/)
})

test('a custom tin without uploaded artwork still includes its preview',async t=>{
  const {send,mail}=await setup(t)
  const details={...custom(),design:{...design,logo:''}}
  await send(details,{logo,preview},422)
  const eml=await mail(await send(details,{preview}))
  assert.match(eml,/filename=Items-1-2-TinCaviar-3D.png/)
  assert.doesNotMatch(eml,/Customer-logo/)
})

const quotation=items=>({...contact,id:crypto.randomUUID(),items})
const listPayload=items=>quotePayload(items,items.flatMap(item=>quoteParts(item,{tin:item.preview,box:item.boxPreview})))
const stock={product:'empty-caviar-tins',size:'30 g',quantity:2}
const machine={product:'digital-scale',preferred:'500 g',quantity:null}
const project={product:'custom-caviar-tins',design}
const boxRow=(options={},extra={})=>({
  product:'caviar-gift-boxes',part:'box',title:'Gift order',quantity:150,notes:'Packaging note',
  design:{gift:true,size:'125 g',options:{boxMode:'plain',accessories:'key',insert:'custom',...options},...extra}
})
const preservedMark={logo:'winter.png',ink:'Gold foil',scale:64,rotation:-25,x:.13,y:-.04}
const edited=extra=>({...custom(),design:{...design,options:{boxMode:'match'},...extra}})

test('a stock and equipment list uses the browser text and one server-generated PDF with verified units and totals',async t=>{
  const {send,mail}=await setup(t)
  const details=quotation([{...stock,quantity:1},{product:machine.product,quantity:2,name:'Fake name',unit:'Fake unit'}])
  details.total='Fake total'
  await send(details,{pdf:Buffer.from('Fake PDF')},422)
  const ref=await send(details)
  const {text,plain,files,pdfText,images}=await listMail(await mail(ref))
  assert(text.includes('['+ref+'] Lista preventivo (2)'))
  assert.equal(plain,quoteText({buyer:contact,items:[
    {name:'Lattine vuote per caviale',lines:['30 g','1 cartone × 500 = 500 lattine']},
    {name:'Bilancia digitale',lines:['Quantità · 2 unità']}
  ],total:'Formati standard · 1 cartone · 500 lattine'}))
  assert.equal(files.length,0)
  assert.equal(images,0)
  assert.doesNotMatch(pdfText,/Fake/)
  for(const field of ['Lattine vuote per caviale','Bilancia digitale','Quantità · 2 unità','500 lattine','Alex Test'])assert(pdfText.includes(field),field)
})

test('editing one component preserves the other from the designer through the numbered email attachments',async t=>{
  const {send,mail}=await setup(t)
  const oldLogo=await png('blue')
  const saved={...design,...preservedMark,size:'200 g',logoFile:new Blob([oldLogo]),options:{...defaults}}
  const updated={...design,size:'30 g',logoFile:new Blob([logo]),options:{...defaults}}
  for(const part of ['tin','box']){
    const merged=mergeDesign(saved,updated,part)
    const item={slug:project.product,quantity:400,boxQuantity:120,design:merged,preview:new Blob([preview]),boxPreview:new Blob([boxPreview])}
    const {rows,attachments}=listPayload([{slug:machine.product},item])
    const uploads=attachments.map(({index,key,file})=>[key+'-'+index,file])
    const ref=await send(quotation(rows),uploads)
    const {text,files}=await listMail(await mail(ref))
    const [tin,box]=text.split('3. Cofanetti regalo')
    const [a,b]=part==='tin'?[updated,saved]:[saved,updated]
    for(const text of ['2. Lattine personalizzate','Quantità · 400 lattine','Argento · '+a.size,a.logo])assert(tin.includes(text),text)
    for(const text of ['Quantità · 120 cofanetti','Formato · '+b.size,'Formati diversi.',b.logo])assert(box.includes(text),text)
    assert(!tin.includes(b.logo) && !box.includes(a.logo))
    assert.equal(files.length,4)
    for(const [index,name,data] of [[0,'Item-2-Customer-logo.png',a.logoFile],[1,'Item-2-TinCaviar-3D.png',item.preview],
      [2,'Item-3-Customer-box-logo.png',b.logoFile],[3,'Item-3-TinCaviar-3D.png',item.boxPreview]]){
      assert(files[index].startsWith(name))
      assert.deepEqual(fileContent(files[index]),Buffer.from(await data.arrayBuffer()))
    }
  }
})

test('a separately edited box on a single quote has its own mark, fit and numbered artwork',async t=>{
  const {send,mail}=await setup(t)
  const boxLogo=await png('green')
  const ref=await send(edited({boxMatch:preservedMark,boxSize:'125 g'}),{logo,boxLogo,preview})
  const [message,...files]=(await mail(ref)).split(/Content-Disposition: attachment; filename=/i)
  const [tin,box]=messageText(message).split('2. Cofanetti regalo')
  assert.match(tin,/Fill weight: 100 g/)
  assert.match(tin,/Artwork: atelier.png/)
  assert.doesNotMatch(tin,/winter.png|Scala 64%/)
  for(const field of ['Formato · 125 g','winter.png','Scala 64%','Rotazione -25','X 13%','Y -4%'])assert(box.includes(field),field)
  assert.doesNotMatch(box,/atelier.png/)
  assert.equal(box.match(/compatibil/gi)?.length,1)
  assert.equal(files.length,3)
  assert(files[0].startsWith('Item-1-Customer-logo.png'))
  assert(files[1].startsWith('Item-2-Customer-box-logo.png'))
  assert(files[2].startsWith('Items-1-2-TinCaviar-3D.png'))
  assert.deepEqual(fileContent(files[1]),boxLogo)
})

test('a previously matched box can keep its own brand or stay blank without inheriting the new tin artwork',async t=>{
  const {send,mail}=await setup(t)
  for(const brand of ['Old studio','']){
    const request=edited({boxMatch:{brand},boxSize:design.size,options:{boxMode:'match',brand:'New studio'}})
    const eml=await mail(await send(request,{logo,preview}))
    const [tin,box]=messageText(eml).split('2. Cofanetti regalo')
    assert.match(tin,/New studio/)
    assert.match(box,/Formato · 100 g/)
    assert.doesNotMatch(box,/atelier.png|New studio|compatibil|Customer-box-logo/i)
    if(brand)assert(box.includes(brand))
    else assert.doesNotMatch(box,/Marchio del cofanetto/)
  }
})

test('saved box matches require exactly one valid brand or a complete logo placement',async t=>{
  const {send,list}=await setup(t)
  for(const change of [{logo:' '},{logo:'x'.repeat(301)},{logo:'file\nname'},{file:'bad'},
    {brand:'mixed'},{ink:'blue'},{scale:9},{scale:101},{rotation:undefined},{rotation:181},
    {x:undefined},{y:null},{x:.9,y:.9}]){
    await send(edited({boxMatch:{...preservedMark,...change}}),{logo,boxLogo:logo,preview},422)
  }
  for(const boxMatch of [null,[],{},{brand:null},{brand:'a'.repeat(31)},{brand:'bad\0text'},{brand:'ok',extra:1}]){
    await send(edited({boxMatch}),{logo,preview},422)
  }
  assert.deepEqual(await list(),[])
})

test('independent edits reject unexpected sizes, mixed box modes, misplaced settings and invalid uploads',async t=>{
  const {send,list}=await setup(t)
  const match={boxMatch:{brand:'Winter'}}
  for(const change of [{boxSize:null},{boxSize:'3 g'},{boxSize:125},{boxSize:'100 g',gift:false},
    {...match,gift:false},{...match,options:undefined},{...match,options:{boxMode:'plain'}},
    {...match,options:{boxMode:'independent'}},{...match,boxLogo:''},{...match,boxPlacement:{}}]){
    await send(edited(change),{logo,preview},422)
  }
  const marked=edited({boxMatch:preservedMark})
  await send(marked,{logo,preview},422)
  await send(marked,{logo,boxLogo:Buffer.from('bad file'),preview},422)
  await send(edited({...marked.design,boxLogo:'duplicate.png'}),{logo,boxLogo:logo,preview},422)
  await send(edited(match),{logo,boxLogo:logo,preview},422)
  for(const extra of [match,{boxSize:'50 g'}]){
    await send(quotation([boxRow({boxMode:'match'},extra)]),{'preview-0':preview},422)
  }
  assert.deepEqual(await list(),[])
})

test('a blank box quantity stays unspecified while the tin quantity and notes remain separate',async t=>{
  const {send,mail}=await setup(t)
  const details=quotation([{...project,quantity:400,notes:'Tin note',boxQuantity:null,boxNotes:'Box note'}])
  const ref=await send(details,{'logo-0':logo,'preview-0':preview,'boxPreview-0':boxPreview})
  const {text}=await listMail(await mail(ref))
  const [tin,carton]=text.split('2. Cofanetti regalo')
  assert.match(tin,/Quantità · 400 lattine/)
  assert.match(tin,/Tin note/)
  assert.doesNotMatch(tin,/Box note/)
  assert.doesNotMatch(carton,/Quantità ·/)
  assert.match(carton,/Box note/)
  assert.doesNotMatch(carton,/400 lattine|Tin note/)
})

test('box fields are bounded, belong only to paired designs, and never affect a standalone tin',async t=>{
  const {send,mail,list}=await setup(t)
  for(const extra of [{boxQuantity:0},{boxQuantity:-1},{boxQuantity:1.5},{boxQuantity:1000000000},
    {boxQuantity:'250'},{boxNotes:'x'.repeat(601)},{boxNotes:'a\0b'}]){
    await send({...custom(),...extra},{logo,preview},422)
  }
  const tin={...custom(),design:{...design,gift:false}}
  await send({...tin,boxQuantity:1},{logo,preview},422)
  await send(quotation([{...machine,boxNotes:'Wrong row'}]),{},422)
  await send(quotation([{...project,boxQuantity:0}]),{'logo-0':logo,'preview-0':preview,'boxPreview-0':boxPreview},422)
  assert.deepEqual(await list(),[])
  const eml=await mail(await send(tin,{logo,preview}))
  assert.match(eml,/filename=Customer-logo.png/)
  assert.match(eml,/filename=TinCaviar-3D.png/)
  assert.doesNotMatch(eml,/Gift box|Cofanett|Shared 3D preview|quote tins and gift boxes separately/)
  const retained={...project,design:{...tin.design,options:{boxText:'Deleted',boxMode:'independent'}}}
  const files={'logo-0':logo,'preview-0':preview}
  await send(quotation([retained]),{...files,'boxLogo-0':logo},422)
  const saved=await mail(await send(quotation([retained]),files))
  assert.match(saved,/Lista preventivo \(1\)/)
  assert.match(saved,/filename=Item-1-Customer-logo.png/)
  assert.doesNotMatch(saved,/Gift box|Cofanett|Deleted|Shared 3D preview|Customer-box-logo/)
})

test('removing either component mails only the retained product and its new proof',async t=>{
  const {send,mail}=await setup(t)
  const original={slug:project.product,quantity:210,preferred:'',notes:'Tin note',boxQuantity:45,boxNotes:'Box note',
    design:{...design,logoFile:new Blob([logo]),options:{...defaults,boxMode:'match'}},
    preview:new Blob([await png('blue')])}
  for(const part of ['box','tin']){
    const item=keepPart(original,part,new Blob([preview]))
    const {rows,attachments}=quotePayload([item])
    const files=attachments.map(({index,key,file})=>[key+'-'+index,file])
    const ref=await send(quotation(rows),files)
    const {text,files:parts}=await listMail(await mail(ref))
    assert.match(text,/Lista preventivo \(1\)/)
    assert.doesNotMatch(text,/Shared 3D preview|quote tins and gift boxes separately/)
    if(part==='box'){
      assert.match(text,/1\. Cofanetti regalo[\s\S]*Quantità · 45 cofanetti[\s\S]*Box note/)
      assert.doesNotMatch(text,/Tin note|Tin finish|Lattine personalizzate/)
    }else{
      assert.match(text,/1\. Lattine personalizzate[\s\S]*Quantità · 210 lattine[\s\S]*Tin note/)
      assert.doesNotMatch(text,/Box note|Cofanett|Gift box/)
    }
    assert.equal(parts.length,2)
    assert(parts[0].startsWith(part==='box'?'Item-1-Customer-box-logo.png':'Item-1-Customer-logo.png'))
    assert(parts[1].startsWith('Item-1-TinCaviar-3D.png'))
    assert.deepEqual(fileContent(parts[1]),preview)
  }
})

test('a retained gift box has one price position, a dedicated proof and no tin artwork or specifications',async t=>{
  const {send,mail}=await setup(t)
  const independent=boxRow({boxMode:'independent',boxText:'Selection',boxScale:60,boxColor:'#445566',
    boxOriginal:false,boxInk:'#334455'},{boxLogo:'selection.png'})
  const matched=boxRow({boxMode:'match'},{boxLogo:'studio.png',boxPlacement:{ink:'White',scale:72,rotation:-17,x:0.03,y:0.1}})
  const brand=boxRow({boxMode:'match',brand:'Winter'})
  const ref=await send(quotation([independent,matched,brand,boxRow(),machine]),{
    'preview-0':preview,'boxLogo-0':logo,'preview-1':preview,'boxLogo-1':logo,'preview-2':preview,'preview-3':preview
  })
  const {text,files}=await listMail(await mail(ref))
  for(const field of ['Lista preventivo (5)','1. Cofanetti regalo','Progetto · Gift order','Quantità · 150 cofanetti',
    'Packaging note','Formato · 125 g','Selection','Scala 60%','#445566','selection.png',
    '2. Cofanetti regalo','studio.png','Scala 72%','Rotazione -17','3. Cofanetti regalo','Winter','4. Cofanetti regalo','Senza grafica',
    '5. Bilancia digitale'])assert(text.includes(field),field)
  assert.doesNotMatch(text,/Lattine personalizzate|For tin item|Tin finish|Tin material|Fill weight|Chiusura|Shared 3D|quote tins and gift boxes separately/)
  assert.deepEqual(files.map(part=>part.split(/\r?\n/)[0]),[
    'Item-1-Customer-box-logo.png','Item-1-TinCaviar-3D.png','Item-2-Customer-box-logo.png',
    'Item-2-TinCaviar-3D.png','Item-3-TinCaviar-3D.png','Item-4-TinCaviar-3D.png'
  ])
})

test('a retained gift box rejects deleted tin data, unsupported options and ambiguous product identifiers',async t=>{
  const {send,list}=await setup(t)
  const box=boxRow()
  for(const row of [{...box,part:'tin'},{...box,part:undefined},{...box,product:project.product},
    {...box,design:null},{...box,boxQuantity:1},{...box,boxNotes:'Extra'},boxRow({},{gift:false}),
    boxRow({},{size:'999 g'}),boxRow({},{logo:'tin.png'}),boxRow({},{finish:'Gold'}),
    boxRow({},{options:null}),boxRow({boxMode:'unsupported'}),boxRow({accessories:undefined}),
    boxRow({insert:'invalid'}),boxRow({closure:'vacuum'}),boxRow({boxText:'Hidden'}),
    boxRow({boxMode:'independent',boxScale:101}),boxRow({boxMode:'match',boxColor:'#112233'})]){
    await send(quotation([row]),{'preview-0':preview},422)
  }
  assert.deepEqual(await list(),[])
})

test('a retained gift box requires a valid proof and only its active box logo',async t=>{
  const {send,list}=await setup(t)
  const placement={ink:'White',scale:72,rotation:0,x:0,y:0}
  const matched=boxRow({boxMode:'match'},{boxLogo:'studio.png',boxPlacement:placement})
  const files={'preview-0':preview,'boxLogo-0':logo}
  for(const change of [{scale:101},{rotation:null},{x:2},{ink:'bad'},{extra:'forbidden'}]){
    const row=boxRow({boxMode:'match'},{boxLogo:'studio.png',boxPlacement:{...placement,...change}})
    await send(quotation([row]),files,422)
  }
  for(const uploads of [{'preview-0':preview},{'boxLogo-0':logo},{...files,'logo-0':logo},
    {...files,'boxLogo-0':Buffer.from('bad')},{...files,'preview-0':await sharp(preview).jpeg().toBuffer()}]){
    await send(quotation([matched]),uploads,422)
  }
  await send(quotation([boxRow()]),files,422)
  await send(quotation([boxRow({},{boxLogo:'hidden.png'})]),files,422)
  await send(quotation([boxRow({boxMode:'match',brand:'Hidden'},{boxLogo:'studio.png',boxPlacement:placement})]),files,422)
  assert.deepEqual(await list(),[])
})

test('one mixed quote keeps list order, blank quantities and each project’s own artwork across retries',async t=>{
  const {send,mail,list}=await setup(t)
  const second=await png('blue'),box=await png('green'),secondBox=await png('pink')
  const gift={...design,size:'125 g',logo:'',boxLogo:'gift.png',boxLogoFile:new Blob([box]),
    options:{...defaults,closure:'vacuum',boxMode:'independent',boxText:'Selection'}}
  const {rows,attachments:uploads}=listPayload([
    {slug:stock.product,size:stock.size,quantity:stock.quantity},
    {id:'a',slug:project.product,title:'Winter',notes:'Deliver in December',design:{...design,logoFile:new Blob([logo])},
      preview:new Blob([preview]),boxPreview:new Blob([boxPreview])},
    {slug:machine.product,preferred:machine.preferred,quantity:null},
    {id:'b',slug:project.product,title:'Spring',design:gift,quantity:350,boxQuantity:125,boxNotes:'Box only',
      preview:new Blob([second]),boxPreview:new Blob([secondBox])},
    {slug:stock.product,size:'500 g',quantity:3}
  ])
  const details=quotation(rows)
  const files=uploads.reverse().map(({index,key,file})=>[key+'-'+index,file])
  const [ref,retry]=await Promise.all([send(details,files),send(details,files)])
  assert.equal(ref,retry)
  assert.deepEqual(await list(),[ref+'.eml'])
  const {text,files:attachments,pdfText,images}=await listMail(await mail(ref))
  for(const field of ['['+ref+'] Lista preventivo (7)','1. Lattine vuote','2. Lattine personalizzate','Progetto · Winter',
    'Deliver in December','3. Cofanetti regalo','4. Bilancia digitale','500 g','5. Lattine personalizzate',
    'Progetto · Spring','Sottovuoto','Quantità · 350 lattine','Argento · 125 g','6. Cofanetti regalo',
    'Selection','Grafica coordinata','Quantità · 125 cofanetti','Box only','7. Lattine vuote',
    'Formati standard · 5 cartoni · 1300 lattine','Paese di destinazione · Italy','buyer@example.com','Sample order'])assert(text.includes(field),field)
  assert.equal(text.match(/Quantità ·/g)?.length,2)
  assert.equal(images,4)
  for(const value of ['7 voci','Winter','Spring','Sottovuoto','Quantità · 125 cofanetti','1300 lattine','buyer@example.com'])assert(pdfText.includes(value),value)
  assert.equal(attachments.length,6)
  for(const [name,data] of [['Item-2-Customer-logo.png',logo],['Item-2-TinCaviar-3D.png',preview],
    ['Item-3-TinCaviar-3D.png',boxPreview],['Item-5-TinCaviar-3D.png',second],
    ['Item-6-Customer-box-logo.png',box],['Item-6-TinCaviar-3D.png',secondBox]]){
    const part=attachments.find(s=>s.startsWith(name))
    assert.ok(part,name)
    assert.deepEqual(fileContent(part),data)
  }
})

test('list uploads cannot be duplicated, shared, misnumbered or sent for a different product',async t=>{
  const {send,list}=await setup(t)
  const details=quotation([machine,project,{...project,design:{...design,logo:''}}])
  const files={'logo-1':logo,'preview-1':preview,'boxPreview-1':boxPreview,'preview-2':preview,'boxPreview-2':boxPreview}
  for(const key of ['preview','logo','logo-0','preview-0','boxLogo-1','logo-2','preview-3','preview-01','preview--1']){
    await send(details,{...files,[key]:logo},422)
  }
  await send(details,[...Object.entries(files),['preview-1',preview]],422)
  for(const key of Object.keys(files)){
    const missing={...files}
    delete missing[key]
    await send(details,missing,422)
  }
  await send(details,{...files,'preview-2':Buffer.from('bad file')},422)
  await send(details,{...files,'preview-2':await sharp(preview).jpeg().toBuffer()},422)
  await send(custom(),{logo,preview,'preview-0':preview},422)
  assert.deepEqual(await list(),[])
  await send(details,files)
})

test('only paired list rows accept a second proof and both proofs must be valid PNGs',async t=>{
  const {send,list}=await setup(t)
  const pair=quotation([project])
  const tin=quotation([{...project,design:{...design,gift:false}}])
  const files={'logo-0':logo,'preview-0':preview,'boxPreview-0':boxPreview}
  await send(pair,{'logo-0':logo,'preview-0':preview},422)
  await send(pair,{'logo-0':logo,'boxPreview-0':boxPreview},422)
  await send(pair,[...Object.entries(files),['boxPreview-0',boxPreview]],422)
  for(const invalid of [Buffer.from('bad file'),await sharp(boxPreview).jpeg().toBuffer()]){
    await send(pair,{...files,'boxPreview-0':invalid},422)
  }
  await send(tin,files,422)
  await send(quotation([boxRow()]),{'preview-0':preview,'boxPreview-0':boxPreview},422)
  await send(quotation([machine]),{'boxPreview-0':boxPreview},422)
  await send(custom(),{logo,preview,boxPreview},422)
  assert.deepEqual(await list(),[])
})

test('single products and lists require a name, destination and at least one valid contact method',async t=>{
  for(const order of [{product:machine.product,quantity:1},{items:[machine]}]){
    const {send,list}=await setup(t)
    const request={fullName:contact.fullName,email:contact.email,phone:contact.phone,destination:contact.destination,...order}
    for(const value of [undefined,'','   ']){
      for(const key of ['fullName','destination']){
        await send({...request,id:crypto.randomUUID(),[key]:value},{},422)
      }
      await send({...request,id:crypto.randomUUID(),email:value,phone:value},{},422)
    }
    await send({...request,id:crypto.randomUUID(),email:'bad'},{},422)
    await send({...request,id:crypto.randomUUID(),email:'bad',phone:''},{},422)
    await send({...request,id:crypto.randomUUID(),email:'',phone:'020 7946 0958'},{},422)
    for(const phone of ['020 7946 0958','+44','+999 123456789','+39 invalid','+39'+'1'.repeat(20),contact.phone.padEnd(41)]){
      await send({...request,id:crypto.randomUUID(),phone},{},422)
    }
    assert.deepEqual(await list(),[])
  }
})

test('email alone sets Reply-To and phone alone preserves the Italian landline zero in mail and PDF',async t=>{
  const {send,mail}=await setup(t)
  const request=async details=>mail(await send({id:crypto.randomUUID(),fullName:contact.fullName,destination:contact.destination,...details}))
  const emailOnly=await request({...machine,email:contact.email})
  const phoneOnly=await request({...machine,phone:'+390212345678'})
  assert.match(emailOnly,/^Reply-To: .*buyer@example\.com/im)
  assert(emailOnly.includes('Email: '+contact.email))
  assert.doesNotMatch(emailOnly,/^Phone:/m)
  assert.doesNotMatch(phoneOnly,/^(Reply-To|Email):/im)
  assert(phoneOnly.includes('Phone: +39 02 1234 5678'))

  const emailList=await listMail(await request({items:[machine],email:contact.email,phone:'  '}))
  for(const value of [emailList.plain,emailList.pdfText]){
    assert(value.includes(contact.email))
    assert.doesNotMatch(value,/Telefono/)
  }
  const phoneList=await listMail(await request({items:[machine],email:'',phone:'0039 02 1234 5678'}))
  assert.doesNotMatch(phoneList.text,/^Reply-To:/im)
  assert(phoneList.plain.includes('Telefono · +39 02 1234 5678'))
  assert(phoneList.pdfText.includes('+39 02 1234 5678'))
  assert.doesNotMatch(phoneList.plain+'\n'+phoneList.pdfText,/E-mail/)
})

test('invalid rows or contact details abort the whole quote before it is saved',async t=>{
  const {send,list}=await setup(t)
  for(const items of [[],null,{},[null],Array(101).fill(machine),[machine,{product:'unknown'}],
    [{...stock,size:'125 g'}],[{...stock,quantity:10000000}],[{...machine,quantity:1000000000}],
    [{...machine,size:'30 g'}],[{...machine,quantity:0}],[{...machine,quantity:1.5}],
    [{...machine,notes:'x'.repeat(601)}],[{...machine,title:'Test\nHeader'}]]){
    await send(quotation(items),{},422)
  }
  for(const invalid of [{fullName:''},{email:'bad'},{destination:' '},{notes:'x'.repeat(1801)},{product:machine.product}]){
    await send({...quotation([machine]),...invalid},{},422)
  }
  assert.deepEqual(await list(),[])
})

test('lists retain per-item image and design limits and always require a proof for each design',async t=>{
  const {send,list}=await setup(t)
  const submit=(extra,files,status)=>send(quotation([{...project,design:{...design,...extra}}]),files,status)
  const files={'logo-0':logo,'preview-0':preview,'boxPreview-0':boxPreview}
  for(const invalid of [{size:'990 g'},{scale:101},{options:{closure:'bad'}},{withoutPreview:true}]){
    await submit(invalid,files,422)
  }
  const large=await sharp(preview).resize(2001,2000).png().toBuffer()
  await submit({},{...files,'preview-0':large},422)
  await submit({},{...files,'logo-0':Buffer.alloc(8*1024*1024+1)},413)
  await submit({withoutPreview:true},{'logo-0':logo,'boxPreview-0':boxPreview},422)
  assert.deepEqual(await list(),[])
})

test('a long list can include a full purchasing brief without relaxing single-product limits',async t=>{
  const {send,mail}=await setup(t)
  const items=Array(12).fill({...machine,notes:'A'.repeat(600)})
  const notes='x'.repeat(1796)+'Done'
  const details={...quotation(items),notes}
  assert(JSON.stringify(details).length>8192)
  const {text,files}=await listMail(await mail(await send(details)))
  assert.equal(files.length,0)
  assert(text.includes(notes))
  assert.match(text,/12\. Bilancia digitale/)
  await send({...contact,...machine,id:crypto.randomUUID(),notes},{},422)
  await send({...custom(),quantity:null},{logo,preview},422)
})

async function wordpress(t){
  const site={
    catalog:{
      recipient:'sales@example.org',cartons:Object.fromEntries(sizes),
      products:[
        {slug:'empty-caviar-tins',name:'Nuove lattine',category:'tins',tailored:false},
        {slug:'custom-caviar-tins',name:'Lattine su misura',category:'custom',tailored:false},
        {slug:'bilancia-test',name:'Nuova bilancia',category:'accessory',tailored:false}
      ]
    },
    requests:[]
  }
  const server=createServer((req,res)=>{
    site.requests.push(req.url)
    if(site.redirect)return res.writeHead(302,{Location:'/other'}).end()
    res.writeHead(200,{'Content-Type':'application/json; charset=UTF-8'}).end(JSON.stringify(site.catalog))
  }).listen(0,'127.0.0.1')
  await once(server,'listening')
  t.after(()=>new Promise(resolve=>server.close(resolve)))
  const env={QUOTE_CATALOG:'wordpress',SITE_URL:'http://127.0.0.1:'+server.address().port+'/it',QUOTE_TO:'old@example.com'}
  return {...await setup(t,env),site}
}

test('WordPress publishes one recipient, product and carton snapshot per new quote, including the PDF',async t=>{
  const {send,mail,site,list}=await wordpress(t)
  site.catalog.cartons['30 g']=200
  const details=quotation([{...stock,pack:9,price:42},{product:'bilancia-test',quantity:1,name:'Fake name',unit:'Fake unit'}])
  details.recipient='fake@example.net'
  details.total='Fake total'
  const first=await send(details)
  const eml=await mail(first)
  const {plain,pdfText}=await listMail(eml)
  assert.match(eml,/^To: sales@example\.org\r?$/m)
  for(const text of [plain,pdfText]){
    for(const value of ['Nuove lattine','Nuova bilancia','Quantità · 1 pezzo','2 cartoni × 200 = 400 lattine','2 cartoni · 400 lattine'])assert(text.includes(value),value)
    assert.doesNotMatch(text,/Fake|fake@example/)
  }
  assert(pdfText.includes('sales@example.org'))
  assert.equal(await send(details),first)
  assert.deepEqual(site.requests,['/it/wp-json/tincaviar/v1/quote-catalog'])
  site.catalog.cartons['30 g']=211
  site.catalog.recipient='office@example.org'
  site.catalog.products[0].name='Lattine aggiornate'
  site.catalog.products.pop()
  const ref=await send({...contact,id:crypto.randomUUID(),product:stock.product,lines:[{size:'30 g',cartons:2,pack:7}]})
  const updated=await mail(ref)
  assert.match(updated,/^To: office@example\.org\r?$/m)
  assert.match(updated,/Lattine aggiornate/)
  assert.match(updated,/Total tins: 422/)
  await send(quotation([{product:'bilancia-test',quantity:1}]),{},422)
  await send(custom(),{preview,logo},422) // The linked gift box is not published.
  assert.equal((await list()).length,2)
})

test('WordPress mail never falls back to static data or follows a redirect when publication fails',async t=>{
  const {site,send,list,url}=await wordpress(t)
  const ordinary=url.split('?')[0]
  assert.equal((await fetch(ordinary)).status,409)
  await send(quotation([stock]),{},409,'preview',ordinary)
  assert.equal(site.requests.length,0)
  site.redirect=true
  await send(quotation([stock]),{},503)
  assert.deepEqual(site.requests,['/it/wp-json/tincaviar/v1/quote-catalog'])
  site.redirect=false
  site.catalog.cartons['30 g']=0
  await send(quotation([stock]),{},503)
  site.catalog.cartons['30 g']=500
  site.catalog.recipient='a@example.com,b@example.com'
  await send(quotation([stock]),{},503)
  assert.deepEqual(await list(),[])
  const standalone=await setup(t)
  const wp=standalone.url+'?catalog=wordpress'
  assert.equal((await fetch(wp)).status,409)
  await standalone.send(quotation([stock]),{},409,'preview',wp)
  assert.deepEqual(await standalone.list(),[])
})

test('the WordPress quote source must be explicitly configured and production requires HTTPS',()=>{
  for(const SITE_URL of [undefined,'http://example.org','https://admin:secret@example.org','https://example.org/?redirect=1']){
    assert.throws(()=>quotationService({port:4177,env:{QUOTE_CATALOG:'wordpress',SITE_URL}}),/SITE_URL/)
  }
  assert.throws(()=>quotationService({live:true,env:{QUOTE_CATALOG:'wordpress',SITE_URL:'http://127.0.0.1/'}}),/HTTPS/)
})
