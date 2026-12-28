<script setup>
import TileGrid from './TileGrid.vue'
const {group}=defineProps(['group'])
import Viewer from './Viewer.vue'
import {rangeLinks} from '../home.mjs'
import {formatChart} from '../pages.mjs'
import {icon} from '../icons.mjs'
import {tinLinks,tinGroups} from '../content/collections.mjs'
import {featured} from '../content/catalog.mjs'
const custom=featured.find(p=>p.key==='custom')
const categories=tinLinks.filter(row=>row.id)
const packaging=tinLinks.find(row=>row.href.endsWith('#products'))
const chart=tinLinks.find(row=>row.dialog)
const short={empty:'Vuote',vacuum:'Sottovuoto',retail:'Classiche e a linguetta',ot:'Original Tin'}
const choiceName={empty:'Lattina vuota',custom:'Personalizzata',gift:'Cofanetto'}
</script>
<template>
  <section class="assortment paper" id="range">
    <header id="all" class="range-header">
      <div class="range-title"><h1>Lattine per caviale e cofanetti</h1></div>
      <div class="range-description" aria-live="polite">
        <p v-for="row in categories" :key="row.id" :data-series="row.id" :hidden="row.id!=='all'">
          {{row.summary[0]}}<br>{{row.summary[1]}}
        </p>
      </div>
    </header>
    <TileGrid :items="group" :categories="tinGroups">
      <template #filters>
        <nav aria-label="Categorie di lattine e cofanetti">
          <div class="range-tabs">
            <a v-for="row in categories" :key="row.id" :data-filter="row.id" :href="row.href" :id="row.id==='all'?null:row.id"
              :data-short="short[row.id]" :aria-current="row.id==='all'?'page':null">{{row.name}}</a>
          </div>
          <div class="range-tools">
            <a :href="packaging.href" data-short="Confezione">{{packaging.name}}</a>
            <button type="button" class="bare" aria-haspopup="dialog" :aria-controls="chart.dialog">{{chart.name}}</button>
            <a class="range-back" href="#range" aria-label="Torna al catalogo" v-html="icon('arrow')"></a>
          </div>
        </nav>
      </template>
    </TileGrid>
    <dialog id="format-chart" aria-labelledby="format-title">
      <form method="dialog">
        <h2 id="format-title">Formati della linea Prestige</h2>
        <button class="bare" aria-label="Chiudi la tabella dei formati" autofocus v-html="icon('close')"></button>
      </form>
      <div v-html="formatChart"></div>
    </dialog>
    <p class="range-note">Dalle Original Tin (OT) ai piccoli formati per la vendita al dettaglio, puoi richiederci un campione per valutare la confezione.</p>
    <section class="choice" id="products">
      <Viewer kind="custom" photo="/images/tincaviar.webp" />
      <div class="choice-info">
        <h2>La confezione per il tuo marchio</h2>
        <p>Confronta la lattina neutra, quella con il tuo logo e il cofanetto regalo. Trascina il modello per osservarlo da ogni lato.</p>
        <div class="choices" role="group" aria-label="Scegli la confezione">
          <a v-for="p of featured" :key="p.slug" :href="'/'+p.slug+'/'" :data-choice="p.key">
            <img :src="'/images/campaign/selector-'+p.key+'.webp'" alt="" loading="lazy"><span :data-short="choiceName[p.key]">{{p.name}}</span>
          </a>
        </div>
        <a class="btn" data-detail :href="'/'+custom.slug+'/'">Personalizza la lattina</a>
        <a class="browse-range" href="#range">Torna al catalogo</a>
      </div>
    </section>
  </section>
  <div class="paper">
    <div class="wrap" v-html="rangeLinks"></div>
  </div>
  <section class="origin-cta">
    <div><img src="/images/campaign/private.webp" alt="Caviale in una lattina aperta accanto a una lattina dorata con il marchio del cliente" loading="lazy"></div>
    <div>
      <h2>Il tuo marchio sulla lattina</h2>
      <p>Personalizza la lattina con il tuo logo. Puoi vedere in anteprima le finiture oro, argento e nero. Indica modello, colore e quantità nella richiesta di preventivo.</p>
      <a class="text-link" href="/oem-caviar-tins/">Scopri le soluzioni OEM e a marchio privato</a>
    </div>
  </section>
</template>
