<script setup>
import {productInquiry} from '../content/requests.mjs'
import RenderNote from './RenderNote.vue'
import {originalSizes} from '../content/catalog.mjs'
import {icon} from '../icons.mjs'
const {item, parent} = defineProps(['item','parent'])
const hasPhotos=item.gallery.length>0
const multiple=item.gallery.length>1
const printed=item.slug==='printed-caviar-tins'
const original=item.sourcePhoto
const finishes={Gold:'Oro',Silver:'Argento',Black:'Nero'}
const sizes=item.slug==='original-caviar-tins'?originalSizes:null
const accessory=item.category==='accessory'
const inquiry=productInquiry(item,'Richiedi campioni e disegni')
</script>
<template>
  <section class="brief paper" :class="{'text-detail':!hasPhotos}">
    <div v-if="!hasPhotos" class="stills no-photo">Immagine non disponibile</div>
    <div v-else class="stills" id="gallery-top" role="region" aria-label="Galleria del prodotto">
      <div class="gallery-media">
        <div class="frames">
          <figure v-for="(photo,i) of item.gallery" :key="photo.src">
            <button type="button" class="bare full-shot" :aria-label="'Ingrandisci la foto'+(multiple?' '+(i+1):'')+' · '+item.name" aria-haspopup="dialog">
              <img :src="photo.src" :alt="photo.alt" :fetchpriority="i?'auto':'high'" width="1100" height="1100">
            </button>
            <figcaption>{{photo.caption}}</figcaption>
          </figure>
        </div>
        <div v-if="multiple" class="angle-tools">
          <button class="bare" aria-label="Immagine precedente" data-rotate="-1" v-html="icon('prev')"></button>
          <div class="angles">
            <button v-for="(photo,i) of item.gallery" :key="photo.src" type="button" class="bare" :data-angle="i"
              :aria-label="i?'Mostra il dettaglio':'Mostra la vista d’insieme'" :aria-current="i===0"></button>
          </div>
          <span aria-live="polite">01 / 02</span>
          <button class="bare" aria-label="Immagine successiva" data-rotate="1" v-html="icon('next')"></button>
        </div>
        <button v-if="item.mesh==='sterilizer'" class="bare gallery-door" type="button" data-gallery-door aria-expanded="true" aria-label="Chiudi lo sportello">Chiudi</button>
        <a v-if="item.model" class="view-3d" href="#showroom" aria-label="Esplora il modello 3D"><i v-html="icon('cube')"></i>3D</a>
        <button class="bare expand-view" aria-label="Ingrandisci l’immagine" aria-haspopup="dialog" v-html="icon('zoom')"></button>
      </div>
    </div>
    <div class="brief-copy">
      <h1>{{item.name}}</h1>
      <p v-if="item.key==='125g'||item.key==='200g'" class="special-pack">{{item.checks[1][1]}}</p>
      <div class="by-request">Prezzo su richiesta<span>{{item.byFormat?'Disponibilità da verificare per formato':'Disponibilità da confermare'}}</span></div>
      <div class="ot-sizes" v-if="sizes"><span>Scegli il formato</span><a v-for="[size,slug] in sizes" :href="'/'+slug+'/'" :key="slug">{{size}}</a></div>
      <div v-if="item.choices" class="finishes" role="group" :aria-label="item.choiceLabel">
        <h2>{{item.choiceLabel}}</h2>
        <div>
          <button type="button" class="bare" v-for="tone in item.choices" :key="tone" :data-finish="tone.toLowerCase()" :aria-pressed="tone==='Gold'"><i :class="tone"></i>{{finishes[tone]}}</button>
        </div>
      </div>
      <div class="cta-row">
        <button type="button" class="btn" :data-quote="item.slug" :data-notes="item.note">{{item.tailored?'Richiedi un preventivo su misura':'Richiedi un preventivo'}}</button>
        <a v-if="item.preview" class="btn outline" :href="'/custom-caviar-tins/'+item.preview">Aggiungi il tuo logo</a>
        <a v-if="printed" class="bare text-link" href="/custom-caviar-tins/">Personalizza con il tuo logo</a>
        <a v-if="item.model" class="bare text-link" href="#showroom">Esplora il modello 3D</a>
        <button v-else-if="hasPhotos && !accessory" type="button" class="bare text-link" :data-quote="item.slug" :data-notes="inquiry.note">{{inquiry.label}}</button>
      </div>
      <RenderNote v-if="hasPhotos" :product="item"/>
      <p>{{item.intro}}</p>
      <a v-if="original" class="text-link source-photo" :href="original.src" target="_blank" rel="noopener">{{original.label}}</a>
      <div class="brief-story">
        <a class="match-link" href="#pairings">Prodotti correlati<span v-html="icon('down')"></span></a>
        <details name="product-information" :open="!hasPhotos">
          <summary>{{item.topic}}<span v-html="icon('plus')"></span></summary>
          <p>{{item.detail}}</p>
        </details>
        <details name="product-information">
          <summary>Cosa indicare nella richiesta?<span v-html="icon('plus')"></span></summary>
          <dl class="specs"><div v-for="[title,value] in item.checks" :key="title"><dt>{{title}}</dt><dd>{{value}}</dd></div></dl>
          <p v-if="item.tailored">In base alla tua richiesta, ti proponiamo il modello e la configurazione più adatti. Nel preventivo confermiamo le specifiche, la disponibilità e i tempi di consegna.</p>
          <p v-else-if="accessory">Descrivici come lavori e quali formati usi. Ti aiutiamo a verificare la compatibilità, la disponibilità e i tempi di consegna.</p>
          <p v-else>Per ciascun formato verifichiamo con te le specifiche e le opzioni di personalizzazione. Ti confermiamo l’ordine minimo e i tempi di consegna.</p>
          <button type="button" class="bare text-link" :data-quote="item.slug" :data-notes="inquiry.note">{{inquiry.label}}</button>
        </details>
      </div>
      <nav class="crumbs" aria-label="Percorso di navigazione"><a v-if="accessory" href="/machines-accessories/">Macchinari e accessori</a><a v-else href="/">Home</a><span>/</span><a :href="'/'+parent.slug+'/'">{{parent.name}}</a></nav>
    </div>
  </section>
  <dialog v-if="hasPhotos" class="enlarged" aria-label="Immagine del prodotto ingrandita">
    <button class="bare detail-zoom" type="button" aria-label="Ingrandisci il dettaglio" aria-pressed="false"><img alt=""></button>
    <span v-if="item.tailored" class="zoom-reference">Immagine indicativa</span>
    <button class="bare" aria-label="Chiudi l’immagine" autofocus v-html="icon('close')"></button>
    <button v-if="multiple" class="bare" aria-label="Immagine precedente" data-rotate="-1" v-html="icon('prev')"></button>
    <button v-if="multiple" class="bare" aria-label="Immagine successiva" data-rotate="1" v-html="icon('next')"></button>
  </dialog>
</template>
