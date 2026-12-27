import {CanvasTexture} from 'three'
import {caseDepth} from './gift.js'
import {defaults} from '../workshop/options.js'

// Studio shaders work in display RGB. The case uses its own ink and textures
// so changing the box never modifies the tin's foil or the uploaded artwork.
function tint(material,hex){
  const rgb=parseInt(hex.slice(1),16)
  material.uniforms.tint.value.set(rgb>>16,(rgb>>8)&255,rgb&255).divideScalar(255)
}

export function boxArt(kit,view,design,gift){
  const leather=gift.leather.uniforms.tint.value
  const original=leather.clone()
  const center=caseDepth/2
  let logo,caption,source,wording
  function transfer(canvas){
    const texture=new CanvasTexture(canvas)
    texture.anisotropy=4
    const ink=kit.material(5,[1,1,1],texture,canvas.matte||0)
    return kit.plane(gift.flap,ink,1,1,0,.381,center,-Math.PI/2)
  }
  function release(plane){
    if(!plane)return
    plane.removeFromParent()
    plane.material.uniforms.stamp.value.dispose()
    plane.material.dispose()
  }
  function lettering(text){
    if(!caption){
      const canvas=document.createElement('canvas')
      canvas.width=1536
      canvas.height=256
      caption=transfer(canvas)
    }
    const texture=caption.material.uniforms.stamp.value
    const {width,height}=texture.image
    const c=texture.image.getContext('2d')
    c.clearRect(0,0,width,height)
    c.textAlign='center'
    c.font='180px Georgia, serif'
    const size=180*Math.min(1,(width-48)/c.measureText(text).width)
    c.font=size+'px Georgia, serif'
    const metrics=c.measureText(text)
    c.fillText(text,width/2,(height+metrics.actualBoundingBoxAscent-metrics.actualBoundingBoxDescent)/2)
    texture.needsUpdate=true
    wording=text
  }
  function apply(){
    const options=design?.options||defaults
    gift.setAccessories(options.accessories,options.insert)
    const independent=options.boxMode==='independent'
    if(independent)tint(gift.leather,options.boxColor||defaults.boxColor)
    else leather.copy(original)

    const image=independent?view.boxArtwork:null
    const match=options.boxMode==='match' && design?.boxMatch
    const text=independent?options.boxText?.trim():match?match.brand?.trim():
      options.boxMode==='match' && !view.artwork ? options.brand?.trim() : ''
    if(source!==image){
      release(logo)
      logo=image?transfer(image):null
      source=image
    }
    if(text && text!==wording)lettering(text)
    if(caption)caption.visible=!!text
    if(!image && !text)return
    const scale=(independent ? options.boxScale??defaults.boxScale : defaults.boxScale)/100
    const ink=independent && options.boxInk || defaults.boxInk
    const gap=image && text ? .14 : 0
    const width=image?Math.min(4.12,(text?2.36:3.18)*image.width/image.height):0
    const height=image?width*image.height/image.width:0
    if(logo){
      logo.material.uniforms.kind.value=options.boxOriginal?7:5
      tint(logo.material,ink)
      logo.scale.set(width*scale,height*scale,1)
      logo.position.z=center-(text ? (.68+gap)*scale/2 : 0)
    }
    if(text){
      tint(caption.material,ink)
      caption.scale.set(4.08*scale,.68*scale,1)
      caption.position.z=center+(height+gap)*scale/2
    }
  }
  function dispose(){
    release(logo)
    release(caption)
    leather.copy(original)
  }
  return {apply,dispose}
}
