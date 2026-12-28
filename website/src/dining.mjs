import {icon} from './icons.mjs'
import {stories} from './content/sections.mjs'
import {news} from './content/resources.mjs'

const controls=id=>`<div class="dining-controls" hidden>
  <div class="dining-track" aria-hidden="true"></div>
  <button type="button" class="bare" aria-label="Articolo precedente" aria-controls="${id}">${icon('arrow')}</button>
  <button type="button" class="bare dining-play" aria-label="Pausa scorrimento articoli" aria-controls="${id}">
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
      <path d="M7 3v14m6-14v14"/><path d="M6 3.5 16 10 6 16.5Z"/>
    </svg>
  </button>
  <button type="button" class="bare" aria-label="Articolo successivo" aria-controls="${id}">${icon('arrow')}</button>
</div>`

export function dining(guides){
  return `<section class="dining paper${guides?' magazine':''}" id="dining" aria-labelledby="dining-title" aria-roledescription="carosello">
    <div class="wrap">
      ${guides?`<div class="dining-head">
        <h2 id="dining-title"><a href="${news}" hreflang="it">Il blog di TinCaviar ${icon('arrow')}</a></h2>
      </div>
      <div class="dining-tabs" role="group" aria-label="Scegli cosa leggere" hidden>
        <button type="button" class="bare" aria-controls="dining-guides" aria-pressed="true">Dalle nostre guide</button>
        <button type="button" class="bare" aria-controls="dining-list" aria-pressed="false">Il caviale a tavola</button>
      </div>
      <nav class="dining-list issue" id="dining-guides" aria-label="Guide al confezionamento">
        ${guides.map(({slug,name,image,alt})=>`<a href="/${slug}/">
          <picture class="dining-photo">
            <img src="${image}" loading="lazy" decoding="async" alt="${alt||''}">
          </picture>
          <h3>${name}${icon('arrow')}</h3>
        </a>`).join('')}
      </nav>
      ${controls('dining-guides')}`:`<div class="dining-head">
        <h2 id="dining-title">Il caviale a tavola</h2>
        <a class="text-link" href="${news}" hreflang="it">Il blog di TinCaviar</a>
      </div>`}
      <nav class="dining-list" id="dining-list" aria-label="Articoli di TinCaviar sul caviale">
        ${stories.map(({title,summary,src,alt,href,fallback})=>`<a href="${href}" hreflang="it">
          <picture class="dining-photo">
            ${fallback?`<source srcset="${src}">`:''}
            <img src="${fallback||src}" loading="lazy" decoding="async" alt="${alt}">
          </picture>
          <h3>${title}${icon('arrow')}</h3>
          <p>${summary}</p>
        </a>`).join('')}
      </nav>
      ${controls('dining-list')}
    </div>
  </section>`
}
