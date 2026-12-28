import {cp,mkdir,readFile,writeFile,readdir,unlink} from 'node:fs/promises'
import {build,transform} from 'esbuild'
import sharp from 'sharp'
import slides from './content/campaign.json' with {type:'json'}
import {requests} from './content/requests.mjs'
import {sizes,variants,specialFormats} from './content/formats.mjs'
import {studioKeys,galleryTile} from './content/catalog.mjs'
import {groups} from './content/collections.mjs'
import {cartDefines} from './storefront.mjs'
import {quoteDialog} from './quote.mjs'
import {icon} from './icons.mjs'

const keywords = {
  'empty-caviar-tins':'10g 20g 30g 50g 100g 250g 500g 1kg 1000g 125g 200g Prestige diametro altezza dimensioni misure tabella formati quantità cartone confezioni scatolette latta lattina scatole barattoli acquisto prezzi tins cans',
  'caviar-gift-boxes':'scatola scatole confezione confezioni regalo cofanetto packaging chiave apertura presentation box key',
  'custom-caviar-tins':'logo private label personalizzazione grafica stampa etichetta design printed',
  'aluminium-caviar-tins':'lattine alluminio metallo aluminum metal can',
  'tinplate-caviar-tins':'lattine latta banda stagnata metallo',
  'aluminium-sealing-lid':'coperchi alluminio chiusura ermetica',
  'caviar-tins-china':'acquisto produttori fornitori fabbrica Cina importazione esportazione commerciare exporter manufacturer supplier china factory',
  'original-caviar-tins':'original tin grande formato tradizionale aggraffata 1kg 1,7kg 1000g 1700g stapled traditional OT',
  'original-tin-1000g':'OT 1000g grande formato',
  'original-tin-1700g':'OT 1700g grande formato',
  'vacuum-caviar-tins':'lattine oro argento nero dorate argentate nere sottovuoto vuoto coperchio gold silver black vacuum sealed lid',
  'caviar-tin-opener':'chiave di apertura chiavetta apriscatole apri lattina aprire opener accessories opening key',
  'ot-caviar-tin-opener':'OT chiave di apertura chiavetta apriscatole aprire lattine grandi original tin opening key',
  'vacuum-sealer-for-caviar-tins':'macchine sigillatrice chiusura sottovuoto sigillatura vacuum machine tin sealing machine',
  'caviar-repacking-equipment':'macchinari porzionatura porzionamento riempimento riconfezionare repacker portioning equipment',
  'digital-scale':'bilance pesatura peso elettronica precisione weighing scale',
  'refrigerated-workstation':'banco frigo tavolo refrigerato postazioni refrigerate cold station',
  'tin-tool-sterilizer':'sterilizzazione lattine utensili attrezzi sterilizer',
  'cooling-packs':'panetti ghiaccio sintetico gel refrigerante buste siberini ice packs',
  'insulated-cooler-box':'contenitori termici refrigerati borsa frigo scatola isotermica',
  'mother-of-pearl-spoon':'cucchiai cucchiaini degustazione madreperla',
  'caviar-traceability-labels':'CITES etichettatura etichetta lotto codice',
  'caviar-spatula':'spatole livellare riempire',
  'contact':'contatti contattaci indirizzo email telefono whatsapp phone',
  'about':'chi siamo certificazioni documenti materiali fondatore certifications material documents founder ugolini',
  'distribution':'distributori spedizioni consegne italia magazzino disponibilità Stati Uniti Roma distributors shipping partner italy usa rome new york',
  'blog/private-label-caviar-packaging':'cites etichette tracciabilità etichettatura marchio labels traceability'
}
function searchPanel(pages) {
  const weights=[...variants,...specialFormats].sort((a,b)=>parseInt(a.id)-parseInt(b.id))
  const rows=pages.filter(p=>p.slug).map(p=>{
    const group=groups.find(g=>g.items.includes(p.slug))
    const tokens=[p.slug,p.en,group?.name,group?.en,keywords[p.slug],p.description,p.name].filter(Boolean).join(' ').replaceAll('"','&quot;')
    const photo=p.tile||p.image
    const preview=photo?`<img loading="lazy" alt="" data-path="${photo.slice(1)}">`:'<span class="no-photo" aria-hidden="true">Immagine non disponibile</span>'
    return `<a data-path="${p.slug}/" data-keywords="${tokens}">${preview}<span>${p.name}</span></a>`
  }).join('')
  return `<dialog class="search-panel" aria-labelledby="search-title">
  <div class="search-header"><h2 id="search-title">Cerca su TinCaviar</h2><button class="bare" aria-label="Chiudi la ricerca" data-dismiss>${icon('close')}</button></div>
  <label class="search-box">${icon('search')}<input type="search" aria-label="Cerca" placeholder="Cerca prodotti, formati o servizi" autocomplete="off"></label>
  <div class="search-start">
    <section><h3 class="micro">Formati più richiesti</h3>
      <div class="search-sizes">${weights.map(({size})=>`<button type="button" class="bare">${size}</button>`).join('')}</div>
    </section>
    <section><h3 class="micro">Prodotti e servizi</h3><div class="search-links"></div></section>
  </div>
  <p class="micro" id="results-count" role="status"></p><div class="search-results" hidden>${rows}</div>
  <p class="search-help" hidden>Prova con «30 g», «sottovuoto» o «spedizioni».</p></dialog>`
}

