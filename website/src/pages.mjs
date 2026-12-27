import {dimensions} from './scene/formats.js'
import {network} from './network.mjs'
import {icon} from './icons.mjs'
import {button,quoteButton,quoteStrip,picture,shop,certificates,email,phone,whatsapp} from './layout.mjs'
import {collection,feature,faq} from './home.mjs'
import catalog from './catalog.json' with {type:'json'}
import {galleryKeys,studioKeys} from './selection.mjs'

const finishes={Gold:'Oro',Silver:'Argento',Black:'Nero'}

const sizeLabel=(d,h)=>`${d} × ${h}`.replaceAll('.',',')

function sizePicker(item){
  const packs = Object.fromEntries(item.specs)
  const measures=Object.fromEntries(dimensions.map(([key,d,h])=>[key,sizeLabel(d,h)+' mm']))
  return `<div class="size-picker" id="sizes">
    <fieldset><legend>Scegli il formato</legend><a class="table-link" href="#dimensions">Guida alle misure</a>
      <div class="options">${item.sizes.map(size=>`<label class="format"><input type="radio" name="size" data-variant="${item.shopVariants[size]}" data-measure="${measures[size]}" value="${size}" data-cents="${item.cartonCents[size]}" data-count="${parseInt(packs[size])}" ${size==='30 g'?'checked':''}><span>${size}</span></label>`).join('')}</div>
      <div class="measure">Diametro × altezza<output data-measurement>${measures['30 g']}</output></div>
    </fieldset>
    <div class="quantity">
      <label for="cartons">Numero di cartoni</label>
      <div class="counter"><button type="button" class="bare" aria-label="Togli un cartone" data-count-step="-1">${icon('minus')}</button><input id="cartons" inputmode="numeric" required type="number" step="1" min="1" max="9999999" value="1"><button type="button" class="bare" aria-label="Aggiungi un cartone" data-count-step="1">${icon('plus')}</button></div>
    </div>
    <div class="totals" aria-live="polite"><span id="pack-size"></span><strong id="pack-total"></strong></div>
    <div class="totals estimate"><span id="unit-price"></span><strong id="carton-total"></strong></div>
    <small class="price-source">Prezzi indicativi dello shop TinCaviar. Verifica il totale e le spese di spedizione prima di confermare l’ordine.</small>

  </div>`
}
const counts=Object.fromEntries(catalog[0].specs)
export const formatChart=`<table class="size-table" aria-label="Linea Prestige, dimensioni indicative e quantità per cartone">
  <thead><tr><th>Peso netto</th><th>Diametro × altezza (mm)</th><th>Pezzi per<br>cartone</th></tr></thead>
  <tbody>${dimensions.map(([size,d,h])=>`<tr data-format="${size}"><th scope="row">${size}</th><td>${sizeLabel(d,h)}</td><td>${counts[size]?parseInt(counts[size]):`<button class="bare text-link" data-quote="special-caviar-tins" data-size="${size}" aria-label="Richiedi un preventivo per il formato da ${size}">Preventivo</button>`}</td></tr>`).join('')}</tbody>
</table>
<p class="chart-note">Per il formato da 10 g, un cartone contiene ${parseInt(counts['10 g'],10)} lattine. Per i formati speciali richiedi un preventivo. Secondo il catalogo, ogni cartone contiene <a href="/caviar-tin-125g/">300 pezzi per il formato da 125 g</a> e <a href="/caviar-tin-200g/">140 pezzi per quello da 200 g</a>.</p>
<a class="text-link" download href="/downloads/tincaviar-formats.csv">Scarica la tabella delle quantità per cartone (CSV)</a>`
const photos=[
  [[0,'Lattina e coperchio dorati',''],
   [1,'Una linea, più formati','Verifica il diametro compatibile con la tua linea di confezionamento e scegli l’altezza in base al peso netto.'],
   [2,'La guarnizione del coperchio','La guarnizione chiara sul lato interno del coperchio poggia sul bordo della lattina.'],
   [3,'Dalla degustazione alla ristorazione','Il diametro e l’altezza cambiano in base al formato.'],
   [4,'Dopo il riconfezionamento','Prendi in mano il campione per valutare la facilità di apertura e le proporzioni della confezione.']],
  [[2,'Una confezione coordinata','Accosta il coperchio e la chiave di apertura al cucchiaino in madreperla per confrontare i riflessi dei materiali.'],
   [0,'Lo spazio per il logo','Posiziona il marchio al centro e disponi lungo il bordo la varietà, il peso netto e le altre informazioni sul prodotto.'],
   [1,'Il cofanetto','La chiave di apertura riprende la finitura dorata del coperchio. L’inserto nero tiene separati i due elementi.'],
   [3,'Sotto il coperchio','Osserva il profilo del bordo e l’interno del coperchio. Per il colore del rivestimento, fai riferimento al campione.']],
  [[0,'All’apertura del cofanetto','L’inserto ha due sedi, una per la lattina e una per la chiave di apertura.'],
   [1,'La lattina nel cofanetto','Usa il campione per controllare l’orientamento del logo, il colore del coperchio e la sagoma dell’inserto.']]
]
for(const [i,p] of catalog.entries()){
  if(!studioKeys.has(galleryKeys[p.slug]))continue
  const n=p.images.length
  photos[i].splice(i===1?1:0,0,[n,'Vista d’insieme','Verifica la finitura sul campione.'])
  photos[i].splice(3,0,[n+1,'Vista dall’alto','Per le misure fanno fede i disegni tecnici approvati.'])
}
const turnPage = `<button type="button" class="bare" aria-label="Immagine precedente" data-shift="-1">${icon('prev')}</button>
  <button type="button" class="bare" aria-label="Immagine successiva" data-shift="1">${icon('next')}</button>`
