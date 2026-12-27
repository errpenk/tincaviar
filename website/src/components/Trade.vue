<script setup>
import {sizes,standard} from '../range.mjs'
const {item} = defineProps(['item'])
const cartBase=new URL('/cart/',standard.source).href
const photos={
  'caviar-tins-china':[
    ['specs','Lattine dorate impilate in quattro diametri'],
    ['identity','Coperchio dorato ed etichetta rotonda con il marchio'],
    ['export','Cartoni per la spedizione e pile di lattine metalliche']
  ],
  'wholesale-caviar-tins':[
    ['order','Lattine dorate dello stesso formato'],
    ['batch','Gruppi di lattine argentate in diverse quantità'],
    ['logistics','Cartoni e lattine pronti per la spedizione']
  ],
  'oem-caviar-tins':[
    ['forms','Lattine vuote dorate e argentate'],
    ['artwork','Grafica delle etichette personalizzate in rotolo'],
    ['print','Coperchio nero con scritte dorate']
  ]
}[item.slug]
</script>
<template>
  <section class="banner trade-head">
    <img :src="item.image" :alt="item.alt" fetchpriority="high">
    <div class="wrap">
      <h1>{{item.heading}}</h1>
      <p>{{item.intro}}</p>
      <div class="trade-actions">
        <button type="button" class="btn" :data-quote="item.slug" :data-notes="item.note">{{item.cta}}</button>
        <a v-if="item.slug==='oem-caviar-tins'" class="text-link" href="/custom-caviar-tins/">Carica il logo per l’anteprima 3D</a>
        <a v-else-if="item.slug==='wholesale-caviar-tins'" class="text-link" href="#planner">Calcola cartoni e importo</a>
        <a v-else class="text-link" href="/distribution/#delivery">Scopri le spedizioni internazionali</a>
      </div>
    </div>
  </section>
  <section v-if="item.slug==='wholesale-caviar-tins'" class="planner" aria-labelledby="planner-title">
    <div class="wrap">
      <div>
        <h2 id="planner-title">Calcola il costo della fornitura</h2>
        <p>Scegli il formato e indica quante lattine ti servono. Il calcolo arrotonda per eccesso al cartone intero. Puoi chiedere un unico preventivo per più formati e per eventuali sconti sulle quantità.</p>
        <a href="/downloads/tincaviar-formats.csv" class="text-link" download>Scarica la tabella dei formati (CSV)</a>
      </div>
      <form id="planner" :data-cart-base="cartBase" aria-labelledby="planner-title">
        <div class="planner-inputs">
          <label>Formato
            <select name="format">
              <option v-for="[size,n] in sizes" :value="size" :key="size" :data-pack="n" :data-cents="standard.cartonCents[size]" :data-variant="standard.shopVariants[size]" :selected="size==='30 g'">{{size}}</option>
            </select>
          </label>
          <label>Lattine richieste<input type="number" inputmode="numeric" name="units" required min="1" step="1" max="300000000" value="1000" aria-describedby="planner-error"></label>
        </div>
        <output aria-live="polite" aria-atomic="true">
          <span>Prezzo per cartone<strong data-carton-price></strong></span>
          <span>Costo per lattina<strong data-unit-price></strong></span>
          <span>Quantità da ordinare<strong data-quantity></strong></span>
          <span class="planner-total">Totale stimato<strong data-total></strong></span>
        </output>
        <small id="planner-error" hidden>Inserisci un numero intero da 1 a 300.000.000.</small>
        <small>La stima si basa sui prezzi in euro per cartone del negozio TinCaviar. Verifica prezzi, disponibilità e spese di spedizione prima di completare l’acquisto.</small>
        <div class="planner-actions">
          <button type="button" class="btn" data-quote="empty-caviar-tins">Richiedi un preventivo</button>
          <a class="btn" data-cart target="_blank" rel="noopener noreferrer">Vai al carrello</a>
        </div>
      </form>
    </div>
  </section>
  <section class="trade-body" aria-label="Servizi per gli acquisti">
    <article v-for="(s,i) in item.blocks" :key="s.heading" class="paper">
      <div class="trade-picture">
        <img :src="'/images/campaign/'+photos[i][0]+'.webp'" :alt="photos[i][1]" loading="lazy" decoding="async">
      </div>
      <div class="trade-text">
        <span class="trade-index" aria-hidden="true">{{String(i+1).padStart(2,'0')}} / {{String(item.blocks.length).padStart(2,'0')}}</span>
        <h2>{{s.heading}}</h2><p>{{s.body}}</p>
        <button v-if="s.note" type="button" class="bare text-link" :data-quote="s.inquiry||item.slug" :data-notes="s.note">{{s.link}}</button>
        <a v-else class="text-link" :href="s.href">{{s.link}}</a>
      </div>
    </article>
  </section>
  <section class="feature reverse">
    <div class="feature-media"><img loading="lazy" :src="item.feature.image" :alt="item.feature.alt"></div>
    <div class="feature-copy">
      <h2>{{item.feature.heading}}</h2>
      <p>{{item.feature.body}}</p>
      <button class="bare text-link" :data-quote="item.slug" :data-notes="item.feature.note">{{item.feature.cta}}</button>
    </div>
  </section>
</template>
