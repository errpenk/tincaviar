<script setup>
import {productInquiry} from '../content/requests.mjs'
import {tins} from '../content/collections.mjs'
import Viewer from './Viewer.vue'
const {item}=defineProps(['item'])
const mesh=item.product.key
const tin=tins.items.includes(item.slug)
const inquiry=productInquiry(item,'Richiedi un campione')
const notice=item.tailored
  ?'Il modello 3D è solo un esempio. In base alle tue esigenze, definiremo insieme la configurazione, il prezzo e il piano di personalizzazione del prodotto.'
  :'Aspetto e dimensioni sono indicativi. In base alle tue esigenze, definiamo insieme una soluzione su misura e il relativo prezzo.'
</script>
<template>
  <section class="live">
    <Viewer :kind="item.featured?mesh:item.model" :photo="item.tile" :mesh="mesh" :tin="tin" :name="item.name" :id="mesh==='custom'?'sample-view':'showroom'"/>
    <div>
      <h2>{{item.name}} a 360°</h2>
      <p data-instructions>{{item.product.viewerIntro}} {{notice}}</p>
      <a :href="item.featured?'#gallery':'#gallery-top'" class="text-link">Torna alle immagini</a>
      <button type="button" class="bare text-link" :data-quote="item.slug" :data-notes="inquiry.note">{{inquiry.label}}</button>
    </div>
  </section>
</template>
