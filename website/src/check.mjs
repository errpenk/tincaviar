import {readFileSync,readdirSync,statSync} from 'node:fs'
import {strict as assert} from 'node:assert'
import {requests} from './content/requests.mjs'
import {sizes} from './content/formats.mjs'
import {storeVariants} from './storefront.mjs'
import {standard,briefs,galleryKeys,productPhotos,galleryTile,studio,withoutPhoto} from './content/catalog.mjs'
import {families,groups,directories,tinGroups,tinLinks,equipmentLinks} from './content/collections.mjs'
import {products,trade} from './content/sections.mjs'
import {proportions} from './scene/formats.js'
import {quoteDialog} from './quote.mjs'

const read = file=>readFileSync('dist/'+file,'utf8')
const files = readdirSync('dist',{recursive:true}).filter(p=>p.endsWith('index.html'))
const pages = new Map(files.map(file=>[file.slice(0,-10),read(file)]))
const titles = new Set(), descriptions = new Set(), urls = new Set()
const origin = new URL(process.env.SITE_URL || 'https://tincaviar.com/')
if (!origin.pathname.endsWith('/')) origin.pathname+='/'
const internal = new Set()
let initialBytes = 0

for (const [path,html] of pages) {
  assert.equal(html.match(/class="back-top" href="#top"/g)?.length,1,path)
  assert(!/[↗→\uFE0F]|©(?!\uFE0E)/u.test(html),'Use SVG arrows and text copyright marks on '+path)
  function one(regex){
    const hits = [...html.matchAll(regex)]
    assert.equal(hits.length,1,`/${path} expects a single ${regex}`)
    return hits[0][1]
  }
  one(/<h1\b[^>]*>/g)
  assert(html.includes('<html lang="it">') && html.includes('property="og:locale" content="it_IT"'),path)
  assert.doesNotMatch(html,/\p{Script=Han}/u,'Untranslated page '+path)
  const categoryLink=one(/class="catalog-link" href="([^"]+)"[^>]*>Lattine e cofanetti<\/a>/g)
  assert.equal(new URL(categoryLink,'http://preview/'+path).href,'http://preview/caviar-tins/',path)
  assert(html.includes('aria-controls="menu"') && html.includes('<dialog id="menu"'),path)
  const menu=one(/<dialog id="menu"[^>]*>([\s\S]*?)<\/dialog>/g)
  const headings=[...menu.matchAll(/<a class="menu-title" href="([^"]+)"[^>]*>([^<]+)<\/a>([\s\S]*?)<\/details>/g)]
  assert.deepEqual(headings.map(([,href,title])=>[title,new URL(href,'http://preview/'+path).href]),[
    ['Lattine e cofanetti','http://preview/caviar-tins/'],
    ['Macchinari e accessori','http://preview'+equipmentLinks[0].href],
    [trade.title,'http://preview/#'+trade.id]
  ],path)
  for(const [,href,title,submenu] of headings){
    assert(submenu.includes('<summary aria-label="Sottomenu '+title+'">'),path)
    assert.equal(submenu.match(/<a [^>]*href="([^"]+)"[^>]*>Tutti<\/a>/)?.[1],title==='Lattine e cofanetti'?href+'#all':href,title)
  }
  assert(menu.includes('custom-caviar-tins/"') && menu.includes('>Personalizza</a>') && !/3D\s*Personalizza/.test(html),path)
  titles.add(one(/<title>(.+?)<\/title>/g))
  descriptions.add(one(/<meta name="description" content="([^"]+)"/g))
  const url = one(/<link rel="canonical" href="([^"]+)"/g)
  assert.equal(url,new URL(path,origin).href)
  urls.add(url)
  const graph = JSON.parse(one(/<script type="application\/ld\+json">(.+?)<\/script>/g))['@graph']
  assert(graph.some(n=>n.url===url && n['@id']===url+'#webpage'),path)
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1])
  assert.equal(ids.length,new Set(ids).size,'Duplicate id on '+url)
  const body=one(/<main\b[^>]*>([\s\S]*?)<\/main>/g)
  const photos=[...body.matchAll(/<img\b[^>]*\ssrc="([^"]+)"/g)].map(([,src])=>new URL(src,url).href)
  assert.equal(photos.length,new Set(photos).size,'Repeated image on '+url)
  for(const [image] of html.matchAll(/<img\b[^>]*>/g)) assert(image.includes(' alt="'),image)
  for(const [,value] of html.matchAll(/\s(?:href|src|srcset)="([^"]+)"/g)) {
    if (/^(?:[a-z]+:|\/\/)/i.test(value)) continue
    const target = new URL(value,'http://preview/'+path)
    const file = target.pathname.slice(1)
    if(pages.has(file)){
      internal.add(file)
      if (target.hash) assert(pages.get(file).includes('id="'+target.hash.slice(1)+'"'),url+' → '+value)
    } else {
      const asset = statSync('dist/'+file)
      assert(asset.isFile(),value)
      if (!path && /\.(css|js)$/.test(file)) initialBytes+=asset.size
    }
  }
}
assert.equal(titles.size,pages.size,'Repeated title')
assert.equal(descriptions.size,pages.size,'Repeated meta description')
assert.deepEqual(internal,new Set(pages.keys()),'Unlinked page')
const sitemap = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
assert.equal(sitemap.length,pages.size)
assert.deepEqual(new Set(sitemap),urls)
assert(read('robots.txt').includes('Sitemap: '+new URL('sitemap.xml',origin)))
assert.deepEqual(storeVariants.map(v=>v.size),standard.sizes)
assert.equal(new Set(storeVariants.map(v=>v.storeId)).size,standard.sizes.length)
for(const {size,storeId,unitsPerCarton,estimateCents} of storeVariants){
  const radio=pages.get('empty-caviar-tins/').match(/<input [^>]+data-variant="[^"]+"[^>]*>/g).find(tag=>tag.includes('value="'+size+'"'))
  const option=pages.get('wholesale-caviar-tins/').match(/<option [^>]+data-variant="[^"]+"[^>]*>/g).find(tag=>tag.includes('value="'+size+'"'))
  for(const tag of [radio,option]){
    assert(tag?.includes('data-variant="'+storeId+'"'),size)
    assert(tag.includes('data-cents="'+estimateCents+'"'),size)
  }
  assert(radio.includes('data-count="'+unitsPerCarton+'"'),size)
  assert(option.includes('data-pack="'+unitsPerCarton+'"'),size)
}
assert(sizes.every(([,n])=>Number.isSafeInteger(n) && n>0))
const rows = read('downloads/tincaviar-formats.csv').trim().split(/\r?\n/).slice(1)
assert.deepEqual(rows,sizes.map(([size,n])=>size+','+n+',1'))
assert.equal(Object.fromEntries(sizes)['10 g'],500)
assert(![...pages.values()].some(html=>/1\.?000 (?:set|lattine) per cartone|quantità da confermare per 10 g/.test(html)))
for (const size of ['125 g','200 g']) {
  assert(!standard.sizes.includes(size),'Request-only size in stock table')
  for(const path of ['empty-caviar-tins/','caviar-tins/']) {
    assert(pages.get(path).includes('data-quote="special-caviar-tins" data-size="'+size+'"'),path)
  }
}
assert(!pages.has('zh/'))
for (const [path,html] of pages) {
  assert(!html.includes('class="label"'),path)
  assert(!html.includes('href="/zh/'),path)
}
// The preview should grow across all eight stock sizes, including the
// smaller formats which share a measured diameter in the brochure.
const models=standard.sizes.map(proportions)
for(const [i,shape] of models.entries()){
  assert(shape.coverage>0 && shape.coverage<=1)
  if(i)assert(shape.coverage>models[i-1].coverage && shape.diameter>models[i-1].diameter)
}
const heights=models.map(s=>s.diameter*s.aspect)
assert(Math.max(...heights)/Math.min(...heights)<1.15)
// The gift box appears in two collections but has one canonical page.
const range=new Set(families.flatMap(f=>f.items))
const equipment=groups.flatMap(g=>g.items)
const tins=tinGroups.flatMap(g=>g.items)
assert.equal(tins.length,new Set(tins).size)
assert.deepEqual(new Set(tins),new Set(families[0].items))
assert.equal(equipment.length,new Set(equipment).size)
const catalogPage=pages.get('caviar-tins/')
assert(catalogPage.includes('<header id="all" class="range-header">'))
assert.match(catalogPage,/<a data-filter="all" href="[^"]+#all" aria-current="page">Tutti<\/a>/)
const chart=catalogPage.match(/<dialog id="format-chart"[\s\S]*?(<table class="size-table"[\s\S]*?<\/table>)/)?.[1]
assert(chart&&pages.get('empty-caviar-tins/').includes(chart),'Collection and product dimensions must agree')
for(const category of tinGroups){
  assert.equal(catalogPage.split('data-category="'+category.id+'"').length-1,category.items.length,category.name)
}
for(const [slug,links] of [['caviar-tins',tinLinks],['machines-accessories',equipmentLinks]]){
  const html=pages.get(slug+'/')
  const drawer=html.split('data-catalog="'+slug+'"')[1].split('</details>')[0]
  const filters=html.split('class="range-bar"')[1].split('</nav>')[0]
  for(const scope of [drawer,filters]){
    const destinations=[...scope.matchAll(/<a [^>]*href="\.\.([^"]+)"[^>]*>([^<]+)<\/a>/g)].map(([,href,name])=>[href,name])
    assert.deepEqual(destinations,links.filter(row=>scope===drawer||!row.dialog).map(row=>[row.href,row.name]),slug)
    if(scope===filters)for(const row of links.filter(row=>row.dialog)){
      assert(scope.includes('aria-controls="'+row.dialog+'">'+row.name+'</button>'),slug)
    }
  }
}
assert.equal(equipment.length,15)
assert(groups.every(g=>g.items.length>0),'Empty accessory category')
assert.deepEqual(groups.find(g=>g.slug==='cold-chain-packaging').items,['insulated-cooler-box','refrigerated-workstation','cooling-packs'])
assert.deepEqual(groups.find(g=>g.slug==='caviar-packaging-machines').items,['vacuum-sealer-for-caviar-tins','caviar-repacking-equipment','digital-scale','tin-tool-sterilizer'])
assert.deepEqual(new Set(directories[0].items),new Set(equipment))
assert.equal(directories[0].items.length,equipment.length)
const shortcuts=pages.get('machines-accessories/').match(/<nav class="equipment-picks".+?<\/nav>/s)?.[0]
for(const slug of ['ot-caviar-tin-opener','vacuum-sealer-for-caviar-tins','caviar-repacking-equipment']){
  assert(shortcuts?.includes('href="../'+slug+'/"'),slug)
}
assert.equal(range.size,31)
assert.deepEqual(range,new Set(Object.keys(galleryKeys)))
assert.equal(new Set(Object.values(galleryKeys)).size,range.size)
const unavailable=new Set(['roe','cooler','ot-key','sealer','station','scale','sterilizer','cold-table','ice-packs'])
assert.deepEqual(new Set([...withoutPhoto].map(s=>galleryKeys[s])),unavailable)
const studioFiles=new Set(readdirSync('dist/images/studio'))
const search=read('search.js')
const seenMedia=new Set()
for(const slug of range){
  const html=pages.get(slug+'/')
  assert(html && html.includes('data-quote="'+slug+'"'),slug)
  const graph=JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])['@graph']
  const schema=graph.find(entry=>entry['@type']==='Product')
  const shots=productPhotos(slug)
  const key=galleryKeys[slug],tile=galleryTile(slug)
  if(equipment.includes(slug)){
    const listing=pages.get('machines-accessories/')
    assert(listing.includes('data-quote="'+slug+'"') && listing.includes('href="../'+slug+'/"'),slug)
    assert(requests.some(p=>p.slug===slug)&&search.includes(slug+'/'),slug)
    assert(!schema.offers && !html.includes('data-shop') && !html.includes('data-variant='),slug)
    assert(html.includes('Richiedi un preventivo')&&(slug==='caviar-gift-boxes'?html.includes('Ti confermeremo')&&html.includes('disponibilità'):html.includes('Disponibilità da confermare')),slug)
  }
  if(unavailable.has(key)){
    assert(!shots.length && !tile && !schema.image && !html.includes('og:image'),slug)
    assert(html.includes('class="stills no-photo">Immagine non disponibile') && !html.includes('class="enlarged"'),slug)
    const listing=pages.get(equipment.includes(slug)?'machines-accessories/':'caviar-tins/')
    assert(listing.includes('href="../'+slug+'/"><div class="still no-photo">Immagine non disponibile'),slug)
    for(const view of ['','-detail','-tile']){
      const retired=studio(key,view)
      assert(!studioFiles.has(retired.split('/').pop()),retired)
      assert(!html.includes(retired) && !search.includes(retired.slice(1)),retired)
    }
  }else{
    assert.equal(shots.length,2,slug)
    assert(tile && (equipment.includes(slug)?pages.get('machines-accessories/'):pages.get('caviar-tins/')).includes(tile),slug)
    for(const image of [tile,...shots]){
      assert(!seenMedia.has(image),image)
      seenMedia.add(image)
    }
  }
  for(const shot of shots){
    assert(html.includes(shot+'"') && schema.image.some(url=>url.endsWith(shot)),slug+' '+shot)
  }
  if(briefs.some(p=>p.slug===slug)){
    assert(/Disponibilità da (confermare|verificare per formato)/.test(html) && html.includes('Prezzo su richiesta'),slug)
    assert(!schema.offers && !html.includes('data-shop') && !html.includes('data-variant='),slug)
  }
}
assert.equal(seenMedia.size,(range.size-unavailable.size)*3)
const covers=directories.filter(p=>p.image).map(p=>p.image)
assert.equal(new Set(covers).size,covers.length)
for(const directory of directories){
  const html=pages.get(directory.slug+'/')
  if(directory.image)assert(html.includes(directory.image) && directory.image.includes('/campaign/'),directory.slug)
  else assert(directory.items.every(s=>withoutPhoto.has(s))&&!html.includes('og:image')&&!html.includes('undefined'),directory.slug)
  assert.equal((html.match(/class="still no-photo"/g)||[]).length,directory.items.filter(s=>unavailable.has(galleryKeys[s])).length)
}
for(const finish of ['silver','black']){
  for(const angle of ['','-detail'])assert(statSync('dist'+studio('vacuum-'+finish,angle)).size>0)
}
const home=pages.get('')
for(const [slug,query] of [['caviar-gift-boxes','gift=1'],['tinplate-caviar-tins','material=tinplate'],['aluminium-caviar-tins','material=aluminium']]){
  assert(pages.get(slug+'/').includes('custom-caviar-tins/?'+query),slug)
}
for(const name of ['tincaviar','gift-preview','aluminium-preview','packing-study','cutaway']){
  assert(statSync('dist/images/'+name+'.webp').size>0,name)
}
assert(home.includes('campaign/tools-banner.webp') && home.includes('01</span><i></i>04'))
assert(!home.includes('sealing-studio.webp') && home.includes('Immagine non disponibile'))
assert(home.includes('class="bare play-toggle"'))
for(const page of [home,pages.get('contact/')]){
  const faq=page.match(/<section [^>]*id="faq">([\s\S]*?)<\/section>/)?.[1]
  assert(faq && !page.includes('cutaway-stage'))
  assert.match(faq,/class="faq-head">[\s\S]*Leggi la guida all’acquisto<\/a>\s*<figure id="anatomy"[\s\S]*<\/figure>\s*<\/div>\s*<div class="questions">/)
  const model=faq.match(/<figure id="anatomy"[\s\S]*?<\/figure>/)[0]
  assert.doesNotMatch(model,/cutaway-steps|<button|<figcaption|<progress/)
  assert.equal((model.match(/class="cutaway-label"/g)||[]).length,3)
  assert(faq.includes('Posso scegliere il colore della lattina'))
  assert(faq.includes('10 g')&&faq.includes('500 lattine')&&faq.includes('ot-caviar-tin-opener/')&&faq.includes('vacuum-sealer-for-caviar-tins/'))
}
const quote=read('quote.js')
for(const file of readdirSync('dist',{recursive:true}).filter(path=>/\.(?:js|css|csv)$/.test(path))){
  assert.doesNotMatch(read(file),/\p{Script=Han}/u,'Untranslated asset '+file)
}
const markup=[...pages.values()].join('')
assert(search.includes('Contenitore isotermico') && quote.includes('insulated-cooler-box'))
for(const slug of equipment){
  assert(quote.includes(slug),slug)
  if(withoutPhoto.has(slug)){
    assert(!pages.get(slug+'/').includes('data-model='),slug)
    assert(pages.get('blog/repacking-training/').includes(slug+'/'),slug)
  }
}
for(const path of [
  'caviar-sealing-moulds','original-tin-bands','sealing-gaskets','gift-box-inserts','reusable-ice-packs','caviar-tin-lids',
  'digital-portion-scale','tin-utensil-sterilizer','original-tin-opening-key'
]){
  assert(!pages.has(path+'/') && !markup.includes(path) && !search.includes(path) && !quote.includes(path),path)
}
for(const key of ['mould','ice-packs','bands','lids','gaskets','inserts','sealer','station','scale','sterilizer','ot-key','cold-table']){
  for(const view of ['','-detail','-tile'])assert(!studioFiles.has(key+view+'.webp'),key)
}
assert(home.includes('Spazzolatura del fianco') && home.includes('Colore'))
assert(pages.get('caviar-tin-opener/').includes('data-model="opener"'))
assert.equal((home.match(/class="chapter"/g)||[]).length,products.items.length+trade.items.length)
for(const page of [home,pages.get('blog/')]){
  const covers=new Set([...page.matchAll(/images\/dining-[a-z]+\.webp/g)].map(match=>match[0]))
  assert.equal(covers.size,7)
  for(const name of covers)assert(statSync('dist/'+name).size>0)
}
assert(pages.get('blog/').includes('src="../dining.js"'))
assert(!/DateTimeFormat|timeZone/.test(read('network.js')))
for(const name of ['prestige','campaign/gift-banner','campaign/tools-banner']){
  assert(home.includes('srcset="./images/'+name+'-portrait.webp"') && home.includes('src="./images/'+name+'.webp"'),name)
}
assert(home.includes('href="#collection"') && home.includes('href="#designer"'))
for(const section of [products,trade]){
  for(const entry of section.items){
    assert(pages.has(entry.slug+'/'),'Missing section page '+entry.slug)
    assert(home.includes('id="'+entry.id+'" class="chapter"'),entry.id)
    assert(home.includes('href="#'+entry.id+'"'),entry.id)
  }
}
assert(!/class="(?:stops|design-tag|compare-label)"/.test(home))
assert(home.includes('id="network"') && home.includes('href="#network"'))
assert(home.includes('src="./stories.js"') && home.includes('Stampa poco definita'))
for(const page of [home,pages.get('distribution/')]){
  assert.equal(page.match(/class="network"/g)?.length,1)
  assert.equal(page.match(/class="location[ "]/g)?.length,3)
}
assert(statSync('dist/styles/network.css').size>0)
const review=quoteDialog(requests)
assert(!/class="tq-send|mailto:/.test(review))
assert(review.includes('Chiudi l’anteprima'))
assert(!/class="(?:pack-jump|hero-controls|benefits|quote-strip)"/.test(home))
for(const slug of ['empty-caviar-tins/','caviar-gift-boxes/','custom-caviar-tins/']){
  const page=pages.get(slug)
  assert(page.includes('id="gallery"') && page.includes('class="film"'),slug)
  const shots=[...page.matchAll(/<figure class="shot[^"]*">\s*<img [^>]*src="\.\.([^"]+)" alt="([^"]+)"/g)]
  assert.equal(shots.length,({'empty-caviar-tins/':7,'custom-caviar-tins/':6,'caviar-gift-boxes/':4})[slug],slug)
  for(const [,source,label] of shots){
    assert(label.startsWith(source.startsWith('/products/')?'Foto TinCaviar':source.startsWith('/images/brochure-')?'Foto dal catalogo':'Rendering 3D'),source)
  }
  assert(page.includes('data-enlarge') && page.includes('data-magnify'),slug)
  if(slug!=='custom-caviar-tins/')assert(page.includes('data-viewer'),slug)
  if(slug!=='caviar-gift-boxes/')assert.equal((page.match(/data-measure="/g)||[]).length,standard.sizes.length)
}
assert(pages.get('custom-caviar-tins/').includes('id="assembly"'))
assert(home.includes('id="faq"') && home.includes('id="dining"'))
assert(home.includes('class="compare-turn"') && home.includes('class="wipe"'))
assert(home.includes('Fine Caviar') && home.includes('class="loupe"') && home.includes('Ruota entrambe le lattine di 360°'))
assert(home.match(/href="https:\/\/tincaviar\.com\/blogs\/news\//g)?.length>=7)
for(const sheet of ['assembly','dining','network','faq'])assert(statSync('dist/styles/'+sheet+'.css').size>0)
assert.equal(home.match(/id="assembly"/g)?.length,1)
for(const path of ['', 'caviar-tins/', 'vacuum-caviar-tins/', 'printed-caviar-tins/', 'caviar-tin-opener/', ...['empty-caviar-tins/', 'custom-caviar-tins/', 'caviar-gift-boxes/']]){
  const page=pages.get(path)
  if(path)assert(page.includes('id="showroom"'),path)
  const custom=!path || path==='custom-caviar-tins/'
  assert(page.includes('src="'+(path?'../':'./')+(custom?'designer':'assembly')+'.js"'))
  if(custom){
    for(const metal of ['Aluminium','Tinplate'])assert(page.includes('data-design-option="material" value="'+metal+'"'))
    assert(page.includes('id="designer"')&&page.includes('type="file"')&&page.includes('data-design-option="gift"'))
    for(const size of standard.sizes)assert(page.includes('value="'+size+'"'))
  }
  assert(!/src="[^"]*packing\.js"/.test(page),'Keep WebGL out of the initial page load')
}
for(const asset of ['artwork.js','dining.js','styles/menu.css','styles/options.css','compare.js','styles/compare.css','images/compare-brand.webp','images/compare-plain.webp']){
  assert(statSync('dist/'+asset).size>0,asset)
}
const campaigns=readdirSync('dist/images/campaign').filter(name=>name.endsWith('.webp'))
for(const name of campaigns)assert(markup.includes('/images/campaign/'+name+'"'),'Unused render '+name)
// Different filenames should not hide copies of the same catalogue or campaign still.
const filesBySize=new Map()
for(const image of [...seenMedia,...campaigns.map(name=>'/images/campaign/'+name)]){
  const size=statSync('dist'+image).size
  const peers=filesBySize.get(size)??[]
  for(const other of peers){
    assert(!readFileSync('dist'+other).equals(readFileSync('dist'+image)),image+' duplicates '+other)
  }
  peers.push(image)
  filesBySize.set(size,peers)
}
for(const file of readdirSync('dist/images').filter(f=>/^(?:store|brochure)-/.test(f))){
  assert(markup.includes('/images/'+file+'"'), 'Image is missing from the site: '+file)
}
assert(!readdirSync('dist',{recursive:true}).some(f=>/\.eml$|(^|\/)\.env/.test(f)))
assert(!home.includes('src="./artwork.js"'),'Keep file reading code deferred until upload')
assert(statSync('dist/packing.js').size>0 && statSync('dist/images/tincaviar-pdf26.png').size>0)
assert(initialBytes>0 && initialBytes<32000,'Home CSS + JS grew to '+initialBytes+' bytes')
console.log(pages.size+' pages checked, '+sizes.length+' stock sizes, '+initialBytes+' bytes home CSS + JS')
