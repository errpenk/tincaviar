import { CanvasTexture } from 'three'

// One texture for the lid and the outside of the presentation case.
// The planes follow the packaging meshes, including perspective and occlusion.
export function branding(kit,view,design){
  const {foil}=kit
  const uniforms=foil.uniforms
  const original=uniforms.stamp.value
  let custom,source,stamp,weight=''
  const marks=[]
  function add(root, lid=false){
    root.traverse(o=>{
      if(o.material===foil)marks.push({plane:o,width:o.scale.x,lid})
    })
    if(lid){
      if(!stamp)stamp=kit.texture(()=>{},384,112)
      kit.plane(root,stamp,.62,.18,0,.249,1.044,-Math.PI/2)
    }
  }
  function apply(){
    if(source!==view.artwork){
      source=view.artwork
      custom?.dispose()
      custom=null
      if(source){
        custom=new CanvasTexture(source)
        custom.anisotropy=4
      }
    }
    const ink=source?design.ink:'Gold foil'
    uniforms.stamp.value=custom||original
    uniforms.part.value=source?.matte||0
    uniforms.kind.value=ink==='Original'?7:ink==='White'?5:4
    if(ink==='White')uniforms.tint.value.set(1,1,1)
    else uniforms.tint.value.set(.91,.72,.41)
    const ratio=source?source.height/source.width:341/900
    for(const {plane,width,lid} of marks){
      // Fit by the diagonal on a round lid; use the full rectangle on the gift box.
      const fit=lid ? Math.min(2.42/Math.hypot(1,ratio),1.81/ratio) : Math.min(width*1.1,width*.89/ratio)
      const w=source ? design.scale/100*fit : width
      plane.scale.set(w,w*ratio,1)
    }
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
