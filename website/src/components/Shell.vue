<script setup>
import {brand,icon,linkArrow} from '../icons.mjs'
import {shop,certificates} from '../layout.mjs'
const {item,body} = defineProps(['item','body'])
import {trade} from '../sections.mjs'
import {tinLinks,equipmentLinks,families} from '../selection.mjs'
const tins=families[0]
const family=item.slug===tins.slug||tins.items.includes(item.slug)?tins.slug:
  equipmentLinks.some(row=>row.slug===item.slug||row.items.includes(item.slug))?'machines-accessories':null
const catalogs=[
  {title:'Lattine e cofanetti',href:'/'+tins.slug+'/',slug:tins.slug,items:tinLinks},
  {title:'Macchinari e accessori',href:equipmentLinks[0].href,slug:'machines-accessories',items:equipmentLinks}
]
const anchor = id => (item.slug?'/':'')+'#'+id
const wholesale={slug:trade.id,href:anchor(trade.id),items:[
  {name:'Tutti',href:anchor(trade.id),src:trade.items[0].src},...trade.items
]}
const current=(links,row)=>{
  if(row.slug===item.slug)return 'page'
  if(links.slug===family&&row.items?.includes(item.slug))return 'location'
  if(row.id==='all'&&item.slug===tins.slug)return 'page'
}
const nav = [
  ...catalogs.map(group=>[group.title,group]),['Personalizza','/custom-caviar-tins/','/images/prestige-portrait.webp'],[trade.title,wholesale],
  ['Guida all’acquisto','/blog/','/images/brochure-hand.jpg'],['Chi siamo','/about/','/images/roberto.jpg'],
  ['Contattaci','/contact/','/images/brochure-table.webp']
]
const stores=[['Italiano','it'],['Français','fr'],['Español','es'],['English','en']]
const footProducts = [['Lattine e cofanetti',catalogs[0].href],['Packaging personalizzato','/custom-caviar-tins/'],['Macchinari e accessori',equipmentLinks[0].href],...equipmentLinks.slice(1).map(row=>[row.name,row.href]),['Cofanetti','/caviar-gift-boxes/'],['Negozio online',shop]]
const footTrade = [...trade.items.map(row=>[row.name,'/'+row.slug+'/']),['Rete di distribuzione',anchor('network')],['Guida all’acquisto','/blog/'],['Il caviale a tavola',anchor('dining')]]
const request = item.inquiry || ''
</script>

