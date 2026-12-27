import {dining} from './dining.mjs'
import {network} from './network.mjs'
import {icon,linkArrow} from './icons.mjs'
import {picture} from './layout.mjs'
import {galleryKeys,galleryTile} from './selection.mjs'
import catalog from './catalog.json' with {type:'json'}

const compare=`<section id="compare" class="comparison paper" aria-labelledby="compare-title">
  <div class="wrap compare-wrap">
    <figure>
      <div class="wipe" style="--cut:50%">
        <img loading="lazy" src="/images/compare-brand.webp" alt="Lattina TinCaviar nera con scritte dorate dai contorni nitidi e verniciatura uniforme">
        <img loading="lazy" src="/images/compare-plain.webp" alt="Lattina dimostrativa Fine Caviar con scritte dorate poco definite e spazzolatura irregolare sul fianco">
        <canvas aria-hidden="true"></canvas>
        <div class="wipe-line" aria-hidden="true"><span>${icon('prev')}${icon('next')}</span></div>
        <input type="range" min="0" max="100" value="50" aria-label="Trascina per confrontare la stampa meno definita con quella di TinCaviar">
        <canvas class="loupe" aria-hidden="true" hidden></canvas>
        <button type="button" class="bare face-front" aria-label="Ripristina la vista iniziale delle due lattine" title="Ripristina la vista" hidden>${icon('reset')}</button>
        <button type="button" class="bare magnify" aria-label="Attiva la lente e spostala con i tasti freccia" aria-pressed="false" hidden>${icon('zoom')}</button>
      </div>
      <figcaption><span>Stampa poco definita</span>
        <span class="compare-turn" role="group" aria-label="Ruota le due lattine insieme">
          <button type="button" class="bare" data-turn="-1" aria-label="Ruota entrambe le lattine a sinistra">${icon('prev')}</button>
          <button type="button" class="bare spin" title="Ruota di 360°" aria-label="Ruota entrambe le lattine di 360°">
            <svg viewBox="0 0 24 24" class="icon" aria-hidden="true" fill="currentColor">
              <path d="M7.5 4.5 19 12 7.5 19.5Z"/><path d="M6.5 5h3.5v14H6.5zm7.5 0h3.5v14H14z"/>
            </svg>
          </button>
          <button type="button" class="bare" data-turn="1" aria-label="Ruota entrambe le lattine a destra">${icon('next')}</button>
        </span>
        <strong>Stampa TinCaviar</strong>
      </figcaption>
    </figure>
    <div class="service-copy">
      <h2 id="compare-title">Dalla stampa alla spazzolatura</h2>
      <p>Trascina il cursore per confrontare la stampa sul coperchio e la spazzolatura del fianco.<span class="zoom-hint"></span></p>
      <details name="services" open><summary>Definizione della stampa${icon('plus')}</summary><p>Ingrandisci le scritte sotto il logo. A sinistra i contorni sono sfumati, a destra anche i tratti più sottili restano nitidi.</p></details>
      <details name="services"><summary>Uniformità della verniciatura${icon('plus')}</summary><p>Segui il riflesso lungo il bordo dorato. A sinistra la vernice nera presenta lievi variazioni di tono, a destra la superficie riflette la luce in modo uniforme.</p></details>
      <details name="services"><summary>Spazzolatura del fianco${icon('plus')}</summary><p>Ruota le lattine e osserva il riflesso sul fianco. A sinistra la superficie è ondulata e le striature sono irregolari. A destra la grana è più fine e il riflesso è continuo.</p></details>
      <a class="flow-link" href="/custom-caviar-tins/">Prova il tuo logo sulla lattina <span>${linkArrow()}</span></a>
      <p class="sample-note">Entrambe le immagini sono rendering 3D. Verifica la finitura sul campione.</p>
    </div>
  </div>
</section>`
const campaign = `<section class="campaign" aria-label="In evidenza su TinCaviar" aria-roledescription="carosello">
  <div class="campaign-photos">
    <picture>
      <source media="(max-aspect-ratio: 11/10)" srcset="/images/prestige-portrait.webp">
      <source type="image/webp" srcset="/images/campaign/centered/prestige.webp">
      <img fetchpriority="high" src="/images/prestige.webp" alt="Lattina dorata per caviale e coperchio nero e oro TinCaviar su roccia scura e cristalli di ghiaccio">
    </picture>
    <picture aria-hidden="true">
      <source media="(max-aspect-ratio: 11/10)" srcset="/images/campaign/gift-banner-portrait.webp">
      <source type="image/webp" srcset="/images/campaign/centered/gift-banner.webp">
      <img src="/images/campaign/gift-banner.webp" fetchpriority="low" alt="Cofanetto nero e oro aperto su un tronco nel bosco, con lattina personalizzata e chiave di apertura">
    </picture>
    <picture aria-hidden="true">
      <source media="(max-aspect-ratio: 11/10)" srcset="/images/campaign/tools-banner-portrait.webp">
      <source type="image/webp" srcset="/images/campaign/centered/tools-banner.webp">
      <img src="/images/campaign/tools-banner.webp" fetchpriority="low" alt="Chiave di apertura dorata, cucchiaino in madreperla e lattina di caviale su una roccia lungo il torrente">
    </picture>
    <img src="/images/river-sturgeon.webp" fetchpriority="low" alt="Uno storione nuota sopra un fondale di ciottoli, sotto il riflesso degli alberi" aria-hidden="true">
  </div>
  <div class="campaign-titles" aria-live="off" aria-atomic="true">
    <div>
      <h1>Lattine per caviale personalizzate</h1>
      <div><a href="#collection">Scopri i prodotti</a><a href="#designer">Personalizza in 3D</a></div>
    </div>
    <div inert>
      <h2>Cofanetti per caviale</h2>
      <div><a href="/caviar-gift-boxes/">Scopri i cofanetti</a><a href="#assembly">La confezione in 3D</a></div>
    </div>
    <div inert>
      <h2>Macchinari e accessori</h2>
      <div><a href="/machines-accessories/">Tutti i prodotti</a><a href="/caviar-packaging-machines/">Macchine sottovuoto</a></div>
    </div>
    <div inert>
      <h2>Chi siamo</h2>
      <div><a href="/about/">Scopri TinCaviar</a><a href="#dining">Il caviale a tavola</a></div>
    </div>
  </div>
  <div class="campaign-bottom">
    <div class="campaign-count"><span>01</span><i></i>04
      <button type="button" class="bare play-toggle" hidden aria-label="Metti in pausa la presentazione"><svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor"><path d="M3 2h3v12H3zm7 0h3v12h-3z"/><path d="M3 1l11 7-11 7Z"/></svg></button>
    </div>
    <div class="campaign-arrows">
      <button class="bare" aria-label="Immagine precedente">${icon('arrow')}</button>
      <button class="bare" aria-label="Immagine successiva">${icon('arrow')}</button>
    </div>
  </div>
</section>`

