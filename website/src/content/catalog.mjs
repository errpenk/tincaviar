import products from './featured.json' with {type:'json'}
import {studies,withoutPhoto} from './briefs.mjs'
import {variants} from './formats.mjs'

export {withoutPhoto}
export const studio = (key,view='') => '/images/studio/'+key+view+'.webp'
export const galleryKeys=Object.fromEntries([...products,...studies].map(p=>[p.slug,p.key]))
export const studioKeys=new Set(Object.entries(galleryKeys).filter(([slug])=>!withoutPhoto.has(slug)).map(([,key])=>key))
export function galleryTile(slug){
  const key=galleryKeys[slug]
  return studioKeys.has(key)?studio(key,'-tile'):undefined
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
    const overview={src:front,alt:p.name+' · Rendering 3D, vista frontale',title:'Vista d’insieme',caption:'Verifica la finitura sul campione.'}
    const overhead={src:detail,alt:p.name+' · Rendering 3D, vista dall’alto',title:'Vista dall’alto',caption:'Per le misure fanno fede i disegni tecnici approvati.'}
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
export const briefs=studies.map(p=>{
  const images=productPhotos(p.slug)
  const alt=p.name+' · Rendering 3D'
  const gallery=images.map((src,i)=>({src,alt:alt+(i?' · dettaglio':' · vista d’insieme'),caption:'Rendering 3D'}))
  return {...p,images,gallery,sourcePhoto:sourcePhotos[p.key],image:images[0]}
})
export const originalSizes=briefs.filter(p=>p.series==='original-caviar-tins').map(p=>[p.format.size,p.slug])
