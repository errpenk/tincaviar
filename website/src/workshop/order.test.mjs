import test from 'node:test'
import assert from 'node:assert/strict'
import {lineDetails,totals,quantityLimits,readQuantity,restoreItem,quoteEntry,designPreview,snapshotDesign,requestDesign,designLines,isCustomized,quotePayload,quoteParts,keepPart,editorDesign,mergeDesign} from './order.js'
import {defaults,normalizeOptions,validOption} from './options.js'
import {emailDraft,quoteFiles} from './mail.js'
import {newId} from './revision.js'
import {quoteDialog} from '../quote.mjs'
import {contactPhone,parseInternational} from '../phone.mjs'
import {requests} from '../content/requests.mjs'

test('a selected calling code applies to national numbers, not to pasted international numbers',()=>{
  assert.equal(contactPhone('  ','IT'),'')
  assert.equal(contactPhone('02 1234 5678','IT'),'+39 02 1234 5678')
  assert.equal(contactPhone('020 7946 0958','GB'),'+44 20 7946 0958')
  assert.equal(contactPhone('123','GB'),'')
  assert.equal(contactPhone('+999 123456789','IT'),'')
  for(const text of ['+86 138 0013 8000','008613800138000']){
    const number=parseInternational(text)
    assert.equal(number.country,'CN')
    assert.equal(contactPhone(text,'IT'),'+86 138 0013 8000')
    assert.equal(contactPhone(number.nationalNumber,number.country),contactPhone(text,'IT'))
  }
})

test('quote IDs remain UUIDv4 without crypto.randomUUID',t=>{
  let value=0
  t.mock.getter(globalThis,'crypto',()=>({getRandomValues:bytes=>bytes.fill(value)}))
  assert.equal(newId(),'00000000-0000-4000-8000-000000000000')
  value=255
  assert.equal(newId(),'ffffffff-ffff-4fff-bfff-ffffffffffff')
})

test('carton totals exclude customized and request-only products, including same nominal weights',()=>{
  const stock=[{size:'50 g',quantity:6},{size:'10 g',quantity:2}]
  const special=[{preferred:'125 g',quantity:500,unit:'lattine'},{design:{size:'30 g'},quantity:100,unit:'lattine'}]
  assert.equal(totals(special),'')
  assert.equal(totals([...special,...stock]),'Formati standard · 8 cartoni · 4000 lattine')
  assert.deepEqual(lineDetails(stock[0]),['50 g','6 cartoni × 500 = 3000 lattine'])
  assert.deepEqual(lineDetails(special[0]),['125 g','Quantità · 500 lattine'])
})

test('custom quote lines describe each independent design with its own print settings',()=>{
  const design={size:'30 g',material:'Aluminium',finish:'Silver',gift:true,logo:'atelier.svg',ink:'Gold foil',scale:71,rotation:12,x:-.09,y:.05}
  const item={design,quantity:125,unit:'lattine',notes:'Richiesta di prova'}
  assert.deepEqual(lineDetails(item),['Alluminio · Argento · 30 g · Con cofanetto','Logo · atelier.svg · Effetto oro','Scala 71% · Rotazione 12° · X -9% · Y 5%','Quantità · 125 lattine','Richiesta di prova'])
  assert.deepEqual(lineDetails({quantity:null,notes:'Documentazione'}),['Documentazione'])
})

