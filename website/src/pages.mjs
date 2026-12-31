import {dimensions} from './content/dimensions.js'
import {network} from './network.mjs'
import {icon} from './icons.mjs'
import {button,quoteButton,quoteStrip,picture,certificates,email,phone,whatsapp} from './layout.mjs'
import {feature,faq} from './home.mjs'
import {sizes,specialFormats,defaultStockSize} from './content/formats.mjs'
import {shop,storeVariants} from './storefront.mjs'

const sizeLabel=(d,h)=>`${d} × ${h}`.replaceAll('.',',')

function sizePicker(){
  const measures=Object.fromEntries(dimensions.map(([key,d,h])=>[key,sizeLabel(d,h)+' mm']))
  return `<details class="size-picker" id="sizes">
    <summary><span id="size-title">Scegli il formato</span><span class="pack-summary"></span></summary>
    <fieldset aria-labelledby="size-title">
      <div class="options">${storeVariants.map(({size,storeId,unitsPerCarton,estimateCents})=>`<label class="format"><input type="radio" name="size" data-variant="${storeId}" data-measure="${measures[size]}" value="${size}" data-cents="${estimateCents}" data-count="${unitsPerCarton}" ${size===defaultStockSize?'checked':''}><span>${size}</span></label>`).join('')}</div>
      <div class="measure">Diametro × altezza<output data-measurement>${measures[defaultStockSize]}</output></div>
      <a class="table-link" href="#dimensions">Guida alle misure</a>
    </fieldset>
    <div class="quantity">
      <label for="cartons">Numero di cartoni</label>
      <div class="counter"><button type="button" class="bare" aria-label="Togli un cartone" data-count-step="-1">${icon('minus')}</button><input id="cartons" inputmode="numeric" required type="number" step="1" min="1" max="9999999" value="1"><button type="button" class="bare" aria-label="Aggiungi un cartone" data-count-step="1">${icon('plus')}</button></div>
    </div>
    <div class="totals" aria-live="polite"><span id="pack-size"></span><strong id="pack-total"></strong></div>
    <div class="totals estimate"><span id="unit-price"></span><strong id="carton-total"></strong></div>
    <small class="price-source">Prezzi indicativi dello shop TinCaviar. Verifica il totale e le spese di spedizione prima di confermare l’ordine.</small>
  </details>`
}
const counts=Object.fromEntries(sizes)
const specialCounts=Object.fromEntries(specialFormats.map(f=>[f.id,f.referenceUnitsPerCarton]))
export const formatChart=`<table class="size-table" aria-label="Linea Prestige, dimensioni indicative e quantità per cartone">
  <thead><tr><th>Peso netto</th><th>Diametro × altezza (mm)</th><th>Pezzi per<br>cartone</th></tr></thead>
  <tbody>${dimensions.map(([size,d,h])=>`<tr data-format="${size}"><th scope="row">${size}</th><td>${sizeLabel(d,h)}</td><td>${counts[size]?counts[size]:`<button class="bare text-link" data-quote="special-caviar-tins" data-size="${size}" aria-label="Richiedi un preventivo per il formato da ${size}">Preventivo</button>`}</td></tr>`).join('')}</tbody>
</table>
<p class="chart-note">Per il formato da 10 g, un cartone contiene ${counts['10 g']} lattine. Per i formati speciali il catalogo indica <a href="/caviar-tin-125g/">${specialCounts['125g']} lattine da 125 g per cartone</a> e <a href="/caviar-tin-200g/">${specialCounts['200g']} lattine da 200 g per cartone</a>. Chiedi conferma nel preventivo.</p>
<p class="chart-note">Il catalogo riporta le stesse misure per 200 g e 250 g. Prima di ordinare etichette o inserti, chiedi il disegno tecnico del formato scelto.</p>
<a class="text-link" download href="/downloads/tincaviar-formats.csv">Scarica la tabella delle quantità per cartone (CSV)</a>`
const turnPage = `<button type="button" class="bare" aria-label="Immagine precedente" data-shift="-1">${icon('prev')}</button>
  <button type="button" class="bare" aria-label="Immagine successiva" data-shift="1">${icon('next')}</button>`
