<script setup>
import {icon} from '../icons.mjs'
import {dimensions} from '../content/dimensions.js'
import {standard} from '../content/catalog.mjs'
const {home=false}=defineProps(['home'])
const measures=Object.fromEntries(dimensions.map(([key,d,h])=>[key,d.replace('.',',')+' × '+h.replace('.',',')+' mm']))
const label=value=>({Gold:'Oro',Silver:'Argento',Black:'Nero',Original:'Originale','Gold foil':'Effetto oro',White:'Bianco','Tin only':'Solo lattina','With gift box':'Con cofanetto'}[value]||value)
const rows=[
  ['finish','Colore',['Gold','Silver','Black'],'Gold'],
  ['size','Formato',standard.sizes,'30 g'],
  ['gift','Confezione',['Tin only','With gift box'],'Tin only']
]
</script>
<template>
  <section id="designer" class="designer is-editing" :data-home="home">
    <div class="design-wrap wrap">
      <div id="showroom" class="design-model" data-model="gold" style="max-height:calc(100svh - var(--nav-h))">
        <img class="design-still" src="/images/tincaviar.webp" alt="Anteprima della lattina per caviale" :fetchpriority="home?'low':'high'" :loading="home?'lazy':'eager'">
        <canvas tabindex="0" aria-label="Trascina il modello o usa i tasti freccia per ruotarlo a 360° e inclinarlo."></canvas>
        <div class="design-tools">
          <button type="button" class="bare" data-turn="-1" aria-label="Ruota verso sinistra" v-html="icon('prev')"></button>
          <span>Ruota</span>
          <button type="button" class="bare" data-turn="1" aria-label="Ruota verso destra" v-html="icon('next')"></button>
          <button type="button" class="bare" data-lid aria-label="Chiudi il coperchio">Chiudi</button>
          <button type="button" class="bare" data-framing hidden>Dettaglio</button>
          <button type="button" class="bare" data-reset-view aria-label="Ripristina la vista" title="Ripristina la vista" v-html="icon('reset')"></button>
        </div>
      </div>
      <div class="design-info">
        <small>CONFIGURATORE 3D</small>
        <h2 v-if="home">Lattine con il tuo marchio</h2>
        <h1 v-else>Lattine con il tuo marchio</h1>
        <div class="intro" v-if="home">
          <p>Scegli tra banda stagnata e alluminio, carica il tuo logo e ruota la lattina per vedere il risultato.</p>
          <div class="design-actions">
            <button type="button" class="btn" data-quote="custom-caviar-tins">Richiedi un preventivo</button>
            <button type="button" class="bare text-link" data-edit>Modifica</button>
          </div>
          <noscript><a class="text-link" href="/custom-caviar-tins/">Scopri le lattine personalizzate</a></noscript>
        </div>
        <input hidden id="logo-file" type="file" accept=".jpg,.jpeg,.png,.webp,.svg" aria-label="Scegli il file del logo">
        <div class="config">
          <div class="art-panel">
            <button type="button" class="bare art-drop" data-upload>
              <span v-html="icon('upload')"></span><span data-file-name>Carica il logo</span>
            </button>
            <button type="button" class="bare" data-remove hidden aria-label="Rimuovi il logo" v-html="icon('close')"></button>
          </div>
          <p class="file-hint" role="status">PNG, JPG, WebP o SVG fino a 8 MB. L’anteprima viene creata sul tuo dispositivo.</p>
          <div class="art-options" hidden>
            <label>Dimensioni logo <input type="range" min="35" max="100" step="1" value="86" aria-label="Dimensioni logo"><output>86%</output></label>
            <div class="chip-row" role="group" aria-label="Effetto del logo">
              <button type="button" class="bare" v-for="name in ['Original','Gold foil','White']" :key="name" :data-ink="name" :aria-pressed="name==='Original'">{{label(name)}}</button>
            </div>
          </div>
          <div class="option-groups">
            <div class="material-options" role="group" aria-label="Materiale della lattina">
              <button type="button" class="bare" data-design-option="material" value="Tinplate" aria-pressed="true">Banda stagnata</button>
              <button type="button" class="bare" data-design-option="material" value="Aluminium" aria-pressed="false">Alluminio</button>
            </div>
            <div class="option-group" v-for="[key,title,values,selected] in rows" :key="key">
              <button class="bare option-head" type="button" :aria-expanded="key==='finish'" :aria-controls="'design-'+key">
                {{title}}<span>{{label(selected)}}</span><span v-html="icon('plus')"></span>
              </button>
              <div :id="'design-'+key" class="option-body" :inert="key!=='finish'">
                <div><div class="chip-row" role="group" :aria-label="title">
                  <button type="button" class="bare" v-for="val of values" :key="val" :data-design-option="key" :data-measure="key==='size'?measures[val]:null" :value="val" :aria-pressed="val===selected">
                    <i v-if="key==='finish'" :class="val"></i>{{label(val)}}
                  </button>
                </div>
                <p class="measure" v-if="key==='size'">Diametro × altezza <output data-measurement>{{measures['30 g']}}</output></p>
                </div>
              </div>
            </div>
          </div>
          <div class="design-actions">
            <button class="btn" type="button" data-quote="custom-caviar-tins">Richiedi un preventivo <span v-html="icon('next')"></span></button>
            <button v-if="home" class="btn outline" type="button" data-done>Anteprima</button>
          </div>
          <p>L’anteprima 3D è indicativa. Consulta la tabella formati per le dimensioni. Materiale, colore e formato vanno verificati su un campione.</p>
          <a v-if="!home" class="text-link" href="#gallery">Guarda le foto e le immagini 3D</a>
        </div>
      </div>
    </div>
  </section>
</template>
