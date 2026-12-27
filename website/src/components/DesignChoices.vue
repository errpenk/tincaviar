<script setup>
import {choices,defaults} from '../workshop/options.js'
const {field,title}=defineProps(['field','title'])
</script>
<template>
  <div class="choice-set">
    <p>{{title}}</p>
    <div class="chip-row" role="group" :aria-label="title">
      <button v-for="(label,value) of choices[field]" :key="value" class="bare" type="button"
              :data-choice="field" :value="value" :aria-pressed="defaults[field]===value">{{label}}</button>
    </div>
  </div>
</template>
