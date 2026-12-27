<script setup>
import {limits,defaults} from '../workshop/options.js'
const {fields}=defineProps(['fields'])
const labels={
  color:'Colore a scelta',colorRef:'Codice colore',labelColor:'Sfondo',borderColor:'Bordo',textColor:'Testo',
  brand:'Marchio',variety:'Varietà',caption:'Testo circolare',bodyText:'Testo sul corpo',bodyColor:'Colore del testo',
  sealColor:'Colore del sigillo',sealText:'Testo sul sigillo',boxColor:'Rivestimento',boxInk:'Colore di stampa',boxText:'Testo sul cofanetto',
  trace:'Spazio per la tracciabilità',other:'Altre richieste'
}
const hints={
  colorRef:'Es. Pantone 3435 C',variety:'Es. Oscietra',trace:'Lotto, data, codice CITES…',
  other:'Altri formati, finiture, inserti o dettagli di stampa…'
}
</script>
<template>
  <div class="design-fields">
    <label v-for="field in fields.split(' ')" :key="field" :class="limits[field]?'entry':'ink-sample'">
      {{labels[field]}}
      <textarea v-if="['trace','other'].includes(field)" :data-field="field" rows="2" :maxlength="limits[field]" :placeholder="hints[field]"></textarea>
      <input v-else-if="limits[field]" :data-field="field" type="text" :maxlength="limits[field]" :placeholder="hints[field]">
      <input v-else type="color" :data-field="field" :value="defaults[field]">
    </label>
  </div>
</template>
