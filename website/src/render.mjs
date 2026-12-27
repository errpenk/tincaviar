import {createSSRApp} from 'vue'
import {renderToString} from 'vue/server-renderer'
import {mkdir, rm, rmdir, writeFile} from 'node:fs/promises'
import Designer from './components/Designer.vue'
import Assembly from './components/Assembly.vue'
import Shell from './components/Shell.vue'
import Series from './components/Series.vue'
import {products,trade} from './content/sections.mjs'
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
import {pages,bySlug,get} from './content/site.mjs'
import {requests} from './content/requests.mjs'

const assembly=await render(Assembly,{})
function render(component, props) {return renderToString(createSSRApp(component,props))}

// Vue, CSS and client scripts belong to this static storefront only.
async function view(item){
  const {slug,type,product}=item
  if(slug==='')return {
    body:home(await render(Designer,{home:true}),assembly,await render(Series,{group:products}),await render(Series,{group:trade})),
    css:'designer home',motion:true,script:'stories'
  }
  if(slug==='blog')return {body:await render(Journal,{item,articles:item.items.map(get)}),css:'journal dining',script:'dining'}
  if(type==='article')return {body:await render(Journal,{item,related:get(item.related)}),css:'journal'}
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
    if(item.featured){
      const custom=product.key==='custom'
      const preview=custom?await render(Designer,{}):await render(Viewer,{kind:product.key,photo:item.tile,gallery:false})
      return {
        body:detail(product,preview,custom?assembly:''),css:'collection product feature '+(custom?'designer options assembly':'viewer'),
        motion:true,script:'product'
      }
    }
    return {
      body:await render(Brief,{item,parent:get(item.parent),related:item.related.map(get)}),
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
${(item.slug?'interior '+css:css).split(' ').map(s=>`<link rel="stylesheet" href="/styles/${s}.css">`).join('\n')}
${seoHead(item,pages)}
<script defer src="/site.js"></script>
${motion?'<script defer src="/'+(!item.slug||item.slug==='custom-caviar-tins'?'designer':'assembly')+'.js"></script>':''}
${script?`<script defer src="/${script}.js"></script>`:''}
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
