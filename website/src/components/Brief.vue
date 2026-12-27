<script setup>
import Viewer from './Viewer.vue'
import TileGrid from './TileGrid.vue'
import {icon} from '../icons.mjs'
const {item, related, parent} = defineProps(['item','related','parent'])
const hasPhotos=item.product.images.length>0
const multiple=item.product.images.length>1
const printed=item.slug==='printed-caviar-tins'
const original={
  opener:['/products/tc-cofanetto.jpg','Foto originale del cofanetto con chiave di apertura'],
  labels:['/products/tc-etichetta.jpg','Foto originale della lattina con etichetta'],
  spatula:['/images/repacking-spatula.jpg','Foto del riconfezionamento tratta dal manuale']
}[item.key]
const finishes={Gold:'Oro',Silver:'Argento',Black:'Nero'}
const sizes=item.slug==='original-caviar-tins'?[['1 kg','original-tin-1000g'],['1,7 kg','original-tin-1700g']]:null
const accessory=item.category==='accessory'
const answers=accessory?'Vorrei conoscere la disponibilità e i formati compatibili e ricevere la documentazione tecnica.':'Potreste fornirmi campioni, disegni quotati e schede dei materiali?'
const consult=accessory?'Chiedi informazioni su formati e disponibilità':'Richiedi campioni e disegni'
</script>
<template>
  <section class="brief paper" :class="{'text-detail':!hasPhotos}">
    <div v-if="!hasPhotos" class="stills no-photo">Immagine non disponibile</div>
    <div v-else class="stills" role="region" aria-label="Galleria del prodotto">
      <div class="frames">
        <figure v-for="(photo,i) of item.product.images" :key="photo">
          <button type="button" class="bare full-shot" :aria-label="'Ingrandisci la foto'+(multiple?' '+(i+1):'')+' · '+item.name" aria-haspopup="dialog">
            <img :src="photo" :alt="item.alt+(multiple?(i?' · dettaglio':' · vista d’insieme'):'')" :fetchpriority="i?'auto':'high'" width="1100" height="1100">
          </button>
          <figcaption>{{item.caption}}</figcaption>
        </figure>
      </div>
      <div v-if="multiple" class="angle-tools">
        <button class="bare" aria-label="Immagine precedente" data-rotate="-1" v-html="icon('prev')"></button>
        <div class="angles">
          <button v-for="(photo,i) of item.product.images" :key="photo" type="button" class="bare" :data-angle="i"
            :aria-label="i?'Mostra il dettaglio':'Mostra la vista d’insieme'" :aria-current="i===0"></button>
        </div>
        <span aria-live="polite">01 / 02</span>
        <button class="bare" aria-label="Immagine successiva" data-rotate="1" v-html="icon('next')"></button>
      </div>
      <button class="bare expand-view" aria-label="Ingrandisci l’immagine" aria-haspopup="dialog" v-html="icon('zoom')"></button>
    </div>
    <div class="brief-copy">
      <nav class="crumbs" aria-label="Percorso di navigazione"><a v-if="accessory" href="/machines-accessories/">Macchinari e accessori</a><a v-else href="/">Home</a><span>/</span><a :href="'/'+parent.slug+'/'">{{parent.name}}</a></nav>
      <h1>{{item.name}}</h1>
      <div class="by-request">Prezzo su richiesta<span>{{item.byFormat?'Disponibilità da verificare per formato':'Disponibilità da confermare'}}</span></div>
      <p>{{item.intro}}</p>
      <a v-if="original" class="text-link source-photo" :href="original[0]" target="_blank" rel="noopener">{{original[1]}}</a>
      <div class="ot-sizes" v-if="sizes"><a v-for="[size,slug] in sizes" :href="'/'+slug+'/'" :key="slug">{{size}}</a></div>
      <div v-if="item.choices" class="finishes" role="group" :aria-label="item.choiceLabel">
        <h2>{{item.choiceLabel}}</h2>
        <div>
          <button type="button" class="bare" v-for="tone in item.choices" :key="tone" :data-finish="tone.toLowerCase()" :aria-pressed="tone==='Gold'"><i :class="tone"></i>{{finishes[tone]}}</button>
        </div>
      </div>
      <div class="cta-row">
        <a v-if="item.preview" class="btn" :href="'/custom-caviar-tins/'+item.preview">Personalizza in 3D</a>
        <button type="button" class="btn" :class="{outline:item.preview}" :data-quote="item.slug" :data-notes="item.note">Richiedi un preventivo</button>
        <a v-if="printed" class="bare text-link" href="/custom-caviar-tins/">Personalizza con il tuo logo</a>
        <a v-else-if="item.model" class="bare text-link" href="#showroom">Esplora il modello 3D</a>
        <button v-else-if="hasPhotos && !accessory" type="button" class="bare text-link" :data-quote="item.slug" :data-notes="answers">{{consult}}</button>
      </div>
      <div class="brief-story">
        <details name="product-information" :open="!hasPhotos">
          <summary>{{item.topic}}<span v-html="icon('plus')"></span></summary>
          <p>{{item.detail}}</p>
        </details>
        <details name="product-information">
          <summary>Cosa indicare nella richiesta?<span v-html="icon('plus')"></span></summary>
          <dl class="specs"><div v-for="[title,value] in item.checks" :key="title"><dt>{{title}}</dt><dd>{{value}}</dd></div></dl>
          <p>In base alla destinazione, verificheremo disponibilità, specifiche tecniche, ordine minimo e tempi di consegna.</p>
          <button type="button" class="bare text-link" :data-quote="item.slug" :data-notes="answers">{{consult}}</button>
        </details>
      </div>
    </div>
  </section>
  <dialog v-if="hasPhotos" class="enlarged" aria-label="Immagine del prodotto ingrandita">
    <button class="bare detail-zoom" type="button" aria-label="Ingrandisci il dettaglio" aria-pressed="false"><img alt=""></button>
    <button class="bare" aria-label="Chiudi l’immagine" autofocus v-html="icon('close')"></button>
    <button v-if="multiple" class="bare" aria-label="Immagine precedente" data-rotate="-1" v-html="icon('prev')"></button>
    <button v-if="multiple" class="bare" aria-label="Immagine successiva" data-rotate="1" v-html="icon('next')"></button>
  </dialog>
  <section class="live" v-if="item.model">
    <Viewer :kind="item.model" :photo="item.tile"/>
    <div>
      <h2>Esplora il prodotto a 360°</h2>
      <p>Trascina il modello o usa i tasti freccia per osservare {{item.model==='opener'?'la forma della chiave e dell’impugnatura':'come il coperchio si adatta al bordo della lattina'}}. Aspetto e dimensioni sono indicativi.</p>
      <button type="button" class="bare text-link" :data-quote="item.slug" :data-notes="answers">{{accessory?consult:'Richiedi un campione'}}</button>
    </div>
  </section>
  <section class="pairings paper">
    <h2>Prodotti e guide correlati</h2>
    <TileGrid :items="related"/>
  </section>
</template>
