<script setup>
import {dining} from '../dining.mjs'
const {item,articles,related}=defineProps(['item','articles','related'])
const source = src => src.startsWith('/images/campaign/') ? 'Rendering 3D'
  : src.startsWith('/products/') ? 'Foto TinCaviar' : 'Foto dal manuale di riconfezionamento'
</script>
<template>
  <template v-if="articles">
    <section class="journal paper">
      <header>
        <h1>Guide al confezionamento del caviale</h1>
        <p>Immagini di copertina realizzate in 3D</p>
      </header>
      <a v-for="(post,i) in articles" :key="post.slug" :href="'/'+post.slug+'/'">
        <div class="journal-photo">
          <img :src="post.image" :alt="post.alt" :loading="i < 3 ? 'eager':'lazy'">
        </div>
        <div>
          <h2>{{post.name}}</h2>
          <span class="guide-link">Leggi la guida</span>
        </div>
      </a>
    </section>
    <div v-html="dining()"></div>
  </template>
  <article v-else class="guide paper">
    <header class="guide-head">
      <figure class="journal-photo">
        <img :src="item.image" :alt="item.alt" fetchpriority="high">
        <figcaption>{{source(item.image)}}</figcaption>
      </figure>
      <div>
        <nav class="crumbs" aria-label="Percorso di navigazione">
          <a href="/">Home</a><span>/</span><a href="/blog/">Guide al confezionamento</a><span>/</span>{{item.topic}}
        </nav>
        <h1>{{item.name}}</h1>
        <p>{{item.intro}}</p>
        <a class="guide-link" href="#guide-body">Leggi la guida</a>
      </div>
    </header>
    <div class="guide-grid wrap" id="guide-body">
      <div class="prose" v-html="item.body"></div>
      <aside>
        <a :href="'/'+related.slug+'/'">
          <figure v-if="item.relatedPhoto" class="journal-photo">
            <img :src="item.relatedPhoto" :alt="item.relatedAlt" loading="lazy">
            <figcaption>{{source(item.relatedPhoto)}}</figcaption>
          </figure>
          <span class="guide-link">{{related.name}}</span>
        </a>
        <a class="guide-link" href="/blog/">Tutte le guide</a>
      </aside>
    </div>
  </article>
</template>
