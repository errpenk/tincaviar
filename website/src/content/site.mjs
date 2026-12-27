import {featured,briefs,galleryTile} from './catalog.mjs'
import {directories,families,tins} from './collections.mjs'
import {tradePages} from './trade.mjs'
import {guides} from './guides.mjs'

// Slugs are shared by navigation, search, structured data and migration exports.
// A product can belong to multiple collections, but has one canonical page.
export const pages=[
  {
    slug:'',name:'TinCaviar',title:'Lattine e cofanetti per caviale con il tuo marchio | TinCaviar',
    description:'Personalizza lattine e cofanetti per caviale con il tuo marchio. Ti affianchiamo nella scelta del formato, delle finiture e della posizione del logo.',
    image:'/images/prestige.webp',inquiry:'custom-caviar-tins'
  },
  {
    slug:'caviar-tins',name:'Lattine per caviale',title:'Lattine per caviale e cofanetti | TinCaviar',
    description:'Confronta le lattine per caviale in banda stagnata e alluminio per formato e tipo di chiusura. Scopri anche le personalizzazioni e i cofanetti regalo.',
    type:'collection',image:'/products/tc-formati.jpg',items:tins.items
  },
  ...featured.map(product=>({
    slug:product.slug,name:product.name,type:'product',featured:true,product,inquiry:product.slug,
    image:product.images[0],tile:galleryTile(product.slug),parent:tins.slug,...product.seo
  })),
  ...tradePages.map(p=>({...p,type:'service',inquiry:p.slug})),
  ...directories.map(p=>({...p,type:'collection',parent:p.slug==='machines-accessories'?'':'machines-accessories'})),
  ...briefs.map(product=>({
    ...product,type:'product',product,tile:galleryTile(product.slug),inquiry:product.slug,
    parent:families.find(group=>group.items.includes(product.slug)).slug,
    title:product.title+' | TinCaviar'
  })),
  {
    slug:'distribution',name:'Distribuzione',title:'Magazzini in Europa e negli Stati Uniti e spedizioni nel mondo | TinCaviar',
    description:'Verifica la disponibilità delle lattine a Roma e New York, i tempi di spedizione e le condizioni per diventare distributore TinCaviar.',
    image:'/images/warehouse.jpg',inquiry:'wholesale-caviar-tins'
  },
  {
    slug:'about',name:'Chi siamo',title:'Chi siamo | TinCaviar',
    description:'Roberto Ugolini racconta come è nata TinCaviar, dall’esperienza italiana nel riconfezionamento del caviale alla collaborazione con i produttori di lattine in Cina.',
    type:'about',image:'/images/brochure-reflection.webp'
  },
  {
    slug:'contact',name:'Contattaci',title:'Contatti e preventivi per lattine personalizzate e forniture all’ingrosso | TinCaviar',
    description:'Contatta TinCaviar in Italia o a Shanghai per informazioni su lattine, macchinari e accessori. Chiedi un preventivo e verifica i tempi di consegna.',
    type:'contact',image:'/images/brochure-table.webp'
  },
  {
    slug:'blog',name:'Guida all’acquisto',title:'Guida all’acquisto di packaging per caviale | TinCaviar',
    description:'Come aprire una lattina di caviale, calcolare il numero di cartoni e preparare la grafica per la confezione con il tuo marchio.',
    type:'collection',image:'/images/campaign/guide-formats.webp',items:guides.map(g=>g.slug)
  },
  ...guides.map(g=>({...g,parent:'blog',type:'article',inquiry:g.inquiry||g.related}))
].map(p=>({lang:'it',type:'page',...p}))

export const bySlug=new Map(pages.map(page=>[page.slug,page]))
if(bySlug.size!==pages.length)throw Error('Duplicate page slug')
export function get(slug){
  if(!bySlug.has(slug))throw Error('Unresolved route '+slug)
  return bySlug.get(slug)
}
