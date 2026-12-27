import {icon} from './icons.mjs'

// TinCaviar's seven Italian articles and corresponding covers, from https://tincaviar.com/blogs/news.
const stories=[
  ['Come scegliere e gustare il caviale','Il colore e la grana delle uova, il servizio sul ghiaccio e la scelta del cucchiaino.','tasting','Dettaglio delle uova di caviale nero','come-scegliere-e-gustare-il-caviale-una-guida-per-i-connaisseur','brochure-spoon.webp'],
  ['Gli abbinamenti del caviale','Dai classici blini con panna acida al risotto guarnito con un cucchiaino di caviale.','pairings','Caviale e accompagnamenti a tavola','il-caviale-e-i-suoi-abbinamenti-perfetti-guida-al-matrimonio-di-sapori','brochure-blini.webp'],
  ['Il caviale nelle grandi occasioni','Come portare il caviale in tavola, dalle tartine per il brindisi al piatto principale.','ceremonies','Un cucchiaino di caviale prelevato da una ciotola dorata','caviale-un-simbolo-di-eleganza-nelle-cerimonie-e-nelle-occasioni-speciali'],
  ['Dal Mar Caspio alle tavole europee','La storia del caviale, dalla pesca dello storione agli allevamenti di oggi.','history','Uova ripiene guarnite con caviale nero','il-caviale-dal-mar-caspio-al-piatto-un-viaggio-attraverso-i-secoli'],
  ['Il caviale nella cucina contemporanea','Sushi, ghiaccio e gelatine nelle ricette degli chef che giocano con le consistenze.','cuisine','Gamberi con caviale nero','il-caviale-e-le-tendenze-culinarie-del-futuro-innovazione-e-tradizione'],
  ['Il valore nutrizionale del caviale','Uno sguardo alle proteine, agli acidi grassi e ai sali minerali delle uova di storione.','nutrition','Cofanetto con caviale e cucchiaino in madreperla','caviale-e-benessere-i-benefici-nutrizionali-di-un-lusso-culinario'],
  ['Beluga, Oscietra e Sevruga','Come riconoscere tre varietà di caviale dal profumo e dalla consistenza delle uova.','flavours','Pasta con caviale e aneto','il-caviale-un-tesoro-gastronomico-e-la-sua-arte']
]
export function dining(){
  return `<section class="dining paper" id="dining" aria-labelledby="dining-title" aria-roledescription="carosello">
    <div class="wrap">
      <div class="dining-head">
        <h2 id="dining-title">Il caviale a tavola</h2>
        <a class="text-link" href="https://tincaviar.com/blogs/news" hreflang="it">Il blog di TinCaviar</a>
      </div>
      <nav class="dining-list" id="dining-list" aria-label="Articoli di TinCaviar sul caviale">
        ${stories.map(([title,summary,cover,alt,slug,fallback])=>`<a href="https://tincaviar.com/blogs/news/${slug}" hreflang="it">
          <picture class="dining-photo">
            ${fallback?`<source srcset="/images/dining-${cover}.webp">`:''}
            <img src="/images/${fallback||'dining-'+cover+'.webp'}" loading="lazy" decoding="async" alt="${alt}">
          </picture>
          <h3>${title}${icon('arrow')}</h3>
          <p>${summary}</p>
        </a>`).join('')}
      </nav>
      <div class="dining-controls" hidden>
        <div class="dining-track" aria-hidden="true"></div>
        <button type="button" class="bare" aria-label="Articolo precedente" aria-controls="dining-list">${icon('arrow')}</button>
        <button type="button" class="bare dining-play" aria-label="Pausa scorrimento articoli" aria-controls="dining-list">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <path d="M7 3v14m6-14v14"/><path d="M6 3.5 16 10 6 16.5Z"/>
          </svg>
        </button>
        <button type="button" class="bare" aria-label="Articolo successivo" aria-controls="dining-list">${icon('arrow')}</button>
      </div>
    </div>
  </section>`
}
