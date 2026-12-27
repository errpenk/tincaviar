<script setup>
import {productInquiry} from '../content/requests.mjs'
import Viewer from './Viewer.vue'
const {item}=defineProps(['item'])
const mesh=item.product.key
const accessory=item.category==='accessory'
const inquiry=productInquiry(item)
</script>
<template>
  <section class="live">
    <Viewer :kind="item.featured?mesh:item.model" :photo="item.tile" :mesh="mesh" :name="item.name" :id="mesh==='custom'?'sample-view':'showroom'"/>
    <div>
      <h2>{{item.name}} a 360°</h2>
      <p data-instructions><template v-if="mesh==='sterilizer'">Tocca lo sportello per aprirlo o chiuderlo. </template>Trascina il modello o usa i tasti freccia per osservarlo da ogni angolazione. Aspetto e dimensioni sono indicativi.</p>
      <a :href="item.featured?'#gallery':'#gallery-top'" class="text-link">Torna alle immagini</a>
      <button type="button" class="bare text-link" :data-quote="item.slug" :data-notes="inquiry">{{accessory?'Chiedi informazioni su formati e disponibilità':'Richiedi un campione'}}</button>
    </div>
  </section>
</template>
