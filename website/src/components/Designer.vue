<script setup>
import {icon} from '../icons.mjs'
import {dimensions} from '../content/dimensions.js'
import DesignChoices from './DesignChoices.vue'
import DesignFields from './DesignFields.vue'
import {specialFormats} from '../content/formats.mjs'
import {standard} from '../content/catalog.mjs'
const {home=false}=defineProps(['home'])
const measures=Object.fromEntries(dimensions.map(([key,d,h])=>[key,'Ø '+d.replace('.',',')+' × '+h.replace('.',',')+' mm']))
const label=value=>({Gold:'Oro',Silver:'Argento',Black:'Nero',Custom:'Su misura',Original:'Originale','Gold foil':'Effetto oro',White:'Bianco','Tin only':'Solo lattina','With gift box':'Con cofanetto',Tinplate:'Banda stagnata',Aluminium:'Alluminio'}[value]||value)
const rows=[
  ['material','Materiale','Banda stagnata'],
  ['size','Formato','30 g'],
  ['finish','Colore e finitura','Oro'],
  ['art','Logo e grafica','Coperchio'],
  ['label','Testi ed etichette','Stampa diretta'],
  ['gift','Cofanetto e accessori','Solo lattina'],
  ['extra','Altre personalizzazioni','']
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
        <span class="size-note" data-size-note hidden></span>
        <div class="design-tools">
          <button v-for="[key,title] of [['studio','360°'],['top','Dall’alto'],['side','Profilo']]" :key="key" class="bare" type="button" :data-pose="key" :aria-pressed="key==='studio'">{{title}}</button>
          <button type="button" class="bare" data-pose="box" aria-pressed="false" hidden>Esterno</button>
          <button type="button" class="bare" data-lid aria-label="Chiudi il coperchio">Chiudi</button>
          <button type="button" class="bare" data-framing hidden>Dettaglio</button>
        </div>
      </div>
      <dialog class="design-full" aria-label="Anteprima a schermo intero"></dialog>
      <div class="design-info">
        <small v-if="!home">Linea Prestige</small>
        <h2 v-if="home">Il tuo marchio, in ogni dettaglio</h2>
        <h1 v-else>Lattine per caviale con il tuo logo</h1>
        <p class="design-guidance">Personalizza la lattina e il cofanetto. Guarda il risultato in 3D e richiedi un preventivo.</p>
        <div class="intro" v-if="home">
          <p>Scegli il formato e abbina alla lattina un cofanetto regalo.</p>
          <div class="design-actions">
            <button type="button" class="btn" data-quote="custom-caviar-tins" data-work="request">Richiedi un preventivo</button>
            <button type="button" class="bare text-link" data-edit>Modifica il progetto</button>
          </div>
          <noscript><a class="text-link" href="/custom-caviar-tins/">Scopri le lattine personalizzate</a></noscript>
        </div>
        <input hidden id="logo-file" type="file" accept=".jpg,.jpeg,.png,.webp,.svg" aria-label="Scegli il file del logo">
        <input hidden id="box-logo-file" type="file" accept=".jpg,.jpeg,.png,.webp,.svg" aria-label="Scegli il logo del cofanetto">
        <div class="config">
          <p class="measure"><span data-weight>30 g</span><output data-measurement>{{measures['30 g']}}</output>
            <button type="button" class="bare text-link" data-clear-design>Azzera tutto</button>
          </p>
          <div class="option-groups">
            <div class="option-group" v-for="[key,title,summary] in rows" :key="key">
              <button class="bare option-head" type="button" aria-expanded="false" :aria-controls="'design-'+key">
                {{title}}<span :data-summary="key">{{summary}}</span><span v-html="icon('plus')"></span>
              </button>
              <div :id="'design-'+key" class="option-body" inert>
                <div>
                  <template v-if="key==='material'">
                    <div class="chip-row" role="group" aria-label="Materiale">
                      <button v-for="val of ['Tinplate','Aluminium']" :key="val" type="button" class="bare" data-design-option="material" :value="val" :aria-pressed="val==='Tinplate'">{{label(val)}}</button>
                    </div>
                    <DesignChoices field="closure" title="Tipo di chiusura"/>
                    <p class="option-note">Verificheremo la compatibilità della chiusura con il formato scelto.</p>
                  </template>
                  <template v-if="key==='size'">
                    <template v-for="(values,i) of [standard.sizes,specialFormats.map(f=>f.size)]" :key="i">
                      <p v-if="i">Su richiesta</p>
                      <div class="chip-row" role="group" :aria-label="i?'Formati su richiesta':'Formati standard'">
                        <button type="button" class="bare" v-for="val of values" :key="val" data-design-option="size" :value="val" :data-measure="measures[val]" :aria-pressed="val==='30 g'">{{val}}</button>
                      </div>
                    </template>
                  </template>
                  <template v-if="key==='finish'">
                    <div class="swatches" role="group" aria-label="Colore">
                      <button type="button" class="bare" v-for="name of ['Gold','Silver','Black','Custom']" :key="name" data-design-option="finish" :value="name" :title="label(name)" :aria-pressed="name==='Gold'"><i :class="name"></i>{{label(name)}}</button>
                    </div>
                    <div data-when="color" hidden><DesignFields fields="color colorRef"/></div>
                  </template>
                  <template v-if="key==='art'">
                    <div class="art-panel">
                      <button type="button" class="bare art-drop" data-upload>
                        <span v-html="icon('upload')"></span><span data-file-name>Carica il logo</span>
                      </button>
                      <button type="button" class="bare" data-remove hidden aria-label="Rimuovi il logo" v-html="icon('close')"></button>
                    </div>
                    <p class="file-hint" role="status">PNG, JPG, WebP o SVG fino a 8 MB</p>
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
                    <DesignChoices field="location" title="Posizione del logo"/>
                    <DesignFields fields="bodyText bodyColor"/>
                    <p class="option-note">Il logo resta in questo browser e appare sui prodotti personalizzabili finché non lo rimuovi.</p>
                  </template>
                  <template v-if="key==='label'">
                    <DesignChoices field="method" title="Grafica del coperchio"/>
                    <div data-when="label" hidden><DesignFields fields="labelColor borderColor"/></div>
                    <DesignFields fields="brand variety"/>
                    <DesignFields fields="caption textColor"/>
                    <label class="weight-check"><input type="checkbox" data-field="showWeight">Mostra il peso netto</label>
                    <DesignChoices field="seal" title="Sigillo"/>
                    <div data-when="seal" hidden>
                      <DesignFields fields="sealText sealColor"/>
                      <label class="weight-check" data-when="tinLogo" hidden><input type="checkbox" data-field="sealLogo">Aggiungi il logo al sigillo</label>
                      <button type="button" class="bare text-link" data-seal-view>Vedi il sigillo a parte</button>
                    </div>
                  </template>
                  <template v-if="key==='gift'">
                    <div class="chip-row" role="group" aria-label="Confezione">
                      <button type="button" class="bare" v-for="val of ['Tin only','With gift box']" :key="val" data-design-option="gift" :value="val" :aria-pressed="val==='Tin only'">{{label(val)}}</button>
                    </div>
                    <div data-when="gift" hidden>
                      <DesignChoices field="boxMode" title="Esterno del cofanetto"/>
                      <div data-when="box" hidden>
                        <div class="art-panel">
                          <button type="button" class="bare art-drop" data-box-upload>
                            <span v-html="icon('upload')"></span><span data-box-name>Carica il logo del cofanetto</span>
                          </button>
                          <button type="button" class="bare" data-box-remove hidden aria-label="Rimuovi il logo del cofanetto" v-html="icon('close')"></button>
                        </div>
                        <p class="file-hint" data-box-hint role="status">PNG, JPG, WebP o SVG fino a 8 MB</p>
                        <div class="art-options" data-box-options hidden>
                          <label>Dimensioni <input type="range" min="10" max="100" value="70" data-field="boxScale"><output>70%</output></label>
                        </div>
                        <label class="weight-check" data-when="boxLogo" hidden><input type="checkbox" data-field="boxOriginal">Mantieni i colori originali del logo</label>
                        <DesignFields fields="boxText"/>
                        <DesignFields fields="boxColor boxInk"/>
                      </div>
                      <DesignChoices field="accessories" title="Accessori"/>
                      <DesignChoices field="insert" title="Inserto"/>
                    </div>
                  </template>
                  <template v-if="key==='extra'">
                    <DesignFields fields="trace"/>
                    <DesignFields fields="other"/>
                    <p class="option-note">Includeremo queste indicazioni nella richiesta di preventivo.</p>
                  </template>
                </div>
              </div>
            </div>
          </div>
          <div class="project-tools">
            <button type="button" class="bare" data-quote="" data-work="save"><i v-html="icon('save')"></i>Salva progetto</button>
            <button type="button" class="bare" data-quote="" data-work="export"><i v-html="icon('download')"></i>Esporta in HD</button>
          </div>
          <div class="design-actions">
            <button id="designer-request" class="btn" type="button" data-quote="custom-caviar-tins" data-work="add">Richiedi un preventivo</button>
            <button v-if="home" class="btn outline" type="button" data-done>Anteprima</button>
          </div>
          <div class="project-links">
            <button type="button" class="bare text-link" data-work="library" data-quote="">Progetti salvati</button>
            <a v-if="home" class="text-link" href="#compare">Confronta le finiture</a>
            <a v-else class="text-link" href="#gallery">Guarda le foto</a>
            <button type="button" class="bare text-link" data-quote="custom-caviar-tins" data-work="bag">Vedi la richiesta</button>
          </div>
          <button type="button" hidden data-work="resume" data-quote=""></button>
        </div>
      </div>
    </div>
  </section>
</template>
