<script setup>
import {linkArrow} from '../icons.mjs'
const chapters = [
  ['Dosi','Il formato giusto','Dalla degustazione alla vendita al dettaglio, scegli il formato in base al peso netto di ogni porzione.','Scopri i formati','/empty-caviar-tins/#sizes'],
  ['Chiusura','Il coperchio e il bordo','Verifica che il profilo del bordo e il coperchio siano compatibili con la tua macchina per la chiusura.','Scopri le lattine sottovuoto','/vacuum-caviar-tins/'],
  ['Cofanetto','Il cofanetto regalo','L’inserto tiene ferma la lattina. La grafica coordinata dei due coperchi mette in risalto il tuo marchio.','Scopri i cofanetti','/caviar-gift-boxes/'],
  ['Spedizione','Imballaggio e consegna','Pianifica la spedizione in base al formato, al numero di lattine per cartone e alla destinazione.','Calcola il numero di cartoni','/wholesale-caviar-tins/']
]
</script>
<template>
  <section id="assembly" class="assembly" aria-label="Fasi del confezionamento">
    <div class="pack-frame">
      <div class="pack-stage wrap">
        <div class="pack-visual" aria-hidden="true">
          <img loading="lazy" decoding="async" src="/images/packing-study.webp" alt="">
          <canvas></canvas>
        </div>
        <div class="pack-copy">
          <div class="pack-scenes">
            <div v-for="([,title,copy,cta,path],i) of chapters" :key="title" :aria-hidden="i!==0" :inert="i!==0">
              <h2>{{title}}</h2><p>{{copy}}</p><a class="flow-link" :href="path">{{cta}} <span v-html="linkArrow()"></span></a>
            </div>
          </div>
          <div class="pack-steps" role="group" aria-label="Scegli la fase del confezionamento">
            <button type="button" class="bare" v-for="([name],i) of chapters" :key="name" :aria-current="i===0?'step':null">{{name}}</button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