const showcase=`<section id="collection" class="showcase paper">
  <div><h2>I nostri prodotti</h2><a class="text-link" href="/caviar-tins/">Scopri le lattine e i cofanetti</a></div>
  <nav aria-label="I nostri prodotti">
    ${[catalog[0],catalog[1],catalog[2],{name:'Macchinari e accessori',slug:'machines-accessories'}].map(p=>`<a href="/${p.slug}/">
      ${p.images?'<div>'+picture('/images/campaign/card-'+galleryKeys[p.slug]+'.webp',p.name+' · Rendering 3D')+'</div>':'<div class="no-photo">Immagine non disponibile</div>'}
      <h3>${p.name}</h3>
    </a>`).join('')}
  </nav>
</section>`

export const home = (designer,assembly,products,trade)=>campaign+showcase+designer+compare+products+assembly+trade+network()+dining()+faq

export const collection = filter=>`<section class="collection wrap" id="products">
  <div class="section-title"><h2>Prodotti correlati</h2></div>
  <div class="product-list related">${catalog.filter(p=>p.slug!==filter).map(p=>`<a href="/${p.slug}/" class="catalog-card">
    <div class="product-photo">${picture(galleryTile(p.slug),p.name)}</div>
    <h3>${p.name}</h3><span class="text-link">Scopri il prodotto</span>
  </a>`).join('')}</div>
</section>`

