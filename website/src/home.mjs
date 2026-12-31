import slides from './content/campaign.json' with {type:'json'}
import {faqItems} from './content/sections.mjs'
import {dining} from './dining.mjs'
import {network} from './network.mjs'
import {icon,linkArrow} from './icons.mjs'
import {picture} from './layout.mjs'
import {featured} from './content/catalog.mjs'
import {renditions} from './renditions.mjs'
import {guides} from './content/guides.mjs'
import {newsletterAction} from './storefront.mjs'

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
      <p class="sample-note">Ti aiutiamo a scegliere la finitura per il tuo logo. Chiedici un campione per valutare la resa della stampa.</p>
    </div>
  </div>
</section>`
const finishes=[
  ['print','Stampa di precisione','Dettaglio della stampa sul coperchio nero'],
  ['lacquer','Verniciatura uniforme','Vernice nera e filetti dorati lungo il bordo arrotondato del coperchio'],
  ['brush','Spazzolatura fine','Sottili striature parallele sul fianco dorato della lattina']
]
const craft=`<section id="craft" class="paper" aria-labelledby="craft-title">
  <div class="wrap">
    <h2 id="craft-title">La precisione in ogni dettaglio</h2>
    <p>Dalla superficie del metallo alla nitidezza della stampa, ogni dettaglio contribuisce al risultato finale.</p>
    <div class="craft-grid">
      ${finishes.map(([key,title,alt],i)=>`<figure>
        <div class="craft-view">
          <img loading="lazy" decoding="async" width="528" height="440" src="/images/craft-${key}.webp" alt="${alt}">
          <canvas aria-hidden="true"></canvas>
        </div>
        <figcaption><span aria-hidden="true">0${i+1}</span>${title}</figcaption>
      </figure>`).join('')}
    </div>
  </div>
</section>`

// Keep the real sources in the template for desktop, no-script browsers and
// the WordPress image fields. On phones the first slide gets the network first.
const waitForCover = '<source data-tc-wait media="(scripting:enabled) and (max-width:780px),(scripting:enabled) and (pointer:coarse) and (orientation:landscape) and (max-width:1024px) and (max-height:500px)" srcset="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">'
const campaign = `<section class="campaign" aria-label="In evidenza su TinCaviar" aria-roledescription="carosello">
  <div class="campaign-photos">
    ${slides.map(({src,alt,portrait,desktop,scene},i)=>`<picture${scene?` class="${scene}"`:''}${i?' aria-hidden="true"':''}>
      ${i?waitForCover:''}
      ${portrait?`<source media="(max-aspect-ratio: 11/10)" srcset="${portrait}">`:''}
      ${desktop?`<source type="image/webp" srcset="${desktop}">`:''}
      <img ${i?`src="${src}" fetchpriority="low"`:`fetchpriority="high" src="${src}"`} alt="${alt}">
    </picture>`).join('\n    ')}
  </div>
  <div class="campaign-titles" aria-live="off" aria-atomic="true">
    ${slides.map(({title,links},i)=>`<div${i?' inert':''}>
      <h${i?2:1}>${title}</h${i?2:1}>
      <div>${links.map(({href,label})=>`<a href="${href}">${label}</a>`).join('')}</div>
    </div>`).join('\n    ')}
  </div>
  <div class="campaign-bottom">
    <div class="campaign-pages" role="group" aria-label="Scegli un’immagine">
      ${slides.map(({title},i)=>`<button type="button" class="bare" aria-label="${i+1} di ${slides.length} · ${title}" aria-current="${i===0}"></button>`).join('')}
    </div>
    <button type="button" class="bare play-toggle" hidden aria-label="Metti in pausa la presentazione"><svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor"><path d="M3 2h3v12H3zm7 0h3v12h-3z"/><path d="M3 1l11 7-11 7Z"/></svg></button>
  </div>
</section>`

function cardPhoto({name,key}){
  const src='/images/campaign/card-'+key+'.webp'
  // Two columns with room for the 1.045x hover scale.
  const [small]=renditions(src,[704],.525)
  return `<picture class="showcase-photo">${waitForCover}<source data-width="${small.width}" media="${small.media}" srcset="${small.url}">${picture(src,name)}</picture>`
}
const showcase=`<section id="collection" class="showcase paper">
  <div><h2>I nostri prodotti</h2>
    <div class="campaign-intros">${slides.map(({intro},i)=>`<p${i?' inert':''}>${intro}</p>`).join('')}</div>
    <a class="text-link" href="/caviar-tins/">Scopri le lattine e i cofanetti</a>
  </div>
  <nav aria-label="I nostri prodotti">
    ${[...featured,{name:'Macchinari e accessori',slug:'machines-accessories',key:'station'}].map(p=>`<a href="/${p.slug}/">
      <div>${cardPhoto(p)}</div>
      <h3>${p.name}</h3>
    </a>`).join('')}
  </nav>