const lightbox = `<dialog class="photo-view" aria-label="Visualizza a schermo intero">
  <button class="bare" data-close aria-label="Chiudi immagine" autofocus>${icon('close')}</button>
  <button class="bare" data-enlarge aria-label="Ingrandisci" aria-pressed="false"></button>
  <div class="photo-browse">${turnPage}</div><p role="status"></p>
</dialog>`
function gallery(p,note=''){
  const target=p.key==='custom'?'#sample-view':'#showroom'
  return `<div class="panorama" role="region" aria-label="Galleria immagini · ${p.name}">
    <div class="gallery-media">
      <div class="film">${p.gallery.map(({src,alt,title,caption},index)=>{
        const inHand=src==='/images/tin-in-hand.webp'
        const source=src.startsWith('/products/')?'Foto TinCaviar':inHand?'Foto dal catalogo':'Illustrazione'
        const cover=index===0 && p.key!=='custom'
        const image=picture(src,source+' · '+alt,cover?'eager':'lazy')
        // The custom gallery follows the interactive designer. Keep the original
        // URLs for non-scripted visits, WordPress and the full-screen viewer.
        const photo=p.key==='custom'?`<picture style="display:contents"><source data-tc-model media="(scripting:enabled)" srcset="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">${image}</picture>`:image
        const scene=src.includes('/campaign/')
        return `<figure class="shot${src.includes('/studio/')?' rendered':''}${inHand?' handheld':''}${src.startsWith('/products/')||scene?' isolated':''}"${source==='Illustrazione'?'':' data-credit="'+source+'"'}>
          ${scene?`<div class="scene">${photo}</div>`:photo}
          ${cover?`<small class="cover-label">${p.key==='gift'?'Il tuo cofanetto':'Otto formati a scelta'}</small>`:`<figcaption><h2>${title}</h2>${caption?`<p>${caption}</p>`:''}</figcaption>`}
        </figure>`
      }).join('')}</div>
      <div class="film-actions" hidden>
        <div class="photo-browse">${turnPage}</div>
        <span class="photo-count" aria-live="polite"></span>
        <div class="photo-track">${p.gallery.map(({title},n)=>`<button class="bare" aria-label="Mostra ${title}" data-index="${n}"></button>`).join('')}</div>
        <button type="button" class="bare" aria-label="Visualizza a schermo intero" aria-haspopup="dialog" data-magnify>${icon('zoom')}</button>
      </div>
      <a class="view-3d" href="${target}" aria-label="Esplora il modello 3D"><i>${icon('cube')}</i>3D</a>
    </div>${note}
  </div>`
}
const sizesFeature={heading:'Formati della linea Prestige',body:'Le misure riportate nel catalogo sono indicative. Prima di stampare le etichette o scegliere un cofanetto, verifica il disegno tecnico della lattina.',src:'/images/brochure-stack.webp',alt:'Lattine dorate della linea Prestige di diversi formati, impilate in ordine di grandezza',action:formatChart,style:'paper dimensions'}
export function detail(p,designer,assembly,live,note) {
  const empty=p.key==='empty'
  const specs=rows=>`<dl class="specs">${rows.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`
  const head=p.key==='custom'?designer+`<section id="gallery" class="lookbook editorial">${gallery(p,note)}</section>`:
    `<section id="gallery" class="lookbook product-main ${empty?'loose':'boxed'}">
      ${gallery(p)}
      <div class="product-info"><div>
        <h1>${p.name}</h1>
        ${empty?sizePicker():specs(p.specs.slice(1,2))}
        <div class="product-actions">
          ${quoteButton('Richiedi un preventivo',p.slug)}${empty?'':button('Anteprima personalizzata','/custom-caviar-tins/?gift=1','outline')}
          <a class="text-link" href="#showroom">Esplora il modello 3D</a>
        </div>
        ${note}
        <p>${empty?'Ti aiutiamo a scegliere tra <a class="material-link" href="/tinplate-caviar-tins/">banda stagnata</a> e <a class="material-link" href="/aluminium-caviar-tins/">alluminio</a>. Per ciascuno degli otto formati standard verifichiamo corpo e coperchio e calcoliamo con te il numero di cartoni.':'Nell’esempio, l’inserto accoglie la lattina e la chiave di apertura. Ti confermeremo la disponibilità del cofanetto e gli accessori inclusi nel preventivo.'}</p>${empty?'':specs(p.specs.filter((_,i)=>i!==1))}
        <div class="product-actions">
          <nav aria-label="Informazioni e acquisto">
            <a href="#specification">${empty?'Dettagli del prodotto':'Lattine compatibili'}${icon('down')}</a>
            ${empty?`<a href="${shop}" data-shop>Vai al carrello${icon('next')}</a>`:`<a href="#pairings">Completa il cofanetto${icon('down')}</a>`}
          </nav>
          <a class="product-family" href="/caviar-tins/">${empty?'Linea Prestige':'Confezioni regalo'}</a>
        </div>
      </div></div>
    </section>`
  return head+lightbox+live+specSupport(p)+(empty?'<div id="dimensions">'+feature(sizesFeature)+'</div>':assembly)
}
function banner(title,text,img,alt,action='') {
  return `<section class="banner">${picture(img,alt,'eager')}<div class="wrap"><h1>${title}</h1><p>${text}</p>${action}</div></section>`
}
export const distributionPage = banner('Da Roma e New York <br>in tutto il mondo','Indicaci dove e quando ti servono le lattine. Verifichiamo le scorte per ogni formato e ti proponiamo la spedizione più adatta al tuo ordine.','/images/warehouse.jpg','Cartoni di lattine per caviale sugli scaffali del magazzino',quoteButton('Verifica la disponibilità','wholesale-caviar-tins'))+
 network('delivery')+feature({
   heading:'Ordini per cartone',body:'Per le lattine vuote standard il minimo è un cartone per formato. Puoi riunire più formati in un solo preventivo. Per la merce disponibile a magazzino, la consegna espressa richiede in genere da 24 a 72 ore, secondo la destinazione. Per le spedizioni dalla Cina richiedi una stima dedicata.',src:'/images/campaign/dispatch-carton.webp',alt:'Esempio di imballaggio con lattine dorate disposte in file nel cartone',action:button('Scegli il formato','/empty-caviar-tins/#sizes','outline')
 })+`<div id="partners">`+feature({
   heading:'Diventa distributore',body:'Quali marchi e laboratori servi nella tua zona? In base ai formati più richiesti e alla frequenza degli ordini, valutiamo insieme le condizioni di fornitura per lattine, cofanetti e chiavi di apertura.',src:'/images/campaign/partners.webp',alt:'Lattina dorata, lattina con marchio stampato e chiave di apertura',
   action:'<button type="button" class="btn outline" data-quote="wholesale-caviar-tins" data-notes="Vorrei valutare la distribuzione dei prodotti TinCaviar nella mia zona.">Proponi una collaborazione</button>',style:'paper reverse'
 })+'</div>'