export const feature = ({heading,body,src,alt,action,style=''})=>`
  <section class="feature ${style}">
    <div class="feature-media">${picture(src,alt)}</div>
    <div class="feature-copy"><h2>${heading}</h2><p>${body}</p>${action}</div>
  </section>`

const faqItems = [
  ['Qual è l’ordine minimo?', 'Per le lattine vuote standard puoi ordinare anche un solo cartone per formato. Per i formati da 10 g, 20 g, 30 g e 50 g ogni cartone contiene 500 lattine. Per il formato da 1 kg ne contiene 36. <a class="text-link" href="/empty-caviar-tins/#dimensions">Vedi le quantità per cartone</a>'],
  ['Quali materiali e modelli posso scegliere?', 'Le lattine vuote sono in <a href="/tinplate-caviar-tins/">banda stagnata</a> o in <a href="/aluminium-caviar-tins/">alluminio</a>. Puoi richiedere informazioni anche sulle lattine sottovuoto, sulle Original Tin (OT) e sui modelli tradizionali o ad apertura facilitata. Verifichiamo per ogni formato quali materiali e coperchi sono disponibili.'],
  ['Posso scegliere il colore della lattina?', 'Nel configuratore 3D puoi provare le finiture oro, argento e nero. Indica nella richiesta il modello e la finitura che preferisci. Se hai un codice colore specifico, comunicacelo per verificarne la fattibilità.'],
  ['Posso usare il mio logo?', 'Sì. Carica il logo per vederlo sul coperchio in 3D. Prima di richiedere il preventivo potrai controllare la grafica e l’anteprima. <a class="text-link" href="/custom-caviar-tins/">Personalizza la lattina</a>'],
  ['Posso usare le lattine per riconfezionare il caviale delle Original Tin?', 'Sì. Per stimare quante lattine ti servono, dividi il peso netto del caviale per il peso di ogni porzione e tieni conto delle perdite durante il travaso. <a class="text-link" href="/blog/repacking-training/">Come organizzare la postazione di lavoro</a>'],
  ['La stessa chiave apre sia le Original Tin sia le lattine più piccole?', 'Dipende dal bordo del coperchio. Inviaci una foto del bordo di entrambe le lattine per verificare se occorre una <a href="/ot-caviar-tin-opener/">chiave per Original Tin</a> o una <a href="/caviar-tin-opener/">chiave per i formati al dettaglio</a>. Puoi chiedere un preventivo separato per chiavi e cofanetti. La disponibilità è da confermare.'],
  ['Vendete anche ai privati?', 'Sì, puoi richiedere lattine vuote, chiavi di apertura e cofanetti anche come privato. Per le lattine standard l’ordine minimo resta di un cartone per formato. Puoi lasciare vuoto il campo «Azienda».'],
  ['Da dove spedite?', 'I formati principali sono a magazzino a Roma e a New York. Per i prodotti disponibili, la consegna con corriere espresso richiede in genere da 24 a 72 ore, a seconda della destinazione. Per forniture di grandi volumi puoi rivolgerti anche al nostro team di Shanghai.'],
  ['Come posso diventare distributore?', 'Indicaci in quali mercati operi, chi sono i tuoi clienti e quali formati vorresti tenere a magazzino. <a class="text-link" href="/distribution/#partners">Scopri come collaborare con noi</a>'],
  ['Per quali macchinari e accessori posso richiedere un preventivo?', 'Puoi richiedere informazioni su <a href="/vacuum-sealer-for-caviar-tins/">macchine per il sottovuoto</a>, <a href="/caviar-repacking-equipment/">attrezzature per il riconfezionamento</a>, chiavi, coperchi, etichette e prodotti per il trasporto refrigerato. Indica il modello di lattina e l’uso previsto. Ti confermeremo disponibilità e compatibilità nel preventivo. <a class="text-link" href="/machines-accessories/">Macchinari e accessori</a>'],
  ['Come verifico se la confezione è riciclabile?', 'Controlla i materiali della lattina, del rivestimento, dell’etichetta e dell’inserto. Consulta poi le indicazioni per la raccolta differenziata nel Paese di vendita. <a class="text-link" href="/about/#documentation">Consulta la documentazione sui materiali</a>'],
  ['Come richiedo un preventivo?', 'Scegli il prodotto, specifica la quantità e indica il Paese di consegna. Potrai rivedere il riepilogo sul tuo dispositivo. <button class="bare text-link" data-quote>Richiedi un preventivo</button>']
]
const anatomy = `<figure id="anatomy" class="cutaway" aria-label="Come è fatta una lattina per caviale">
    <div class="cutaway-view" role="img" aria-label="Vista esplosa della lattina in 3D. Dall’alto si vedono il coperchio, la guarnizione e il corpo.">
      <img src="/images/cutaway.webp" loading="lazy" decoding="async" alt="Vista esplosa della lattina dorata per caviale">
      <canvas aria-hidden="true"></canvas>
      <span class="cutaway-label">Coperchio</span>
      <span class="cutaway-label">Guarnizione</span>
      <span class="cutaway-label">Corpo</span>
    </div>
  </figure>`

