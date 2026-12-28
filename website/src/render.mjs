import {createSSRApp} from 'vue'
import {renderToString} from 'vue/server-renderer'
import {mkdir, rm, rmdir, writeFile} from 'node:fs/promises'
import Designer from './components/Designer.vue'
import Assembly from './components/Assembly.vue'
import Shell from './components/Shell.vue'
import Series from './components/Series.vue'
import {products,trade} from './content/sections.mjs'
import Pairings from './components/Pairings.vue'
import Brief from './components/Brief.vue'
import RenderNote from './components/RenderNote.vue'
import Collection from './components/Collection.vue'
import ProductViewer from './components/ProductViewer.vue'
import Trade from './components/Trade.vue'
import Directory from './components/Directory.vue'
import {captionTone} from './caption.mjs'
import Journal from './components/Journal.vue'
import {seoHead, writeSEO} from './seo.mjs'
import {writeAssets} from './assets.mjs'
import {prints,printPath} from './scene/imprint.js'
import {home} from './home.mjs'
import {detail,distributionPage,about,contact} from './pages.mjs'
import {pages,bySlug,get} from './content/site.mjs'
import {requests} from './content/requests.mjs'

const cases=Object.keys(prints).filter(k=>prints[k].some(row=>row.some(s=>s[0]==='case'))).map(printPath)
const assembly=await render(Assembly,{})
function render(component, props) {return renderToString(createSSRApp(component,props))}

// Vue, CSS and client scripts belong to this static storefront only.
async function view(item){
  const {slug,type,product}=item
  if(slug==='')return {
    body:home(await render(Designer,{home:true}),await render(Assembly,{home:true}),await render(Series,{group:products}),await render(Series,{group:trade})),
    css:'designer home',motion:true,script:'stories'
  }
  if(slug==='blog')return {body:await render(Journal,{item,articles:item.items.map(get)}),css:'journal dining',script:'dining'}
  if(type==='article'){
    const [coverTone,detailTone]=await Promise.all([item.image,item.relatedPhoto].map(captionTone))
    return {body:await render(Journal,{item,related:get(item.related),coverTone,detailTone}),css:'journal'}
  }
  if(type==='collection'){
    const collection=slug==='caviar-tins'
    return {
      body:await render(collection?Collection:Directory,{item,group:item.items.map(get)}),
      css:collection?'collection viewer assortment':'assortment',motion:collection,script:collection?'collection':null
    }
  }
  if(type==='service')return {
    body:await render(Trade,{item}),css:'brand feature trade',script:slug==='wholesale-caviar-tins'?'planner':null
  }
  if(type==='product'){
    const pairings=await render(Pairings,{item,related:product.related.map(get)})
    const live=item.featured||item.model?await render(ProductViewer,{item}):''
    if(item.featured){
      const custom=product.key==='custom'
      const designer=custom?await render(Designer,{}):''
      return {
        body:detail(product,designer,custom?assembly:'',live,await render(RenderNote,{product}))+pairings,css:'collection product feature assortment '+(custom?'designer options assembly viewer':'viewer'),
        motion:true,script:'product'
      }
    }
    return {
      body:await render(Brief,{item,parent:get(item.parent)})+live+pairings,
      css:item.model?'brief viewer assortment':'brief assortment',motion:!!item.model,script:item.images.length?'brief':null
    }
  }
  if(slug==='distribution')return {body:distributionPage,css:'brand feature network'}
  if(slug==='about')return {body:about,css:'brand feature faq'}
  if(slug==='contact')return {body:contact,css:'brand faq'}
  throw Error('Missing template for '+slug)
}
const escape = s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
async function page(item) {
  const relative = item.slug?'../'.repeat(item.slug.split('/').length):'./'
  const {body,css,motion,script}=await view(item)
  const content = await render(Shell,{item,body})
  const branded=body.includes('id="designer"')||body.includes('data-mesh="gift"')||cases.some(path=>body.includes(path))
  const html = `<!doctype html>
<html lang="${item.lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(item.title)}</title>
<meta name="description" content="${escape(item.description)}">
<meta name="theme-color" content="#070707">
<link rel="home" href="/">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="preload" href="/fonts/cormorant.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/dmsans.woff2" as="font" type="font/woff2" crossorigin>
${item.slug==='custom-caviar-tins'?'<link rel="preload" as="image" href="/images/tincaviar.webp">':''}
<link rel="stylesheet" href="/styles.css">
${(item.slug?'interior '+css:css).split(' ').map(s=>`<link rel="stylesheet" href="/styles/${s}.css">`).join('\n')}
${seoHead(item,pages)}
<script defer src="/site.js"></script>
${css.includes('assortment')?'<script defer src="/assortment.js"></script>':''}
${motion?'<script defer src="/'+(!item.slug||item.slug==='custom-caviar-tins'?'designer':'assembly')+'.js"></script>':''}
${script?`<script defer src="/${script}.js"></script>`:''}
</head>
<body${branded?' data-print':''}>${content}</body></html>`
  return html.replaceAll(/(href|src|srcset|data-cover)="\//g,'$1="'+relative).replaceAll(/<!--\[-->|<!--\]-->|<!---->/g,'')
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
