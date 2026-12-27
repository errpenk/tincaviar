<script setup>
import {icon} from '../icons.mjs'
import {dimensions} from '../content/dimensions.js'
import {standard} from '../content/catalog.mjs'
const {home=false}=defineProps(['home'])
const measures=Object.fromEntries(dimensions.map(([key,d,h])=>[key,'Ø '+d.replace('.',',')+' × '+h.replace('.',',')+' mm']))
const label=value=>({Gold:'Oro',Silver:'Argento',Black:'Nero',Original:'Originale','Gold foil':'Effetto oro',White:'Bianco','Tin only':'Solo lattina','With gift box':'Con cofanetto',Tinplate:'Banda stagnata',Aluminium:'Alluminio'}[value]||value)
const rows=[
  ['material','Materiale',['Tinplate','Aluminium'],'Tinplate'],
  ['size','Formato',standard.sizes,'30 g'],
  ['gift','Confezione',['Tin only','With gift box'],'Tin only']
]
</script>
<template>
  <section id="designer" class="designer is-editing" :data-home="home">
    <div class="design-wrap">
      <div id="showroom" class="design-model" data-model="gold">
        <img class="design-still" :src="home?null:'/images/tincaviar.webp'" alt="Anteprima della lattina per caviale" :fetchpriority="home?'low':'high'">
        <noscript v-if="home"><img class="design-still" src="/images/tincaviar.webp" loading="lazy" alt="Anteprima della lattina per caviale"></noscript>
        <canvas tabindex="0" aria-label="Trascina per ruotare il modello o usa i tasti freccia."></canvas>
        <div class="design-toolbar">
          <button type="button" class="bare" data-reset-view aria-label="Ripristina la vista" title="Ripristina la vista" v-html="icon('reset')"></button>
          <button type="button" class="bare" data-quote="" data-work="export" title="Esporta in HD" aria-label="Esporta in HD" v-html="icon('download')"></button>
          <button type="button" class="bare" data-expand aria-label="Schermo intero" aria-haspopup="dialog" title="Schermo intero"><span v-html="icon('expand')"></span><span v-html="icon('close')"></span></button>
        </div>
        <div class="design-tools">
          <button v-for="[key,title] of [['studio','360°'],['top','Dall’alto'],['side','Profilo']]" :key="key" class="bare" type="button" :data-pose="key" :aria-pressed="key==='studio'">{{title}}</button>
          <button type="button" class="bare" data-lid aria-label="Chiudi il coperchio">Chiudi</button>
          <button type="button" class="bare" data-framing hidden>Dettaglio</button>
        </div>
      </div>
      <dialog class="design-full" aria-label="Anteprima a schermo intero"></dialog>
      <div class="design-info">
        <small>Linea Prestige</small>
        <h2 v-if="home">Il tuo marchio, in ogni dettaglio</h2>
        <h1 v-else>Lattine per caviale con il tuo logo</h1>
        <p class="design-guidance">Prova il tuo logo sul coperchio. Ti aiutiamo a scegliere il materiale e la finitura più adatti alla tua grafica.</p>
        <div class="intro" v-if="home">
          <p>Scegli il formato e abbina alla lattina un cofanetto regalo.</p>
          <div class="design-actions">
            <button type="button" class="btn" data-quote="custom-caviar-tins">Richiedi un preventivo</button>
            <button type="button" class="bare text-link" data-edit>Prova il tuo logo</button>
          </div>
          <noscript><a class="text-link" href="/custom-caviar-tins/">Scopri le lattine personalizzate</a></noscript>
        </div>
        <input hidden id="logo-file" type="file" accept=".jpg,.jpeg,.png,.webp,.svg" aria-label="Scegli il file del logo">
        <div class="config">
          <p class="measure"><span data-weight>30 g</span><output data-measurement>{{measures['30 g']}}</output></p>
          <div class="finish-line">Colore <span data-color>Oro</span></div>
          <div class="swatches" role="group" aria-label="Colore">
            <button type="button" class="bare" v-for="name of ['Gold','Silver','Black']" :key="name" data-design-option="finish" :value="name" :title="label(name)" :aria-label="label(name)" :aria-pressed="name==='Gold'"><i :class="name"></i></button>
          </div>
          <div class="option-groups">
            <div class="option-group" v-for="[key,title,values,selected] in rows" :key="key">
              <button class="bare option-head" type="button" aria-expanded="false" :aria-controls="'design-'+key">
                {{title}}<span>{{label(selected)}}</span><span v-html="icon('plus')"></span>
              </button>
              <div :id="'design-'+key" class="option-body" inert>
                <div><div class="chip-row" role="group" :aria-label="title">
                  <button type="button" class="bare" v-for="val of values" :key="val" :data-design-option="key" :value="val" :data-measure="key==='size'?measures[val]:null" :aria-pressed="val===selected">{{label(val)}}</button>
                </div></div>
              </div>
            </div>
          </div>
          <div class="art-panel">
            <button type="button" class="bare art-drop" data-upload>
              <span v-html="icon('upload')"></span><span data-file-name>Carica il logo</span>
            </button>
            <button type="button" class="bare" data-remove hidden aria-label="Rimuovi il logo" v-html="icon('close')"></button>
          </div>
          <p class="file-hint" role="status">PNG, JPG, WebP o SVG fino a 8 MB</p>
          <p class="file-hint">Il logo resta in questo browser e appare sui prodotti personalizzabili finché non lo rimuovi.</p>
          <div class="art-options" hidden>
            <div class="art-tools"><button class="bare" type="button" data-place>Posiziona sul coperchio</button>
              <button class="bare" type="button" data-center>Centra</button>
              <button class="bare" type="button" data-restore>Ripristina</button></div>
            <label>Dimensioni <input type="range" min="10" max="100" step="1" value="86" data-scale><output>86%</output></label>
            <label>Rotazione <input type="range" min="-180" max="180" step="1" value="0" data-angle><output>0°</output></label>
            <div class="chip-row" role="group" aria-label="Effetto del logo">
              <button type="button" class="bare" v-for="name in ['Original','Gold foil','White']" :key="name" :data-ink="name" :aria-pressed="name==='Original'">{{label(name)}}</button>
            </div>
          </div>
          <div class="project-tools">
            <button type="button" class="bare" data-quote="" data-work="save"><i v-html="icon('save')"></i>Salva progetto</button>
            <button type="button" class="bare" data-quote="" data-work="export"><i v-html="icon('download')"></i>Esporta in HD</button>
          </div>
          <div class="design-actions">
            <button class="btn" type="button" data-quote="custom-caviar-tins" data-work="add">Aggiungi alla lista preventivo</button>
            <button v-if="home" class="btn outline" type="button" data-done>Anteprima</button>
          </div>
          <div class="project-links">
            <button type="button" class="bare text-link" data-work="library" data-quote="">Progetti salvati</button>
            <a v-if="!home" class="text-link" href="#gallery">Guarda le foto</a>
            <button type="button" class="bare text-link" data-quote="custom-caviar-tins">Preventivo singolo</button>
          </div>
          <button type="button" hidden data-work="resume" data-quote=""></button>
        </div>
      </div>
    </div>
  </section>
</template>