test('projects preserve both files and independent edits, and each quote surface gets the same selections',()=>{
  const options={...defaults,closure:'easy-open',color:'#114433',colorRef:'Verde 700',method:'label',location:'both',
    brand:'Studio',variety:'Beluga',caption:'Selezione',showWeight:true,seal:'tabs',sealLogo:true,sealText:'Originale',
    bodyText:'Etichetta 2',boxMode:'independent',boxText:'Collezione',boxOriginal:true,boxScale:52,
    accessories:'both',insert:'custom',trace:'Lotto 34',other:'Consegna ad agosto'}
  const tin={size:'125 g',material:'Aluminium',finish:'Custom',gift:true,options,
    logo:'tin.png',logoFile:new Blob(['tin']),boxLogo:'case.png',boxLogoFile:new Blob(['case']),
    x:0,y:0,ink:'White',rotation:0,scale:70,preview(){},ready:Promise.resolve()}
  const design=snapshotDesign(tin)
  assert.deepEqual(design.options,options)
  assert.doesNotThrow(()=>structuredClone(design))
  options.brand='Changed'
  assert.equal(design.options.brand,'Studio')
  const request=requestDesign(design)
  assert.equal(request.logo,tin.logoFile)
  assert.equal(request.boxLogo,tin.boxLogoFile)
  assert(!('boxLogoFile' in request.design || 'logoFile' in request.design))
  const entry=quoteEntry({design,preview:new Blob(['proof'])},{})
  assert(entry.largePreview)
  assert.deepEqual(entry.lines,designLines(request.design))
  const text=entry.lines.join('\n')
  for(const name of ['125 g su richiesta','Alluminio','#114433','Verde 700','Apertura facilitata','Etichetta','Coperchio e corpo',
    options.labelColor,options.borderColor,options.textColor,'Studio','Beluga','Selezione','Peso in grafica · 125 g',
    'Due sigilli laterali','Logo sul sigillo · tin.png','Colori originali',options.sealColor,'Originale','Etichetta 2',options.bodyColor,'Grafica indipendente',
    options.boxColor,'Collezione',options.boxInk,'Scala 52%','Chiave e cucchiaino','Su misura','Lotto 34',
    'Consegna ad agosto','case.png','tin.png'])assert(text.includes(name),name)
})

test('inactive artwork is resumable locally but never included in the inquiry or its attachments',()=>{
  const options={...defaults,boxMode:'independent',boxText:'Secret',sealText:'Hidden',colorRef:'Private'}
  const original={size:'200 g',material:'Tinplate',finish:'Gold',gift:false,options,boxLogo:'private.png',boxLogoFile:new Blob(['file'])}
  const design=snapshotDesign(original)
  for(const choice of [design,{...design,gift:true,options:{...options,boxMode:'plain'}}]){
    const request=requestDesign(choice)
    assert.equal(request.boxLogo,null)
    assert.doesNotMatch(JSON.stringify(request),/private\.png|Hidden|Secret|Private|boxScale|labelColor/)
    assert.doesNotMatch(designLines(choice).join(' '),/private\.png|Hidden|Secret|Private/)
  }
  assert.deepEqual(design.options,original.options)
  assert.equal(design.boxLogo,original.boxLogo)
  assert.equal(requestDesign({...design,gift:true}).boxLogo,original.boxLogoFile)
})

test('reopening a legacy or partially invalid project only restores recognized valid settings',()=>{
  assert.deepEqual(normalizeOptions(),defaults)
  const mixed=JSON.parse('{"brand":"Logo","boxMode":"constructor","__proto__":{},"unknown":"ignored","color":"red","boxScale":8}')
  assert.deepEqual(normalizeOptions(mixed),{...defaults,brand:'Logo'})
  for(const [key,value] of Object.entries(defaults))assert(validOption(key,value),key)
  assert.equal(validOption('caption','abc\ndef'),false)
  assert.equal(validOption('other','abc\ndef'),true)
  assert.equal(validOption('showWeight','yes'),false)
})

test('optional quantities stay blank, services omit the control, and limits match the form',()=>{
  assert.equal(readQuantity({disabled:true,value:'1',valueAsNumber:1}),null)
  const item={preferred:'125 g',unit:'lattine',quantity:readQuantity({value:'',valueAsNumber:NaN})}
  assert.equal(item.quantity,undefined)
  assert.deepEqual(lineDetails(item),['125 g'])
  assert.equal(readQuantity({value:'10000000',valueAsNumber:10000000}),10000000)
  const markup=quoteDialog(requests)
  assert.deepEqual(quantityLimits,{cartons:9999999,units:999999999})
  for(const [name,max] of [['cartons',quantityLimits.cartons],['quantity',quantityLimits.units]]){
    assert.match(markup,new RegExp('name="'+name+'"[^>]+max="'+max+'"'))
  }
})

