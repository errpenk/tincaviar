import {BufferGeometry, CylinderGeometry, ExtrudeGeometry, Float32BufferAttribute, Path, Shape, TorusGeometry, Vector2} from 'three'
import {opener} from './opener.js'
import {pearlSpoon} from './pearl-spoon.js'

export const caseWidth=4.72, caseDepth=3.85, tinOffset=-.54
// The two gilt edges meet at .908 when shut. The lid trim extends .003 below its axis.
const hingeHeight=.908+.003
export const hingeRadius=.031

// Sweep a single section from the outside face, over the lip and down into
// the recess. The long flats and the corners share vertices and normals.
const corner=.052
function caseShell(height,floor){
  const points=[],normals=[],indices=[]
  const steps=8,count=4*(steps+1)
  function ring(inset,y,front,out,up,rear=front){
    const start=points.length/3
    for(let side=0;side<4;side++){
      const radius=side<2?front:rear
      const x=(side===0||side===3?1:-1)*(caseWidth/2-inset-radius)
      const z=(side<2?1:-1)*(caseDepth/2-inset-radius)
      for(let j=0;j<=steps;j++){
        const angle=(side+j/steps)*Math.PI/2
        const u=Math.cos(angle),v=Math.sin(angle)
        const a=points.length/3,b=start+(a-start+1)%count
        points.push(x+radius*u,y,z+radius*v)
        normals.push(out*u,up,out*v)
        if(start)indices.push(a-count,a,b,a-count,b,b-count)
      }
    }
  }
  function bend(section){
    for(let i=0;i<=5;i++){
      const angle=i*Math.PI/10
      section(Math.cos(angle),Math.sin(angle))
    }
  }
  const wall=.088,inside=.023
  // The tighter rear corners keep even the ends of the hinge attached.
  const outside=(inset,y,out,up)=>ring(inset,y,corner-inset,out,up,.034-inset)
  bend((c,s)=>outside(.032*(1-s),.032*(1-c),s,-c))
  bend((c,s)=>outside(.01*(1-c),height-.01*(1-s),c,s))
  bend((c,s)=>ring(wall-.01*(1-s),height-.01*(1-c),inside+.01*(1-s),-s,c))
  bend((c,s)=>ring(wall+.006*(1-c),floor+.006*(1-s),inside-.006*(1-c),-c,s))
  const end=points.length/3
  points.push(0,0,0,0,floor,0)
  normals.push(0,-1,0,0,1,0)
  for(let i=0;i<count;i++){
    const j=(i+1)%count
    indices.push(end,i,j,end+1,end-count+j,end-count+i)
  }
  const shell=new BufferGeometry()
  shell.setAttribute('position',new Float32BufferAttribute(points,3))
  shell.setAttribute('normal',new Float32BufferAttribute(normals,3))
  shell.setIndex(indices)
  return shell
}

// One continuous U of foil leaves the rear edge clear for the leather spine.
function giltEdge(){
  const x=caseWidth/2-corner,z=caseDepth/2-corner
  const bevel=.002,outer=corner-.0225-bevel,inner=corner-.0475+bevel
  const path=new Shape()
  path.moveTo(-x-outer,-z)
  path.lineTo(-x-outer,z)
  path.absarc(-x,z,outer,Math.PI,Math.PI/2,true)
  path.absarc(x,z,outer,Math.PI/2,0,true)
  path.lineTo(x+outer,-z)
  path.lineTo(x+inner,-z)
  path.absarc(x,z,inner,0,Math.PI/2)
  path.absarc(-x,z,inner,Math.PI/2,Math.PI)
  path.lineTo(-x-inner,-z)
  path.closePath()
  return new ExtrudeGeometry(path,{depth:.008,bevelSize:bevel,bevelThickness:bevel,bevelSegments:3})
    .rotateX(Math.PI/2).translate(0,.004,0)
}