const evidence = `<section id="documentation" class="wrap faq"><div><h2>Documentazione tecnica</h2></div><div class="questions"><details><summary>Chi produce le lattine per caviale?${icon("plus")}</summary><p>TinCaviar si avvale di produttori specializzati. A Shanghai, il team di LuxurEat China Ltd verifica i fornitori, coordina gli ordini e segue le richieste di esportazione. Una volta scelto il formato, puoi chiederci il nome del produttore.</p></details><details><summary>Quali documenti servono per i materiali a contatto con gli alimenti?${icon("plus")}</summary><p>Indicaci il mercato di destinazione e richiedi la documentazione relativa al corpo della lattina, al coperchio e al rivestimento interno a contatto con gli alimenti. Prima di ordinare, verifica che i codici dei componenti coincidano con quelli riportati nei documenti.</p></details><details><summary>Come si verifica la riciclabilità della confezione?${icon("plus")}</summary><p>Controlla i materiali della lattina, del rivestimento, dell’etichetta e dell’inserto. Prima di usare la dicitura «100% riciclabile», verifica che sia documentata per quella confezione e per il mercato di destinazione. Possiamo aiutarti a richiedere i dati ai fornitori.</p></details></div></section>`
export const about = `<section class="banner story-cover">
    ${picture('/images/brochure-reflection.webp','Lattina dorata TinCaviar riflessa su una superficie nera','eager')}
    <div class="wrap"><small class="service-label">La storia di TinCaviar</small>
    <h1>Conosciamo il caviale.</h1>
    <p>Per questo conosciamo le esigenze di chi lo confeziona. Con CaviarEat riconfezioniamo il caviale delle Original Tin nei formati destinati alla vendita. Da questa esperienza nasce TinCaviar.</p></div>
  </section>`+
 feature({heading:'Roberto Ugolini, fondatore di TinCaviar',body:'Dal commercio del tartufo italiano a oltre dieci anni nel mondo del caviale. Per CaviarEat, Roberto Ugolini ha sviluppato una linea di lattine per la vendita al dettaglio. Oggi mettiamo questa esperienza al servizio dei produttori e dei marchi che vogliono creare la propria confezione.',src:'/images/roberto.jpg',alt:'Roberto Ugolini, fondatore di TinCaviar',action:button('Scopri i prodotti','/caviar-tins/','outline'),style:'portrait'})+
 `<section class="paper"><div class="wrap origins">
    <article>${picture('/images/store-farm.webp','Vasche galleggianti per l’allevamento di storioni su un lago di montagna')}
      <h2>Dall’allevamento al punto vendita</h2><p>Allevatori e importatori trasportano spesso il caviale in Original Tin (OT). Da uno stesso lotto si possono ricavare lattine da 30 g per i negozi e formati più grandi per i ristoranti. Per ogni formato valutiamo con te il coperchio e lo spazio per il logo, il lotto e i dati di tracciabilità.</p>
      ${button('Original Tin (OT)','/original-caviar-tins/','outline')}
    </article>
    <article>${picture('/images/store-fair.webp','Il team di CaviarEat incontra i clienti in fiera')}
      <h2>Una rete internazionale</h2><p>Ugolini Group opera in Italia, Stati Uniti, Cina e Thailandia. A Shanghai, il team di LuxurEat China Ltd coordina i fornitori e segue gli ordini e le esportazioni. Da Roma e New York spediamo i formati a magazzino.</p>
      ${button('Acquisti in Cina','/caviar-tins-china/','outline')}
    </article>
 </div></section>`+
 feature({heading:'Nel laboratorio di riconfezionamento',body:'Partiamo dal peso di ogni porzione e dalla macchina che usi per chiudere le lattine. Ti aiutiamo a verificare le misure del corpo e del coperchio e a richiedere la documentazione sui materiali.',src:'/images/packing.jpg',alt:'Operatore al lavoro nel laboratorio di riconfezionamento del caviale',action:button('Consulta le certificazioni (PDF)',certificates,'outline'),style:'reverse'})+'<div class="paper">'+evidence+'</div>'+quoteStrip
