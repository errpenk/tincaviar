import {placement} from './placement.js'
import { CanvasTexture } from 'three'

// A sample photo includes its own lettering and seals. Retire the entire
// sample as soon as the customer starts designing the tin.
export function sampleTin(view,design){
  if(view.artwork || design.finish==='Custom')return false
  const o=design.options
  return !o || !(o.method==='label' || o.location!=='lid' || o.brand || o.caption || o.variety ||
    o.showWeight || o.bodyText || o.seal!=='none')
}

// Keep the sample wordmark legible when only the closure, wall or seal
// has changed. A customer’s lid text and graphics use the selected surface.
export function sampleLacquer(view,design){
  const o=design.options
  return !view.artwork && (!o || o.location!=='body' && o.method==='print' &&
    !o.brand && !o.variety && !o.caption && !o.showWeight)
}

// The tin and a previously matched box can carry different versions of the
// same artwork. Each surface owns its texture and uses the same placement.
function artwork(foil){
  const uniforms=foil.uniforms
  const original=uniforms.stamp.value
  let custom,source
  return (image,settings)=>{
    if(source!==image){
      source=image
      custom?.dispose()
      custom=null
      if(source){
        custom=new CanvasTexture(source)
        custom.anisotropy=4
      }
    }
    const ink=source?settings.ink:'Gold foil'
    uniforms.stamp.value=custom||original
    uniforms.part.value=source?.matte||0
    uniforms.kind.value=ink==='Original'?7:ink==='White'?5:4
    if(ink==='White')uniforms.tint.value.set(1,1,1)
    else uniforms.tint.value.set(.91,.72,.41)
    const ratio=source?source.height/source.width:341/900
    return {ratio,layout:source && placement(settings,ratio)}
  }
}

// The planes follow the packaging meshes, including perspective and occlusion.
export const printRadius=1.235
export function branding(kit,view,design){
  const {foil}=kit
  const originalStamp=foil.uniforms.stamp.value
  const live=artwork(foil)
  let boxFoil,saved
  const marks=[]
  function add(root, lid=false){
    const plain=lid&&!root.children.length
    if(plain)kit.plane(root,foil,2,2*341/900,0,.235,0,-Math.PI/2)
    root.traverse(o=>{
      if(o.material===foil)marks.push({plane:o,width:o.scale.x,lid,plain,z:o.position.z})
    })
  }
  function apply(showSample=true){
    const selected=design?null:window.TinPrint?.selected
    const settings=design||selected
    const source=design?view.artwork:selected?.image
    const current=live(source,settings)
    if(source && design){
      design.x=current.layout.x
      design.y=current.layout.y
    }
    const o=design?.options
    const match=o?.boxMode==='match' && design.boxMatch
    const image=match?.logo?view.matchArtwork:null
    if(image && !saved){
      boxFoil=kit.material(4,[.91,.72,.41],originalStamp)
      saved=artwork(boxFoil)
    }
    const frozen=saved?.(image,match)
    for(const {plane,width,lid,plain,z} of marks){
      const locked=!lid && match
      if(!lid)plane.material=locked && image?boxFoil:foil
      const {ratio,layout}=locked && image?frozen:current
      if(locked)plane.visible=!!image
      else if(o)plane.visible=(!!source || showSample && !o.brand.trim()) && (lid ? o.location!=='body' : o.boxMode==='match')
      else if(plain)plane.visible=!!source
      const r=lid?printRadius:1.72
      plane.position.x=layout?layout.x*r:0
      plane.position.z=z+(layout?layout.y*r:0)
      plane.rotation.z=layout?-layout.radians:0
      let w=layout?layout.w*r:width,h=w*ratio
      // Leave space for typography above and below the artwork, even
      // for a square logo. Keep the saved translation in printable radii.
      if(lid && o && (o.brand || o.variety || o.caption || o.showWeight || o.seal!=='none')){
        const a=plane.rotation.z
        const height=Math.abs(w*Math.sin(a))+Math.abs(h*Math.cos(a))
        const maxHeight=o.brand || o.variety ? .9 : 1.36
        const size=source?settings.scale/100:1
        const factor=Math.min(1,maxHeight*size/height,1.82*size/w)
        w*=factor
        h*=factor
      }
      plane.scale.set(w,h,1)
    }
  }
  return {add,apply}
}