</section>`

const featuredGuides=[
  'blog/private-label-caviar-packaging',
  'blog/caviar-tin-sizes',
  'blog/how-to-open-a-caviar-tin'
].map(slug=>guides.find(guide=>guide.slug===slug))

const newsletter=`<section id="newsletter" class="paper" aria-labelledby="newsletter-title">
  <div class="wrap">
    <div>
      <h2 id="newsletter-title">Iscriviti alla newsletter</h2>
      <p>Lascia la tua e-mail per ricevere le novità sui prodotti TinCaviar e idee per personalizzare le tue confezioni.</p>
    </div>
    <form method="post" action="${newsletterAction}" accept-charset="UTF-8" aria-labelledby="newsletter-title">
      <input type="hidden" name="form_type" value="customer">
      <input type="hidden" name="utf8" value="✓">
      <input type="hidden" name="contact[tags]" value="newsletter">
      <input type="email" name="contact[email]" autocomplete="email" enterkeyhint="send" placeholder="Indirizzo e-mail" aria-label="Indirizzo e-mail" required>
      <button class="btn" type="submit">Iscriviti</button>
    </form>
    <div class="issue">
      ${featuredGuides.map(({slug,name,image},i)=>`<a href="/${slug}/"${i?' inert':''}>
        <img loading="lazy" src="${image}" alt="">
        <div><span>Dalle nostre guide</span><strong>${name}</strong></div>
        ${icon('arrow')}
      </a>`).join('')}
    </div>
  </div>
</section>`

export const home = (designer,assembly,products,trade)=>campaign+showcase+designer+newsletter+compare+craft+products+assembly+trade+network()+dining()+faq

export const feature = ({heading,body,src,alt,action,style=''})=>`
  <section class="feature ${style}">
    <div class="feature-media">${picture(src,alt)}</div>
    <div class="feature-copy"><h2>${heading}</h2><p>${body}</p>${action}</div>
  </section>`

const anatomy = `<figure id="anatomy" class="cutaway" aria-label="Come è fatta una lattina per caviale">
    <div class="cutaway-view" role="img" aria-label="Vista esplosa della lattina. Dall’alto si vedono il coperchio, la guarnizione e il corpo.">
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
  <section><img loading="lazy" src="/images/tin-in-hand.webp" alt=""><h2>Modelli e aperture</h2>
    <a href="/vacuum-caviar-tins/">Lattine sottovuoto</a>
    <a href="/original-caviar-tins/">Original Tin (OT)</a>
    <a href="/traditional-caviar-tins/">Lattine tradizionali</a>
    <a href="/easy-open-caviar-tins/">Lattine ad apertura facilitata</a>
    <a href="/blog/how-to-open-a-caviar-tin/">Come aprire una lattina</a></section>
  <section><img loading="lazy" src="/images/empty-lid.webp" alt=""><h2>Materiali e personalizzazione</h2>
    <a href="/tinplate-caviar-tins/">Lattine in banda stagnata</a>
    <a href="/aluminium-caviar-tins/">Lattine in alluminio</a>
    <a href="/printed-caviar-tins/">Stampa personalizzata</a>
    <a href="/pre-sterilized-caviar-tins/">Lattine presterilizzate</a>
    <a href="/oem-caviar-tins/">OEM e marchio privato</a></section>
  <section><img loading="lazy" src="/images/warehouse.jpg" alt=""><h2>Confezionamento e forniture</h2>
    <a href="/machines-accessories/">Macchinari e accessori</a>
    <a href="/cold-chain-packaging/">Trasporto refrigerato</a>
    <a href="/caviar-tins-china/">Forniture dalla Cina</a>
    <a href="/wholesale-caviar-tins/">Acquisti all’ingrosso</a>
    <a href="/blog/caviar-tin-sizes/">Guida ai formati</a></section>
</nav><p class="range-note">Per i modelli speciali, gli accessori e le finiture occorre verificare la disponibilità con il fornitore.</p>`
