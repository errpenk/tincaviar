<script setup>
import TileGrid from './TileGrid.vue'
import {icon} from '../icons.mjs'
const {item,related}=defineProps(['item','related'])
const cards=related.filter(p=>p.product)
const guides=related.filter(p=>!p.product)
const titles={
  gift:'Completa il cofanetto',custom:'Per la tua confezione',vacuum:'Per la chiusura sottovuoto',
  station:'Per il riconfezionamento',cooler:'Per il trasporto',ot:'Per le Original Tin',
  opener:'Per il servizio e la presentazione','ot-key':'Per aprire le Original Tin',
  printed:'Per il tuo marchio',labels:'Per la tua etichetta',sealer:'Lattine e coperchi',
  scale:'Per la postazione di lavoro','cold-table':'Per il laboratorio',
  'ice-packs':'Per la catena del freddo'
}
</script>
<template>
  <section class="pairings paper" id="pairings" aria-labelledby="products">
    <header>
      <h2 id="products">{{titles[item.product.key] || 'Prodotti correlati'}}</h2>
      <p>Per ogni abbinamento, chiedi conferma della disponibilità e della compatibilità con il tuo formato.</p>
    </header>
    <TileGrid :items="cards" :origin="item"/>
    <div class="rail-tools">
      <div class="rail-position" aria-hidden="true"><i></i></div>
      <button class="bare" aria-label="Prodotti precedenti" aria-controls="related-products" data-slide="-1" disabled v-html="icon('prev')"></button>
      <button class="bare" aria-label="Prodotti successivi" aria-controls="related-products" data-slide="1" v-html="icon('next')"></button>
    </div>
    <footer>
      <a v-for="guide of guides" :key="guide.slug" :href="'/'+guide.slug+'/'" class="text-link">{{guide.name}}</a>
      <a class="text-link" href="/machines-accessories/">Tutti i macchinari e gli accessori</a>
    </footer>
  </section>
</template>
