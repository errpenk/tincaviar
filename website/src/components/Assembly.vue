<script setup>
import {linkArrow} from '../icons.mjs'
const {home} = defineProps(['home'])
const chapters = [
  [home?'Formato':'Dosi','Il formato giusto','Una degustazione o una linea per la vendita al dettaglio? Partiamo dal peso di ogni porzione.','Scopri i formati','/empty-caviar-tins/#sizes'],
  ['Chiusura','Il coperchio e il bordo','Indicaci il modello della tua macchina. Verifichiamo insieme il profilo del bordo e la chiusura.','Scopri le lattine sottovuoto','/vacuum-caviar-tins/'],
  ['Cofanetto','Il cofanetto regalo','Abbiniamo alla lattina con il tuo logo una chiave di apertura e verifichiamo la misura dell’inserto.','Scopri i cofanetti','/caviar-gift-boxes/'],
  ['Spedizione','Imballaggio e consegna','In base ai formati e alla destinazione, ti indichiamo quanti cartoni occorrono e i tempi di consegna.','Calcola il numero di cartoni','/wholesale-caviar-tins/']
]
</script>
<template>
  <section id="assembly" class="assembly" :class="{'compact-pack':home}" aria-label="Fasi del confezionamento">
    <div class="pack-frame">
      <div class="pack-stage wrap">
        <div class="pack-visual" aria-hidden="true">
          <img loading="lazy" decoding="async" src="/images/packing-study.webp" alt="">
          <canvas></canvas>
        </div>
        <div class="pack-copy">
          <h2 v-if="home">Dal formato alla consegna</h2>
          <template v-for="block in home?['steps','scenes']:['scenes','steps']" :key="block">
            <div v-if="block==='steps'" class="pack-steps" role="group" aria-label="Scegli la fase del confezionamento">
              <button type="button" class="bare" v-for="([name],i) of chapters" :key="name" :aria-current="i===0?'step':null">{{name}}</button>
            </div>
            <div v-else class="pack-scenes">
              <div v-for="([,title,copy,cta,path],i) of chapters" :key="title" :aria-hidden="i!==0" :inert="i!==0">
                <component :is="home?'h3':'h2'">{{title}}</component><p>{{copy}}</p><a class="flow-link" :href="path">{{cta}} <span v-html="linkArrow()"></span></a>
              </div>
            </div>
          </template>
        </div>
      </div>
    </div>
  </section>
</template>
