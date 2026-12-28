import {
  PerspectiveCamera, Scene, TextureLoader, WebGLRenderer
} from 'three'
import {proportions,lidSeat} from './formats.js'
import {anatomy} from './anatomy.js'
import {comparison} from './compare.js'
import {craft} from './craft.js'
import {rotationHint} from './gesture.js'
import {showroom} from './showroom.js'
import {loadStudy} from './catalogue.js'
import {branding,sampleTin,sampleLacquer} from './branding.js'
import {decoration} from './decoration.js'
import {boxArt} from './box-art.js'
import {studio} from './studio.js'
import {tin} from './tin.js'
import {casework,tinOffset} from './gift.js'
import {giftPrint} from './label.js'
import {carton} from './carton.js'
import {fitBuffer} from './display.js'

const base=document.currentScript.src
const designer=document.querySelector('#designer')
for(const section of document.querySelectorAll('#assembly,#showroom,#sample-view,.comparison figure,#craft,#anatomy')){
  if(designer && section.id!=='showroom'){
    const watcher=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting)return
      watcher.disconnect()
      mount(section)
    },{rootMargin:'220px'})
    watcher.observe(section)
  }else mount(section)
}

function mount(section){
  const compare=section.matches('.comparison figure')
  const frame=section.firstElementChild
  const macro=section.id==='craft'
  const canvas=macro?document.createElement('canvas'):section.querySelector('canvas')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const clamp=t=>Math.max(0,Math.min(1,t))
  const smooth=t=>t*t*(3-2*t)
  const step=(p,a,b)=>smooth(clamp((p-a)/(b-a)))
  const stops=[0,.383,.575,1]
  const travelFraction=.945 // Hold the final carton briefly before the next section scrolls in.
  const cuts=[0,.215,.454,.76,1]
  const copy=Array.from(section.querySelectorAll('.pack-scenes>div'))
  const steps=section.querySelector('.pack-steps')
  const buttons=Array.from(section.querySelectorAll('.pack-steps button'))
  let current=0
  function caption(p){
    steps.style.setProperty('--progress',p)
    const n=cuts.slice(1,4).filter(t=>t<=p).length
    if(n!==current){
      current=n
      copy.forEach((text,i)=>{
        text.setAttribute('aria-hidden',i!==n)
        text.inert=i!==n
        if(i===n) buttons[i].setAttribute('aria-current','step')
        else buttons[i].removeAttribute('aria-current')
      })
    }

  }

  // Keyframes define camera azimuth, elevation, focus and minimum framing in each axis.
  const shots=[
    [0,    -.12,.49,1.81,6.09,5.4,.15],
    [.185,  .12,.60,1.68,5.98,4.92,0],
    [.27,   .29,.63,1.17,5.32,4.8,0],
    [.375,  .42,.71,.39,3.8,4.61,0],
    [.403,  .41,.71,.39,3.91,4.65,0],
    [.467,  .33,.73,-.50,7.88,7.64,0],
    [.490,  .30,.73,-.38,9.40,7.8,0],
    [.565,  .24,.62,1.99,8.94,7.8,0],
    [.603,  .22,.61,2.01,8.94,7.8,0],
    [.643,  .32,.68,1.65,8.65,7.85,0],
    [.7,    .47,.63,.39,6.08,7.55,0],
    [.728,  .465,.63,.39,6.08,7.55,0],
    [.778,  .35,.89,-.75,9.78,9.85,0],
    [.838,  .26,1.12,1.16,9.96,9.9,0],
    [.876,  .21,1.06,1.24,9.68,9.6,0],
    [.94,   .33,.84,.97,8.96,8.92,0],
    [1,     .48,.53,.42,6.45,8.10,0]
  ]
  function pose(p){
    const i=shots.findIndex(row=>row[0]>=p)
    if(i<1)return shots[0]
    const a=shots[i-1],b=shots[i],t=step(p,a[0],b[0])
    return a.map((v,k)=>v+(b[k]-v)*t)
  }

  function sceneSetup(renderer,logo,refresh){
    const kit=studio(logo)
    const scene=new Scene()
    const camera=new PerspectiveCamera(21,1,.1,95)
    const pack=tin(kit,matchMedia('(max-width:760px)').matches)
    const gift=casework(kit)
    // Keep the shipper tape on TinCaviar artwork when a buyer changes the retail lid.
    const outer=carton({...kit,foil:kit.material(4,[.91,.72,.41],logo)})
    let {aspect}=proportions(),coverage=.9,tinArt
    if(designer){
      const view=designer.querySelector('#showroom')
      const design=designer.tinDesign
      const brand=branding(kit,view,design)
      brand.add(pack.print,true)
      brand.add(gift.flap)
      tinArt=decoration(kit,view,design,pack)
      const cover=boxArt(kit,view,design,gift)
      const sync=()=>{
        const shape=proportions(design.size)
        aspect=shape.aspect
        coverage=shape.coverage
        pack.resize(shape.diameter,aspect)
        gift.resize(aspect)
        outer.resize(aspect)
        const sample=sampleTin(view,design)
        pack.setMaterial(design.material,sample)
        pack.setFinish(design.finish.toLowerCase(),design.options?.color)
        pack.setClosure(design.options?.closure)
        pack.lacquer.visible=sampleLacquer(view,design)
        giftPrint(kit,pack,sample,refresh)
        brand.apply()
        tinArt.apply()
        cover.apply()
      }
      view.addEventListener('design',sync)
      sync()
    }else{
      pack.resize(1,aspect)
      gift.resize(aspect)
      outer.resize(aspect)
      pack.setMaterial('Tinplate',true)
      giftPrint(kit,pack,true,refresh)
    }
    scene.add(pack.body,gift.body,outer.group)
    const floor=kit.shadow(outer.group,6.85,6.55,0,-.02,0,.98,true)
    const far=kit.shadow(outer.group,8.1,7.6,0,-.03,0,.74)
    const scale=1/(2*Math.tan(camera.fov*Math.PI/360))
    let w=0,h=0
    return p=>{
      const width=canvas.clientWidth,height=canvas.clientHeight
      if(!width||!height)return
      if(w!==width||h!==height){
        w=width;h=height
        fitBuffer(renderer,w,h,1.38,1610000)
        camera.aspect=w/h
        camera.updateProjectionMatrix()
      }
      const [,az,el,y,fy,fx,x]=pose(p)
      const dist=Math.max(fy,fx/camera.aspect)*scale/coverage
      camera.position.set(x+dist*Math.cos(el)*Math.sin(az),y+dist*Math.sin(el),dist*Math.cos(el)*Math.cos(az))
      camera.lookAt(x,y,0)
      const align=step(p,.072,.264), cap=step(p,.216,.367)
      const seat=step(p,.399,.555), shut=step(p,.593,.702)
      const ship=step(p,.725,.838), seal=clamp((p-.833)/.155)
      pack.body.visible=shut<.999
      if(pack.body.visible){
        pack.body.position.x=tinOffset*step(p,.399,.505)
        const gap=tinArt?.openSeal(1-cap)??(1-cap)
        pack.fill(clamp(p/.214),1-gap)
        pack.lid.position.set(.68*(1-align),lidSeat*aspect+1.79*gap+.18*Math.sin(Math.PI*align),-1.42*(1-align))
        pack.lid.rotation.set(.765*(1-align),-.18*(1-align),-.16*(1-align))
        pack.shade.material.opacity=.96*(1-seat)
        pack.glow.material.opacity=.94*(1-seat)
      }
      gift.body.visible=seat>0 && seal<.425
      gift.body.position.y=-.25*aspect-12.5*(1-seat)**2.1
      gift.flap.rotation.x=-1.674*(1-shut)
      gift.ground.material.opacity=.98*(1-ship)
      outer.group.visible=ship>0
      outer.group.position.y=-.38*Math.max(1,aspect)-11*(1-ship)**1.75
      if(outer.group.visible){
        outer.fold(seal)
        floor.material.opacity=.98*ship
        far.material.opacity=.74*ship
      }
      const fading=Math.max(4*seat*(1-seat),4*ship*(1-ship))
      canvas.style.maskImage=fading>0?'linear-gradient(#000 '+(100-24*fading)+'%, transparent)':'none'
      renderer.render(scene,camera)
      caption(p)
    }
  }
  function fallback(){
    if(macro)return section.querySelectorAll('.lit').forEach(el=>el.classList.remove('lit'))
    if(section.id==='anatomy')return section.classList.remove('depicted')
    if(compare)return section.classList.remove('rendered')
    if(section.id==='showroom'||section.id==='sample-view')return section.dispatchEvent(new Event('unavailable'))
    section.classList.remove('ready','travel')
    caption(0)
  }

  async function start(){
    const gl=canvas.getContext('webgl2',{alpha:true,antialias:!macro,powerPreference:'low-power'})
    if(!gl)return fallback()
    if(section.dataset.mesh)await loadStudy(section)
    const logo=section.dataset.mesh?null:await new TextureLoader().loadAsync(new URL('images/tincaviar-pdf26.png',base).href)
    if(logo)logo.anisotropy=4
    const renderer=new WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})
    if(macro)return craft(section,renderer,logo,reduced)
    if(section.id==='anatomy')return anatomy(section,renderer,logo,reduced)
    if(compare)return comparison(section,renderer,logo,reduced)
    if(section.id==='showroom'||section.id==='sample-view'){
      showroom(section,renderer,logo,reduced)
      const editor=section.closest('#designer')
      rotationHint(section,editor || section)
      editor?.dispatchEvent(new Event('design-ready'))
      return
    }
    const draw=sceneSetup(renderer,logo,resize)
    let scheduled=0, active=true, manual=0, previous=-1, lastFrame=0
    const distance=()=>Math.max(1,(section.offsetHeight-frame.offsetHeight)*travelFraction)
    const position=()=>reduced.matches?manual:clamp(frame.offsetTop/distance())
    function update(now){
      scheduled=0
      if(!active || gl.isContextLost())return
      const target=position()
      if(target===previous)return
      // Soften jumps from a mouse wheel without hijacking normal scrolling or running at rest.
      const delta=target-previous
      if(previous<0 || reduced.matches || Math.abs(delta)<.0006){
        previous=target
      }else{
        const dt=Math.min(34,now-lastFrame)
        previous+=delta*(1-Math.exp(-dt/53))
        queue()
      }
      lastFrame=now
      draw(previous)
      section.classList.add('ready')
    }
    function queue(){
      if(active && !scheduled) scheduled=requestAnimationFrame(update)
    }
    function resize(){
      previous=-1
      queue()
    }
    function motion(){
      section.classList.toggle('travel',!reduced.matches)
      resize()
    }
    buttons.forEach((btn,i)=>btn.addEventListener('click',()=>{
      manual=stops[i]
      if(reduced.matches)queue()
      else {
        const top=scrollY+section.getBoundingClientRect().top-parseFloat(getComputedStyle(frame).top)
        window.scrollTo({top:top+manual*distance(),behavior:'smooth'})
      }
    }))
    const observer=new IntersectionObserver(([entry])=>{
      active=entry.isIntersecting
      if(active)resize()
    })
    observer.observe(section)
    new ResizeObserver(resize).observe(canvas)
    designer?.querySelector('#showroom').addEventListener('design',resize)
    window.addEventListener('scroll',queue,{passive:true})
    window.addEventListener('pageshow',resize)
    reduced.addEventListener('change',motion)
    canvas.addEventListener('webglcontextlost',event=>{
      event.preventDefault()
      fallback()
    })
    canvas.addEventListener('webglcontextrestored',motion)
    motion()
  }
  start().catch(e=>{fallback();console.warn('3D preview unavailable',e)})
}
