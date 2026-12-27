import {fullscreen} from './controls.js'
import {fitBuffer,constrained} from './display.js'
import {OrthographicCamera,PerspectiveCamera,Scene,Vector3} from 'three'
import {studio} from './studio.js'
import {tin} from './tin.js'
import {casework,caseWidth,caseDepth,tinOffset} from './gift.js'
import {giftPrint} from './label.js'
import {branding,printRadius} from './branding.js'
import {catalogueView,loadStudy} from './catalogue.js'
import {proportions,lidSeat} from './formats.js'

export function showroom(view,renderer,logo,reduced) {
  const canvas=renderer.domElement
  const gallery=view.closest('.live')
  const kit=studio(logo,!!gallery)
  const camera=new PerspectiveCamera(21,1,.1,230)
  const parallel=new OrthographicCamera()
  const scene=new Scene()
  const stage=kit.group(scene)
  const models=new Map()
  let meshView,studyRevision=0
  const normal=new Vector3()
  const designs=new Map()
  const design=view.closest('#designer')?.tinDesign
  const brand=!view.dataset.mesh && branding(kit,view,design)
  const toggle=view.querySelector('[data-lid]')
  const rightDoor=view.querySelector('[data-right-door]')
  let rightOpen=true,rightLift=1
  const framing=view.querySelector('[data-framing]')
  const portrait=-.367
  let detail=false,pose='studio',overhead=0,profile=0
  const poses=view.querySelectorAll('[data-pose]')
  const canvasLabel=canvas.getAttribute('aria-label')
  if(design)fullscreen(view)
  const placing=()=>pose==='top' && !!view.artwork
  function selectPose(name){
    pose=name
    for(const button of poses)button.setAttribute('aria-pressed',button.dataset.pose===name)
    view.classList.toggle('placing',placing())
    canvas.setAttribute('aria-label',placing()?'Sposta il logo trascinandolo o con i tasti freccia.':canvasLabel)
  }
  function preset(name){
    selectPose(name)
    detail=false
    tilt=rotation=0
    open=name==='studio'
    azimuth=open?(kind==='gift'?portrait:-.095):0
    label()
    request()
  }
  for(const button of poses)button.onclick=()=>preset(button.dataset.pose)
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
    if(!toggle)return
    if(rightDoor){
      for(const [button,isOpen,side,short] of [[toggle,open,'sinistro','sx'],[rightDoor,rightOpen,'destro','dx']]){
        const action=isOpen?'Chiudi':'Apri'
        button.textContent=action+' '+short
        button.setAttribute('aria-label',action+' lo sportello '+side)
        button.setAttribute('aria-expanded',String(isOpen))
      }
      return
    }
    if(kind==='sterilizer'){
      toggle.textContent=open?'Chiudi sportello':'Apri sportello'
      toggle.setAttribute('aria-label',open?'Chiudi lo sportello':'Apri lo sportello')
      toggle.setAttribute('aria-expanded',String(open))
      return
    }
    toggle.textContent=open?'Chiudi':'Apri'
    toggle.setAttribute('aria-label',toggle.textContent+(kind==='gift'?' il cofanetto':' il coperchio'))
    framing.hidden=kind!=='gift'||!open
    framing.textContent=detail?'Panoramica':'Dettaglio'
  }
  function setDoor(value){
    open=value
    label()
    request()
  }
  function toggleDoor(){
    view.dispatchEvent(new CustomEvent('doorchange',{detail:!open}))
  }
  if(view.dataset.mesh==='sterilizer'){
    view.addEventListener('doorchange',e=>setDoor(e.detail))
  }
  function reset(closeup=false){
    if(design && !closeup)return preset('studio')
    if(kind==='sterilizer' && !open)toggleDoor()
    if(kind==='gift'||view.catalogue?.hinges){
      detail=closeup
      open=true
      lift=1
      rightOpen=true
      rightLift=1
      label()
    }
    tilt=rotation=0
    azimuth=meshView?0:kind==='gift'?portrait:design?-.095:open?-.17:.39
    request()
  }
  function showStudy(asset){
    if(meshView)meshView.root.visible=false
    if(!models.has(asset.key))models.set(asset.key,catalogueView(asset,kit,stage,camera,renderer,scene,view))
    meshView=models.get(asset.key)
    meshView.root.visible=true
    kind=view.dataset.model
    const closed=kind==='sterilizer' && view.dataset.door==='closed'
    open=kind==='gift'||kind==='empty'||!!asset.hinges
    lift=Number(open)
    reset()
    if(closed){open=false;lift=0}
    label()
  }
  function choose(event){
    if(event?.detail==='imprint')return request()
    if(view.dataset.mesh){
      if(!event)return showStudy(view.catalogue)
      if(view.dataset.mesh!=='vacuum')return request()
      const revision=++studyRevision
      if(kind!==view.dataset.model)view.classList.remove('ready')
      loadStudy(view).then(asset=>{
        if(revision!==studyRevision)return
        showStudy(asset)
        view.dispatchEvent(new Event('available'))
      }).catch(()=>{
        if(revision===studyRevision)view.dispatchEvent(new Event('unavailable'))
      })
      return
    }
    if(['placement','ink','scale'].includes(event?.detail)){
      brand.apply()
      request()
      return
    }
    const previous=kind
    kind=view.dataset.model
    const boxed=kind==='gift'
    const key=design || boxed?'custom':kind
    if(pack)pack.body.visible=false
    if(gift)gift.body.visible=boxed
    if(!designs.has(key)){
      const sample=tin(kit,compact,key,key==='empty'||!!gallery && key!=='custom')
      if(gallery){
        sample.glow.material.opacity=.14
        sample.shade.material.opacity=.28
      }
      stage.add(sample.body)
      brand?.add(sample.print,true)
      designs.set(key,sample)
    }
    pack=designs.get(key)
    const sample=boxed && !(design?view.artwork:window.TinPrint?.selected)
    if(design || key==='custom')pack.setMaterial(design?.material,sample)
    if(design)pack.setFinish(design.finish.toLowerCase())
    giftPrint(kit,pack,sample,request)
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
    if(design && event?.detail==='logo')preset(view.artwork?'top':'studio')
    else if(boxed && (event?.detail==='gift'||!design && event))reset()
    label()
    request()
  }
  const lidShade=design && kit.shadow(stage,2.95,1.20,1.20,-.005,-1.06,.22)
  const contact=design && kit.shadow(stage,1.48,.46,.99,-.004,-.85,.54)
  function scrollOffset(){
    if(reduced.matches || design || meshView)return 0
    const rect=view.getBoundingClientRect()
    return Math.max(-1,Math.min(1,(innerHeight/2-rect.y-rect.height/2)/innerHeight))
  }
  // The accent is relative to the visitor's view. It never writes to the
  // selected angle, so revisiting a product preserves its orientation.
  const entrance=!constrained && (!!view.dataset.mesh || design && view.closest('#designer').dataset.home!=='true')
  let armed=true,started=null,accent=0
  function interrupt(e){
    if(e.type==='pointerdown' && e.target===canvas)return
    if(started!==null){started=null;request()}
  }
  if(entrance){
    const panel=view.closest('#designer')||view
    for(const type of ['pointerdown','keydown','design'])panel.addEventListener(type,interrupt,true)
  }
  function render(now){
    frame=0
    if(!active || view.hidden || !canvas.clientWidth || (meshView && kind!==view.dataset.model))return
    const dt=Math.min(65,now-last)
    last=now
    const ease=reduced.matches?1:1-Math.exp(-dt/72)
    const scroll=scrollOffset()
    const spin=azimuth+rotation+(kind==='gift'?.075:design?.22:.68)*scroll
    angle+=(spin-angle)*(drag?1:ease)
    if(Math.abs(spin-angle)<=.0009)angle=spin
    entry=Math.max(0,entry-(reduced.matches?1:dt/560))
    const duration=design?540:720
    lift=approach(lift,Number(open),duration)
    if(rightDoor)rightLift=approach(rightLift,Number(rightOpen),duration)
    function approach(value,target,ms=460){
      const step=reduced.matches?1:dt/ms
      return value+Math.sign(target-value)*Math.min(Math.abs(target-value),step)
    }
    const top=Number(pose==='top'),side=Number(pose==='side')
    overhead=approach(overhead,top)
    profile=approach(profile,side)
    if(reduced.matches || pose!=='studio')started=null
    if(started===0)started=now
    const t=started===null?1:clamp((now-started)/1250)
    if(t>=1)started=null
    accent=started===null?0:Math.sin(Math.PI*t)**2
    draw(smooth(lift),angle-.4*entry*entry-.21*accent,.1*scroll+tilt+.052*accent,entry)
    view.classList.add('ready')
    if(started!==null || overhead!==top || profile!==side || Math.abs(spin-angle)>.0009 || entry>0 || lift!==Number(open) || rightLift!==Number(rightOpen))request()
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
  function draw(p,az,offset,zoom,closeup=detail,proof=false){
    if(meshView)return meshView.draw(az,offset,p,closeup,rightDoor?smooth(rightLift):p)
    const boxed=kind==='gift' && (proof || !placing())
    if(gift)gift.body.visible=boxed
    const rise=boxed?0:p
    const align=smooth(clamp((rise-.23)/.77))
    if(design){
      // Lift over the rolled rim, then stand the lid on its edge behind the tin.
      pack.body.position.set(-.94*rise,0,.54*rise)
      pack.lid.position.set(1.92*align,lidSeat*aspect*(1-rise)+1.441*rise+1.05*Math.sin(Math.PI*rise),-1.96*align)
      pack.lid.rotation.set(1.19*align,-.19*align,0,'YXZ')
      lidShade.visible=contact.visible=rise>.5
      lidShade.material.opacity=.19*align**3
      contact.material.opacity=.53*align**12
      pack.shade.scale.set(3.35,3.35,1)
      pack.shade.material.opacity=.49
      pack.glow.scale.set(4.09,3.86,1)
      pack.glow.material.opacity=.18
      pack.glow.position.set(.16,-.014,-.12)
    }else{
      pack.lid.position.set(.82*align,lidSeat*aspect+rise*1.57,-1.45*align)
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
    const studioAngle=(boxed?.67+.19*focus:design?.80-.385*rise:gallery?(kind==='custom'?1.07:.696)-.18*rise:.52+.13*rise)
    const top=proof?Number(proof==='top'):smooth(overhead)
    const sideOn=proof?Number(proof==='side'):smooth(profile)
    const blend=studioAngle*(1-top-sideOn)+Math.PI/2*top
    const el=Math.max(0,Math.min(Math.PI/2,blend+offset))
    const flat=(top+sideOn)*(1-p)
    if(design){
      pack.shade.material.opacity*=1-.8*flat
      pack.glow.material.opacity*=1-.58*flat
    }
    const y=boxed?.42*aspect+1.8*p-1.832*focus:.41*aspect+(design?1.28-.41*aspect:1.25)*rise
    const fov=21-11*focus
    camera.fov=fov
    camera.updateProjectionMatrix()
    const side=design && !boxed ? (Math.abs(Math.sin(az))*.36+Math.max(0,el-.5)*1.32)*rise : 0
    const fy=design?3.77+1.40*rise+side:3.47+2.36*rise
    const fx=design?3.95+2.29*rise:4.32+1.75*rise
    // Camera framing is independent of the physical measurements.
    const target=Math.max(fy,fx/camera.aspect)*(design||view.dataset.size?2.23:2.7)*(1+.10*zoom)
    const fit=safeDistance(az,el,y,boxed)
    const closeDistance=Math.max(4.06,5.23/camera.aspect)/(2*Math.tan(fov*Math.PI/360))
    const distance=boxed ? fit*(1+.05*zoom)*(1-focus)+focus*closeDistance :
      design ? Math.max(fit,Math.max(fy,fx/camera.aspect)*2.65)/(.98+.02*coverage) : Math.max(target,fit)/coverage
    const scale=stage.scale.x
    camera.position.set(distance*Math.cos(el)*Math.sin(az),y+distance*Math.sin(el),distance*Math.cos(el)*Math.cos(az)).multiplyScalar(scale)
    camera.lookAt(0,y*scale,0)
    if(boxed){
      camera.translateX(shift.x*scale*(1-focus))
      camera.translateY(shift.y*scale*(1-focus))
    }
    if(focus)camera.rotateZ(.073*focus)
    // Keep the focus plane fixed as perspective fades. At the side stop
    // the screen-space width/height is exactly the catalogue ratio.
    if(flat){
      const distanceToTarget=distance*scale
      parallel.top=distanceToTarget*Math.tan(fov*Math.PI/360)
      parallel.right=parallel.top*camera.aspect
      parallel.bottom=-parallel.top
      parallel.left=-parallel.right
      parallel.near=camera.near
      parallel.far=camera.far
      parallel.updateProjectionMatrix()
      const m=camera.projectionMatrix.elements
      const ortho=parallel.projectionMatrix.elements
      for(let i=0;i<16;i++)m[i]=m[i]*(1-flat)+ortho[i]*flat*distanceToTarget
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
    }
    renderer.render(scene,camera)
  }
  function size(){
    const w=canvas.clientWidth,h=canvas.clientHeight
    if(!w||!h)return
    fitBuffer(renderer,w,h)
    camera.aspect=w/h
    camera.updateProjectionMatrix()
    request()
  }
  function fullView(){
    if(pose!=='studio'){
      const wasTop=pose==='top'
      selectPose('studio')
      tilt=wasTop?.68:-.69
      overhead=profile=0
    }
    if(detail){detail=false;label()}
  }
  function turn(n){
    fullView()
    rotation+=n*Math.PI/6
    request()
  }
  function pitch(n){fullView();tilt=Math.min(1.1,Math.max(-.69,n));request()}
  toggle?.addEventListener('click',()=>{
    if(pose!=='studio')return preset('studio')
    if(kind==='sterilizer')return toggleDoor()
    open=!open;detail=false;label();request()
  })
  rightDoor?.addEventListener('click',()=>{rightOpen=!rightOpen;label();request()})
  framing?.addEventListener('click',()=>reset(!detail))
  view.querySelector('[data-reset-view]')?.addEventListener('click',()=>reset())
  view.querySelectorAll('[data-turn]').forEach(b=>b.addEventListener('click',()=>turn(Number(b.dataset.turn))))
  function move(x,y){
    design.x=x
    design.y=y
    view.dispatchEvent(new CustomEvent('design',{detail:'placement'}))
  }
  // With the top camera normal to the lid, project one printable radius
  // into CSS pixels. This also follows resizes and the full-screen dialog.
  function radius(){
    const a=pack.lid.localToWorld(new Vector3(0,.248,0)).project(camera)
    const b=pack.lid.localToWorld(new Vector3(printRadius,.248,0)).project(camera)
    return Math.max(1,Math.abs(b.x-a.x)*canvas.clientWidth/2)
  }
  canvas.addEventListener('keydown',e=>{
    if(!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','Home'].includes(e.key))return
    e.preventDefault()
    if(placing()){
      const delta=e.shiftKey?.05:.01
      if(e.key==='Home')move(0,0)
      else move(design.x+delta*((e.key==='ArrowRight')-(e.key==='ArrowLeft')),
        design.y+delta*((e.key==='ArrowDown')-(e.key==='ArrowUp')))
      return
    }
    if(e.key==='Home')reset()
    else if(e.key==='ArrowRight'||e.key==='ArrowLeft')turn(e.key==='ArrowRight'?1:-1)
    else pitch(tilt+(e.key==='ArrowUp'?.12:-.12))
  })
  canvas.addEventListener('pointerdown',e=>{
    if(!e.isPrimary || e.button!==0)return
    canvas.setPointerCapture(e.pointerId)
    drag={x:e.clientX,y:e.clientY,angle:rotation,tilt}
    if(placing()){
      // Finish the camera transition before mapping the first pointer delta.
      if(lift || overhead!==1){
        lift=angle=profile=0
        overhead=1
        draw(0,0,0,0)
      }
      Object.assign(drag,{px:design.x,py:design.y,r:radius()})
    }
  })
  canvas.addEventListener('pointermove',e=>{
    if(!drag||!e.isPrimary)return
    if(kind==='sterilizer' && !drag.moved){
      if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return
      drag.moved=true
    }
    if(drag.r)return move(drag.px+(e.clientX-drag.x)/drag.r,drag.py+(e.clientY-drag.y)/drag.r)
    if(started!==null){
      // Start the drag exactly where the moving model was caught.
      drag.angle=angle-azimuth-.21*accent
      drag.tilt=tilt+.052*accent
      started=null
    }
    if(pose!=='studio'){fullView();drag.tilt=tilt}
    rotation=drag.angle-(e.clientX-drag.x)*Math.PI*2/canvas.clientWidth
    pitch(drag.tilt+(e.clientY-drag.y)*1.45/canvas.clientHeight)
  })
  canvas.addEventListener('pointerup',e=>{
    if(kind!=='sterilizer'||!e.isPrimary||!drag||drag.moved)return
    if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>=6)return
    const rect=canvas.getBoundingClientRect()
    const x=(e.clientX-rect.left)*2/rect.width-1
    const y=1-(e.clientY-rect.top)*2/rect.height
    if(meshView.hitDoor(x,y))toggleDoor()
  })
  canvas.addEventListener('lostpointercapture',()=>{drag=null})
  view.addEventListener('design',choose)
  if(brand && !design)window.addEventListener('tc-print',()=>choose())
  if(!design && !view.dataset.mesh)window.addEventListener('scroll',request,{passive:true})
  reduced.addEventListener('change',request)
  new ResizeObserver(size).observe(canvas)
  new IntersectionObserver(entries=>{
    for(const e of entries){
      active=e.isIntersecting && e.intersectionRatio>0
      if(!active || e.intersectionRatio<.04){
        armed=true
        started=null
      }else if(armed && e.intersectionRatio>=.32){
        armed=false
        if(entrance && !reduced.matches && !drag && !detail && pose==='studio' && !view.closest('dialog'))started=0
      }
    }
    if(active)size()
  },{threshold:[0,.04,.32],rootMargin:entrance?'-56px 0px 0px':'0px'}).observe(canvas)
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault()
    active=false
    view.classList.remove('ready')
  })
  canvas.addEventListener('webglcontextrestored',()=>{
    // Each cached finish has a separate depth texture. Rebuild them in isolation.
    for(const model of models.values())model.restore()
    for(const model of models.values())model.root.visible=model===meshView
    active=true;size()
  })
  // Every proof goes through this compositor. The original, unmodified
  // TinCaviar artwork is independent of the editable foil material.
  if(design)design.preview=async(mode='studio',hd=false)=>{
    if(renderer.getContext().isContextLost() || !logo.image?.width)return null
    if(pack.example)await pack.labelReady
    const photo=document.createElement('canvas')
    const boxed=kind==='gift'
    photo.width=hd?(boxed?2048:2560):(boxed?1320:1680)
    photo.height=hd?(boxed?2560:1920):(boxed?1480:1140)
    const c=photo.getContext('2d')
    const bg=c.createRadialGradient(photo.width/2,photo.height/2,0,photo.width/2,photo.height/2,photo.width*.63)
    bg.addColorStop(0,'#fafafa');bg.addColorStop(1,'#efefee')
    c.fillStyle=bg;c.fillRect(0,0,photo.width,photo.height)
    const {width,height}=canvas
    const aspect=camera.aspect
    const mark=Math.round(photo.width*(boxed?.21:.16))
    const logoHeight=Math.round(mark*logo.image.height/logo.image.width)
    const pad=Math.round(photo.width*.028)
    const area=photo.height-logoHeight-pad*2
    try{
      renderer.setSize(photo.width,area,false)
      if(canvas.width!==photo.width || renderer.getContext().drawingBufferHeight!==area)return null
      camera.aspect=photo.width/area
      camera.updateProjectionMatrix()
      if(mode==='current')draw(smooth(lift),angle,tilt,0)
      else draw(mode==='studio'?1:0,mode==='studio'?(boxed?portrait:-.095):mode==='closed'?.27:0,0,0,false,mode)
      c.drawImage(canvas,0,Math.round(pad*.6))
      if(renderer.getContext().isContextLost())return null
      c.imageSmoothingQuality='high'
      c.drawImage(logo.image,photo.width-pad-mark,photo.height-pad-logoHeight,mark,logoHeight)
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
