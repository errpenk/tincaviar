export {certificates} from './content/resources.mjs'
export const salesEmail = 'info@tincaviar.com'
export const salesWhatsApp = 'https://wa.me/393476398457'
export const email = '<a href="mailto:'+salesEmail+'">'+salesEmail+'</a>'
export const phone = '<a href="tel:+39335304243">+39 335 304 243</a>'
export const whatsapp = '<a href="'+salesWhatsApp+'" target="_blank" rel="noopener">WhatsApp +39 347 639 8457</a>'
export const button = (text, href, look='') => `<a href="${href}" class="btn ${look}">${text}</a>`
export const quoteButton = (text='Richiedi un preventivo', slug='', look='') => `<button type="button" class="btn ${look}" data-quote="${slug}">${text}</button>`
export const picture = (src,alt,loading='lazy') => `<img loading="${loading}" src="${src}" alt="${alt}">`
export const quoteStrip = `<section class="quote-strip"><div class="wrap"><div><h2>Parliamo del tuo progetto</h2><p>Dalla finitura al logo, valutiamo insieme i dettagli della tua linea di lattine e prepariamo una proposta su misura.</p></div>${quoteButton('Richiedi una proposta','oem-caviar-tins')}</div></section>`

