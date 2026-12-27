import {createSSRApp} from 'vue'
import {renderToString} from 'vue/server-renderer'
import {mkdir, rm, rmdir, writeFile} from 'node:fs/promises'
import Designer from './components/Designer.vue'
import Assembly from './components/Assembly.vue'
import Shell from './components/Shell.vue'
import Series from './components/Series.vue'
import {products,trade} from './sections.mjs'
import Brief from './components/Brief.vue'
import Collection from './components/Collection.vue'
import Viewer from './components/Viewer.vue'
import Trade from './components/Trade.vue'
import Directory from './components/Directory.vue'
import Journal from './components/Journal.vue'
import {seoHead, writeSEO} from './seo.mjs'
import {writeAssets} from './assets.mjs'
import {home} from './home.mjs'
import {detail,distributionPage,about,contact} from './pages.mjs'
import coreProducts from './catalog.json' with {type:'json'}
import {briefs,requests} from './range.mjs'
import {tradePages} from './trade.mjs'
import {directories,families,productPhotos,galleryTile,studioKeys,galleryKeys} from './selection.mjs'
import {guides} from './guides.mjs'

const custom=await render(Designer,{})
const assembly=await render(Assembly,{})
const catalog=coreProducts.map(p=>studioKeys.has(galleryKeys[p.slug])?({
  ...p,images:[...p.images,...productPhotos(p.slug)],
  alts:[...p.alts,p.name+' · Rendering 3D, vista frontale',p.name+' · Rendering 3D, vista dall’alto']
}):p)
const viewers=await Promise.all(catalog.map((p,i)=>render(Viewer,{
  kind:['empty','custom','gift'][i],photo:galleryTile(p.slug),gallery:false
})))
const pages = [
  {
    slug:'',name:'TinCaviar',title:'Lattine per caviale e cofanetti personalizzati in 3D | TinCaviar',
    description:'Scegli una lattina per caviale, confronta formati e finiture e guarda il tuo logo in 3D. Scopri i cofanetti, gli accessori e le forniture all’ingrosso TinCaviar.',
    image:'/images/prestige.webp',inquiry:'custom-caviar-tins',content:home(await render(Designer,{home:true}),assembly,await render(Series,{group:products}),await render(Series,{group:trade})),css:'designer home',motion:true,script:'stories'
  },
  {
    slug:'caviar-tins',name:'Lattine per caviale',title:'Lattine per caviale e cofanetti | TinCaviar',
    description:'Confronta le lattine per caviale in banda stagnata e alluminio per formato e tipo di chiusura. Scopri anche le personalizzazioni e i cofanetti regalo.',
    type:'collection',image:'/products/tc-formati.jpg',component:Collection,css:'collection viewer assortment',motion:true,
    items:families[0].items,script:'collection'
  },
  ...catalog.map((p,i)=>({
    slug:p.slug,name:p.name,type:'product',product:p,inquiry:p.slug,image:p.images[0],
    title:['Lattine vuote per caviale da 10 g a 1 kg | TinCaviar','Lattine per caviale personalizzate con il tuo logo | TinCaviar','Cofanetti per caviale con inserto e chiave di apertura | TinCaviar'][i],
    description:[
      'Scegli il formato da 10 g a 1 kg e verifica diametro, altezza e quantità per cartone. Scarica la tabella e richiedi campioni o informazioni sui materiali.',
      'Visualizza il tuo logo su una lattina color oro, argento o nero. Scegli il formato e il cofanetto e chiedi conferma delle finiture disponibili.',
      'Abbina un cofanetto alla lattina con il tuo marchio e alla chiave di apertura. Verifica le misure dell’inserto e richiedi campioni e quantità minime.'
    ][i],
    parent:'caviar-tins',content:detail(p,i,i===1?custom:viewers[i],i===1?assembly:''),css:'collection product feature '+(i===1?'designer options assembly':'viewer'),motion:true,script:'product'
  })),
  ...tradePages.map(p=>({...p,component:Trade,inquiry:p.slug,css:'brand feature trade',script:p.slug==='wholesale-caviar-tins'?'planner':null})),
  ...directories.map(p=>({...p,type:'collection',parent:p.slug==='machines-accessories'?'':'machines-accessories',component:Directory,css:'assortment'})),
  ...briefs.map(p=>({
    ...p,component:Brief,type:'product',product:{name:p.name,images:p.images},
    inquiry:p.slug,css:p.model?'brief viewer assortment':'brief assortment',motion:!!p.model,script:p.images.length?'brief':null,
    parent:families.find(group=>group.items.includes(p.slug)).slug,
    title:p.title+' | TinCaviar'
  })),
  {
    slug:'distribution',name:'Distribuzione',title:'Magazzini in Europa e negli Stati Uniti e spedizioni nel mondo | TinCaviar',
    description:'Scopri i formati a magazzino a Roma e New York, le spedizioni espresse e le possibilità di collaborazione per importare e distribuire i nostri prodotti.',
    image:'/images/warehouse.jpg',content:distributionPage,css:'brand feature network'
  },
  {
    slug:'about',name:'Chi siamo',title:'Chi siamo | TinCaviar',
    description:'Roberto Ugolini racconta come è nata TinCaviar, dall’esperienza italiana nel riconfezionamento del caviale alla collaborazione con i produttori di lattine in Cina.',
    type:'about',image:'/images/brochure-reflection.webp',content:about,css:'brand feature faq'
  },
  {
    slug:'contact',name:'Contattaci',title:'Contatti e preventivi per lattine personalizzate e forniture all’ingrosso | TinCaviar',
    description:'Contatta TinCaviar in Italia o a Shanghai per informazioni su lattine, macchinari e accessori. Chiedi un preventivo e verifica i tempi di consegna.',
    type:'contact',image:'/images/brochure-table.webp',content:contact,css:'brand faq'
  },
  {
    slug:'blog',name:'Guida all’acquisto',title:'Guida all’acquisto di packaging per caviale | TinCaviar',
    description:'Come aprire una lattina di caviale, calcolare il numero di cartoni e preparare la grafica per la confezione con il tuo marchio.',
    type:'collection',image:'/images/campaign/guide-formats.webp',items:guides.map(g=>g.slug),component:Journal,css:'journal dining',script:'dining'
  },
  ...guides.map(g=>({...g,parent:'blog',component:Journal,type:'article',css:'journal',inquiry:g.inquiry||g.related})),
].map(p=>({lang:'it',type:'page',...p}))

