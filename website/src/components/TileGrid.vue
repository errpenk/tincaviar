<script setup>
import {icon} from '../icons.mjs'
import {galleryTile,productPhotos} from '../content/catalog.mjs'
import {covers,renditions} from '../renditions.mjs'
const {items,categories,equipment,origin}=defineProps({items:Array,categories:Array,equipment:Boolean,origin:Object})
const requestFor=p=>origin
  ? 'Vorrei verificare disponibilità e compatibilità di «'+p.name+'» in abbinamento a «'+origin.name+'».'
  : p.note
const cards=items.map((p,i)=>({p,defer:!!origin || i>=4,photo:p.tile,alternate:p.tile&&productPhotos(p.slug)[1],category:categories?.find(c=>c.items.includes(p.slug))?.id}))
</script>
<template>
  <div v-if="$slots.filters" class="range-bar">
    <slot name="filters"/>
    <span aria-live="polite">{{items.length}} {{items.length===1?'prodotto':'prodotti'}}</span>
    <fieldset v-if="items.length>1" class="density" aria-label="Visualizzazione prodotti">
      <label v-for="[mode,label] in [['large','Immagini grandi'],['compact','Vista compatta']]" :key="mode" :title="label">
        <input type="radio" name="density" :aria-label="label" :value="mode" :checked="mode==='compact'">
        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 18 18" fill="currentColor">
          <path v-if="mode==='large'" d="M1 1h7v7H1zM10 1h7v7h-7zM1 10h7v7H1zM10 10h7v7h-7z"/>
          <path v-else d="M1 1h4v4H1zM7 1h4v4H7zM13 1h4v4h-4zM1 7h4v4H1zM7 7h4v4H7zM13 7h4v4h-4zM1 13h4v4H1zM7 13h4v4H7zM13 13h4v4h-4z"/>
        </svg>
      </label>
    </fieldset>
  </div>
  <div class="tile-grid" :id="origin?'related-products':null">
    <article v-for="({p,defer,photo,alternate,category},i) of cards" :key="p.slug" :data-category="category">
      <a :href="'/'+p.slug+'/'" :draggable="alternate?'false':null">
        <div v-if="!photo" class="still no-photo">Immagine non disponibile</div>
        <div v-else class="still" :class="{swipe:equipment && alternate}">
          <noscript v-if="defer"><img :src="photo" :alt="p.name" loading="lazy" draggable="false"></noscript>
          <picture class="card-photo">
            <source v-for="r in renditions(photo,covers,.5)" :key="r.url" :data-width="r.width" :media="defer?'not all':r.media" :srcset="r.url">
            <img :src="defer?null:photo" :data-cover="defer?photo:null" :alt="p.name" width="1920" height="1920" :loading="!origin && i<2?'eager':'lazy'" decoding="async" draggable="false">
          </picture>
          <img v-if="alternate" class="alternate" :data-src="alternate" :data-hover-src="galleryTile(p.slug,'hover')" alt="" width="1000" height="1000" decoding="async" draggable="false">
        </div>
        <span v-if="photo && p.tailored" class="tile-reference">Immagine indicativa</span>
        <div class="tile-name">
          <h3>{{p.name}}</h3>
          <span v-if="p.slug==='empty-caviar-tins'">8 formati standard</span>
          <span v-else-if="p.tailored">Soluzione su misura · Prezzo su richiesta</span>
          <span v-else-if="origin || equipment">Prezzo su richiesta</span>
          <span v-else-if="p.slug==='custom-caviar-tins'">Con il tuo marchio</span>
          <span v-else-if="p.slug==='caviar-gift-boxes'">Prezzo per cofanetto su richiesta · Disponibilità da confermare</span>
          <span v-else>{{p.byFormat?'Preventivo per formato':'Su richiesta · Disponibilità da confermare'}}</span>
        </div>
      </a>
      <button v-if="p.inquiry && p.product" class="bare" :data-quote="p.inquiry" :data-notes="requestFor(p)" :aria-label="'Richiedi un preventivo · '+p.name" title="Richiedi un preventivo" v-html="icon('plus')"></button>
    </article>
  </div>
</template>
