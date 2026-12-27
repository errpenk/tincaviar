import {linkArrow} from './icons.mjs'

// Positions refer to the storefront's original 1500 × 844 artwork.
const cities = [
  {name:'New York',title:'Magazzino · USA',x:479,y:318,intro:'Per le consegne negli Stati Uniti, indica il formato, il numero di cartoni e il codice postale. Verificheremo la disponibilità a New York.',action:'Verifica la disponibilità a New York',note:'Vorrei conoscere la disponibilità a New York e il costo della spedizione in base al formato, al numero di cartoni e al codice postale di consegna.'},
  {name:'Roma',title:'Magazzino · Italia',x:769,y:317,intro:'Per le consegne in Europa, indica il formato e il Paese di destinazione. Verificheremo la disponibilità a Roma.',action:'Verifica la disponibilità a Roma',note:'Vorrei conoscere la disponibilità a Roma e il costo della spedizione in base al formato, al numero di cartoni e alla destinazione in Europa.'},
  {name:'Shanghai',title:'Acquisti · Cina',x:1135,y:375,intro:'Il nostro team di Shanghai segue gli ordini, tiene i contatti con i fornitori e coordina le esportazioni dalla Cina.',action:'Scopri i servizi di acquisto in Cina'}
]
export function network(id='network'){
  const detail=id==='delivery'
  return `<section class="network" id="${id}" aria-label="Rete di distribuzione">
    <h2>Rete di distribuzione</h2>
    <p class="network-info" aria-live="polite">I principali formati sono disponibili a Roma e New York. Da Shanghai seguiamo acquisti ed esportazioni dalla Cina. Confermiamo le condizioni di consegna per ogni ordine.</p>
    <div class="atlas">
      <div class="continents"><img loading="lazy" decoding="async" src="/images/store-map.webp" width="1500" height="844" alt="Mappa della rete TinCaviar con le sedi di New York, Roma e Shanghai"></div>
      <svg class="routes" viewBox="150 45 1200 710" fill="none" stroke="#f8d8a2" stroke-width="1.5" aria-hidden="true">
        <path pathLength="1" d="M479 318 Q613 159 769 317"/>
        <path pathLength="1" d="M769 317 Q980 149 1135 375"/>
      </svg>
      ${cities.map(({x,y,name,title,action,note,intro})=>{
        const tag=note?'button':'a'
        const attrs=note?`type="button" class="location bare" data-quote="wholesale-caviar-tins" data-notes="${note}"`:'class="location" href="/caviar-tins-china/"'
        return `<${tag} ${attrs} data-intro="${intro}" style="left:${(x-150)/12}%;top:${(y-45)/7.1}%" aria-label="${name}, ${title}. ${action}">
          <strong>${name}</strong><span>${title.replace(' · ','<em> · </em>')} <i>${linkArrow(true)}</i></span>
        </${tag}>`
      }).join('')}
    </div>
    ${detail?'<p>Per calcolare le spese di spedizione in Europa, ci servono il formato, il numero di cartoni e il Paese di consegna. Per gli Stati Uniti, aggiungi il codice postale.</p>':''}
    <a class="regional" href="${detail?'/distribution/#partners':'/distribution/'}">${detail?'Diventa distributore nella tua zona':'Spedizioni e distribuzione'} <i>${linkArrow()}</i></a>
  </section>`
}
