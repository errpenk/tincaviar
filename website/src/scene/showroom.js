import {fullscreen} from './controls.js'
import {fitBuffer,constrained} from './display.js'
import {OrthographicCamera,PerspectiveCamera,Scene,Vector3} from 'three'
import {studio} from './studio.js'
import {tin} from './tin.js'
import {casework,caseWidth,caseDepth,hingeRadius,tinOffset} from './gift.js'
import {giftPrint} from './label.js'
import {branding,printRadius,sampleTin,sampleLacquer} from './branding.js'
import {decoration} from './decoration.js'
import {boxArt} from './box-art.js'
import {catalogueView,loadStudy} from './catalogue.js'
import {sealerPanel} from './sealer.js'
import {proportions,lidSeat} from './formats.js'
import {isCustomized} from '../workshop/order.js'

export function showroom(view,renderer,logo,reduced) {
  const canvas=renderer.domElement
  const gallery=view.closest('.live')
  const kit=studio(logo,!!gallery)
  const camera=new PerspectiveCamera(21,1,.1,230)
  const parallel=new OrthographicCamera()
  const scene=new Scene()
  const stage=kit.group(scene)
  const models=new Map()
  let meshView,panel,studyRevision=0
  const normal=new Vector3()
  const designs=new Map()
  const design=view.closest('#designer')?.tinDesign
  // Reuse a settled frame of the actual design, without starting a second renderer.
  const recap=design && document.querySelector('.project-recap canvas')
  const thumbnail=recap?.getContext('2d')
  let recapDirty=!!thumbnail
  if(thumbnail)view.addEventListener('design',()=>{recapDirty=true})
  const brand=!view.dataset.mesh && branding(kit,view,design)
  const toggle=view.querySelector('[data-lid]')
  const pullTab=view.dataset.mesh==='easy-open'
  const tapControls=!!(view.dataset.mesh && toggle && view.dataset.mesh!=='cold-table')
  // The small Prestige tin is photographed with the cover resting on the rim.
  const initialLift=view.dataset.mesh==='125g'?.5:Number(toggle?.getAttribute('aria-expanded')==='true')
  const rightDoor=view.querySelector('[data-right-door]')
  let rightOpen=true,rightLift=1
  const framing=view.querySelector('[data-framing]')
  const portrait=-.367
  let detail=false,pose='studio',overhead=0,profile=0
  const poses=view.querySelectorAll('[data-pose]')
  const canvasLabel=canvas.getAttribute('aria-label')
  if(design)fullscreen(view)
  const outside=view.querySelector('[data-pose=box]')
  const sealView=view.closest('#designer')?.querySelector('[data-seal-view]')
  // The selected packaging and the editing camera are independent. Changing
  // a tin field must never remove the box from the project or the quote.
  let isolated=false
  const part=()=>design && view.dataset.part
  const editingTin=()=>part()==='tin' || (part()!=='box' && !!view.dataset.group && view.dataset.group!=='gift')
  const inclinations={combined:-.36,closure:.28}
  const showingBox=()=>kind==='gift' && (part()==='box' || (part()!=='tin' && !isolated))
  const logoPose=()=>({body:'side',both:'combined',lid:'top'}[design.options?.location]||'top')
  const placing=()=>pose==='top' && !!view.artwork && design?.options?.location!=='body'
  function selectPose(name){
    pose=name
    for(const button of poses)button.setAttribute('aria-pressed',button.dataset.pose===name)
    view.classList.toggle('placing',placing())
    canvas.setAttribute('aria-label',placing()?'Sposta il logo trascinandolo o con i tasti freccia.':canvasLabel)
  }
  function preset(name,solo=name!=='box' && (name!=='studio' || editingTin())){
    if(part()==='box' && name!=='box')name='studio'
    if(part()==='tin' && name==='box')name='studio'
    isolated=solo
    selectPose(name in inclinations || name==='tin'?'studio':name)
    detail=false
    rotation=0
    tilt=inclinations[name]??0
    open=name==='studio'||name==='tin'
    azimuth=open?(showingBox()?portrait:-.095):0
    label()
    request()
  }
  for(const button of poses)button.onclick=()=>preset(button.dataset.pose)
  if(design){
    sealView.onclick=()=>preset(open && !showingBox()?'top':'tin')
    view.addEventListener('edit-group',({detail:group})=>{
      if(group==='art')preset(logoPose())
      else if(group==='label')preset('top')
      else if(group==='size')preset('side')
      else if(group==='material'||group==='finish')preset('combined')
      else if(kind==='gift')preset('studio')
    })
  }
  let kind,pack,gift,tinArt,cover,active=false,frame=0,last=0,drag=null
  let aspect=1,coverage=1,tinWidth=1,boxFormat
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
    if(design){
      view.dataset.subject=showingBox()?'box':'tin'
      sealView.textContent=open && !showingBox()?'Riapplica il sigillo':'Vedi il sigillo a parte'
    }
    toggle.textContent=open?'Chiudi':'Apri'
    toggle.setAttribute('aria-expanded',String(!!open))
    toggle.setAttribute('aria-label',toggle.textContent+(showingBox()?' il cofanetto':kind==='sterilizer'?' lo sportello':' il coperchio'))
    if(framing){
      framing.hidden=!showingBox()||!open
      framing.textContent=detail?'Panoramica':'Dettaglio'
    }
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
    panel?.reset()
    if(kind==='sterilizer' && !open)toggleDoor()
    if(kind==='gift'||view.catalogue?.hinges){
      detail=closeup
      open=true
      lift=1
      rightOpen=true
      rightLift=1
      label()
    }else if(meshView && toggle){
      open=initialLift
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
    if(asset.panel)panel??=sealerPanel(asset.panel,meshView,kit,request,setDoor)
    meshView.root.visible=true
    kind=view.dataset.model
    const closed=kind==='sterilizer' && view.dataset.door==='closed'
    open=initialLift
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
      tinArt?.apply()
      if(design && (showingBox() || pose!=='top' && !drag))preset(logoPose())
      request()
      return
    }
    const previous=kind
    kind=part()==='box'?'gift':view.dataset.model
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
      if(design)tinArt=decoration(kit,view,design,sample)
      designs.set(key,sample)
    }
    pack=designs.get(key)
    const example=design?sampleTin(view,design):!window.TinPrint?.selected
    const sample=boxed && example
    if(design || key==='custom')pack.setMaterial(design?.material,sample)
    if(design){
      pack.setFinish(design.finish.toLowerCase(),design.options?.color)
      pack.setClosure(design.options?.closure)
      pack.lacquer.visible=sampleLacquer(view,design)
      outside.hidden=!boxed || part()==='tin'
      for(const button of poses){
        if(['top','side'].includes(button.dataset.pose))button.hidden=part()==='box'
      }
    }
    giftPrint(kit,pack,sample,request)
    pack.body.visible=true
    if(boxed && !gift){
      gift=casework(kit)
      stage.add(gift.body)
      brand?.add(gift.flap)
      if(design)cover=boxArt(kit,view,design,gift)
    }
    const format=proportions(design?.size || view.dataset.size)
    tinWidth=format.diameter
    aspect=format.aspect
    pack.resize(tinWidth,aspect)
    boxFormat=design?.boxSize?proportions(design.boxSize):format
    if(boxed)gift.resize(boxFormat.aspect)
    coverage=design||view.dataset.size ? format.coverage : 1
    brand?.apply()
    tinArt?.apply()
    if(boxed)cover?.apply()
    if(!previous || boxed!==(previous==='gift') || (!design && previous!==kind)){
      detail=false
      open=boxed||kind==='empty'||!!design
      lift=Number(open)
      reset()
      if(!previous)angle=azimuth
      entry=design ? 0 : 1
    }
    if(design){
      const reason=event?.detail||''
      if(reason==='boxSize' || (part()==='box' && reason==='resume')){
        preset('studio')
        lift=1
        overhead=profile=0
        angle=azimuth
      }
      else if(boxed && reason.startsWith('box'))preset('box')
      else if(reason==='closure')preset('closure')
      else if(['bodyText','bodyColor','size'].includes(reason) ||
        reason==='brand' && !view.artwork && design.options.location==='body')preset('side')
      else if(['logo','location'].includes(reason))preset(logoPose())
      // Editing a detached seal should leave it beside the tin.
      else if(['method','labelColor','borderColor','textColor','brand','caption','variety','showWeight'].includes(reason)
        || reason.startsWith('seal') && (!open || showingBox()))preset('top')
      else if(['gift','accessories','insert','resume','clear'].includes(reason))preset('studio')
      else if(['finish','color','material'].includes(reason))preset('combined')
      else if(!previous && editingTin())view.dispatchEvent(new CustomEvent('edit-group',{detail:view.dataset.group}))
      else selectPose(pose)
    }else if(boxed && event)reset()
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
    const container=view.closest('#designer')||view
    for(const type of ['pointerdown','keydown','design'])container.addEventListener(type,interrupt,true)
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
    const duration=design?(design.options?.seal!=='none'?950:540):pullTab?1620:view.catalogue?.lids?1000:720
    lift=approach(lift,Number(open),duration)
    if(rightDoor)rightLift=approach(rightLift,Number(rightOpen),duration)
    function approach(value,target,ms=460){
      const step=reduced.matches?1:dt/ms
      return value+Math.sign(target-value)*Math.min(Math.abs(target-value),step)
    }
    const top=Number(pose==='top'||pose==='box'),side=Number(pose==='side')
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
    else if(thumbnail && recapDirty){
      const size=Math.max(canvas.width,canvas.height)
      const w=recap.width*canvas.width/size,h=recap.height*canvas.height/size
      thumbnail.clearRect(0,0,recap.width,recap.height)
      thumbnail.drawImage(canvas,(recap.width-w)/2,(recap.height-h)/2,w,h)
      recap.hidden=false
      recapDirty=false
    }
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
        const axis=gift.flap.position.y
        const side=caseWidth/2*Math.abs(u)+(gift.body.position.y+axis-y)*v
        const base=caseDepth/2*Math.abs(w)+Math.max(0,-v*axis)
        const spine=-caseDepth/2*w+hingeRadius*Math.hypot(v,w)
        const up=v*Math.cos(flap)+w*Math.sin(flap)
        const top=-caseDepth/2*w + boxFormat.aspect*Math.max(.382*up,-.004*up)
          + caseDepth*Math.max(0,w*Math.cos(flap)-v*Math.sin(flap))
        return side+Math.max(base,top,spine)
      }
      const axis=normal.x*u+normal.y*v+normal.z*w
      const tin=1.523*Math.hypot(u,w)+Math.max(0,v*.654*aspect)
      const cap=lid.x*u+lid.y*v+lid.z*w+Math.max(0,axis*.27*aspect)
        +1.555*Math.sqrt(Math.max(0,u*u+v*v+w*w-axis*axis))
      return x*u-y*v+z*w+Math.max(tin,cap,tinArt?.sealExtent(u,v,w)??-Infinity)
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
    if(meshView){
      panel?.advance(reduced.matches)
      return meshView.draw(az,offset,p,closeup,rightDoor?smooth(rightLift):p)
    }
    // Exported subjects are independent of the current editing camera.
    const boxed=proof?kind==='gift' && !['tin','open','top','side'].includes(proof):showingBox()
    stage.scale.setScalar(boxed?boxFormat.diameter:tinWidth)
    if(gift)gift.body.visible=boxed
    pack.body.visible=!boxed || (proof?!['case','closed','box'].includes(proof):part()!=='box')
    const motion=boxed?0:p
    const rise=tinArt?.openSeal(motion)??motion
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
    const top=proof?Number(proof==='top'||proof==='box'):smooth(overhead)
    const sideOn=proof?Number(proof==='side'):smooth(profile)
    const blend=studioAngle*(1-top-sideOn)+Math.PI/2*top
    const el=Math.max(0,Math.min(Math.PI/2,blend+offset))
    const flat=(top+sideOn)*(1-p)
    if(design){
      pack.shade.material.opacity*=1-.8*flat
      pack.glow.material.opacity*=1-.58*flat
      if(boxed)gift.ground.material.opacity=(proof ? .38 : .61)*(1-.82*flat)
    }
    const y=boxed?.42*boxFormat.aspect+1.8*p-1.832*focus:.41*aspect+(design?1.28-.41*aspect:1.25)*rise
    const fov=21-11*focus
    camera.fov=fov
    camera.updateProjectionMatrix()
    const side=design && !boxed ? (Math.abs(Math.sin(az))*.36+Math.max(0,el-.5)*1.32)*rise : 0
    // The shallow profile also needs to fill a wide, short proof panel.
    const fy=design?3.77+1.40*rise+side-(3.77-1.42*aspect)*sideOn:3.47+2.36*rise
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
      const wasTop=pose==='top'||pose==='box'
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
    if(pose!=='studio')return preset('studio',!showingBox())
    if(design && !showingBox() && !open && Object.values(inclinations).includes(tilt))return preset('tin')
    if(kind==='sterilizer')return toggleDoor()
    if(panel?.running)return panel.stop()
    open=!open;detail=false;label();request()
  })
  rightDoor?.addEventListener('click',()=>{rightOpen=!rightOpen;label();request()})
  framing?.addEventListener('click',()=>{
    // Panoramica restores the open case even when Esterno was selected
    // manually from a tin editing group.
    if(design && detail)preset('studio',false)
    else reset(!detail)
  })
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
    const a=pack.print.localToWorld(new Vector3(0,.248,0)).project(camera)
    const b=pack.print.localToWorld(new Vector3(printRadius,.248,0)).project(camera)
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
    if(tapControls && !drag.moved){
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
    if(!tapControls||!e.isPrimary||!drag||drag.moved)return
    if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>=6)return
    const rect=canvas.getBoundingClientRect()
    const x=(e.clientX-rect.left)*2/rect.width-1
    const y=1-(e.clientY-rect.top)*2/rect.height
    const hit=meshView.pick(x,y)
    if(hit==='lid')toggle.click()
    else if(hit)panel?.press(hit)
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
    const portraitImage=boxed && (mode==='current'?showingBox():!['tin','open','top','side'].includes(mode))
    const o=design.options
    const wall=o && (o.bodyText || o.location!=='lid')
    // A single proof travels with the project, PDF and email. Give every
    // decorated face a clear view while leaving single-view HD exports intact.
    const details=o && (o.seal!=='none' || o.closure!=='standard')
    const sheet=!hd && mode==='studio' && (wall || boxed || details)
    const tile=!hd && ['tin','case','set'].includes(mode)
    photo.width=hd?(portraitImage?2048:2560):tile?560:sheet?1680:portraitImage?1320:1680
    photo.height=hd?(portraitImage?2560:1920):tile?530:sheet && boxed?2220:portraitImage?1480:1140
    const c=photo.getContext('2d')
    const bg=c.createRadialGradient(photo.width/2,photo.height/2,0,photo.width/2,photo.height/2,photo.width*.63)
    bg.addColorStop(0,'#fafafa');bg.addColorStop(1,'#efefee')
    c.fillStyle=bg;c.fillRect(0,0,photo.width,photo.height)
    const {width,height}=canvas
    const aspect=camera.aspect
    const mark=Math.round(photo.width*(portraitImage && !sheet?.21:.16))
    const logoHeight=Math.round(mark*logo.image.height/logo.image.width)
    const pad=Math.round(photo.width*.028)
    const area=photo.height-logoHeight-pad*2
    function capture(name,x,y,w,h){
      renderer.setSize(w,h,false)
      if(canvas.width!==w || renderer.getContext().drawingBufferHeight!==h)return false
      camera.aspect=w/h
      camera.updateProjectionMatrix()
      if(name==='current')draw(smooth(lift),angle,tilt,0)
      else{
        const opened=['studio','open','case','set'].includes(name)
        const az=opened?(boxed && name!=='open'?portrait:-.095):name==='closed'?.27:0
        draw(Number(opened),az,name==='tin'?-.23:0,0,false,name)
      }
      c.drawImage(canvas,x,y)
      return true
    }
    // Sample labels help with placement in the editor. A customized proof
    // may only show the customer's own print, even for text-only projects.
    const cleanProof=mode!=='current' && !view.artwork && isCustomized(design)
    const paperVisible=pack.paper?.visible,finishVisible=pack.lacquer.visible
    try{
      if(cleanProof){
        if(pack.paper)pack.paper.visible=false
        pack.lacquer.visible=false
        brand.apply(false)
        tinArt.apply(false)
      }
      if(sheet && boxed){
        // Keep the six panels on a single image so the list, saved project,
        // quote PDF and mail all carry exactly the same design.
        const views=['tin','case','set','closed','top',wall?'side':'open']
        const w=photo.width/2,h=Math.floor(area/3)
        for(const [i,name] of views.entries())
          if(!capture(name,i%2*w,18+Math.floor(i/2)*h,w,h-12))return null
      }else if(sheet){
        const column=photo.width/2
        if(!capture('studio',0,20,column,area))return null
        const base=wall?696:area
        if(!capture('top',column,20,column,base))return null
        if(wall && !capture('side',column,base+20,column,area-base))return null
      }else if(!capture(mode,0,Math.round(pad*.6),photo.width,area))return null
      if(renderer.getContext().isContextLost())return null
      c.imageSmoothingQuality='high'
      c.drawImage(logo.image,photo.width-pad-mark,photo.height-pad-logoHeight,mark,logoHeight)
    }finally{
      if(cleanProof){
        if(pack.paper)pack.paper.visible=paperVisible
        pack.lacquer.visible=finishVisible
        brand.apply()
        tinArt.apply()
      }
      renderer.setSize(width,height,false)
      camera.aspect=aspect
      camera.updateProjectionMatrix()
      draw(smooth(lift),angle-.4*entry*entry,.1*scrollOffset()+tilt,entry)
    }
    return new Promise(resolve=>photo.toBlob(resolve,'image/png'))
  }
  choose()
}
