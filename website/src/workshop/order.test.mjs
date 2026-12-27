import test from 'node:test'
import assert from 'node:assert/strict'
import {lineDetails,totals,quantityLimits,readQuantity,restoreItem,quoteEntry,designPreview} from './order.js'
import {quoteDialog} from '../quote.mjs'
import {requests} from '../content/requests.mjs'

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
