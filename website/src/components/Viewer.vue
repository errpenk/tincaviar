<script setup>
import {icon} from '../icons.mjs'
const {kind,photo,gallery=false,mesh,name,id='showroom'} = defineProps(['kind','photo','gallery','mesh','name','id'])
const folding=['gift','empty','printed','vacuum'].includes(mesh)
const doubleDoor=mesh==='cold-table'
const hinged=doubleDoor||['sealer','sterilizer'].includes(mesh)
const startsOpen=hinged||kind==='gift'||kind==='empty'
const lidLabel=kind==='gift'?'Chiudi il cofanetto':kind==='sterilizer'?'Chiudi lo sportello':startsOpen?'Chiudi il coperchio':'Apri il coperchio'
</script>

<template>
  <div :id="id" class="model-view" :data-model="kind" :data-mesh="mesh" :hidden="gallery" style="max-height:calc(100svh - var(--nav-h))">
    <img class="model-still" loading="lazy" :src="kind==='gift' && !mesh?'/images/gift-preview.webp':photo" :alt="name || 'Esempio di confezione'">
    <canvas :style="kind==='gift' && !mesh?'top:calc(var(--inset) + 15px);height:calc(100% - 2 * var(--inset) - 51px)':null"
      :aria-label="('Anteprima 3D · '+(name || 'Confezione'))+'. Trascina il modello in orizzontale o usa i tasti freccia per ruotarlo.'" tabindex="0"></canvas>
    <div class="model-tools">
      <button class="bare" type="button" aria-label="Ruota verso sinistra" data-turn="-1" v-html="icon('prev')"></button>
      <button v-if="mesh && !folding" class="bare" type="button" data-reset-view>{{hinged?'Ripristina':'Ripristina la vista'}}</button>
      <button v-if="!mesh || folding || hinged" class="bare" type="button" data-lid :aria-label="doubleDoor?'Chiudi lo sportello sinistro':lidLabel">{{doubleDoor?'Chiudi sx':kind==='sterilizer'?'Chiudi sportello':startsOpen?'Chiudi':'Apri'}}</button>
      <button v-if="doubleDoor" class="bare" type="button" data-right-door aria-label="Chiudi lo sportello destro">Chiudi dx</button>
      <button class="bare" type="button" data-framing hidden>Dettaglio</button>
      <button class="bare" type="button" aria-label="Ruota verso destra" data-turn="1" v-html="icon('next')"></button>
    </div>
  </div>
</template>
