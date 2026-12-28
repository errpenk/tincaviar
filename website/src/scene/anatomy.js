import {fitBuffer} from './display.js'
import {proportions,lidSeat} from './formats.js'
import {LatheGeometry, PerspectiveCamera, Scene, Vector2, Vector3} from 'three'
import {branding} from './branding.js'
import {studio} from './studio.js'
import {tin} from './tin.js'

// The brochure, p. 3, shows a light ring against the inside of the lid.
// Pull it away only after the closed lid has cleared the rolled edge.
export function anatomy(section,renderer,logo,reduced) {
  const view=section.querySelector('.cutaway-view')
  const canvas=renderer.domElement
  const scene=new Scene()
  const kit=studio(logo)
  const pack=tin(kit,matchMedia('(max-width:760px)').matches)
  const brand=branding(kit)
  brand.add(pack.print,true)
  brand.apply()
  window.addEventListener('tc-print',()=>{brand.apply();measure()})
  const {aspect}=proportions()
  pack.resize(1,aspect)
  const {body,lid,shade,glow,fill}=pack
  const camera=new PerspectiveCamera(20,1,.1,80)
  scene.add(body)
  const rim=[[1.332,-.014],[1.339,-.024],[1.357,-.029],[1.46,-.029],
    [1.476,-.025],[1.482,-.015],[1.482,.014],[1.476,.023],[1.46,.027],
    [1.357,.027],[1.338,.023],[1.332,.014],[1.332,-.014]]
  const liner=kit.mesh(body,new LatheGeometry(rim.map(p=>new Vector2(...p)),160),kit.material(0,[.781,.745,.663]))
  const point=new Vector3()
  const labels=[...section.querySelectorAll('.cutaway-label')]
  const clamp=x=>Math.min(1,Math.max(0,x))
  const ease=(x,a,b)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
  let w=0,h=0
  function draw(p){
    if(!canvas.clientWidth || !canvas.clientHeight)return
    if(w!==canvas.clientWidth||h!==canvas.clientHeight){
      w=canvas.clientWidth;h=canvas.clientHeight
      camera.aspect=w/h
      fitBuffer(renderer,w,h,1.45)
    }
    const lift=ease(p,.02,.5),separate=ease(p,.50,.96)
    const open=lift+separate
    const capY=lidSeat*aspect+1.85*lift+1.59*separate
    lid.position.y=capY
    fill(1,1-lift)
    liner.position.y=capY+.141*aspect-1.57*separate
    // Keep the gasket seated in the lid through the first half turn.
    body.rotation.y=.27-.47*ease(p,0,.91)
    lid.rotation.y=.22*lift-.13*separate
    glow.material.opacity=.22-.035*open
    shade.material.opacity=.49
    const pitch=.59-.145*lift-.105*separate
    const centre=.43+.884*lift+.765*separate
    const fovHeight=3.52+1.0*lift+1.32*separate
    const framing=Math.max(fovHeight,(4.25+.94*ease(p,.31,.94))/camera.aspect)
    const distance=framing/(2*Math.tan(camera.fov*Math.PI/360))
    camera.position.set(0,centre+distance*Math.sin(pitch),distance*Math.cos(pitch))
    camera.lookAt(0,centre,0)
    // Make room for the leaders without distorting any of the solids.
    camera.setViewOffset(w,h,Math.round(w*.084*ease(p,.36,.91)),0,w,h)
    renderer.render(scene,camera)
    const y=[capY+.13,liner.position.y,.34]
    for(const [i,label] of labels.entries()){
      const alpha=ease(p,.68+.037*i,.865+.037*i)
      label.style.setProperty('--alpha',alpha)
      // When returning to the top, invisible leaders must not widen the page.
      if(!alpha){label.style.removeProperty('--x');continue}
      point.set(i===1?1.455:1.49,y[i],.13).project(camera)
      label.style.setProperty('--x',((point.x+1)*50)+'%')
      label.style.setProperty('--y',((1-point.y)*50)+'%')
    }
    section.classList.add('depicted')
  }
  const intro=section.closest('.faq-head')
  const questions=section.closest('#faq')?.querySelector('.questions')
  let marker=view,start=0,span=1
  let active=false,frame=0,last=0,pose=-1
  function measure(){
    const style=intro&&getComputedStyle(intro)
    if(questions&&style.position==='sticky'){
      // The questions keep moving when the model sticks. At #faq leave
      // most of the opening travel ahead, independent of which answer is open.
      marker=questions
      span=Math.max(250,Math.min(390,innerHeight*.42))
      start=parseFloat(style.top)+.17*span
    }else{
      // In one column, finish just below the header while the tin is in view.
      marker=view
      const end=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0
      span=Math.max(160,innerHeight*.80-view.clientHeight/2-end)
      start=end+span
    }
    pose=-1
    queue()
  }
  function update(now){
    frame=0
    if(!active||renderer.getContext().isContextLost())return
    const target=reduced.matches?1:clamp((start-marker.getBoundingClientRect().top)/span)
    if(target===pose)return
    const delta=target-pose
    if(pose<0||reduced.matches||Math.abs(delta)<.0006)pose=target
    else{
      // Smooth wheel steps briefly without taking over native scrolling.
      pose+=delta*(1-Math.exp(-Math.min(40,now-last)/48))
      queue()
    }
    draw(pose)
    last=now
  }
  function queue(){if(active&&!frame)frame=requestAnimationFrame(update)}
  const observer=new IntersectionObserver(([entry])=>{
    active=entry.isIntersecting
    if(active)measure()
  },{rootMargin:'160px'})
  observer.observe(view)
  new ResizeObserver(measure).observe(canvas)
  window.addEventListener('scroll',queue,{passive:true})
  window.addEventListener('resize',measure)
  window.addEventListener('pageshow',measure)
  reduced.addEventListener('change',measure)
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault()
    section.classList.remove('depicted')
  })
  canvas.addEventListener('webglcontextrestored',measure)
}