const read = file=>readFile('public/'+file,'utf8')
// Encode from the full-size source on every build. Never recompress a previous export.
async function campaignImages(){
  const paths=new Set(slides.flatMap(({src,desktop,portrait})=>[src,desktop,portrait].filter(Boolean)))
  await Promise.all([...paths].map(async path=>{
    const source=await readFile('public'+path)
    const compressed=await sharp(source).webp({quality:82,effort:5,smartSubsample:true}).toBuffer()
    if(compressed.length<source.length)await writeFile('dist'+path,compressed)
  }))
}
async function minify(file,source) {
  const loader=file.endsWith('.css')?'css':'js'
  const {code}=await transform(source??await read(file),{loader,minify:true,charset:"utf8",target:'es2020',legalComments:'none',
    define:{ENABLE_GA:String(Boolean(process.env.GA_MEASUREMENT_ID?.trim())),...cartDefines}})
  await writeFile('dist/'+file,code)
}
export async function writeAssets(pages) {
  for(const dir of ['fonts','products','models']) await cp('public/'+dir,'dist/'+dir,{recursive:true})
  const gallery=new Set([...studioKeys,'vacuum-black','vacuum-silver','sterilizer-closed'])
  const inGallery=name=>gallery.has(name.replace(/(?:-detail|-tile|-hover)?\.webp$/,''))
  const external=new Set(['tin-in-hand.webp','open-caviar.webp','empty-lid.webp','carton-wrap.webp',
    'filling-tins.webp','filled-rows.webp','oscietra-ice.webp',
    'sealing-studio.webp','sealer-render.webp','opener-render.webp','presentation.webp'])
  await cp('public/images','dist/images',{recursive:true,filter:file=>{
    if(file.includes('/studio/'))return inGallery(file.split('/').pop())
    return !external.has(file.split('/').pop())
  }})
  // The three macro views are at most 264 CSS pixels wide. Ship 2× fallbacks.
  await Promise.all(['print','lacquer','brush'].map(name=>{
    const file='/images/craft-'+name+'.webp'
    return sharp('public'+file).resize(528).webp({quality:86}).toFile('dist'+file)
  }))
  await campaignImages()
  // Incremental builds reuse dist. Retire obsolete views without touching the source renders.
  for(const name of await readdir('dist/images/studio')){
    if(name.endsWith('.webp') && !inGallery(name))await unlink('dist/images/studio/'+name)
  }
  await cp('public/favicon.svg','dist/favicon.svg')
  await mkdir('dist/styles',{recursive:true})
  await mkdir('dist/downloads',{recursive:true})
  const css=(await readdir('public/styles')).filter(file=>file.endsWith('.css')&&!['menu.css','search.css'].includes(file))
  const core=['parallax.js','styles.css','site.js','menu.js','dining.js','designer.js','stories.js','compare.js','network.js','brief.js','assortment.js','assembly.js','planner.js','collection.js','quote.css','analytics.js','analytics.css']
  // Only the FAQ and product pages use the animated disclosure rules.
  const details=await read('details.css')
  await Promise.all([...core,...css.map(file=>'styles/'+file)].map(async path=>{
    const disclosures=path==='styles/faq.css'||path==='styles/product.css'
    if(path==='quote.css')return minify(path,(await read(path))+(await read('workshop.css')))
    // Both scrolling series follow the comparison. Their layout stays in home.css.
    if(path==='styles/compare.css')return minify(path,(await read(path))+(await read('chapters.css')))
    await minify(path,disclosures?details+await read(path):undefined)
  }))
  await build({entryPoints:['public/product.js'],bundle:true,minify:true,format:'iife',define:cartDefines,
    target:'es2020',outfile:'dist/product.js'})
  await build({entryPoints:['src/scene/identity.js'],bundle:true,minify:true,format:'iife',
    target:'es2020',outfile:'dist/artwork.js'})
  // Use the catalogue's original mesh for the spoon in the fitted tray.
  const spoon=(await read('models/pearl-spoon.js')).trim().replace(/^document\.currentScript\.viewer\.catalogue=/,'').replace(/;$/,'')
  await build({entryPoints:['src/scene/main.js'],bundle:true,minify:true,format:'iife',target:'es2020',
    define:{TC_PEARL_SPOON:JSON.stringify(spoon)},
    outfile:'dist/packing.js',legalComments:'none',logLevel:'warning',
    banner:{js:'/*! '+await readFile('node_modules/three/LICENSE','utf8')+'\n'+await readFile('node_modules/fflate/LICENSE','utf8')+' */'}})
  // Bundle shared panel transitions only with the two on-demand drawers.
  const drawer=await read('drawers.css')
  await minify('styles/menu.css',drawer+await read('styles/menu.css'))
  await minify('search.css',drawer+await read('styles/search.css'))
  // Local and offline previews use the same lazy dialog scripts. No framework ships to the browser.
  const viewport=await read('form-viewport.js')
  for(const [name,markup] of [['quote',quoteDialog(requests)],['search',searchPanel(pages)]]) {
    const html=JSON.stringify(markup.replace(/>\s+</g,'><'))
    if(name==='quote'){
      const catalog=Object.fromEntries(requests.map(r=>[r.slug,{name:r.name,image:galleryTile(r.slug)}]))
      const contents=`import {init} from './src/workshop/panel.js'
        import {rememberStock,savedStock} from './src/stock-choice.js'
        document.body.insertAdjacentHTML('beforeend',${html})
        ${viewport}
        const workshop=init(document.currentScript.src,${JSON.stringify(catalog)},fitFormViewport);
        ${await read('quote.js')}`
      await build({stdin:{contents,resolveDir:process.cwd()},bundle:true,minify:true,format:'iife',target:'es2020',outfile:'dist/quote.js'})
      continue
    }
    const contents=`import {searchIndex} from './src/search.mjs'
      document.body.insertAdjacentHTML('beforeend',${html})
      ${viewport}
      ;${await read('search.js')}`
    await build({stdin:{contents,resolveDir:process.cwd()},bundle:true,minify:true,format:'iife',target:'es2020',outfile:'dist/search.js'})
  }
  const notices=await Promise.all(['libphonenumber-js/LICENSE','pdf-lib/LICENSE.md','fflate/LICENSE','pako/LICENSE','tslib/LICENSE.txt',
    '@pdf-lib/standard-fonts/LICENSE.md','@pdf-lib/upng/LICENSE'].map(async name=>
      name+'\n'+await readFile('node_modules/'+name,'utf8')))
  await writeFile('dist/files-licenses.txt',notices.join('\n\n'))
  await build({entryPoints:['src/workshop/files.js'],banner:{js:'/*! TinCaviar PDF and ZIP licenses: files-licenses.txt */'},bundle:true,minify:true,format:'iife',globalName:'TinFiles',
    target:'es2020',loader:{'.png':'dataurl'},outfile:'dist/files.js'})
  const csv=['Formato,Lattine per cartone,Ordine minimo in cartoni',...sizes.map(([size,n])=>size+','+n+',1')]
  await writeFile('dist/downloads/tincaviar-formats.csv','\ufeff'+csv.join('\r\n')+'\r\n')
}
