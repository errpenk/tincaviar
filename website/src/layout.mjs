import catalog from './catalog.json' with {type:'json'}
export const certificates = 'https://tincaviar.com/cdn/shop/files/CERTIFICAZIONI_TIN_CAVIAR_1.pdf?v=1779699632'
export const shop = catalog[0].source
export const email = '<a href="mailto:info@tincaviar.com">info@tincaviar.com</a>'
export const phone = '<a href="tel:+39335304243">+39 335 304 243</a>'
export const whatsapp = '<a href="https://wa.me/393476398457" target="_blank" rel="noopener">WhatsApp +39 347 639 8457</a>'
export const button = (text, href, look='') => `<a href="${href}" class="btn ${look}">${text}</a>`
export const quoteButton = (text='Richiedi un preventivo', slug='', look='') => `<button type="button" class="btn ${look}" data-quote="${slug}">${text}</button>`
export const picture = (src,alt,loading='lazy') => `<img loading="${loading}" src="${src}" alt="${alt}">`
export const quoteStrip = `<section class="quote-strip"><div class="wrap"><div><h2>Pianifica il prossimo ordine</h2><p>Scegli modello e formato, poi indica la quantità e il luogo di consegna per rivedere la tua richiesta di preventivo.</p></div>${quoteButton()}</div></section>`