test('old product IDs resolve without mutating storage and unknown lines remain identifiable',()=>{
  const catalog=Object.fromEntries(requests.map(p=>[p.slug,p]))
  const previous={'digital-portion-scale':'digital-scale','tin-utensil-sterilizer':'tin-tool-sterilizer','original-tin-opening-key':'ot-caviar-tin-opener'}
  for(const [slug,current] of Object.entries(previous)){
    const stored={slug,id:'keep',quantity:4,unit:'pezzi',notes:'Richiesta'}
    const row=restoreItem(stored,catalog)
    assert.deepEqual(row,{...stored,slug:current})
    assert.equal(stored.slug,slug)
    assert.equal(quoteEntry(row,catalog).name,catalog[current].name)
  }
  for(const slug of ['old-code','constructor']){
    const row=restoreItem({slug,notes:'Mantieni'},catalog)
    assert.deepEqual(quoteEntry(row,catalog),{name:'Articolo da verificare',lines:['Codice · '+slug,'Mantieni'],preview:null})
  }
})

test('a tin with no gift box has the same quote as a tin retained after removing the box',()=>{
  const item={slug:'custom-caviar-tins',design:{size:'30 g',material:'Aluminium',finish:'Silver',gift:false}}
  const catalog={[item.slug]:{name:'Lattine personalizzate'}}
  assert.deepEqual(quoteEntry(item,catalog),quoteEntry({...item,part:'tin'},catalog))
  assert.equal(item.part,undefined)
})

test('saved projects retain independent artwork and text-only designs still provide specifications',async()=>{
  const design={size:'50 g',material:'Aluminium',finish:'Silver',gift:true,logo:'a.svg',ink:'Original',scale:80,rotation:30,x:0,y:0}
  const slug='custom-caviar-tins',catalog={[slug]:{name:'Lattine personalizzate'}}
  const preview=new Blob(['proof'])
  const a=quoteEntry({slug,design,title:'Prima',preview},catalog)
  const b=quoteEntry({slug,design:{...design,logo:'b.svg'},title:'Seconda'},catalog)
  assert.equal(a.preview,preview)
  assert.equal(b.preview,null)
  assert.equal(a.lines[0],'Progetto · Prima')
  assert.equal(b.lines[0],'Progetto · Seconda')
  assert.ok(a.lines.some(line=>line.includes('a.svg')))
  assert.ok(b.lines.some(line=>line.includes('b.svg')))
  assert.equal(b.lines.at(-1),'Anteprima 3D non disponibile.')
  assert.equal(await designPreview({}),null)
  assert.equal(await designPreview({preview(){throw Error('lost context')}}),null)
  let release,calls=0
  const slow={ready:new Promise(resolve=>{release=resolve}),preview(){calls++;return preview}}
  assert.equal(await designPreview(slow,'studio',false,2),null)
  release()
  assert.equal(await designPreview(slow),preview)
  assert.equal(calls,1)
})

test('only active edits replace the default quote thumbnail',()=>{
  const base={size:'30 g',material:'Tinplate',finish:'Gold',gift:false,logo:'',options:{...defaults}}
  assert(!isCustomized(base))
  assert(!isCustomized({...base,boxLogo:'unused.png',options:{...defaults,boxText:'Unused',sealText:'Unused',insert:'custom',colorRef:'Unused'}}))
  for(const change of [{gift:true},{logo:'logo.jpg'},{size:'50 g'},{finish:'Silver'},
    ...[{brand:'A'},{bodyText:'A'},{seal:'tabs'},{closure:'vacuum'},{trace:'CITES'},{method:'label'}].map(o=>({options:{...defaults,...o}}))])
    assert(isCustomized({...base,...change}))
})

