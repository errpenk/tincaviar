<script setup>
import {icon} from '../icons.mjs'
const {kind, photo, gallery=false} = defineProps(['kind','photo','gallery'])
</script>

<template>
  <div id="showroom" class="model-view" :data-model="kind" :hidden="gallery" style="max-height:calc(100svh - var(--nav-h))">
    <img class="model-still" :src="kind==='gift'?'/images/gift-preview.webp':photo" :alt="kind==='opener'?'Chiave di apertura dorata':'Esempio di confezione'">
    <canvas :style="kind==='gift'?'top:calc(var(--inset) + 15px);height:calc(100% - 2 * var(--inset) - 51px)':null"
      :aria-label="(kind==='opener'?'Anteprima della chiave di apertura':'Anteprima della confezione')+'. Trascina il modello in orizzontale o usa i tasti freccia per ruotarlo.'" tabindex="0"></canvas>
    <div class="model-tools">
      <button class="bare" type="button" aria-label="Ruota verso sinistra" data-turn="-1" v-html="icon('prev')"></button>
      <button v-if="kind==='opener'" class="bare" type="button" data-reset-view>Ripristina la vista</button>
      <button v-else class="bare" type="button" data-lid :aria-label="kind==='gift'?'Chiudi il cofanetto':kind==='empty'?'Chiudi il coperchio':'Apri il coperchio'">{{kind==='gift'||kind==='empty'?'Chiudi':'Apri'}}</button>
      <button class="bare" type="button" data-framing hidden>Dettaglio</button>
      <button class="bare" type="button" aria-label="Ruota verso destra" data-turn="1" v-html="icon('next')"></button>
    </div>
  </div>
</template>
