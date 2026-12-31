import sharp from 'sharp'
import {prints,printPath} from './scene/imprint.js'
import surfaces from './scene/surfaces.json' with {type:'json'}
import {readFileSync,readdirSync,statSync} from 'node:fs'
import {strict as assert} from 'node:assert'
import {requests} from './content/requests.mjs'
import {sizes,specialFormats,defaultStockSize} from './content/formats.mjs'
import {defaults,choices} from './workshop/options.js'
import {storeVariants,newsletterAction} from './storefront.mjs'
import {standard,featured,briefs,galleryKeys,productPhotos,galleryTile,studio,withoutPhoto} from './content/catalog.mjs'
import {families,groups,directories,tinGroups,tinLinks,equipmentLinks} from './content/collections.mjs'
import {products,trade} from './content/sections.mjs'
import {news} from './content/resources.mjs'
import {siteURL} from './config.mjs'
import {dimensions} from './content/dimensions.js'
import {proportions,closedDiameter,closedHeight} from './scene/formats.js'
import {quoteDialog,quoteContactFields} from './quote.mjs'
import slides from './content/campaign.json' with {type:'json'}

const read = file=>readFileSync('dist/'+file,'utf8')
const files = readdirSync('dist',{recursive:true}).filter(p=>p.endsWith('index.html'))
const pages = new Map(files.map(file=>[file.slice(0,-10),read(file)]))
const titles = new Set(), descriptions = new Set(), urls = new Set()
const origin = new URL(siteURL)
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
  const isProduct=Object.hasOwn(galleryKeys,path.slice(0,-1))
  assert.equal((html.match(/class="render-note"/g)||[]).length,isProduct?1:0,path)
  assert.doesNotMatch(html,/Immagini di copertina realizzate in 3D/i,path)
  if(!isProduct)assert.doesNotMatch(html,/rendering 3D/i,path)
  assert.doesNotMatch(html,/\p{Script=Han}/u,'Untranslated page '+path)
  const categoryLink=one(/class="catalog-link" href="([^"]+)"[^>]*>Lattine e cofanetti<\/a>/g)
  assert.equal(new URL(categoryLink,'http://preview/'+path).href,'http://preview/caviar-tins/',path)
  assert(html.includes('data-work="bag"')&&html.includes('id="bag-count"'),path)
  assert(html.includes('aria-controls="menu"') && html.includes('<dialog id="menu"'),path)
  const menu=one(/<dialog id="menu"[^>]*>([\s\S]*?)<\/dialog>/g)
  const direct=menu.replace(/<details\b[\s\S]*?<\/details>/g,'')
  if(['about/','contact/','custom-caviar-tins/','blog/'].includes(path)){
    const active=direct.match(/<a href="([^"]+)"[^>]* aria-current="page"/)
    assert(active && new URL(active[1],'http://preview/'+path).pathname==='/'+path,path)
  }else if(path.startsWith('blog/')){
    assert.match(direct,/<a href="[^"]*\/blog\/"[^>]* aria-current="location"/)
  }
  const headings=[...menu.matchAll(/<summary class="menu-title" data-href="([^"]+)"[^>]*>([^<]+)<i>[\s\S]*?<\/summary>([\s\S]*?)<\/details>/g)]
  assert.deepEqual(headings.map(([,href,title])=>[title,new URL(href,'http://preview/'+path).href]),[
    ['Lattine e cofanetti','http://preview/caviar-tins/'],
    ['Macchinari e accessori','http://preview'+equipmentLinks[0].href],
    [trade.title,'http://preview/#'+trade.id]
  ],path)
  for(const [,href,title,submenu] of headings){
    assert.equal(submenu.match(/^<div><a [^>]*href="([^"]+)"[^>]*>Tutti<\/a>/)?.[1],title==='Lattine e cofanetti'?href+'#all':href,title)
  }
  assert(menu.includes('custom-caviar-tins/"') && menu.includes('>Personalizza</a>') && !/3D\s*Personalizza/.test(html),path)
  const footer=one(/<footer class="footer">([\s\S]*?)<\/footer>/g)
  assert(footer.indexOf('class="foot-contact"')<footer.indexOf('class="foot-group"'),path)
  assert.equal(footer.match(/<details class="foot-group">/g)?.length,4,path)
  assert(footer.includes('Richiedi un preventivo') && footer.includes('action="'+newsletterAction+'"'),path)
  assert.match(footer,/<input type="email" name="contact\[email\]"[^>]+required/)
  titles.add(one(/<title>(.+?)<\/title>/g))
  descriptions.add(one(/<meta name="description" content="([^"]+)"/g))
  const url = one(/<link rel="canonical" href="([^"]+)"/g)
  assert.equal(url,new URL(path,origin).href)
  const homeURL = one(/<link rel="home" href="([^"]+)"/g)
  assert.equal(new URL(homeURL,url).href,origin.href)
  urls.add(url)
  const graph = JSON.parse(one(/<script type="application\/ld\+json">(.+?)<\/script>/g))['@graph']
  assert(graph.some(n=>n.url===url && n['@id']===url+'#webpage'),path)
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1])
  assert.equal(ids.length,new Set(ids).size,'Duplicate id on '+url)
  const body=one(/<main\b[^>]*>([\s\S]*?)<\/main>/g)
  const photos=[...body.matchAll(/<img\b[^>]*\ssrc="([^"]+)"/g)].map(([,src])=>new URL(src,url).href)
  assert.equal(photos.length,new Set(photos).size,'Repeated image on '+url)
  for(const [image] of html.matchAll(/<img\b[^>]*>/g)) assert(image.includes(' alt="'),image)
  // Every overview, category and recommendation pairs the same product's two views.
  for(const [image] of html.matchAll(/<img class="alternate"[^>]*>/g)){
    const still=image.match(/data-src="([^"]+)-detail\.webp"/)?.[1]
    assert(still && image.includes('data-hover-src="'+still+'-hover.webp"'),path+' '+image)
  }
  // Browsers can drag either the full animation strip or its enclosing link.
  for(const [card] of html.matchAll(/<a\b[^>]*>[\s\S]*?<\/a>/g)){
    if(!card.includes('data-hover-src='))continue
    for(const [tag] of card.matchAll(/<(?:a|img)\b[^>]*>/g))assert(tag.includes('draggable="false"'),path+' '+tag)
  }
  for(const [,value] of html.matchAll(/\s(?:href|src|srcset|data-src|data-hover-src|data-cover)="([^"]+)"/g)) {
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
assert.equal(defaultStockSize,'30 g')
assert(standard.sizes.includes(defaultStockSize))
for(const {size,storeId,unitsPerCarton,estimateCents} of storeVariants){
  const radio=pages.get('empty-caviar-tins/').match(/<input [^>]+data-variant="[^"]+"[^>]*>/g).find(tag=>tag.includes('value="'+size+'"'))
  const option=pages.get('wholesale-caviar-tins/').match(/<option [^>]+data-variant="[^"]+"[^>]*>/g).find(tag=>tag.includes('value="'+size+'"'))
  for(const tag of [radio,option]){
    assert(tag?.includes('data-variant="'+storeId+'"'),size)
    assert(tag.includes('data-cents="'+estimateCents+'"'),size)
  }
  assert(radio.includes('data-count="'+unitsPerCarton+'"'),size)
  assert(option.includes('data-pack="'+unitsPerCarton+'"'),size)
  assert.equal(radio.includes(' checked'),size===defaultStockSize,size)
  assert.equal(option.includes(' selected'),size===defaultStockSize,size)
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
// A change of fill weight need not change the outside diameter.
for(const [size,d,h] of dimensions){
  const shape=proportions(size)
  assert(shape.coverage>0 && shape.coverage<=1)
  assert(Math.abs(shape.diameter*63.7-d)<1e-8,size)
  assert(Math.abs(shape.aspect*closedHeight/closedDiameter*d-h)<1e-8,size)
}
// The gift box appears in two collections but has one canonical page.
const range=new Set(families.flatMap(f=>f.items))
const equipment=groups.flatMap(g=>g.items)
const tins=tinGroups.flatMap(g=>g.items)
assert.equal(tins.length,new Set(tins).size)
assert.deepEqual(new Set(tins),new Set(families[0].items))
assert.equal(equipment.length,new Set(equipment).size)
const catalogPage=pages.get('caviar-tins/')
const rangeLinks=catalogPage.match(/<nav class="range-links"[^>]*>([\s\S]*?)<\/nav>/)?.[1]||''
assert.deepEqual([...rangeLinks.matchAll(/<img loading="lazy" src="\.\.\/images\/([^"]+)"/g)].map(m=>m[1]),
  ['tin-in-hand.webp','empty-lid.webp','warehouse.jpg'])
assert(pages.get('empty-caviar-tins/').includes('/images/brochure-liner.webp'))
assert(catalogPage.includes('<header id="all" class="range-header">'))
assert.match(catalogPage,/<a data-filter="all" href="[^"]+#all" aria-current="page">Tutti<\/a>/)
for(const row of [...tinLinks.filter(row=>row.id),...directories]){
  const page=row.id?catalogPage:pages.get(row.slug+'/')
  const header=page.match(/<header [^>]*class="range-header">(.*?)<\/header>/s)?.[1]
  assert.equal(row.summary.length,2,row.name)
  assert(row.summary.every(line=>line.trim() && line.length<=42),row.name)
  assert(header.includes(row.summary.join('<br>')),row.name)
  if(row.id)assert(header.includes('data-series="'+row.id+'"'),row.id)
}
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
const unavailable=new Set()
assert.deepEqual(new Set([...withoutPhoto].map(s=>galleryKeys[s])),unavailable)
// Validate print coverage against the published assets. Every animated lid
// needs a projection at each camera position, including the final closed box.
for(const [key,frames] of Object.entries(prints)){
  assert(statSync('dist'+printPath(key)).size>0,key)
  assert.equal(frames.length,key.endsWith('-hover')?24:1,key)
  for(const frame of frames){
    for(const [kind,...xy] of frame){
      assert(['metal','case','royal','tin','label','mask'].includes(kind),key)
      assert(xy.length===8 && xy.every(n=>n>=0&&n<=1),key)
    }
  }
}
for(const key of Object.keys(surfaces)){
  assert(prints['studio/'+key] && prints['studio/'+key+'-detail'],key)
  if(prints['studio/'+key+'-tile'])assert(prints['studio/'+key+'-hover'],key)
}
assert.equal(surfaces.aluminium.length,2)
for(const suffix of ['','-detail','-tile','-hover']){
  for(const frame of prints['studio/aluminium'+suffix])assert.equal(frame.length,2,'Both aluminium lids can carry artwork')
}
const giftTurn=prints['studio/gift-hover']
const hasCasePrint=frame=>frame.some(([type])=>type==='case')
for(const key of ['gift-preview','products/tc-cofanetto','studio/gift','studio/gift-detail','studio/gift-tile']){
  assert(!hasCasePrint(prints[key][0]),key+' must leave the velvet lining blank')
  assert(prints[key][0].some(([type])=>type==='royal'),key+' must retain the tin label')
}
assert(!hasCasePrint(giftTurn[0]) && hasCasePrint(giftTurn.at(-1)))
assert(pages.get('caviar-gift-boxes/').includes('<body data-print>'))
const studioFiles=new Set(readdirSync('dist/images/studio'))
// The product sweep and page share the same neutral grey. Check the
// complete perimeter, including the horizon in low-angle renders.
const grey=228
assert(read('styles.css').includes('--studio-bg:#e4e4e4'))
for(const name of studioFiles){
  if(!name.endsWith('.webp'))continue
  const side=128
  const image=sharp('dist/images/studio/'+name)
  const frames=name.endsWith('-hover.webp')?24:1
  const {width,height}=await image.metadata()
  if(name.endsWith('-tile.webp'))assert(width>=1920,name+' must cover a 960 px card at 2x')
  // Both the six-column sheet and the older single strip play in row order.
  const columns=frames===1?1:width===height*frames?frames:6
  const rows=frames/columns
  assert.equal(width/columns,height/rows,name)
  assert(Number.isInteger(width/columns),name+' has fractional frames')
  const stride=side*columns
  const pixels=await image.resize(stride,side*rows).removeAlpha().raw().toBuffer()
  if(frames>1){
    assert(width/columns>=1024,name+' is too small for the large catalogue cards')
    // Catch stale renders or a different starting angle, allowing for sampling and WebP noise.
    const cover=await sharp('dist/images/studio/'+name.replace('-hover.webp','-tile.webp'))
      .resize(side,side).removeAlpha().raw().toBuffer()
    let delta=0
    for(let y=0;y<side;y++)for(let x=0;x<3*side;x++){
      delta+=Math.abs(pixels[3*y*stride+x]-cover[3*y*side+x])
    }
    assert(delta/cover.length<3,'First frame does not match the cover in '+name)
    // Validate all split frames against their source, including the strips
    // that cross a row boundary in the original 6 × 4 sheet.
    for(let part=0;part<6;part++){
      const strip=sharp('dist/turn/'+part+'/images/studio/'+name)
      const count=part?4:3
      const info=await strip.metadata()
      assert.equal(info.height,width/columns,name)
      assert.equal(info.width,count*info.height,name)
      const data=await strip.resize(count*side,side).removeAlpha().raw().toBuffer()
      for(let j=0;j<count;j++){
        const n=(part?4*part:1)+j
        let diff=0
        for(let y=0;y<side;y++){
          const a=((Math.floor(n/columns)*side+y)*stride+n%columns*side)*3
          const b=(y*count+j)*side*3
          for(let x=0;x<3*side;x++)diff+=Math.abs(pixels[a+x]-data[b+x])
        }
        assert(diff/(side*side*3)<1.5,name+' turn frame '+n+' differs from the original')
      }
    }
  }
  for(let frame=0;frame<frames;frame++){
    const x=(Math.floor(frame/columns)*stride+frame%columns)*side
    for(let i=0;i<side;i++){
      for(const offset of [x+i,x+stride*(side-1)+i,x+i*stride,x+i*stride+side-1]){
        for(let c=0;c<3;c++)assert(Math.abs(pixels[3*offset+c]-grey)<=3,'Studio background mismatch in '+name+' frame '+frame)
      }
    }
  }
}
const search=read('search.js')
// Every mobile alternative is derived from its own original. The short
// edge of a cropped search preview must still fill a 54px slot at 4x.
const previews=new Set([...search.matchAll(/data-thumb data-path="([^"]+)"/g)].map(([,file])=>file))
for(const file of previews){
  const {width,height}=await sharp('dist/responsive/search/'+file).metadata()
  assert(Math.min(width,height)>=54*4,file)
}
const responsive=new Map()
for(const [path,html] of pages){
  for(const [,size,src] of html.matchAll(/<source data-width="(\d+)"[^>]*srcset="([^"]+)"/g)){
    const file=new URL(src,'http://preview/'+path).pathname
    assert(file.startsWith('/responsive/'+size+'/images/'),file)
    responsive.set(file,Number(size))
  }
}
for(const [file,size] of responsive){
  const original=file.replace(/^\/responsive\/\d+/,'')
  const image=await sharp('dist'+file).metadata()
  const full=await sharp('dist'+original).metadata()
  assert.equal(image.width,size,file)
  assert(size<full.width && Math.abs(image.height-size*full.height/full.width)<=.5,file)
}
for(const file of studioFiles){
  if(!file.endsWith('-tile.webp'))continue
  assert(previews.has('images/studio/'+file),file)
  for(const size of [672,960,1344])assert(responsive.has('/responsive/'+size+'/images/studio/'+file),file)
}
assert(search.includes('>Prodotti e servizi</p><div class="search-results">'))
assert(!search.includes('class="search-start"'))
const searchPaths=[...search.matchAll(/<a data-path="([^"]+)" data-keywords="/g)].map(([,path])=>path)
assert.deepEqual(searchPaths.sort(),[...pages.keys()].filter(Boolean).sort())
const tailoredEquipment=new Set(['station','sealer','scale','sterilizer','cold-table'])
const examples=new Set(['roe','ot-key',...tailoredEquipment,'cooler','ice-packs'])
assert.equal([...range].filter(slug=>examples.has(galleryKeys[slug])).length,9)
const seenMedia=new Set()
const selectionNotes=new Set()
for(const slug of range){
  const html=pages.get(slug+'/')
  assert(html && html.includes('data-quote="'+slug+'"'),slug)
  const rail=html.match(/<div class="tile-grid" id="related-products">(.+?)<div class="rail-tools">/s)?.[1]
  assert(rail,slug)
  const related=[...rail.matchAll(/<article><a href="\.\.\/([^/]+)\/"/g)].map(m=>m[1])
  assert.equal(related.length,5,slug)
  for(const name of related){
    assert(range.has(name) && name!==slug,slug)
    assert(rail.includes('data-quote="'+name+'" data-notes="Vorrei verificare'),name)
  }
  const graph=JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])['@graph']
  const schema=graph.find(entry=>entry['@type']==='Product')
  const example=examples.has(galleryKeys[slug])
  const tailored=tailoredEquipment.has(galleryKeys[slug])
  const action=example?'Richiedi una soluzione su misura':'Richiedi foto reali'
  const note=html.match(/<details class="render-note">([\s\S]+?)<\/details>/)?.[1]
  const label=tailored?'Immagini a scopo illustrativo':example?'Modello di esempio':'Rendering 3D'
  assert(note?.includes('<summary><strong>'+label+'</strong>'),slug)
  const main=html.slice(html.indexOf('<h1'),html.indexOf('<details class="render-note">'))
  assert(main.includes('data-quote="'+slug+'"'),slug+' should offer a quote before image guidance')
  assert.equal(html.includes('class="zoom-reference"'),tailored,slug)
  assert.equal(html.includes('Richiedi un preventivo su misura'),tailored,slug)
  const guidance=note.match(/<\/summary>\s*<div>([^<]+)<\/div>/)?.[1].trim()
  assert(guidance && !selectionNotes.has(guidance),'Missing or duplicate product guidance on '+slug)
  selectionNotes.add(guidance)
  assert(note.includes('<span>'+action+'</span>'),slug)
  const links=[...note.matchAll(/<a href="([^"]+)"/g)].map(([,href])=>new URL(href.replaceAll('&amp;','&')))
  assert.equal(links.length,2,slug)
  const [chat,mail]=links
  assert.equal(chat.origin+chat.pathname,'https://wa.me/393476398457',slug)
  assert.equal(mail.protocol+mail.pathname,'mailto:info@tincaviar.com',slug)
  assert.equal(mail.searchParams.get('subject'),action+' · '+schema.name,slug)
  const request=chat.searchParams.get('text')
  assert.equal(mail.searchParams.get('body'),request,slug)
  assert(request.includes(schema.name) && request.includes(example?'soluzione su misura':'foto reali'),slug)
  const shots=productPhotos(slug)
  const key=galleryKeys[slug],tile=galleryTile(slug)
  if(equipment.includes(slug)){
    const listing=pages.get('machines-accessories/')
    assert(listing.includes('data-quote="'+slug+'"') && listing.includes('href="../'+slug+'/"'),slug)
    assert(requests.some(p=>p.slug===slug)&&search.includes(slug+'/'),slug)
    assert(!schema.offers && !html.includes('data-shop') && !html.includes('data-variant='),slug)
    assert(html.includes('Richiedi un preventivo')&&(slug==='caviar-gift-boxes'?html.includes('Ti confermeremo')&&html.includes('disponibilità'):html.includes('Disponibilità da confermare')),slug)
  }
  assert.equal(html.includes('id="showroom"'),!!shots.length,'3D coverage on '+slug)
  const model=briefs.find(p=>p.slug===slug) || featured.find(p=>p.slug===slug)
  if(shots.length){
    const viewerId=key==='custom'?'sample-view':'showroom'
    const live=html.match(/<section class="live">([\s\S]*?)<\/section>/)?.[1]
    assert(live?.includes('id="'+viewerId+'"') && live.includes('data-mesh="'+key+'"'),slug)
    assert.equal(html.split('class="live"').length,2,slug)
    assert(html.indexOf('class="live"')>html.indexOf('class="render-note"'),slug)
    assert(html.includes('class="view-3d" href="#'+viewerId+'"'),slug)
    assert(live.includes('Torna alle immagini') && live.includes('data-instructions'),slug)
    const description=live.match(/<p data-instructions[^>]*>(.*?)<\/p>/s)?.[1].trim()
    const notice=tailored
      ?'Il modello 3D è solo un esempio. In base alle tue esigenze, definiremo insieme la configurazione, il prezzo e il piano di personalizzazione del prodotto.'
      :'Aspetto e dimensioni sono indicativi. In base alle tue esigenze, definiamo insieme una soluzione su misura e il relativo prezzo.'
    assert.match(model.viewerIntro,/^[^.!?]+\.$/,slug)
    assert.equal(description,model.viewerIntro+' '+notice,slug)
    if(tailored)assert(live.includes(action),slug)
    assert(!html.includes('src="../models/'),'Load model on demand '+slug)
    for(const variant of key==='vacuum'?[key,'vacuum-black','vacuum-silver']:[key]){
      const source=read('models/'+variant+'.js')
      const prefix='document.currentScript.viewer.catalogue='
      assert(source.startsWith(prefix),slug)
      const study=JSON.parse(source.trim().slice(prefix.length,-1))
      assert.equal(study.key,variant)
      assert(study.photo.lens>0 && study.photo.position.length===3 && study.photo.shift.length===2,variant)
      const movable=tins.includes(slug)||['sealer','sterilizer','cold-table','cooler'].includes(key)
      const parts=new Set(study.groups.map(g=>g[3]))
      assert.equal(parts.has(1),movable,variant)
      assert.equal(live.includes('data-lid'),movable,variant)
      if(movable && key!=='cold-table')assert(/data-lid[^>]*>(Apri|Chiudi)<\/button>/.test(live),variant)
      if(tins.includes(slug)){
        assert(live.includes('aria-expanded="'+['empty','gift','125g','roe'].includes(key)+'"'),variant)
        if(key==='easy-open'){
          assert(live.includes('linguetta') && parts.has(2) && parts.has(3),variant)
        }else if(!['empty','gift','printed','vacuum'].includes(key)){
          const count=['ot','tinplate','aluminium','custom','traditional'].includes(key)?2:1
          assert.equal(study.lids.length,count,variant)
          assert(study.fixed.length && study.fixed.length%3===0,variant)
          for(const [i,lid] of study.lids.entries()){
            assert(parts.has(i+1) && lid.pivot.length===3 && lid.radius>0 && lid.depth>=0,variant)
            assert(lid.moving.length && lid.moving.length%3===0,variant)
          }
        }
      }
      if(key==='cooler'){
        assert(live.includes('data-reset-view') && /data-lid[^>]*aria-expanded="true"[^>]*>Chiudi<\/button>/.test(live))
        assert.equal(study.lids.length,1)
        const [lid]=study.lids
        assert(lid.moving.length && study.fixed.length && lid.pivot.length===3)
        assert(lid.turn>90 && lid.lift>0 && lid.seat>lid.pivot[2])
      }
      if(['gift','sealer','sterilizer','cold-table'].includes(key)){
        assert(html.includes('data-lid') && (key==='gift'||html.includes('data-reset-view')),slug)
        if(key==='sterilizer'){
          assert(/data-gallery-door[^>]*>Chiudi<\/button>/.test(html))
          for(const suffix of ['','-detail'])assert(studioFiles.has('sterilizer-closed'+suffix+'.webp'))
        }
        const twin=key==='cold-table'
        assert.equal(html.includes('data-right-door'),twin)
        assert.equal(study.hinges.length,twin?2:1)
        if(twin)assert(study.hinges[0].angle<0 && study.hinges[1].angle>0)
        for(const [index,h] of study.hinges.entries()){
          assert.equal(h.axis,key==='sealer'||key==='gift'?'X':'Z')
          if(key==='gift')assert(h.angle< -90 && h.pivot[1]>0 && h.pivot[2]>0)
          assert(h.angle && h.pivot.length===3 && study.groups.some(g=>g[3]===index+1))
          assert(h.moving.length && h.moving.length%3===0)
        }
        assert(study.fixed.length && study.fixed.length%3===0)
        for(const [i,n] of study.bounds.entries())if(i%3===2)assert(n>=0,'Mesh below floor '+key)
      }
      if(key==='station'||key==='sealer'){
        assert.equal(study.supports.length,key==='station'?2:1)
      }
      if(key==='sealer'){
        const {screen,buttons,gauge}=study.panel
        assert(!live.includes('data-framing') && !live.includes('Panoramica'))
        assert(!study.groups.some(([material])=>material==='LCD white'))
        assert.equal(screen.length,5)
        assert.equal(gauge.length,2)
        for(const id of ['power','program','minus','plus','start','stop']){
          assert.equal(buttons[id].length,3,id)
          assert(buttons[id].every(Number.isFinite),id)
        }
        for(const name of ['Blue LCD','Status green','Stop red','Gauge needle']){
          assert(study.groups.some(([material,,,moves])=>material===name && !moves),name)
        }
      }
      assert(statSync('dist/images/studio/'+variant+'.webp').size>0,variant)
    }
  }
  if(model?.mesh){
    assert(html.includes('data-mesh="'+key+'"') && html.includes(['printed','vacuum'].includes(key)?'data-lid':'data-reset-view'),slug)
    assert(html.includes('class="view-3d" href="#showroom"'),slug)
  }
  if(unavailable.has(key)){
    assert(!shots.length && !tile && !schema.image && !html.includes('og:image'),slug)
    assert(html.includes('class="stills no-photo">Immagine non disponibile') && !html.includes('class="enlarged"'),slug)
    const listing=pages.get(equipment.includes(slug)?'machines-accessories/':'caviar-tins/')
    assert(listing.includes('href="../'+slug+'/"><div class="still no-photo">Immagine non disponibile'),slug)
    for(const view of ['','-detail','-tile','-hover']){
      const retired=studio(key,view)
      assert(!studioFiles.has(retired.split('/').pop()),retired)
      assert(!html.includes(retired) && !search.includes(retired.slice(1)),retired)
    }
  }else{
    assert.equal(shots.length,2,slug)
    const listing=equipment.includes(slug)?pages.get('machines-accessories/'):pages.get('caviar-tins/')
    const hover=galleryTile(slug,'hover')
    assert(tile && listing.includes(tile) && listing.includes(hover),slug)
    for(const image of [tile,hover,...shots]){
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
assert.equal(seenMedia.size,(range.size-unavailable.size)*4)
const covers=directories.filter(p=>p.image).map(p=>p.image)
assert.equal(new Set(covers).size,covers.length)
for(const directory of directories){
  const html=pages.get(directory.slug+'/')
  for(const [,slug,card] of html.matchAll(/<article><a href="\.\.\/([^/]+)\/"[^>]*>([\s\S]*?)<\/a>/g)){
    assert.equal(card.includes('Immagine indicativa'),tailoredEquipment.has(galleryKeys[slug]),slug)
  }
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
assert(home.includes('campaign/tools-banner.webp'))
for(const [file,minWidth,minHeight] of [
  ['brochure-liner',1600,950],['brochure-stack',1200,1700],['brochure-reflection',3200,1200],
  ['tin-in-hand',1000,1000],['river-sturgeon-portrait',900,1600],
  ['studio/custom',2100,2100],['studio/custom-detail',2100,2100],
  ['studio/vacuum-black',2100,2100],['studio/vacuum-black-detail',2100,2100]
]){
  const {width,height}=await sharp('dist/images/'+file+'.webp').metadata()
  assert(width>=minWidth && height>=minHeight,'Low resolution image: '+file)
}
const hero=home.match(/<section class="campaign"[^>]*>([\s\S]*?)<\/section>/)[1]
assert(!hero.includes('<p>'))
assert.equal((hero.match(/<button [^>]+aria-current="/g)||[]).length,slides.length)
assert.equal((hero.match(/aria-current="true"/g)||[]).length,1)
for(const {intro,links} of slides){
  assert(home.indexOf(intro)>home.indexOf('id="collection"'))
  for(const {label} of links)assert(hero.includes('>'+label+'</a>'))
}
assert(!home.includes('sealing-studio.webp') && !home.includes('Immagine non disponibile') && home.includes('campaign/card-station.webp') && !home.includes('studio/station.webp'))
assert(home.includes('class="bare play-toggle"'))
const contactTopics=pages.get('contact/').match(/<div class="contact-topics"[^>]*>([\s\S]*?)<\/div>/)?.[1]
assert(contactTopics)
const topics=[...contactTopics.matchAll(/data-quote="([^"]+)"/g)].map(m=>m[1])
assert.deepEqual(topics,['oem-caviar-tins','empty-caviar-tins','wholesale-caviar-tins','machines-accessories'])
for(const slug of topics)assert(requests.some(item=>item.slug===slug),slug)
const oemSteps=[...pages.get('oem-caviar-tins/').matchAll(/class="trade-index"[^>]*>([^<]+)/g)].map(m=>m[1])
assert.deepEqual(oemSteps,['01 / 04','02 / 04','03 / 04','04 / 04'])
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
const review=quoteDialog(requests)
assert.deepEqual([...review.matchAll(/<option value="([^"]+)" data-pack="\d+" selected>/g)].map(m=>m[1]),[defaultStockSize])
assert.deepEqual(new Set([...review.matchAll(/<option value="([^"]+)" [^>]*data-tailored/g)].map(([,slug])=>galleryKeys[slug])),tailoredEquipment)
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
  // The saved-project migrator may know old slugs. They must never be selectable.
  assert(!pages.has(path+'/') && !markup.includes(path) && !search.includes(path) && !review.includes(path)
    && !requests.some(request=>request.slug===path),path)
}
for(const key of ['mould','bands','lids','gaskets','inserts',...unavailable]){
  for(const view of ['','-detail','-tile','-hover'])assert(!studioFiles.has(key+view+'.webp'),key)
}
assert(home.includes('Spazzolatura del fianco') && home.includes('Colore'))
const comparisonEnd=home.indexOf('</section>',home.indexOf('id="compare"'))
assert(home.slice(comparisonEnd).match(/^<\/section>\s*<section id="craft"/))
const craft=home.slice(comparisonEnd,home.indexOf('</section>',comparisonEnd+10))
assert.equal((craft.match(/<figure>/g)||[]).length,3)
for(const name of ['print','lacquer','brush']){
  const file='images/craft-'+name+'.webp'
  assert(craft.includes(file))
  const {width,height}=await sharp('dist/'+file).metadata()
  assert.equal(width/height,6/5)
}
assert(pages.get('caviar-tin-opener/').includes('data-model="opener"'))
assert.equal((home.match(/class="chapter"/g)||[]).length,products.items.length+trade.items.length)
for(const page of [home,pages.get('blog/')]){
  const covers=new Set([...page.matchAll(/images\/dining-[a-z]+\.webp/g)].map(match=>match[0]))
  assert.equal(covers.size,7)
  for(const name of covers)assert(statSync('dist/'+name).size>0)
}
assert(pages.get('blog/').includes('src="../dining.js"'))
for(const [path,page] of pages){
  if(!path.startsWith('blog/') || path==='blog/')continue
  const captions=[...page.matchAll(/<figcaption class="([^"]*)">([^<]+)<\/figcaption>/g)]
  assert.equal(captions.length,2,'Guide and related image captions on '+path)
  if(path==='blog/how-to-open-a-caviar-tin/')assert(captions[0][1].includes('light-ink'))
  if(path==='blog/private-label-caviar-packaging/')assert(!captions[0][1].includes('light-ink'))
}
assert(!/DateTimeFormat|timeZone/.test(read('network.js')))
for(const name of ['prestige','campaign/gift-banner','campaign/tools-banner','river-sturgeon']){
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
assert(!/class="tq-send|mailto:/.test(review))
assert(review.includes('Aggiungi alla richiesta'))
assert(!/name="(?:email|phone|company|fullName|destination)"/.test(review),'Collect contacts only in the shared quote drawer')
const buyerFields=quoteContactFields({})
assert.deepEqual([...buyerFields.matchAll(/<(?:input|textarea) [^>]*name="(\w+)"[^>]* required\b/g)].map(m=>m[1]),
  ['fullName','destination'],'Require the same contact fields for drafts and submitted quotes')
assert.match(buyerFields,/type="email" name="email"/)
assert.match(buyerFields,/type="tel" name="phone"/)
assert.match(buyerFields,/value="IT" data-code="\+39" selected/)
assert.match(quoteContactFields({phoneCountry:'CN'}),/value="CN" data-code="\+86" selected/)
assert(!quote.includes('I dati di contatto sono facoltativi.'))
assert.equal((review.match(/type="submit"/g)||[]).length,1)
for(const label of ['Prodotti','Contatti','Conferma','Continua ai contatti','Rivedi la richiesta','Invia richiesta'])assert(quote.includes(label),label)
assert(!/class="(?:pack-jump|hero-controls|benefits|quote-strip)"/.test(home))
for(const slug of ['empty-caviar-tins/','caviar-gift-boxes/','custom-caviar-tins/']){
  const page=pages.get(slug)
  assert(page.includes('id="gallery"') && page.includes('class="film"'),slug)
  const shots=[...page.matchAll(/<figure class="shot[^"]*"(?: data-credit="[^"]+")?>\s*(<div class="scene">)?(?:<picture[^>]*><source data-tc-model[^>]*>)?<img [^>]*src="\.\.([^"]+)" alt="([^"]+)"/g)]
  assert.equal((page.match(/<source data-tc-model\b/g)||[]).length,slug==='custom-caviar-tins/'?7:0,slug)
  assert.equal(shots.length,({'empty-caviar-tins/':7,'custom-caviar-tins/':6,'caviar-gift-boxes/':4})[slug],slug)
  for(const [,scene,source,label] of shots){
    assert.equal(!!scene,source.includes('/campaign/'),source)
    if(scene){
      const {width,height}=await sharp('dist'+source).metadata()
      assert.equal(width,height,'Square gallery scene expected for '+source)
    }
    assert(label.startsWith(source.startsWith('/products/')?'Foto TinCaviar':source==='/images/tin-in-hand.webp'?'Foto dal catalogo':'Illustrazione'),source)
  }
  assert(page.includes('data-enlarge') && page.includes('data-magnify'),slug)
  assert(!page.includes('data-viewer') && !page.includes('class="product-model"'),slug)
  assert(page.indexOf('class="live"')<page.indexOf('id="specification"'),slug)
  assert(page.includes('href="#gallery" class="text-link">Torna alle immagini'),slug)
  if(slug==='empty-caviar-tins/')assert.equal((page.match(/data-measure="/g)||[]).length,standard.sizes.length)
}
assert(pages.get('custom-caviar-tins/').includes('id="assembly"'))
assert(home.includes('id="faq"') && home.includes('id="dining"'))
assert(home.includes('class="compare-turn"') && home.includes('class="wipe"'))
assert(home.includes('Fine Caviar') && home.includes('class="loupe"') && home.includes('Ruota entrambe le lattine di 360°'))
assert(home.split('href="'+news+'/').length>=8)
for(const sheet of ['assembly','dining','network','faq'])assert(statSync('dist/styles/'+sheet+'.css').size>0)
assert.equal(home.match(/id="assembly"/g)?.length,1)
assert(!home.match(/<div class="design-info">\s*<small>Linea Prestige<\/small>/))
const newsletter=home.match(/<section id="newsletter"[\s\S]*?<\/section>/)?.[0]
assert(newsletter && home.indexOf('id="designer"')<home.indexOf(newsletter) && home.indexOf(newsletter)<home.indexOf('id="compare"'))
assert(newsletter.includes('method="post" action="'+newsletterAction+'"'))
assert(newsletter.includes('name="contact[tags]" value="newsletter"'))
assert(/<input type="email" name="contact\[email\]"[^>]+required/.test(newsletter))
const guideLinks=[...newsletter.slice(newsletter.indexOf('</form>')).matchAll(/<a href="\.\/(blog\/[^"]+\/)"( inert)?>/g)]
assert.equal(new Set(guideLinks.map(link=>link[1])).size,3)
assert.deepEqual(guideLinks.map(link=>!!link[2]),[false,true,true])
for(const [,path] of guideLinks)assert(pages.has(path),path)
for(const path of ['', 'caviar-tins/', 'vacuum-caviar-tins/', 'printed-caviar-tins/', 'caviar-tin-opener/', ...['empty-caviar-tins/', 'custom-caviar-tins/', 'caviar-gift-boxes/']]){
  const page=pages.get(path)
  if(path)assert(page.includes('id="showroom"'),path)
  const custom=!path || path==='custom-caviar-tins/'
  assert(page.includes('src="'+(path?'../':'./')+(custom?'designer':'assembly')+'.js"'))
  if(custom){
    for(const metal of ['Aluminium','Tinplate'])assert(page.includes('data-design-option="material" value="'+metal+'"'))
    assert(page.includes('id="designer"')&&page.includes('type="file"')&&page.includes('data-design-option="gift"'))
    const groups=[...page.matchAll(/class="bare option-head"[^>]+aria-controls="design-([^"]+)"/g)]
    assert.deepEqual(groups.map(m=>m[1]),['material','size','finish','art','label','gift','extra'])
    const formats=[...page.matchAll(/data-design-option="size" value="([^"]+)" data-measure="/g)]
    assert.deepEqual(formats.map(m=>m[1]),[...standard.sizes,...specialFormats.map(f=>f.size)])
    assert(page.includes('id="box-logo-file"') && page.includes('data-pose="box"'))
    for(const control of ['data-clear-design','data-seal-view','data-size-note'])assert(page.includes(control),path+control)
    for(const key of Object.keys(defaults)){
      if(choices[key]){
        for(const value of Object.keys(choices[key]))
          assert(page.includes('data-choice="'+key+'" value="'+value+'"'),path+key+' '+value)
      }else assert(page.includes('data-field="'+key+'"'),path+key)
    }
  }
  assert(!/src="[^"]*packing\.js"/.test(page),'Keep WebGL out of the initial page load')
}
for(const asset of ['files.js','files-licenses.txt','parallax.js','artwork.js','dining.js','styles/menu.css','styles/options.css','compare.js','styles/compare.css','images/compare-brand.webp','images/compare-plain.webp']){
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
for(const [layout,limit] of [['desktop',750000],['portrait',560000]]){
  const bytes=slides.reduce((total,row)=>total+statSync('dist'+(row[layout]||row.src)).size,0)
  assert(bytes>0 && bytes<limit,layout+' campaign grew to '+bytes+' bytes')
}
console.log(pages.size+' pages checked, '+sizes.length+' stock sizes, '+initialBytes+' bytes home CSS + JS')
