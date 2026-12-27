<script setup>
import {linkArrow} from '../icons.mjs'
const {group} = defineProps(['group'])
</script>
<template>
  <section class="series" :class="{paper:group.id==='wholesale'}" :aria-label="group.title">
    <div class="cues">
      <div v-for="(row,i) in group.items" :key="row.id" :id="row.id" class="chapter">
        <article class="spread">
          <div class="chapter-media" :class="{fit:row.contain}">
            <img :src="row.src" :alt="row.alt" loading="lazy" decoding="async">
          </div>
          <div class="chapter-copy">
            <small>{{group.title}} / 0{{i+1}}</small>
            <h2>{{row.heading}}</h2>
            <p>{{row.body}}</p>
            <a class="flow-link" :href="'/'+row.slug+'/'">{{row.action}} <span v-html="linkArrow()"></span></a>
          </div>
        </article>
      </div>
    </div>
    <nav class="chapter-nav" :aria-label="'Sezioni di '+group.title">
      <a v-for="row in group.items" :key="row.id" :href="'#'+row.id" :aria-label="row.name" :title="row.name"></a>
    </nav>
  </section>
</template>
