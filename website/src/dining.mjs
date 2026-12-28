import {icon} from './icons.mjs'
import {stories} from './content/sections.mjs'
import {news} from './content/resources.mjs'

export function dining(){
  return `<section class="dining paper" id="dining" aria-labelledby="dining-title" aria-roledescription="carosello">
    <div class="wrap">
      <div class="dining-head">
        <h2 id="dining-title">Il caviale a tavola</h2>
        <a class="text-link" href="${news}" hreflang="it">Il blog di TinCaviar</a>
      </div>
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
