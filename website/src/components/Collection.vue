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
</script>
<template>
  <section class="assortment paper" id="range">
    <header id="all" class="range-header">
      <h1>Lattine per caviale e cofanetti</h1>
      <p>Scegli tra <a class="material-link" href="/tinplate-caviar-tins/">banda stagnata</a> e <a class="material-link" href="/aluminium-caviar-tins/">alluminio</a>. Ti aiutiamo ad abbinare formato, chiusura e finitura alla grafica del tuo marchio.</p>
    </header>
    <TileGrid :items="group" :categories="tinGroups">
      <template #filters>
        <nav aria-label="Categorie di lattine e cofanetti">
          <template v-for="row in tinLinks" :key="row.href">
            <button v-if="row.dialog" type="button" class="bare" aria-haspopup="dialog" :aria-controls="row.dialog">{{row.name}}</button>
            <a v-else :id="row.id==='all'?null:row.id" :data-filter="row.id" :href="row.href" :aria-current="row.id==='all'?'page':null">{{row.name}}</a>
          </template>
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
  </section>
  <section class="choice" id="products">
    <Viewer kind="custom" photo="/images/tincaviar.webp" />
    <div class="choice-info">
      <h2>La confezione per il tuo marchio</h2>
      <p>Confronta la lattina neutra, quella con il tuo logo e il cofanetto regalo. Trascina il modello per osservarlo da ogni lato.</p>
      <div class="choices" role="group" aria-label="Scegli la confezione">
        <a v-for="p of featured" :key="p.slug" :href="'/'+p.slug+'/'" :data-choice="p.key">
          <img :src="'/images/campaign/selector-'+p.key+'.webp'" alt="" loading="lazy"><span>{{p.name}}</span>
        </a>
      </div>
      <a class="btn" data-detail :href="'/'+custom.slug+'/'">Personalizza la lattina</a>
      <a class="browse-range" href="#range">Torna al catalogo</a>
    </div>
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
