import {callingCountries} from './phone.mjs'
import {defaultStockSize} from './content/formats.mjs'
import {quantityLimits} from './workshop/order.js'

const escape = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

// The product picker and the shared quote drawer use the same editable CMS labels.
export const inquiryLabels={
  draftHint:'Potrai inviare la richiesta con gli allegati dalla tua app di posta.',
  download:'Scarica PDF',requiredHint:'I campi contrassegnati con * sono obbligatori.',
  contactHint:'Inserisci l’e-mail o il numero di telefono.',
  fullName:'Nome e cognome',email:'E-mail',phone:'Numero di telefono',prefix:'Prefisso internazionale',
  company:'Azienda',destination:'Paese di destinazione',
  review:'Rivedi la richiesta',products:'Prodotti e quantità',options:'Altre opzioni',
  close:'Chiudi',edit:'Modifica',copy:'Copia il testo'
}

function phonePrefix(savedCountry,title){
  const countries=callingCountries()
  const current=countries.find(item=>item.country===savedCountry)||countries.find(item=>item.country==='IT')
  const options=countries.map(item=>
    `<option value="${item.country}" data-code="${item.code}"${item===current?' selected':''}>${escape(item.name)} (${item.code})</option>`
  ).join('')
  return `<div class="tc-prefix"><span aria-hidden="true">${current.country} ${current.code}</span>
    <select aria-label="${escape(title)}" data-country>${options}</select></div>`
}

// The two ways to reach a buyer are validated together in the shared drawer.
export function quoteContactFields(buyer,labels=inquiryLabels){
  const limits={company:100,fullName:90,email:150,phone:40,destination:80}
  const autocomplete={company:'organization',fullName:'name',email:'email',phone:'tel-national',destination:'country-name'}
  const field=key=>{
    const title=key==='notes'?'Note per il preventivo':escape(labels[key])
    const required=key==='fullName'||key==='destination'
    const type=key==='phone'?'tel':key==='email'?'email':'text'
    const value=escape(buyer[key]??'')
    const input=key==='notes'?
      `<textarea maxlength="1800" name="notes" rows="3" placeholder="Tempi di consegna o altre esigenze">${value}</textarea>`:
      `<input maxlength="${limits[key]}" autocomplete="${autocomplete[key]}" type="${type}" name="${key}" placeholder=" " value="${value}"${required?' required':''}>`
    const prefix=key==='phone'?phonePrefix(buyer.phoneCountry,labels.prefix):''
    return `<div class="tc-field"><div class="tc-control">${prefix}<label>${input}<span>${title}${required?'*':''}</span></label></div>
      <span class="tc-error" id="tc-error-${key}"></span></div>`
  }
  return ['fullName','email','phone','destination','company','notes'].map(field).join('')
}

export function quoteDialog(products) {
  const tins = products.find(product => product.category === 'tins')
  const productOptions = products.map(({ slug, name, category, tailored }) =>
    `<option value="${escape(slug)}" data-category="${escape(category)}"${tailored ? ' data-tailored' : ''}${slug === tins.slug ? ' selected' : ''}>${escape(name)}</option>`
  ).join('')
  const sizes = tins.variants.map(({size,unitsPerCarton}) =>
    `<option value="${escape(size)}" data-pack="${unitsPerCarton}"${size===defaultStockSize?' selected':''}>${escape(size)}</option>`
  ).join('')
  const otherSizes = products.some(p => p.slug === 'special-caviar-tins')

  return `<dialog id="tq-dialog" aria-labelledby="tq-title">
    <div class="tq-head">
      <h2 tabindex="-1" id="tq-title" autofocus>Scegli il prodotto</h2>
      <button type="button" class="tq-close" aria-label="Chiudi la selezione del prodotto">
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          <path d="M5 5l14 14m0-14L5 19" fill="none" stroke="currentColor" stroke-width="1.5"/>
        </svg>
      </button>
    </div>
    <form id="tq-form" class="tq-form tc-body">
      <label class="tq-wide">Prodotto o servizio
        <select name="product">${productOptions}</select>
      </label>
      <div class="tq-design tq-wide" hidden>
        <div class="tq-selection">
          <strong class="tq-package"></strong>
          <details class="tc-specs"><summary>Dettagli del progetto</summary><span class="tq-art"></span></details>
        </div>
        <p class="tq-special-size tq-wide tc-special-size" hidden>Formato speciale. Misure e disponibilità da confermare.</p>
        <p class="tq-attachment"></p>
      </div>
      <a class="tq-customize tq-wide text-link" hidden>Personalizza la lattina con il tuo logo</a>
      <div class="tq-stock tq-wide">
        <div class="tq-lines">
          <div class="tq-line">
            <label>Formato<select name="size">${sizes}</select></label>
            <label>N. cartoni
              <input name="cartons" type="number" inputmode="numeric" min="1" step="1" max="${quantityLimits.cartons}" value="1" required>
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
      <p class="tq-note tq-wide" hidden></p>
      <label hidden><span class="tq-preference"></span>
        <input name="preferred" type="text" maxlength="100" disabled>
      </label>
      <label hidden><span class="tq-units"></span>
        <input name="quantity" type="number" inputmode="numeric" min="1" step="1" max="${quantityLimits.units}" disabled>
      </label>
      <label hidden>Quantità (cofanetti)
        <input name="boxQuantity" type="number" inputmode="numeric" min="1" step="1" max="${quantityLimits.units}" placeholder="Come le lattine" disabled>
      </label>
      <div class="tq-presets tq-wide" hidden>
        <button type="button" data-intent="125 g">125 g</button>
        <button type="button" data-intent="200 g">200 g</button>
        <button type="button" data-intent="">Altro formato</button>
      </div>
      <label class="tq-wide">Note sul prodotto
        <textarea name="notes" rows="2" maxlength="600" placeholder="Logo, data di consegna desiderata o altre esigenze"></textarea>
      </label>
    </form>
    <footer><button type="submit" form="tq-form" class="tq-action tq-to-bag">Aggiungi alla richiesta</button></footer>
  </dialog>`
}
