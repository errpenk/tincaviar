import {PerspectiveCamera,Scene,Vector3} from 'three'
import {studio} from './studio.js'
import {tin} from './tin.js'
import {casework,caseWidth,caseDepth,tinOffset} from './gift.js'
import {giftPrint} from './label.js'
import {branding} from './branding.js'
import {openerView} from './opener.js'
import {proportions} from './formats.js'

export function showroom(view,renderer,logo,reduced) {
  const canvas=renderer.domElement
  const kit=studio(logo)
  const camera=new PerspectiveCamera(21,1,.1,230)
  const scene=new Scene()
  const stage=kit.group(scene)
  const keyView=view.dataset.model==='opener' ? openerView(kit,stage,camera,renderer,scene) : null
  const normal=new Vector3()
  const designs=new Map()
  const design=view.closest('#designer')?.tinDesign
  const brand=design && branding(kit,view,design)
  const toggle=view.querySelector('[data-lid]')
  const framing=view.querySelector('[data-framing]')
  const portrait=-.367
  let detail=false
  let kind,pack,gift,active=false,frame=0,last=0,drag=null
  let aspect=1,coverage=1
  let azimuth=0,rotation=0,angle=0,tilt=0,lift=0,open=false,entry=0
  const compact=matchMedia('(max-width:760px)').matches
  const clamp=x=>Math.max(0,Math.min(1,x))
  const smooth=x=>x*x*(3-2*x)
  function request(){
    if(active && !frame)frame=requestAnimationFrame(render)
  }
  function label(){
    toggle.textContent=open?'Chiudi':'Apri'
    toggle.setAttribute('aria-label',toggle.textContent+(kind==='gift'?' il cofanetto':' il coperchio'))
    framing.hidden=kind!=='gift'||!open
    framing.textContent=detail?'Panoramica':'Dettaglio'
  }
  function reset(closeup=false){
    if(kind==='gift'){
      detail=closeup
      open=true
      lift=1
      label()
    }
    tilt=rotation=0
    azimuth=keyView?0:kind==='gift'?portrait:design?-.095:open?-.17:.39
    request()
  }
  function choose(event){
    if(keyView)return reset()
    const previous=kind
    kind=view.dataset.model
    const boxed=kind==='gift'
    const key=design || boxed?'custom':kind
    if(pack)pack.body.visible=false
    if(gift)gift.body.visible=boxed
    if(!designs.has(key)){
      const sample=tin(kit,compact,key,key==='empty')
      stage.add(sample.body)
      brand?.add(sample.print,true)
      designs.set(key,sample)
    }
    pack=designs.get(key)
    if(design || key==='custom')pack.setMaterial(design?.material,boxed&&!view.artwork)
    if(design)pack.setFinish(design.finish.toLowerCase())
    giftPrint(kit,pack,boxed&&!view.artwork,request)
    pack.body.visible=true
    if(boxed && !gift){
      gift=casework(kit)
      stage.add(gift.body)
      brand?.add(gift.flap)
    }
    const format=proportions(design?.size || view.dataset.size)
    const width=format.diameter
    aspect=format.aspect
    stage.scale.setScalar(width)
    pack.resize(width,aspect)
    if(boxed)gift.resize(aspect)
    coverage=design||view.dataset.size ? format.coverage : 1
    brand?.apply()
    if(!previous || boxed!==(previous==='gift') || (!design && previous!==kind)){
      detail=false
      open=boxed||kind==='empty'||!!design
      lift=Number(open)
      reset()
      if(!previous)angle=azimuth
      entry=design ? 0 : 1
    }
    if(event?.detail==='logo' || (boxed && (event?.detail==='gift'||!design && event)))reset()
    label()
    request()
  }
  const lidShade=design && kit.shadow(stage,3.55,1.52,1.1,-.005,-1.21,.84)
  function scrollOffset(){
    if(reduced.matches)return 0
    const rect=view.getBoundingClientRect()
    return Math.max(-1,Math.min(1,(innerHeight/2-rect.y-rect.height/2)/innerHeight))
  }
  function render(now){
    frame=0
    if(!active || view.hidden || !canvas.clientWidth)return
    const dt=Math.min(40,now-last)
    last=now
    const ease=reduced.matches?1:1-Math.exp(-dt/72)
    const scroll=scrollOffset()
    const spin=azimuth+rotation+(kind==='gift'?.075:design?.22:.68)*scroll
    angle+=(spin-angle)*(drag?1:ease)
    entry=Math.max(0,entry-(reduced.matches?1:dt/560))
    const delta=Number(open)-lift
    lift+=Math.sign(delta)*Math.min(Math.abs(delta),reduced.matches?1:dt/720)
    draw(smooth(lift),angle-.4*entry*entry,.1*scroll+tilt,entry)
    view.classList.add('ready')
    if(Math.abs(spin-angle)>.0009 || entry>0 || lift!==Number(open))request()
  }
  // Against each side of the camera frustum, bound the two cylinders and
  // the hinged case in local coordinates. This also covers a tilted lid
  // halfway through opening, without a per-vertex bounding-box traversal.
  const shift=new Vector3()
  function safeDistance(az,el,y,boxed){
    const a=Math.sin(az),b=Math.cos(az),c=Math.cos(el),s=Math.sin(el)
    const {x,z}=pack.body.position
    const lid=pack.lid.position
    normal.set(0,1,0).applyQuaternion(pack.lid.quaternion)
    function bound(u,v,w){
      if(boxed){
        const flap=gift.flap.rotation.x
        const side=caseWidth/2*Math.abs(u)+(.672*aspect-y)*v
        const base=caseDepth/2*Math.abs(w)+Math.max(0,-v*.922*aspect)
        const up=v*Math.cos(flap)+w*Math.sin(flap)
        const top=-caseDepth/2*w + aspect*Math.max(.382*up,-.004*up)
          + caseDepth*Math.max(0,w*Math.cos(flap)-v*Math.sin(flap))
        return side+Math.max(base,top)
      }
      const axis=normal.x*u+normal.y*v+normal.z*w
      const tin=1.523*Math.hypot(u,w)+Math.max(0,v*.654*aspect)
      const cap=lid.x*u+lid.y*v+lid.z*w+Math.max(0,axis*.27*aspect)
        +1.555*Math.sqrt(Math.max(0,u*u+v*v+w*w-axis*axis))
      return x*u-y*v+z*w+Math.max(tin,cap)
    }
    const f=1/(Math.tan(camera.fov*Math.PI/360)*(boxed?.906:.945)),h=f/camera.aspect
    const right=bound(c*a+h*b,s,c*b-h*a),left=bound(c*a-h*b,s,c*b+h*a)
    const top=bound((c-f*s)*a,s+f*c,(c-f*s)*b),bottom=bound((c+f*s)*a,s-f*c,(c+f*s)*b)
    if(!boxed)return Math.max(left,right,top,bottom)
    // Balance opposite frustum planes in camera space. The projecting front
    // corners and the raised lid can then share the available height.
    shift.set((right-left)/(2*h),(top-bottom)/(2*f),0)
    return Math.max((left+right)/2,(top+bottom)/2)
  }
  function draw(p,az,offset,zoom,closeup=detail){
    if(keyView)return keyView(az,offset)
    const boxed=kind==='gift'
    const rise=boxed?0:p
    const align=smooth(clamp((rise-.23)/.77))
    if(design){
      // Lift over the rolled rim, then stand the lid on its edge behind the tin.
      pack.body.position.set(-1.04*rise,0,.54*rise)
      pack.lid.position.set(2.12*align,.545*aspect*(1-rise)+1.438*rise+1.05*Math.sin(Math.PI*rise),-1.96*align)
      pack.lid.rotation.set(1.19*align,-.19*align,0,'YXZ')
      lidShade.visible=rise>.5
      lidShade.position.set(1.1,-.005,-1.21)
      lidShade.material.opacity=.88*align*align
    }else{
      pack.lid.position.set(.82*align,.545*aspect+rise*1.57,-1.45*align)
      pack.lid.rotation.set(.72*align,-.08*align,-.12*align)
    }
    if(kind!=='empty')pack.fill(1,1-rise)
    pack.shade.visible=pack.glow.visible=!boxed
    if(boxed){
      pack.body.position.x=tinOffset
      gift.flap.rotation.x=-1.674*p
    }else if(!design)pack.body.position.x=0
    // Only the explicit detail view crops in on the tray.
    const focus=boxed && closeup ? p*smooth(clamp((Math.cos(az-portrait)-.35)/.59)) : 0
    const el=Math.max(.12,Math.min(1.49,(boxed?.67+.19*focus:design?.80-.385*rise:.52+.13*rise)+offset))
    const y=boxed?.42*aspect+1.8*p-1.832*focus:.41*aspect+(design?1.28-.41*aspect:1.25)*rise
    const fov=21-11*focus
    if(camera.fov!==fov){
      camera.fov=fov
      camera.updateProjectionMatrix()
    }
    const side=design && !boxed ? (Math.abs(Math.sin(az))*.36+Math.max(0,el-.5)*1.32)*rise : 0
    const fy=design?3.48+1.42*rise+side:3.47+2.36*rise
    const fx=design?3.95+2.24*rise:4.32+1.75*rise
    // Fit the largest size first. Apply the same framing to each smaller
    // size so that rotating the lid never cancels a change in diameter.
    const target=Math.max(fy,fx/camera.aspect)*(design||view.dataset.size?2.23:2.7)*(1+.10*zoom)
    const fit=safeDistance(az,el,y,boxed)
    const closeDistance=Math.max(4.06,5.23/camera.aspect)/(2*Math.tan(fov*Math.PI/360))
    const distance=boxed ? fit*(1+.05*zoom)*(1-focus)+focus*closeDistance : Math.max(target,fit)/coverage
    const scale=stage.scale.x
    camera.position.set(distance*Math.cos(el)*Math.sin(az),y+distance*Math.sin(el),distance*Math.cos(el)*Math.cos(az)).multiplyScalar(scale)
    camera.lookAt(0,y*scale,0)
    if(boxed){
      camera.translateX(shift.x*scale*(1-focus))
      camera.translateY(shift.y*scale*(1-focus))
    }
    if(focus)camera.rotateZ(.073*focus)
    renderer.render(scene,camera)
  }
  function size(){
    const w=canvas.clientWidth,h=canvas.clientHeight
    if(!w||!h)return
    const ratio=Math.min(Math.max(1.5,devicePixelRatio),2,Math.sqrt(1760000/(w*h)))
    renderer.setSize(Math.round(w*ratio),Math.round(h*ratio),false)
    camera.aspect=w/h
    camera.updateProjectionMatrix()
    request()
  }
  function fullView(){
    if(detail){detail=false;label()}
  }
  function turn(n){
    fullView()
    rotation+=n*Math.PI/6
    request()
  }
  function pitch(n){fullView();tilt=Math.min(1.1,Math.max(-.69,n));request()}
  toggle?.addEventListener('click',()=>{open=!open;detail=false;label();request()})
  framing?.addEventListener('click',()=>reset(!detail))
  view.querySelector('[data-reset-view]')?.addEventListener('click',()=>reset())
  if(view.dataset.model==='gift'){
    view.closest('.panorama')?.querySelector('[data-viewer]')?.addEventListener('click',()=>reset())
  }
  view.querySelectorAll('[data-turn]').forEach(b=>b.addEventListener('click',()=>turn(Number(b.dataset.turn))))
  canvas.addEventListener('keydown',e=>{
    if(!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','Home'].includes(e.key))return
    e.preventDefault()
    if(e.key==='Home')reset()
    else if(e.key==='ArrowRight'||e.key==='ArrowLeft')turn(e.key==='ArrowRight'?1:-1)
    else pitch(tilt+(e.key==='ArrowUp'?.12:-.12))
  })
  canvas.addEventListener('pointerdown',e=>{
    if(!e.isPrimary || e.button!==0)return
    canvas.setPointerCapture(e.pointerId)
    drag={x:e.clientX,y:e.clientY,angle:rotation,tilt}
  })
  canvas.addEventListener('pointermove',e=>{
    if(!drag||!e.isPrimary)return
    rotation=drag.angle-(e.clientX-drag.x)*Math.PI*2/canvas.clientWidth
    pitch(drag.tilt+(e.clientY-drag.y)*1.45/canvas.clientHeight)
  })
  canvas.addEventListener('lostpointercapture',()=>{drag=null})
  view.addEventListener('design',choose)
  window.addEventListener('scroll',request,{passive:true})
  reduced.addEventListener('change',request)
  new ResizeObserver(size).observe(canvas)
  new IntersectionObserver(([e])=>{active=e.isIntersecting;if(active)size()}).observe(view)
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault()
    active=false
    view.classList.remove('ready')
  })
  canvas.addEventListener('webglcontextrestored',()=>{active=true;size()})
  if(design)design.preview=async()=>{
    if(renderer.getContext().isContextLost())return null
    if(pack.example)await pack.labelReady
    // Always face the artwork towards the buyer, even if they rotated the
    // interactive model away or opened the form in the middle of an animation.
    const photo=document.createElement('canvas')
    const boxed=kind==='gift'
    photo.width=boxed?1320:1680
    photo.height=boxed?1480:1140
    const c=photo.getContext('2d')
    const bg=c.createRadialGradient(photo.width/2,photo.height/2,0,photo.width/2,photo.height/2,photo.width*.63)
    bg.addColorStop(0,'#2d2923');bg.addColorStop(1,'#080807')
    c.fillStyle=bg;c.fillRect(0,0,photo.width,photo.height)
    const {width,height}=canvas
    const aspect=camera.aspect
    try{
      renderer.setSize(photo.width,photo.height,false)
      camera.aspect=photo.width/photo.height
      camera.updateProjectionMatrix()
      draw(1,boxed?portrait:-.095,0,0,false)
      c.drawImage(canvas,0,0)
      if(renderer.getContext().isContextLost())return null
    }finally{
      renderer.setSize(width,height,false)
      camera.aspect=aspect
      camera.updateProjectionMatrix()
      draw(smooth(lift),angle-.4*entry*entry,.1*scrollOffset()+tilt,entry)
    }
    return new Promise(resolve=>photo.toBlob(resolve,'image/png'))
  }
  choose()
}
