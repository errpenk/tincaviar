<script setup>
import {brand,icon,linkArrow} from '../icons.mjs'
import {certificates,salesEmail,salesWhatsApp} from '../layout.mjs'
import {shop,newsletter,newsletterAction,regionalStore,policies} from '../storefront.mjs'
const {item,body} = defineProps(['item','body'])
import {trade} from '../content/sections.mjs'
import {tinLinks,equipmentLinks,tins} from '../content/collections.mjs'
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
const footTrade = [[trade.title,anchor(trade.id)],...trade.items.map(row=>[row.name,'/'+row.slug+'/'])]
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
        <button type="button" class="bare" aria-label="Lista preventivo" data-quote="" data-work="bag" aria-haspopup="dialog"><i v-html="icon('bag')"></i><span>Preventivo</span><output id="bag-count" aria-live="polite"></output></button>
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
              <details v-if="links.items" class="menu-group" name="main-menu" :data-catalog="links.slug">
                <summary class="menu-title" :data-href="links.href" :data-preview="links.items[0].src">{{title}}<i v-html="icon('next')"></i></summary>
                <div>
                  <a v-for="row in links.items" :key="row.href||row.id" :data-preview="row.src||''" :href="row.href||'/'+row.slug+'/'" :aria-current="current(links,row)">{{row.name}}</a>
                </div>
              </details>
              <a v-else :href="links" :data-preview="preview">{{title}}</a>
            </template>
          </nav>
          <div class="menu-links">
            <a :href="anchor('assembly')">Come prepariamo il cofanetto</a><a :href="anchor('network')">Spedizioni internazionali</a><a :href="anchor('faq')">Domande frequenti</a>
          </div>
        </div>
        <a class="menu-feature" href="/empty-caviar-tins/" data-default-preview="/products/tc-formati.jpg">
          <div class="menu-frame"></div>
          <span>Linea Prestige</span><small>Scopri gli otto formati</small>
        </a>
      </div>
    </dialog>
  </header>
  <main id="main" v-html="body"></main>
  <footer class="footer"><div class="wrap">
    <div class="foot-top">
      <div class="foot-contact">
        <h3><a href="/contact/">Contattaci <span v-html="linkArrow()"></span></a></h3>
        <a :href="'mailto:'+salesEmail">{{salesEmail}}</a>
        <a href="tel:+39335304243">+39 335 304 243</a>
        <a :href="salesWhatsApp">WhatsApp +39 347 639 8457</a>
        <button class="bare text-link" :data-quote="request">Richiedi un preventivo</button>
        <a class="shop-news" :href="newsletter">Iscriviti alla newsletter <span v-html="linkArrow(true)"></span></a>
        <p v-if="!item.slug" id="newsletter">Lascia la tua e-mail per ricevere le novità sui prodotti TinCaviar e idee per personalizzare le tue confezioni.</p>
        <form method="post" :action="newsletterAction" aria-label="Iscriviti alla newsletter">
          <input type="hidden" name="form_type" value="customer">
          <input type="hidden" name="utf8" value="✓">
          <input type="hidden" name="contact[tags]" value="newsletter">
          <input type="email" name="contact[email]" autocomplete="email" enterkeyhint="send" placeholder="La tua e-mail per la newsletter" aria-label="La tua e-mail per la newsletter" required>
          <button type="submit" class="bare" aria-label="Iscriviti alla newsletter" v-html="icon('arrow')"></button>
        </form>
      </div>
      <details class="foot-group"><summary><h3>Prodotti</h3></summary>
        <a v-for="[name,url] in footProducts" :key="name" :href="url">{{name}}</a>
        <a :href="anchor('anatomy')">Anatomia della lattina</a>
        <a :href="anchor('dining')">Il caviale a tavola</a>
      </details>
      <details class="foot-group"><summary>Servizi</summary>
        <a v-for="[name,url] in footTrade" :key="name" :href="url">{{name}}</a>
        <a href="/blog/">Guida all’acquisto</a>
        <a href="/blog/caviar-labelling/">Etichettatura del caviale</a>
        <a href="/blog/packaging-documents/">Prove e documentazione sui materiali</a>
        <a href="/blog/repacking-training/">Formazione sul riconfezionamento</a>
        <a :href="anchor('faq')">Domande frequenti</a>
      </details>
      <div class="foot-company">
        <details class="foot-group"><summary>Azienda</summary>
          <div v-html="brand"></div>
          <p>Esperienza italiana nel riconfezionamento del caviale.<br>Forniture dalla Cina e spedizioni in tutto il mondo.</p>
          <a href="/about/">Chi siamo</a>
          <a :href="anchor('network')">Rete di distribuzione</a>
          <a :href="certificates">Certificazioni (PDF)</a>
        </details>
        <details class="regional-shops">
          <summary>Lingue del negozio</summary>
          <a v-for="[name,lang] in stores" :key="lang" :href="regionalStore(lang)" :hreflang="lang" :lang="lang">{{name}}</a>
        </details>
      </div>
    </div>
    <div class="foot-base">
      <details class="foot-group"><summary>Termini e condizioni</summary>
        <nav>
          <a :href="policies.privacy">Informativa sulla privacy</a>
          <a :href="policies.terms">Termini di servizio</a>
          <a :href="policies.shipping">Spedizioni</a>
        </nav>
      </details>
      <div><span>©&#xFE0E; {{new Date().getFullYear()}} TinCaviar</span></div>
      <a class="back-top" href="#top" aria-label="Torna in alto" v-html="icon('arrow')"></a>
    </div>
  </div></footer>
</template>
