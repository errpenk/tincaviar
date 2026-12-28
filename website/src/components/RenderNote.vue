<script setup>
import {salesEmail,salesWhatsApp} from '../layout.mjs'
const {product}=defineProps(['product'])

// An example represents a range of choices, not a particular supplied model.
const examples={
  roe:'Formato e rivestimento dipendono dal prodotto da confezionare.',
  'ot-key':'Verifica il profilo della punta sul bordo della tua Original Tin.',
  station:'Concordiamo con te quali strumenti includere nella postazione.',
  sealer:'Scegliamo con te la capacità della camera in base alle lattine da sigillare.',
  scale:'Confermiamo portata e precisione nella scheda tecnica del modello proposto.',
  sterilizer:'Verifichiamo con te la capacità e la compatibilità con i materiali da trattare.',
  'cold-table':'Definiamo con te le dimensioni del banco e la disposizione dei ripiani.',
  cooler:'Verifica lo spazio utile per lattine e accumulatori di freddo.',
  'ice-packs':'Indica lo spazio utile e la durata prevista del trasporto.'
}
const details={
  empty:'Confronta diametro e altezza sul disegno tecnico del formato scelto.',
  custom:'Verifica la resa del logo e della finitura su un campione.',
  gift:'Conferma le misure dell’inserto e gli accessori inclusi.',
  ot:'Le proporzioni e il sistema di chiusura sono indicativi.',
  'ot-1000':'Verifica il profilo del bordo prima di scegliere la chiave.',
  'ot-1700':'Verifica il tipo di chiusura e la chiave di apertura adatta.',
  '125g':'Richiedi il disegno tecnico per dimensionare l’inserto.',
  '200g':'Il catalogo indica le stesse misure per 200 g e 250 g. Richiedi il disegno tecnico.',
  traditional:'Confronta il profilo del coperchio con quello che usi.',
  tinplate:'Richiedi la scheda del rivestimento interno per il tuo formato.',
  aluminium:'Verifica separatamente i materiali del corpo e del coperchio.',
  'easy-open':'Verifica la posizione della linguetta prima di disegnare l’etichetta.',
  sterile:'Chiedi la documentazione sulla presterilizzazione del lotto.',
  stapled:'La giunzione è illustrativa. Confrontala con il disegno tecnico.',
  vacuum:'Le finiture sono indicative e vanno confermate per formato.',
  printed:'Verifica l’area di stampa disponibile per il tuo marchio.',
  opener:'Verifica il profilo della punta sul bordo del coperchio.',
  'pearl-spoon':'Confronta la lunghezza del cucchiaino con lo spazio nell’inserto.',
  spoon:'Verifica che il cucchiaio passi nell’imboccatura più piccola.',
  spatula:'Confronta la larghezza della lama con il diametro interno della lattina.',
  'aluminium-lid':'La tenuta va verificata sul campione con la lattina scelta.',
  labels:'Prevedi lo spazio per il lotto e gli altri dati variabili.'
}
const example=examples[product.key]
const label=product.tailored?'Immagini a scopo illustrativo':example?'Modello di esempio':'Rendering 3D'
const description=example || details[product.key] || 'Verifica le specifiche sul disegno tecnico del modello scelto.'
const action=example?'Richiedi una soluzione su misura':'Richiedi foto reali'
const subject=action+' · '+product.name
const request=product.tailored?product.note:example
  ?'Potreste illustrarmi le opzioni disponibili e propormi una soluzione su misura per il mio progetto?'
  :'Potreste inviarmi foto reali del prodotto e confermare disponibilità e specifiche del modello?'
const message=encodeURIComponent('Buongiorno, vi contatto per «'+product.name+'». '+request+' Grazie!')
</script>
<template>
  <details class="render-note">
    <summary><strong>{{label}}</strong></summary>
    <div>{{description}}</div>
    <div class="render-contact">
      <span>{{action}}</span>
      <span>
        <a :href="salesWhatsApp+'?text='+message" target="_blank" rel="noopener" :aria-label="action+' via WhatsApp'">WhatsApp</a>
        <a :href="'mailto:'+salesEmail+'?subject='+encodeURIComponent(subject)+'&body='+message" :aria-label="action+' via e-mail'">E-mail</a>
      </span>
    </div>
  </details>
</template>
