import products from './featured.json' with {type:'json'}
import {studies,withoutPhoto} from './briefs.mjs'
import {variants} from './formats.mjs'

export {withoutPhoto}
export const studio = (key,view='') => '/images/studio/'+key+view+'.webp'
export const galleryKeys=Object.fromEntries([...products,...studies].map(p=>[p.slug,p.key]))
export const studioKeys=new Set(Object.entries(galleryKeys).filter(([slug])=>!withoutPhoto.has(slug)).map(([,key])=>key))
export function galleryTile(slug,view='tile'){
  const key=galleryKeys[slug]
  return studioKeys.has(key)?studio(key,'-'+view):undefined
}
export function productPhotos(slug){
  const key=galleryKeys[slug]
  return studioKeys.has(key)?[studio(key),studio(key,'-detail')]:[]
}

function feature(p){
  const [front,detail]=productPhotos(p.slug)
  // Keep source order for SEO and use the designated lead in the storefront.
  const photos=[...p.gallery]
  const gallery=[...photos]
  const lead=gallery.findIndex(photo=>photo.lead)
  if(lead>0)gallery.unshift(...gallery.splice(lead,1))
  if(front){
    const overview={src:front,alt:p.name+' · vista d’insieme',title:'Vista d’insieme',caption:'Verifica la finitura sul campione.'}
    const overhead={src:detail,alt:p.name+' · vista dall’alto',title:'Vista dall’alto',caption:'Per le misure fanno fede i disegni tecnici approvati.'}
    photos.push(overview,overhead)
    gallery.splice(lead>=0?1:0,0,overview)
    gallery.splice(3,0,overhead)
  }
  const options=p.slug==='empty-caviar-tins'?variants:[]
  return {...p,gallery,images:photos.map(photo=>photo.src),variants:options,sizes:options.map(v=>v.size)}
}

const sourcePhotos={
  opener:{src:'/products/tc-cofanetto.jpg',label:'Foto originale del cofanetto con chiave di apertura'},
  labels:{src:'/products/tc-etichetta.jpg',label:'Foto originale della lattina con etichetta'},
  spatula:{src:'/images/repacking-spatula.jpg',label:'Foto del riconfezionamento tratta dal manuale'}
}

export const featured=products.map(feature)
export const standard=featured.find(p=>p.slug==='empty-caviar-tins')
// Compact captions share the bottom edge with the gallery controls on phones.
const details={
  station:['Postazione di lavoro','Bilancia e utensili'],sealer:['Macchina sottovuoto','La camera interna'],
  sterilizer:['Sterilizzatore','I ripiani interni'],'cold-table':['Postazione refrigerata','Le griglie interne'],
  roe:['Lattina e coperchio','Uova di pesce'],'ot-key':['Chiave per Original Tin','La punta'],
  scale:['Bilancia digitale','Il piatto di pesata'],cooler:['Contenitore isotermico','Il bordo interno'],
  'ice-packs':['Accumulatori di freddo','Il bordo della busta'],
  vacuum:['Finiture','Il bordo'],ot:['Due formati','La chiusura'],
  traditional:['Formati','Il coperchio'],tinplate:['Banda stagnata','La finitura'],
  aluminium:['Alluminio','Il bordo'],printed:['Il tuo logo','La stampa'],
  opener:['La chiave','Il profilo'],'pearl-spoon':['Madreperla','La superficie'],
  spoon:['Porzionamento','Il manico'],spatula:['La spatola','La lama'],
  'aluminium-lid':['Il coperchio','Il bordo'],labels:['La tua grafica','Il lotto'],
  'easy-open':['Apertura','La linguetta'],sterile:['La confezione','L’involucro'],
  stapled:['Original Tin','Il bordo'],'125g':['Formato 125 g','Il coperchio'],
  '200g':['Formato 200 g','La finitura'],'ot-1000':['Formato 1 kg','La chiusura'],
  'ot-1700':['Formato 1,7 kg','La chiusura']
}
export const briefs=studies.map(p=>{
  const images=productPhotos(p.slug)
  const gallery=images.map((src,i)=>({src,alt:p.name+(i?' · dettaglio':' · vista d’insieme'),caption:details[p.key]?.[i] || (i?'Dettaglio':'Panoramica')}))
  // The initial pose and all articulated parts come from the studio mesh.
  const mesh=images.length ? p.key : undefined
  return {...p,model:p.model||mesh,mesh,images,gallery,sourcePhoto:sourcePhotos[p.key],image:images[0]}
})
export const originalSizes=briefs.filter(p=>p.series==='original-caviar-tins').map(p=>[p.format.size,p.slug])
