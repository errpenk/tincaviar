import {placement} from './placement.js'
import { CanvasTexture } from 'three'

// The tin lid and the outside of the presentation case share the artwork.
// The planes follow the packaging meshes, including perspective and occlusion.
export const printRadius=1.235
export function branding(kit,view,design){
  const {foil}=kit
  const uniforms=foil.uniforms
  const original=uniforms.stamp.value
  let custom,source,stamp,weightPlane,weight=''
  const marks=[]
  function add(root, lid=false){
    const plain=lid&&!root.children.length
    if(plain)kit.plane(root,foil,2,2*341/900,0,.235,0,-Math.PI/2)
    root.traverse(o=>{
      if(o.material===foil)marks.push({plane:o,width:o.scale.x,lid,plain,z:o.position.z})
    })
    if(lid && design){
      if(!stamp)stamp=kit.texture(()=>{},384,112)
      weightPlane=kit.plane(root,stamp,.62,.18,0,.249,1.044,-Math.PI/2)
    }
  }
  function apply(){
    const selected=window.TinPrint?.selected
    const settings=design||selected
    const image=design?view.artwork:selected?.image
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
    const layout=source && placement(settings,ratio)
    if(source && design){
      design.x=layout.x
      design.y=layout.y
    }
    for(const {plane,width,lid,plain,z} of marks){
      if(plain)plane.visible=!!source
      const r=lid?printRadius:1.72
      plane.position.x=layout?layout.x*r:0
      plane.position.z=z+(layout?layout.y*r:0)
      plane.rotation.z=layout?-layout.radians:0
      plane.scale.set(layout?layout.w*r:width,layout?layout.h*r:width*ratio,1)
    }
    // A customer's artwork can occupy the full printable disk.
    if(!weightPlane)return
    weightPlane.visible=!source
    if(weight!==design.size){
      const texture=stamp.map
      const c=texture.image.getContext('2d')
      weight=design.size
      c.clearRect(0,0,384,112)
      c.font='500 78px Georgia, serif'
      c.textAlign='center'
      c.fillStyle='#edd19e'
      c.fillText(weight,192,84)
      texture.needsUpdate=true
    }
  }
  return {add,apply}
}