export const contact = `<div class="paper"><section class="contact wrap">
  <div><small class="service-label">Contatta TinCaviar</small>
    <h1>Parliamo del tuo progetto</h1>
    <p>Raccontaci come vuoi presentare il tuo caviale. Ti aiutiamo a scegliere la confezione e prepariamo una proposta per i tuoi formati e le tue quantità.</p>
    <div class="contact-topics" role="group" aria-label="Richiedi un preventivo">
      <button class="bare" data-quote="oem-caviar-tins" aria-haspopup="dialog">Personalizzazione e private label ${icon('next')}</button>
      <button class="bare" data-quote="empty-caviar-tins" aria-haspopup="dialog">Lattine vuote a cartone ${icon('next')}</button>
      <button class="bare" data-quote="wholesale-caviar-tins" aria-haspopup="dialog">Forniture e spedizioni ${icon('next')}</button>
      <button class="bare" data-quote="machines-accessories" aria-haspopup="dialog">Macchinari e accessori ${icon('next')}</button>
    </div>
    <a class="text-link" href="/custom-caviar-tins/">Prova il tuo logo sulla lattina</a>
    <dl class="specs"><div><dt>E-mail</dt><dd>${email}</dd></div><div><dt>Telefono</dt><dd>${phone}</dd></div><div><dt>WhatsApp</dt><dd>${whatsapp.replace('WhatsApp ','')}</dd></div><div><dt>Sede in Italia</dt><dd>Via Tuscania 9<br>01028 Orte (VT), Italia</dd></div><div><dt>Acquisti in Cina</dt><dd><a class="text-link" href="/caviar-tins-china/">Il team di Shanghai</a></dd></div></dl>
  </div>
  ${picture('/images/brochure-table.webp','Tre lattine dorate per caviale, spezie e utensili da cucina su un tavolo di legno','eager')}
</section></div>${faq}`

function specSupport(p) {
  const {heading,text,note,links,specTitle,moreTitle,more}=p.support
  return `<section id="specification" class="paper"><div class="wrap specification">
    <div>
      <h2>${heading}</h2><p>${text}</p>
      <div class="product-actions">
        <button class="btn" data-quote="${p.slug}" data-notes="${note}">Richiedi le specifiche</button>
        <button class="bare text-link" data-quote="${p.slug}" data-notes="Vorrei sapere se sono disponibili campioni e conoscere i costi e i tempi di consegna.">Richiedi un campione</button>
      </div>
    </div>
    <div class="product-docs">
      <details open><summary>${specTitle}${icon('plus')}</summary>
        <dl class="specs">${p.specs.map(([key,val])=>`<div><dt>${key}</dt><dd>${val}</dd></div>`).join('')}</dl>
      </details>
      <details><summary>${moreTitle}${icon('plus')}</summary>
        <p>${more}</p>
        <div class="range-jump"><a class="text-link" href="#pairings">Prodotti correlati</a>${links.map(({name,slug})=>`<a class="text-link" href="/${slug}/">${name}</a>`).join('')}
          ${p.key==='custom'?'<a class="text-link" href="/blog/private-label-caviar-packaging/">Guida alla preparazione dei file</a>':''}
        </div>
      </details>
    </div>
  </div></section>`
}