function render(component, props) {return renderToString(createSSRApp(component,props))}
for(const page of pages){
  if(page.product)page.tile=galleryTile(page.slug)
}
const bySlug = new Map(pages.map(p=>[p.slug,p]))
function get(slug) {
  if(!bySlug.has(slug)) throw new Error('Unresolved route '+slug)
  return bySlug.get(slug)
}
const escape = s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
async function page(item) {
  const relative = item.slug?'../'.repeat(item.slug.split('/').length):'./'
  const body = item.content || await render(item.component,{
    item,
    ...(item.component===Brief && {parent:get(item.parent),related:item.related.map(get)}),
    ...((item.component===Directory || item.component===Collection) && {group:item.items.map(get)}),
    ...(item.component===Journal && (item.type==='article'?{related:get(item.related)}:{articles:guides}))
  })
  const content = await render(Shell,{item,body})
  const html = `<!doctype html>
<html lang="${item.lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(item.title)}</title>
<meta name="description" content="${escape(item.description)}">
<meta name="theme-color" content="#070707">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="preload" href="/fonts/cormorant.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/dmsans.woff2" as="font" type="font/woff2" crossorigin>
${item.slug==='custom-caviar-tins'?'<link rel="preload" as="image" href="/images/tincaviar.webp">':''}
<link rel="stylesheet" href="/styles.css">
${(item.slug?'interior '+item.css:item.css).split(' ').map(s=>`<link rel="stylesheet" href="/styles/${s}.css">`).join('\n')}
${seoHead(item,pages)}
<script defer src="/site.js"></script>
${item.motion?'<script defer src="/'+(!item.slug||item.slug==='custom-caviar-tins'?'designer':'assembly')+'.js"></script>':''}
${item.script?`<script defer src="/${item.script}.js"></script>`:''}
</head>
<body>${content}</body></html>`
  return html.replaceAll(/(href|src|srcset)="\//g,'$1="'+relative).replaceAll(/<!--\[-->|<!--\]-->|<!---->/g,'')
}

const docs = await Promise.all(pages.map(page))
const valid = new Set(requests.map(p=>p.slug))
for(const html of docs) {
  if (html.match(/<h1[ >]/g)?.length!==1) throw Error('Each page must have one H1')
  for(const [,id] of html.matchAll(/data-quote="([^"]+)"/g)) if(!valid.has(id)) throw Error('Unknown product '+id)
}
await mkdir('dist',{recursive:true})
await writeAssets(pages)
await Promise.all(pages.map(async({slug},i)=>{
  const dir='dist/'+slug
  await mkdir(dir,{recursive:true})
  await writeFile(dir+'/index.html',docs[i])
}))
await writeSEO(pages)
// Dist is updated in place. Remove only generated pages, preserving any other files.
for(const slug of [
  'digital-portion-scale','tin-utensil-sterilizer','original-tin-opening-key'
]){
  if(bySlug.has(slug))continue
  await rm('dist/'+slug+'/index.html',{force:true})
  try {await rmdir('dist/'+slug)}
  catch(error) {if(!['ENOENT','ENOTEMPTY'].includes(error.code))throw error}
}
console.log('Updated '+pages.length+' pages in dist/')
