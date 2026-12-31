<script setup>
import {equipmentLinks} from '../content/collections.mjs'
import TileGrid from './TileGrid.vue'
import {supplySources} from '../renditions.mjs'
const {item,group}=defineProps(['item','group'])
const cold=item.slug==='cold-chain-packaging'
const machines=item.slug==='caviar-packaging-machines'
</script>
<template>
  <section class="assortment paper equipment">
    <header class="range-header">
      <h1>{{item.heading}}</h1>
      <p>{{item.summary[0]}}<br>{{item.summary[1]}}</p>
    </header>
    <TileGrid :items="group" equipment>
      <template #filters>
        <nav aria-label="Sfoglia per utilizzo">
          <a v-for="row in equipmentLinks" :href="row.href" :aria-current="item.slug===row.slug?'page':null" :key="row.slug">{{row.name}}</a>
        </nav>
      </template>
    </TileGrid>
    <p class="range-note">Descrivici come lavori e quali formati utilizzi. Ti aiutiamo a scegliere le attrezzature e gli accessori adatti. Nel preventivo ti confermiamo modello, disponibilità e tempi di consegna.</p>
  </section>
  <section class="supply-spread" id="packing-plan" :class="{'supply-text':!item.image}">
    <picture v-if="item.image" class="supply-photo">
      <source v-for="r in supplySources(item.image)" :key="r.url" :data-width="r.width" :media="r.media" :srcset="r.url">
      <img :src="item.image" loading="lazy" :alt="item.alt">
    </picture>
    <div>
      <template v-if="cold">
        <h2>Dalla postazione di lavoro al trasporto</h2>
        <p>Per conservare il caviale al fresco durante la lavorazione, scegli tra un contenitore isotermico e una postazione refrigerata in base allo spazio e al numero di lattine per lotto. Per il trasporto, prevedi spazio per gli accumulatori di freddo e indicaci le misure interne del contenitore e la durata del viaggio.</p>
      </template>
      <template v-else-if="machines">
        <h2>Macchinari adatti ai tuoi volumi</h2>
        <p>Indica il peso netto delle Original Tin, il numero di lattine per ogni formato e il tipo di coperchio. Dicci come pesi e porzioni il caviale, come chiudi le lattine e quali macchinari usi già.</p>
      </template>
      <template v-else>
        <h2>Come organizzare il riconfezionamento</h2>
        <p>Parti dal peso netto delle Original Tin e dal numero di lattine da riempire per lotto. Elenca gli utensili per il porzionamento e gli accessori per il riempimento, la refrigerazione e l’etichettatura. Nella richiesta di preventivo puoi indicare i modelli e le misure delle lattine in uso.</p>
      </template>
      <nav v-if="item.slug==='machines-accessories'" class="equipment-picks" aria-label="Macchinari e utensili per il caviale">
        <a class="text-link" href="/ot-caviar-tin-opener/">Chiave per OT</a>
        <a class="text-link" href="/vacuum-sealer-for-caviar-tins/">Macchina sottovuoto</a>
        <a class="text-link" href="/caviar-repacking-equipment/">Riconfezionamento</a>
      </nav>
      <a class="text-link" href="/blog/repacking-training/">Leggi la guida al riconfezionamento</a>
    </div>
  </section>
</template>