<template>
  <div id="top"></div>
  <a class="skip" href="#main">Vai al contenuto</a>
  <header class="header" :class="{over:!item.slug}">
    <div class="nav-container">
      <div class="nav-tools">
        <button class="bare" aria-label="Apri il menu" aria-controls="menu" aria-haspopup="dialog" aria-expanded="false" data-menu><i v-html="icon('menu')"></i><span>Menu</span></button>
        <button class="bare search-trigger" aria-label="Cerca su TinCaviar" aria-haspopup="dialog"><i v-html="icon('search')"></i><span>Cerca</span></button>
        <a v-for="group in catalogs" :key="group.slug" class="catalog-link" :href="group.href" :aria-current="group.slug===family?(item.slug===group.slug?'page':'location'):null">{{group.title}}</a>
      </div>
      <div class="logo-wrap" v-html="brand"></div>
      <div class="nav-tools">
        <a :href="!item.slug || item.slug==='custom-caviar-tins'?'#designer':'/custom-caviar-tins/'" aria-label="Personalizza"><i v-html="icon('cube')"></i><span>Personalizza</span></a>
        <button type="button" class="bare" aria-label="Richiedi un preventivo" :data-quote="request" aria-haspopup="dialog"><i v-html="icon('note')"></i><span>Preventivo</span></button>
      </div>
    </div>
    <dialog id="menu" aria-label="Menu del sito">
      <div class="menu-grid">
        <div class="menu-main">
          <div class="menu-head">
            <button type="button" class="bare menu-close" autofocus><i v-html="icon('close')"></i>Chiudi</button>
          </div>
          <nav aria-label="Navigazione principale">
            <template v-for="[title,links,preview] in nav" :key="title">
              <div v-if="links.items" class="menu-group">
                <a class="menu-title" :href="links.href" :data-preview="links.items[0].src">{{title}}</a>
                <details name="main-menu" :data-catalog="links.slug">
                  <summary :aria-label="'Sottomenu '+title"><i v-html="icon('plus')"></i></summary>
                  <div>
                    <a v-for="row in links.items" :key="row.href||row.id" :data-preview="row.src||''" :href="row.href||'/'+row.slug+'/'" :aria-current="current(links,row)">{{row.name}}</a>
                  </div>
                </details>
              </div>
              <a v-else :href="links" :data-preview="preview">{{title}}</a>
            </template>
          </nav>
          <div class="menu-links">
            <a :href="anchor('assembly')">Il confezionamento in 3D</a><a :href="anchor('network')">Spedizioni internazionali</a><a :href="anchor('faq')">Domande frequenti</a>
          </div>
        </div>
        <a class="menu-feature" href="/empty-caviar-tins/">
          <div class="menu-frame"><img loading="lazy" src="/products/tc-formati.jpg" alt="Lattine dorate per caviale in diversi formati"></div>
          <span>Linea Prestige</span><small>Scopri gli otto formati</small>
        </a>
      </div>
    </dialog>
  </header>
  <main id="main" v-html="body"></main>
  <footer class="footer"><div class="wrap">
    <div class="foot-top">
      <div>
        <div v-html="brand"></div>
        <p>Esperienza italiana nel riconfezionamento del caviale.<br>Forniture dalla Cina e spedizioni in tutto il mondo.</p>
      </div>
      <div><h3>Prodotti</h3>
        <a v-for="[name,url] in footProducts" :key="name" :href="url">{{name}}</a>
        <a :href="anchor('faq')">Domande frequenti</a>
        <a :href="anchor('anatomy')">La lattina in 3D</a>
        <a :href="certificates">Certificazioni (PDF)</a>
        <details class="regional-shops">
          <summary>Lingue del negozio</summary>
          <a v-for="[name,lang] in stores" :key="lang" :href="'https://tincaviar.com/'+(lang==='it'?'':lang)" :hreflang="lang" :lang="lang">{{name}}</a>
        </details>
      </div>
      <div><h3><a :href="anchor(trade.id)">{{trade.title}}</a></h3>
        <a v-for="[name,url] in footTrade" :key="name" :href="url">{{name}}</a>
        <a href="/blog/caviar-labelling/">Etichettatura del caviale</a>
        <a href="/blog/packaging-documents/">Prove e documentazione sui materiali</a>
        <a href="/blog/repacking-training/">Formazione sul riconfezionamento</a>
      </div>
      <div><h3><a href="/contact/">Contattaci</a></h3>
        <a href="mailto:info@tincaviar.com">info@tincaviar.com</a>
        <a href="tel:+39335304243">+39 335 304 243</a>
        <a href="https://wa.me/393476398457">WhatsApp +39 347 639 8457</a>
        <a href="https://tincaviar.com/#shopify-section-sections--34331226669388__footer">Iscriviti alla newsletter <span v-html="linkArrow(true)"></span></a>
        <button class="bare text-link" :data-quote="request">Richiedi un preventivo</button>
      </div>
    </div>
    <div class="foot-base"><span>©&#xFE0E; {{new Date().getFullYear()}} TinCaviar</span><div>
      <a href="https://tincaviar.com/policies/privacy-policy">Informativa sulla privacy</a>
      <a href="https://tincaviar.com/policies/terms-of-service">Termini di servizio</a>
      <a href="https://tincaviar.com/policies/shipping-policy">Spedizioni</a>
    </div><a class="back-top" href="#top" aria-label="Torna in alto" v-html="icon('arrow')"></a></div>
  </div></footer>
</template>