test('the offline email embeds exact previews, active artwork and the quote PDF in list order',async()=>{
  const png=new Blob([Uint8Array.from({length:60001},(_,i)=>i%256)],{type:'image/png'})
  const file=new Blob(['gold'],{type:'image/jpeg'})
  const design={size:'30 g',material:'Tinplate',finish:'Gold',logo:'a.jpg',logoFile:file,gift:true,
    options:{...defaults,boxMode:'independent'},boxLogo:'b.jpg',boxLogoFile:file}
  const set={id:'set',design,preview:new Blob(['whole set'])}
  const proofs={tin:png,box:new Blob(['closed and open box'],{type:'image/png'})}
  const items=[{slug:'empty-caviar-tins'},set,{design:{...design,gift:false},preview:png}]
  const {attachments}=quotePayload(items,items.flatMap(item=>quoteParts(item,proofs)))
  assert.deepEqual(attachments.map(a=>[a.index,a.position,a.key]),[[1,1,'preview'],[1,2,'boxPreview'],[1,1,'logo'],[1,2,'boxLogo'],[2,3,'preview'],[2,3,'logo']])
  assert.equal(attachments[0].file,proofs.tin)
  assert.equal(attachments[1].file,proofs.box)
  assert(!attachments.some(a=>a.file===set.preview))
  assert.throws(()=>quotePayload([set]),/preview/)
  assert.throws(()=>quotePayload([set],quoteParts(set,{tin:png})),/boxPreview/)
  assert.throws(()=>quotePayload([set],quoteParts(set,proofs).reverse()),/preview/)
  assert.throws(()=>quotePayload([{...set,design:{...design,boxLogoFile:null}}],quoteParts(set,proofs)),/boxLogo/)
  const doc=new Blob(['%PDF'],{type:'application/pdf'})
  const eml=await emailDraft('test@example.invalid','Quantità · 1\n请分项报价',attachments,doc)
  const raw=await eml.text()
  assert.match(raw,/^X-Unsent: 1\r\nTo: test@example.invalid/)
  assert.match(raw,/Encoding: 8bit\r\n\r\nQuantità · 1\r\n请分项报价\r\n--/)
  assert.match(raw,/filename="02-anteprima-3D.png"/)
  assert.match(raw,/filename="03-anteprima-cofanetto.png"/)
  assert.match(raw,/filename="03-logo-cofanetto.jpg"/)
  assert.match(raw,/filename="04-logo-lattina.jpg"/)
  assert.doesNotMatch(raw,/filename="02-03-|filename="04-logo-cofanetto/)
  const encoded=[...raw.matchAll(/Encoding: base64\r\n\r\n([\s\S]*?)\r\n--/g)].map(m=>Buffer.from(m[1],'base64'))
  const shared=quoteFiles(attachments,doc)
  assert.deepEqual(shared.map(f=>f.name),Array.from(raw.matchAll(/filename="([^"]+)"/g),m=>m[1]))
  assert.equal(shared[0].type,'application/pdf')
  for(const [i,file] of shared.entries()){
    assert(file instanceof File)
    assert.deepEqual(Buffer.from(await file.arrayBuffer()),encoded[i])
  }
  assert.equal(encoded[0].toString(),'%PDF')
  assert.equal(encoded.length,7)
  assert.deepEqual(encoded[1],Buffer.from(await png.arrayBuffer()))
  assert.equal(encoded[2].toString(),'closed and open box')
  await assert.rejects(emailDraft('test@example.invalid\r\nBcc: extra@example.invalid','',[]))
})

test('draft text is readable UTF-8 and limits line lengths in octets without splitting code points',async()=>{
  const message='Quantità · 指定颜色 🎁'.repeat(170)
  const raw=await (await emailDraft('buyer@example.invalid',message,[])).text()
  assert(!raw.includes('�'))
  for(const line of raw.split('\r\n'))assert(Buffer.byteLength(line)<=998)
  assert.equal(raw.split('Encoding: 8bit\r\n\r\n')[1].split('\r\n--')[0].replaceAll('\r\n',''),message)
})

test('one gift design yields two priced lines with separate art, notes and quantities',()=>{
  const catalog={'custom-caviar-tins':{name:'Lattine'},'caviar-gift-boxes':{name:'Cofanetti'}}
  const design={size:'125 g',material:'Aluminium',finish:'Silver',gift:true,ink:'White',scale:80,rotation:0,x:0,y:0,
    logo:'A.svg',boxLogo:'B.svg',options:{...defaults,boxMode:'independent',boxText:'Blue',insert:'custom',bodyText:'Serie A'}}
  const item={id:'project',slug:'custom-caviar-tins',quantity:500,notes:'Tin note',boxNotes:'Box note',design}
  const proofs={tin:new Blob(['tin']),box:new Blob(['box'])}
  assert(quoteParts({...item,preview:new Blob(['mixed'])}).every(row=>row.preview===null))
  assert.equal(quoteParts(item)[1].quantity,500)
  assert.equal(quoteParts({...item,boxQuantity:null})[1].quantity,undefined)
  const rows=quoteParts({...item,boxQuantity:200},proofs)
  const [tin,box]=rows.map(r=>quoteEntry(r,catalog))
  assert.equal(tin.name,'Lattine')
  assert.equal(box.name,'Cofanetti')
  assert(tin.paired && box.paired)
  assert.equal(tin.preview,proofs.tin)
  assert.equal(box.preview,proofs.box)
  assert.deepEqual(tin.lines.slice(-2),['Quantità · 500 lattine','Tin note'])
  assert.deepEqual(box.lines.slice(-2),['Quantità · 200 cofanetti','Box note'])
  assert.match(tin.lines.join(' '),/A.svg.*Serie A/)
  assert.doesNotMatch(tin.lines.join(' '),/Cofanetto|B.svg|Blue|Inserto|Box note/)
  assert.match(box.lines.join(' '),/125 g.*B.svg.*Blue.*Su misura/)
  assert.doesNotMatch(box.lines.join(' '),/A.svg|Serie A|Tin note|Chiusura|lattina/i)
  const single={...item,design:{...design,gift:false}}
  assert.deepEqual(quoteParts(single),[single])
  assert(!('boxQuantity' in quotePayload([{...single,boxQuantity:200,design:{...single.design,logo:''},preview:proofs.tin}]).rows[0]))
})

test('removing either line keeps the remaining design, notes and proof without changing the source used by undo',()=>{
  const design={size:'125 g',material:'Aluminium',finish:'Custom',gift:true,ink:'White',scale:80,rotation:12,x:.03,y:-.04,
    logo:'A.svg',logoFile:new Blob(['a']),boxLogo:'B.svg',boxLogoFile:new Blob(['b']),
    options:{...defaults,boxMode:'independent',boxText:'Blue',insert:'custom',boxOriginal:true,accessories:'both',
      brand:'Atelier',bodyText:'Serie A',seal:'strip',sealText:'Limited',closure:'easy-open',location:'both'}}
  const source={id:'a',slug:'custom-caviar-tins',title:'Special',quantity:500,notes:'Tin note',
    boxNotes:'Box note',boxQuantity:200,design,preview:new Blob(['set'])}
  const [tin,box]=quoteParts(source)
  for(const entry of [tin,box]){
    const preview=new Blob([entry.part])
    const kept=keepPart(source,entry.part,preview)
    assert.deepEqual(quoteParts(kept),[kept])
    assert.deepEqual(lineDetails(kept),lineDetails(entry))
    assert.equal(kept.id,source.id)
    assert(!('boxQuantity' in kept || 'boxNotes' in kept || 'paired' in kept))
    const {rows,attachments}=quotePayload([kept])
    assert.equal(rows[0].product,entry.slug)
    assert.equal(attachments[0].file,preview)
    assert.equal(attachments.length,2)
    assert.equal(attachments[1].file,entry===tin?design.logoFile:design.boxLogoFile)
    assert.doesNotMatch(JSON.stringify(kept),entry===tin?/B.svg|Blue|Box note|boxLogo|accessories|insert/:/A.svg|Tin note|Atelier|Limited|Serie A|Aluminium/)
    assert.throws(()=>quotePayload([keepPart(source,entry.part)]),/preview/)
  }
  assert.equal(keepPart({...source,boxQuantity:undefined},'box').quantity,500)
  assert.equal(keepPart({...source,boxQuantity:null},'box').quantity,undefined)
  assert.equal(quoteParts(source).length,2)
  assert.equal(source.design.boxLogo,'B.svg')
  assert.equal(source.design.options.boxText,'Blue')
})

test('a box with a shared mark retains only active art, including placement when reopened',()=>{
  const place={ink:'Gold foil',scale:71,rotation:12,x:-.09,y:.05}
  const design={...place,size:'50 g',gift:true,logo:'shared.png',logoFile:new Blob(['logo']),boxLogo:'inactive.png',
    options:{...defaults,brand:'Mark',bodyText:'Body',boxText:'Hidden'}}
  const keep=d=>keepPart({design:d},'box',new Blob(['box']))
  const box=keep(design)
  assert.deepEqual(box.design.boxPlacement,place)
  assert.deepEqual(keep(editorDesign(box)).design,box.design)
  assert.deepEqual(quotePayload([box]).attachments.map(a=>a.key),['preview','boxLogo'])
  assert.match(lineDetails(box).join(' '),/shared.png.*Effetto oro.*Scala 71%.*Rotazione 12°.*X -9%.*Y 5%/)
  assert.doesNotMatch(JSON.stringify(box),/inactive|Hidden|Mark|Body/)
  const text=keep({...design,logo:''})
  const plain=keep({...design,options:{...design.options,boxMode:'plain'}})
  assert.match(lineDetails(text).join(' '),/Marchio del cofanetto · Mark/)
  assert.doesNotMatch(JSON.stringify(plain),/shared|inactive|Mark|Hidden|Body/)
  assert.deepEqual(quotePayload([text,plain]).attachments.map(a=>a.key),['preview','preview'])
})

test('editing both rows in either order preserves the opposite design even with stale editor data',()=>{
  const saved={size:'125 g',material:'Aluminium',finish:'Silver',gift:true,ink:'White',scale:80,rotation:12,x:.03,y:-.04,
    logo:'A.svg',logoFile:new Blob(['a']),boxLogo:'B.svg',boxLogoFile:new Blob(['b']),
    options:{...defaults,boxMode:'independent',boxText:'Blue',insert:'custom',brand:'Atelier',bodyText:'Serie A'}}
  const tin=editorDesign({design:saved},'tin')
  const box=editorDesign({design:saved},'box')
  tin.options.bodyText='Limited'
  tin.size='50 g'
  tin.logo='C.svg'
  tin.logoFile=new Blob(['c'])
  box.options.boxText='Selection'
  box.options.accessories='both'
  box.boxLogo='D.svg'
  box.boxLogoFile=new Blob(['d'])
  const editedTin=mergeDesign(saved,tin,'tin')
  const editedBox=mergeDesign(saved,box,'box')
  assert.deepEqual(designLines(editedBox,'tin'),designLines(saved,'tin'))
  assert.match(designLines(editedTin,'box').join(' '),/125 g.*Formati diversi.*B.svg.*Blue/)
  const both=mergeDesign(editedTin,box,'box')
  assert.deepEqual(both,mergeDesign(editedBox,tin,'tin'))
  assert.deepEqual(designLines(both,'tin'),designLines(editedTin,'tin'))
  assert.match(designLines(both,'box').join(' '),/125 g.*D.svg.*Selection.*Chiave e cucchiaino/)
  assert.equal(requestDesign(both).boxLogo,box.boxLogoFile)
  assert.equal(requestDesign(both).logo,tin.logoFile)
  assert.equal(keepPart({design:both},'box').design.size,'125 g')
  assert.equal(keepPart({design:both},'tin').design.boxSize,undefined)
})

test('a matched lid survives a new tin logo or brand, including after removing the tin',()=>{
  const original={size:'50 g',gift:true,options:{...defaults,brand:'Aurora'}}
  const saved={...original,logo:'Original.png',logoFile:new Blob(['old']),scale:76,ink:'White',rotation:25,x:.1,y:0}
  const edited={...original,logo:'New.png',logoFile:new Blob(['new']),options:{...defaults,brand:'Corte'}}
  for(const old of [saved,original,{...original,options:{...defaults,brand:''}}]){
    const design=mergeDesign(old,edited,'tin')
    assert.deepEqual(designLines(design,'box'),designLines(old,'box'))
    assert.deepEqual(designLines(design,'box'),lineDetails(keepPart({design},'box')))
    const request=requestDesign(design)
    assert.equal(request.boxLogo,old.logoFile||null)
    assert(!('logoFile' in request.design.boxMatch))
    assert.equal(design.boxMatch.logoFile,old.logoFile)
    assert(!('boxMatch' in keepPart({design},'tin').design))
  }
})
