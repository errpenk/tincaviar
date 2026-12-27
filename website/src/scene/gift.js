import {ExtrudeGeometry, Path, Shape} from 'three'
import {fitOpener} from './opener.js'

export const caseWidth=4.72, caseDepth=3.85, tinOffset=-.54

export function casework(kit){
  const {group,plane,mesh,box,material,foil,shadow} = kit
  const gift=group()
  const body=group(gift)
  const w=caseWidth,d=caseDepth
  const flap=group(gift,0,.922,-d/2)
  function cloth(colour,brightness){
    const fabric=material(0,colour)
    fabric.uniforms.shade.value=brightness
    return fabric
  }
  const velvet=cloth([.025,.024,.031],.59)
  const dark=cloth([.009,.008,.01],.24)
  const leather=cloth([.047,.042,.049],.94)
  const trim=material(1,[1,.81,.52],null,5)
  const pad=new Shape()
  const x=w/2-.117,z=d/2-.117
  pad.moveTo(-x,-z)
  pad.lineTo(x,-z)
  pad.lineTo(x,z)
  pad.lineTo(-x,z)
  pad.closePath()
  const hollow=new Path()
  hollow.absarc(tinOffset,0,1.598,0,Math.PI*2,true)
  pad.holes.push(hollow)
  fitOpener(kit,body,pad)
  const lining=cloth([.024,.023,.030],.62)
  lining.uniforms.part.value=6
  const cushion=mesh(body,new ExtrudeGeometry(pad,{
    depth:.405,bevelEnabled:true,bevelThickness:.033,bevelSize:.034,bevelSegments:5,curveSegments:56
  }),lining,0,.266,0)
  cushion.rotation.x=-Math.PI/2
  box(body,dark,w-.02,.25,d-.02,0,.125,0,.03)
  const rim=(root,y,h,z,mat,wall,offset=0)=>{
    for(const s of [-1,1]){
      if(s>0 || mat!==trim)box(root,mat,w-offset,h,wall,0,y,z+s*(d-wall-offset)/2,.01)
      box(root,mat,wall,h,d-offset-wall*2,s*(w-wall-offset)/2,y,z,.01)
    }
  }
  rim(body,.455,.901,0,leather,.088)
  rim(body,.902,.012,0,trim,.025,.045)
  const ground=shadow(body,6.52,5.86,0,-.013,0,.99,true)
  shadow(body,3.54,3.54,tinOffset,.252,0,.92)
  // Contact shadow follows the die-cut recess rather than covering the tool.
  const contact=kit.texture((c,w)=>{
    const g=c.createRadialGradient(w/2,w/2,w*.424,w/2,w/2,w/2)
    g.addColorStop(0,'rgba(0,0,0,.87)')
    g.addColorStop(.55,'rgba(0,0,0,.33)')
    g.addColorStop(1,'rgba(0,0,0,0)')
    c.fillStyle=g
    c.fillRect(0,0,w,w)
  },384,384)
  plane(body,contact,3.66,3.66,tinOffset,.705,0,-Math.PI/2)
  // Narrow gilded reveal and an uninterrupted, padded inner face.
  box(flap,leather,w,.14,d,0,.308,d/2,.032)
  rim(flap,.13,.256,d/2,leather,.088)
  rim(flap,.003,.012,d/2,trim,.025,.045)
  box(flap,velvet,w-.185,.046,d-.185,0,.218,d/2,.024)
  plane(flap,foil,2.85,2.85*341/900,0,.381,d/2,-Math.PI/2)
  function resize(aspect){
    body.scale.y=flap.scale.y=aspect
    flap.position.y=.922*aspect
    gift.position.y=-.25*aspect
  }
  return {body:gift,flap,ground,resize}
}