export function casework(kit){
  const {group,plane,mesh,box,material,foil,shadow} = kit
  const gift=group()
  const body=group(gift)
  const w=caseWidth,d=caseDepth
  const flap=group(gift,0,hingeHeight,-d/2)
  function cloth(colour,brightness){
    const fabric=material(0,colour)
    fabric.uniforms.shade.value=brightness
    return fabric
  }
  const velvet=cloth([.025,.024,.031],.59)
  const dark=cloth([.009,.008,.01],.24)
  const leather=cloth([.047,.042,.049],.94)
  const trim=material(1,[1,.81,.52],null,5)
  const standard=new Shape()
  const x=w/2-.128,z=d/2-.128
  standard.moveTo(-x,-z)
  standard.lineTo(x,-z)
  standard.lineTo(x,z)
  standard.lineTo(-x,z)
  standard.closePath()
  // A narrow dark reveal follows the rounded ivory insert.
  const outline=new Shape(),radius=.14
  const u=w/2-.11-radius,v=d/2-.11-radius
  for(const [i,[cx,cz]] of [[u,v],[-u,v],[-u,-v],[u,-v]].entries()){
    outline.absarc(cx,cz,radius,i*Math.PI/2,(i+1)*Math.PI/2)
  }
  const fitted=new Shape(outline.getPoints(6))
  const lining=cloth([.024,.023,.030],.62)
  const ivory=cloth([.955,.906,.808],.77)
  const recess=cloth([.60,.53,.45],.74)
  lining.uniforms.part.value=ivory.uniforms.part.value=6
  // The cut, felt and tool use one clockwise outline. Offset each edge
  // along its outward normal, preserving the narrow neck and rolled lip.
  function offset(contour,distance){
    const n=contour.length
    const normals=contour.map((p,i)=>{
      const next=contour[(i+1)%n]
      return new Vector2(p.y-next.y,next.x-p.x).normalize()
    })
    return contour.map((p,i)=>{
      const v=normals[i],prev=normals[(i+n-1)%n]
      return p.clone().addScaledVector(v.clone().add(prev),distance/(1+v.dot(prev)))
    })
  }
  function accessory(make){
    const root=group(body)
    const {tool,contour,seat=contour,bevel}=make(kit,root)
    const floor=new ExtrudeGeometry(new Shape(offset(seat,bevel+.009)),{depth:.392,bevelEnabled:false})
    const felt=mesh(root,floor,dark,0,.258,0)
    felt.rotation.x=-Math.PI/2
    tool.position.y=.65
    return (x,z,angle,size)=>{
      root.visible=x!==undefined
      if(!root.visible)return
      root.scale.set(size,1,size)
      tool.scale.y=size
      root.rotation.y=angle
      root.position.set(x,0,z)
      felt.material=pad===fitted?recess:dark
      const origin=new Vector2(),center=new Vector2(x,-z)
      const profile=pad===fitted?offset(seat,bevel+.025/size):offset(contour,bevel+.072/size)
      pad.holes.push(new Path(profile.map(p=>p.multiplyScalar(size).rotateAround(origin,angle).add(center))))
    }
  }
  const key=accessory(opener)
  let spoon,cushion,selection,pad,piping
  function setAccessories(value='key',insert='standard'){
    const custom=insert==='custom'
    const pattern=custom?fitted:standard
    if(value===selection && pad===pattern)return
    selection=value
    pad=pattern
    // At the top of the insert the body measures at most 1.49 in radius
    // including the wrap. Its wider rolled lid sits above the insert.
    const hollow=new Path()
    hollow.absarc(tinOffset,0,custom?1.518:1.598,0,Math.PI*2,true)
    pad.holes=[hollow]
    // Stagger the broad ends so both tools can lie parallel to the sides.
    if(value==='key')key(1.69,.049,.024,.637)
    else if(value==='both')key(1.33,-.78,0,.58)
    else key()
    if(value==='spoon'||value==='both'){
      spoon??=accessory(pearlSpoon)
      if(value==='both')spoon(1.81,.29,0,.80)
      else spoon(1.66,0,-.042,1)
    }else spoon?.()
    const geometry=new ExtrudeGeometry(pad,{
      depth:.405,bevelEnabled:true,bevelThickness:.033,bevelSize:custom?.012:.034,bevelSegments:5,curveSegments:56
    })
    if(cushion){
      cushion.geometry.dispose()
      cushion.geometry=geometry
    }else{
      cushion=mesh(body,geometry,lining,0,.266,0)
      cushion.rotation.x=-Math.PI/2
    }
    cushion.material=custom?ivory:lining
    if(custom && !piping){
      const bead=new TorusGeometry(1.581,.017,12,160).rotateX(-Math.PI/2)
      piping=mesh(body,bead,trim,tinOffset,.705,0)
      piping.scale.y=.58
    }
    if(piping)piping.visible=custom
    contact.opacity=custom?.38:1
  }
  const edge=giltEdge()
  mesh(body,caseShell(.9055,.24),leather)
  box(body,dark,w-.182,.02,d-.182,0,.24,0,.008)
  mesh(body,edge,trim,0,.902,0)
  // A continuous leather-wrapped hinge joins both rounded rear edges. Keep
  // its cross-section circular even when the box height changes with the tin.
  const spine=mesh(gift,new CylinderGeometry(hingeRadius,hingeRadius,w-.008,32),leather,0,hingeHeight,-d/2)
  spine.rotation.z=Math.PI/2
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
  setAccessories()
  // Narrow gilded reveal and an uninterrupted, padded inner face.
  mesh(flap,caseShell(.376,.14),leather,0,.378,d/2).rotation.z=Math.PI
  mesh(flap,edge,trim,0,.003,d/2)
  box(flap,velvet,w-.185,.046,d-.185,0,.218,d/2,.024)
  plane(flap,foil,2.85,2.85*341/900,0,.381,d/2,-Math.PI/2)
  function resize(aspect){
    body.scale.y=flap.scale.y=aspect
    spine.position.y=flap.position.y=hingeHeight*aspect
    gift.position.y=-.25*aspect
  }
  return {body:gift,flap,ground,leather,setAccessories,resize}
}
