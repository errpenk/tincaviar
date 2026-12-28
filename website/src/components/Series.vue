<script setup>
import {icon,linkArrow} from '../icons.mjs'
const {group} = defineProps(['group'])
const catalog=group.id==='products'
const cover=group.items.at(-1)
</script>
<template>
  <component :is="catalog?'details':'section'" :class="catalog?'model-index':'suppliers paper'" :id="group.id">
    <summary v-if="catalog">Modelli, chiusure e accessori <i v-html="icon('plus')"></i></summary>
    <img v-else class="supply-cover" :src="cover.src" :alt="cover.alt" loading="lazy" decoding="async">
    <div class="chapters">
      <h2 v-if="!catalog">{{group.title}}</h2>
      <details v-for="(row,i) of group.items" :key="row.slug" class="chapter" :id="i?row.id:row.slug" :name="group.id">
        <summary>
          <img v-if="catalog" :src="row.src" :alt="row.alt" loading="lazy" decoding="async">
          {{row.heading}} <i v-html="icon('plus')"></i>
        </summary>
        <div class="chapter-copy">
          <img v-if="!catalog && row!==cover" :src="row.src" :alt="row.alt" loading="lazy" decoding="async">
          <p>{{row.body}}</p>
          <a class="flow-link" :href="'/'+row.slug+'/'">{{row.action}} <span v-html="linkArrow()"></span></a>
        </div>
      </details>
    </div>
  </component>
</template>
