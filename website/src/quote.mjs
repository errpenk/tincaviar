const escape = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

// Delivery is an explicit build choice. Preview builds can only prepare a draft in the visitor’s own email app.
export function quoteDialog(products, {delivery = false} = {}) {
  const tins = products.find(product => product.category === 'tins')
  const packing = Object.fromEntries(tins.specs)
  const productOptions = products.map(({ slug, name, category }) =>
    `<option value="${escape(slug)}" data-category="${escape(category)}"${slug === tins.slug ? ' selected' : ''}>${escape(name)}</option>`
  ).join('')
  const sizes = tins.sizes.map(size =>
    `<option value="${escape(size)}" data-pack="${parseInt(packing[size], 10)}">${escape(size)}</option>`
  ).join('')
  const otherSizes = products.some(p => p.slug === 'special-caviar-tins')
  const required = delivery ? 'required' : ''

  return `<dialog id="tq-dialog" aria-labelledby="tq-title" aria-describedby="tq-mode">
    <div class="tq-head">
      <h2 tabindex="-1" id="tq-title" autofocus>Richiedi un preventivo</h2>
      <button type="button" class="tq-close" aria-label="Chiudi la richiesta di preventivo">
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          <path d="M5 5l14 14m0-14L5 19" fill="none" stroke="currentColor" stroke-width="1.5"/>
        </svg>
      </button>
    </div>
    <p class="tq-mode" id="tq-mode" role="status"${delivery ? ' hidden' : ''}>${delivery ? '' : 'Controlla la richiesta e aprila nel tuo programma di posta. Il sito non invia messaggi né carica file in automatico.'}</p>
    <div class="tq-design" hidden>
      <div class="tq-selection">
        <strong class="tq-package"></strong>
        <span class="tq-art"></span>
      </div>
      <button type="button" class="tq-save">Scarica l’anteprima 3D</button>
      <p class="tq-attachment"></p>
      <p class="tq-error" role="status"></p>
    </div>
    <form method="dialog" class="tq-form">
      <label class="tq-wide">Prodotto o servizio
        <select name="product">${productOptions}</select>
      </label>
      <a class="tq-customize tq-wide text-link" hidden>Personalizza la lattina in 3D con il tuo logo</a>
      <div class="tq-stock tq-wide">
        <div class="tq-lines">
          <div class="tq-line">
            <label>Formato<select name="size">${sizes}</select></label>
            <label>N. cartoni
              <input name="cartons" type="number" inputmode="numeric" min="1" step="1" max="9999999" value="1" required>
            </label>
            <button type="button" class="tq-remove" aria-label="Rimuovi questo formato" hidden>×</button>
            <small class="tq-subtotal tq-wide"></small>
          </div>
        </div>
        <div class="tq-summary">
          <output class="tq-total" aria-live="polite"></output>
          <button type="button" class="tq-add">Aggiungi formato</button>
        </div>
        ${otherSizes ? `<button type="button" class="tq-special">Chiedi informazioni su 125 g, 200 g o altri formati</button>` : ''}
      </div>
      <p class="tq-note tq-wide" hidden>Indica le caratteristiche e l’uso previsto. Ti confermeremo disponibilità e tempi di consegna.</p>
      <label hidden><span class="tq-preference"></span>
        <input name="preferred" type="text" maxlength="100" disabled>
      </label>
      <label hidden><span class="tq-units"></span>
        <input name="quantity" type="number" inputmode="numeric" min="1" step="1" max="999999999" disabled>
      </label>
      <div class="tq-presets tq-wide" hidden>
        <button type="button" data-intent="125 g">125 g</button>
        <button type="button" data-intent="200 g">200 g</button>
        <button type="button" data-intent="">Altro formato</button>
      </div>
      ${delivery ? '' : '<p class="tq-optional tq-wide">I dati di contatto sono facoltativi.</p>'}
      <label>Nome e cognome<input name="fullName" autocomplete="name" maxlength="90" pattern=".*\\S.*" ${required}></label>
      <label>E-mail<input name="email" type="email" autocomplete="email" maxlength="150" ${required}></label>
      <label>Azienda${delivery ? ' (facoltativa)' : ''}<input name="company" autocomplete="organization" maxlength="100"></label>
      <label>Paese di destinazione<input name="destination" autocomplete="country-name" pattern=".*\\S.*" maxlength="80" ${required}></label>
      <label class="tq-wide">Messaggio${delivery ? ' (facoltativo)' : ''}
        <textarea name="notes" rows="2" maxlength="600" placeholder="Logo, data di consegna desiderata o altre esigenze"></textarea>
      </label>
      <button type="submit" class="tq-action tq-primary tq-wide">Rivedi la richiesta</button>
    </form>
    <div class="tq-review" hidden>
      <section class="tq-files" aria-label="Allegati del progetto" hidden>
        <button type="button" class="tq-file tq-logo" aria-expanded="false" title="Ingrandisci il logo" hidden>
          <img alt="Il tuo logo">
          <span><strong>Logo</strong><span class="tq-filename"></span></span>
        </button>
        <button type="button" class="tq-file tq-preview" aria-expanded="false" title="Ingrandisci l’anteprima 3D" hidden>
          <img alt="Anteprima 3D della confezione personalizzata">
          <span><strong>Anteprima 3D</strong><span class="tq-filename"></span></span>
        </button>
      </section>
      ${delivery ? `<label class="tq-no-preview" hidden>
        <input type="checkbox">
        <span>L’anteprima 3D non è disponibile. Acconsento a inviare la richiesta senza anteprima.</span>
      </label>` : ''}
      <div class="tq-message" tabindex="0" role="region" aria-label="Testo della richiesta"></div>
      <p class="tq-delivery"></p>
      ${delivery?'':'<a class="tq-compose tq-action tq-primary">Apri la bozza nell’app di posta</a>'}
      ${delivery
        ? '<button type="button" class="tq-send tq-action tq-primary" disabled>Invia la richiesta</button>'
        : '<button type="button" class="tq-finish tq-action tq-primary">Chiudi l’anteprima</button>'}
      <p class="tq-status" role="status"></p>
      <div class="tq-tools">
        <button type="button" class="tq-edit">Modifica</button>
        <button type="button" class="tq-copy">Copia il testo</button>
        <a class="tq-download" hidden download>Scarica il logo</a>
      </div>
    </div>
    ${delivery ? `<div class="tq-receipt" hidden>
      <p class="tq-result"></p>
      <p>Numero della richiesta <strong class="tq-reference"></strong></p>
      <button type="button" class="tq-done tq-action tq-primary">Chiudi</button>
    </div>
    <div class="tq-contact">Ufficio commerciale TinCaviar &nbsp; <a href="mailto:info@tincaviar.com">info@tincaviar.com</a></div>` : ''}
  </dialog>`
}