const lightbox = `<dialog class="photo-view" aria-label="Visualizza a schermo intero">
  <button class="bare" data-close aria-label="Chiudi immagine" autofocus>${icon('close')}</button>
  <button class="bare" data-enlarge aria-label="Ingrandisci" aria-pressed="false"></button>
  <div class="photo-browse">${turnPage}</div><p role="status"></p>
</dialog>`
function gallery(p,i,viewer=''){
  return `<div class="panorama" role="region" aria-label="Galleria immagini · ${p.name}">
    <div class="film">${photos[i].map(([n,title,caption],index)=>{
      const src=p.images[n]
      const source=src.startsWith('/products/')?'Foto TinCaviar':src.startsWith('/images/brochure-')?'Foto dal catalogo':'Rendering 3D'
      const cover=index===0 && viewer
      return `<figure class="shot${src.includes('/studio/')?' rendered':''}${src.startsWith('/products/')||src.includes('/campaign/')?' isolated':''}">
        ${picture(src,source+' · '+p.alts[n],cover?'eager':'lazy')}
        ${cover?`<small class="render-label">${source}</small>`:`<figcaption><small>${source}</small><h2>${title}</h2>${caption?`<p>${caption}</p>`:''}</figcaption>`}
      </figure>`
    }).join('')}</div>
    ${viewer?`<div class="product-model" inert>${viewer}</div>`:''}
    <div class="film-actions" hidden>
      <div class="photo-browse">${turnPage}</div>
      <span class="photo-count" aria-live="polite"></span>
      <div class="photo-track">${photos[i].map(([,title],n)=>`<button class="bare" aria-label="Mostra ${title}" data-index="${n}"></button>`).join('')}</div>
      <button type="button" class="bare" aria-label="Visualizza a schermo intero" aria-haspopup="dialog" data-magnify>${icon('zoom')}</button>
    </div>
    ${viewer?`<button class="bare" data-viewer aria-pressed="false" aria-controls="showroom" hidden>Anteprima 3D</button>`:''}
  </div>`
}
const sizesFeature={heading:'Formati della linea Prestige',body:'Le misure riportate nel catalogo sono indicative. Prima di stampare le etichette o scegliere un cofanetto, verifica il disegno tecnico della lattina.',src:'/images/brochure-stack.webp',alt:'Lattine dorate della linea Prestige di diversi formati, impilate in ordine di grandezza',action:formatChart,style:'paper dimensions'}
export function detail(p,i,viewer,assembly) {
  const empty=i===0
  const head=i===1?viewer+`<section id="gallery" class="lookbook editorial">${gallery(p,i)}</section>`:
    `<section id="gallery" class="lookbook product-main ${empty?'loose':'boxed'}">
      ${gallery(p,i,viewer)}
      <div class="product-info"><div>
        <a class="product-family" href="/caviar-tins/">${empty?'Linea Prestige':'Confezioni regalo'}</a>
        <h1>${p.name}</h1>
        <p>${empty?'Chiedici informazioni sulle lattine in <a class="material-link" href="/tinplate-caviar-tins/">banda stagnata</a> o in <a class="material-link" href="/aluminium-caviar-tins/">alluminio</a>. Gli otto formati standard si ordinano a cartoni interi. Verifica i materiali del corpo e del coperchio per il formato scelto.':'L’inserto del cofanetto nero accoglie la lattina e la chiave di apertura. Chiedi un preventivo per il set completo. Ti confermeremo le misure dell’inserto, gli accessori e la disponibilità.'}</p>
        ${empty?sizePicker(p):`<dl class="specs">${p.specs.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`}
        <div class="product-actions">${empty?'':button('Anteprima personalizzata','/custom-caviar-tins/?gift=1')}${quoteButton('Richiedi un preventivo',p.slug)}
          <nav aria-label="Informazioni e acquisto">
            <a href="#specification">${empty?'Dettagli del prodotto':'Lattine compatibili'}${icon('down')}</a>
            ${empty?`<a href="${shop}" data-shop>Vai al carrello${icon('next')}</a>`:`<a href="/caviar-tin-opener/">Chiave di apertura${icon('next')}</a>`}
          </nav>
        </div>
      </div></div>
    </section>`
  return head+lightbox+specSupport(p,i)+(empty?'<div id="dimensions">'+feature(sizesFeature)+'</div>':assembly)+collection(p.slug)
}
function banner(title,text,img,alt,action='') {
  return `<section class="banner">${picture(img,alt,'eager')}<div class="wrap"><h1>${title}</h1><p>${text}</p>${action}</div></section>`
}
export const distributionPage = banner('Da Roma e New York<br>in tutto il mondo','Da Roma e New York forniamo imballaggi a produttori, importatori e aziende di riconfezionamento del caviale. Indicaci la destinazione per verificare le scorte nel magazzino più vicino.','/images/warehouse.jpg','Cartoni di lattine per caviale sugli scaffali del magazzino',quoteButton('Verifica la disponibilità','wholesale-caviar-tins'))+
 network('delivery')+feature({
   heading:'Ordini per cartone',body:'L’ordine minimo è di un cartone per formato standard. Puoi riunire più formati in un solo preventivo. Per la merce a magazzino i tempi indicativi di consegna con corriere espresso sono di 24–72 ore, in base alla disponibilità e alla destinazione. Per le spedizioni dalla Cina confermiamo i tempi di volta in volta.',src:'/images/campaign/dispatch-carton.webp',alt:'Esempio di imballaggio con lattine dorate disposte in file nel cartone',action:button('Scegli il formato','/empty-caviar-tins/#sizes','outline')
 })+`<div id="partners">`+feature({
   heading:'Diventa distributore',body:'Rifornisci allevamenti di storioni, aziende di lavorazione del caviale o marchi privati? Raccontaci in quali mercati operi e quali formati ti servono per una fornitura continuativa. Verificheremo anche la disponibilità delle chiavi di apertura e dei cofanetti che ti interessano.',src:'/images/campaign/partners.webp',alt:'Lattina dorata, lattina con marchio stampato e chiave di apertura',
   action:'<button type="button" class="btn outline" data-quote="wholesale-caviar-tins" data-notes="Vorrei valutare la distribuzione dei prodotti TinCaviar nella mia zona.">Proponi una collaborazione</button>',style:'paper reverse'
 })+'</div>'

const evidence = `<section id="documentation" class="wrap faq"><div><h2>Documentazione tecnica</h2></div><div class="questions"><details><summary>Chi produce le lattine per caviale?${icon("plus")}</summary><p>TinCaviar si avvale di produttori specializzati. A Shanghai, il team di LuxurEat China Ltd verifica i fornitori, coordina gli ordini e segue le richieste di esportazione. Una volta scelto il formato, puoi chiederci il nome del produttore.</p></details><details><summary>Quali documenti servono per i materiali a contatto con gli alimenti?${icon("plus")}</summary><p>Indicaci il mercato di destinazione e richiedi la documentazione relativa al corpo della lattina, al coperchio e al rivestimento interno a contatto con gli alimenti. Prima di ordinare, verifica che i codici dei componenti coincidano con quelli riportati nei documenti.</p></details><details><summary>Come si verifica la riciclabilità della confezione?${icon("plus")}</summary><p>Controlla i materiali della lattina, del rivestimento, dell’etichetta e dell’inserto. Prima di usare la dicitura «100% riciclabile», verifica che sia documentata per quella confezione e per il mercato di destinazione. Possiamo aiutarti a richiedere i dati ai fornitori.</p></details></div></section>`
export const about = `<section class="banner story-cover">
    ${picture('/images/brochure-reflection.webp','Lattina dorata TinCaviar riflessa su una superficie nera','eager')}
    <div class="wrap"><h1>La storia<br>di TinCaviar</h1>
    <p>Ogni consegna di caviale è diversa. Come avere sempre il giusto numero di lattine nei formati che servono? È la domanda da cui siamo partiti, in un laboratorio di riconfezionamento.</p></div>
  </section>`+
 feature({heading:'Come nasce TinCaviar',body:'Roberto Ugolini, fondatore di TinCaviar, ha iniziato la sua attività nel commercio del tartufo italiano. Dopo oltre dieci anni nel settore del caviale, ha sviluppato una linea di lattine per la vendita al dettaglio, pensata per CaviarEat, che riconfeziona il caviale delle Original Tin in formati più piccoli.',src:'/images/roberto.jpg',alt:'Roberto Ugolini, fondatore di TinCaviar',action:button('Scopri i prodotti','/caviar-tins/','outline'),style:'portrait'})+
 `<section class="paper"><div class="wrap origins">
    <article>${picture('/images/store-farm.webp','Vasche galleggianti per l’allevamento di storioni su un lago di montagna')}
      <h2>Dall’allevamento al punto vendita</h2><p>Allevatori e importatori trasportano spesso il caviale in Original Tin (OT). Da uno stesso lotto si possono ricavare lattine da 30 g per i negozi e formati più grandi per i ristoranti. Ogni formato richiede coperchi, etichette e cartoni su misura.</p>
      ${button('Original Tin (OT)','/original-caviar-tins/','outline')}
    </article>
    <article>${picture('/images/store-fair.webp','Il team di CaviarEat incontra i clienti in fiera')}
      <h2>Una rete internazionale</h2><p>Ugolini Group opera in Italia, Stati Uniti, Cina e Thailandia. Grazie al team di LuxurEat China Ltd a Shanghai, TinCaviar mette in contatto i marchi e le aziende di riconfezionamento con i fornitori cinesi specializzati nel packaging.</p>
      ${button('Acquisti in Cina','/caviar-tins-china/','outline')}
    </article>
 </div></section>`+
 feature({heading:'Nel laboratorio di riconfezionamento',body:'Chi riconfeziona il caviale calcola il fabbisogno di lattine in base agli arrivi della settimana. Con lo stesso referente puoi ordinare le lattine vuote a cartoni e scegliere come abbinare i coperchi personalizzati ai cofanetti.',src:'/images/packing.jpg',alt:'Operatore al lavoro nel laboratorio di riconfezionamento del caviale',action:button('Consulta le certificazioni (PDF)',certificates,'outline'),style:'reverse'})+'<div class="paper">'+evidence+'</div>'+quoteStrip
export const contact = `<div class="paper"><section class="contact wrap">
  <div><h1>Contatta TinCaviar</h1>
    <p>Per un preventivo sulle lattine vuote, indica il formato, il numero di cartoni e la destinazione. Per <a class="text-link" href="/machines-accessories/">macchinari e accessori</a>, specifica il modello di lattina e l’uso previsto. Puoi scriverci anche per informazioni sugli acquisti e sulle esportazioni dalla Cina.</p>
    <div class="contact-links">${quoteButton()}${button('Personalizza le lattine','/custom-caviar-tins/','outline')}</div>
    <dl class="specs"><div><dt>E-mail</dt><dd>${email}</dd></div><div><dt>Telefono</dt><dd>${phone}</dd></div><div><dt>WhatsApp</dt><dd>${whatsapp.replace('WhatsApp ','')}</dd></div><div><dt>Sede in Italia</dt><dd>Via Tuscania 9<br>01028 Orte (VT), Italia</dd></div><div><dt>Acquisti in Cina</dt><dd><a class="text-link" href="/caviar-tins-china/">Il team di Shanghai</a></dd></div></dl>
  </div>
  ${picture('/images/brochure-table.webp','Tre lattine dorate per caviale, spezie e utensili da cucina su un tavolo di legno','eager')}
</section></div>${faq}`

function specSupport(p,i) {
  const [heading,text,note,links] = [
    ['Verifica le misure prima di ordinare',
     'A parità di peso netto, il diametro e l’altezza della lattina chiusa possono variare. Indicaci le misure del modello che usi. Verifica i disegni di corpo e coperchio, le specifiche dei metalli e del rivestimento interno e la documentazione per il contatto alimentare.',
     'Vorrei conferma del diametro, dell’altezza e del rivestimento interno della lattina scelta. Potete indicarmi la documentazione disponibile per il contatto alimentare, il costo dei campioni e i tempi di consegna?',
     [['Lattine in banda stagnata','tinplate-caviar-tins'],['Lattine in alluminio','aluminium-caviar-tins'],['Lattine sottovuoto','vacuum-caviar-tins'],['Calcola il tuo ordine','wholesale-caviar-tins']]],
    ['Il tuo logo e i colori della lattina',
     'Prova il tuo logo sulle finiture oro, argento e nero. Indica modello e quantità nella richiesta di preventivo per conoscere i colori e le tecniche di stampa disponibili.',
     'Vorrei conoscere i colori disponibili, le tecniche di personalizzazione del logo, l’ordine minimo e i tempi di consegna per il modello scelto.',
     [['Lattine stampate','printed-caviar-tins'],['Produzione OEM','oem-caviar-tins'],['Cofanetti','caviar-gift-boxes']]],
    ['Lattina, chiave e inserto',
     'Nell’esempio, la lattina e la chiave di apertura hanno ciascuna la propria sede. Per verificare la disponibilità di un cofanetto adatto, indicaci il modello di lattina, il formato e il numero di set desiderati.',
     'Vorrei conoscere il costo di un campione, le dimensioni e il materiale dell’inserto, l’ordine minimo e i tempi di produzione dei cofanetti.',
     [['Chiave di apertura','caviar-tin-opener'],['Lattine personalizzate','custom-caviar-tins'],['Cofanetti e degustazione','caviar-gift-accessories']]]
  ][i]
  const details=[...p.specs.slice(0,3),...(p.finishes.length?[['Colore della lattina',p.finishes.map(value=>finishes[value]||value).join(', ')]]:[])]
  return `<section id="specification" class="paper"><div class="wrap specification">
    <div>
      <h2>${heading}</h2><p>${text}</p>
      <div class="product-actions">
        <button class="btn" data-quote="${p.slug}" data-notes="${note}">Richiedi le specifiche</button>
        <button class="bare text-link" data-quote="${p.slug}" data-notes="Vorrei sapere se sono disponibili campioni e conoscere i costi e i tempi di consegna.">Richiedi un campione</button>
      </div>
    </div>
    <div class="product-docs">
      <details open><summary>${['Lattine vuote standard','Personalizzazione','Composizione del cofanetto'][i]}${icon('plus')}</summary>
        <dl class="specs">${details.map(([key,val])=>`<div><dt>${key}</dt><dd>${val}</dd></div>`).join('')}</dl>
      </details>
      <details><summary>${['Formati speciali e materiali','Grafica e stampa','Lattine e accessori'][i]}${icon('plus')}</summary>
        ${i===0?'<p>Per i formati da 125 g e 200 g richiedi un preventivo dedicato. Prima di scegliere, verifica l’abbinamento tra corpo e coperchio.</p>':i===1?'<p>Riserva uno spazio al numero di lotto e ai dati di tracciabilità. Indica quante etichette ti servono per ciascuna grafica.</p>':'<p>Per realizzare l’inserto su misura servono l’altezza della lattina chiusa e le dimensioni della chiave di apertura.</p>'}
        <div class="range-jump">${links.map(([name,slug])=>`<a class="text-link" href="/${slug}/">${name}</a>`).join('')}
          ${i===1?'<a class="text-link" href="/blog/private-label-caviar-packaging/">Guida alla preparazione dei file</a>':''}
        </div>
      </details>
    </div>
  </div></section>`
}