export const faq = `<section class="faq wrap" id="faq">
  <div class="faq-head">
    <h2>Domande frequenti</h2><p>Dalla scelta del formato alla richiesta di campioni e all’ordine per cartone</p><a class="text-link" href="/blog/">Leggi la guida all’acquisto</a>
    ${anatomy}
  </div>
  <div class="questions">${faqItems.map(([q,a],i)=>`<details name="faq-answer" ${i===0?'open':''}><summary>${q}${icon('plus')}</summary><p>${a}</p></details>`).join('')}</div>
</section>`

export const rangeLinks = `<nav class="range-links" aria-label="Trova il prodotto adatto">
  <section><h2>Modelli e aperture</h2>
    <a href="/vacuum-caviar-tins/">Lattine sottovuoto</a>
    <a href="/original-caviar-tins/">Original Tin (OT)</a>
    <a href="/traditional-caviar-tins/">Lattine tradizionali</a>
    <a href="/easy-open-caviar-tins/">Lattine ad apertura facilitata</a>
    <a href="/blog/how-to-open-a-caviar-tin/">Come aprire una lattina</a></section>
  <section><h2>Materiali e personalizzazione</h2>
    <a href="/tinplate-caviar-tins/">Lattine in banda stagnata</a>
    <a href="/aluminium-caviar-tins/">Lattine in alluminio</a>
    <a href="/printed-caviar-tins/">Stampa personalizzata</a>
    <a href="/pre-sterilized-caviar-tins/">Lattine presterilizzate</a>
    <a href="/oem-caviar-tins/">OEM e marchio privato</a></section>
  <section><h2>Confezionamento e forniture</h2>
    <a href="/machines-accessories/">Macchinari e accessori</a>
    <a href="/cold-chain-packaging/">Trasporto refrigerato</a>
    <a href="/caviar-tins-china/">Forniture dalla Cina</a>
    <a href="/wholesale-caviar-tins/">Acquisti all’ingrosso</a>
    <a href="/blog/caviar-tin-sizes/">Guida ai formati</a></section>
</nav><p class="range-note">Per i modelli speciali, gli accessori e le finiture occorre verificare la disponibilità con il fornitore.</p>`
