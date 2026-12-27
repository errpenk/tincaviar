// One short invitation each time the viewer comes into view.
export function rotationHint(view,controls=view,slider){
  const canvas=view.querySelector('canvas')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let shown=false,cue,timer
  function clear(){
    clearTimeout(timer)
    cue?.remove()
    cue=null
  }
  function dismiss(){
    shown=true
    clear()
  }
  function show(){
    shown=true
    // Keep the hand clear of the separate comparison handle.
    const center=!slider?50:slider.valueAsNumber>50?26:74
    cue=document.createElement('span')
    cue.className='rotation-hint'
    cue.setAttribute('aria-hidden','true')
    cue.style.cssText=`pointer-events:none;position:absolute;z-index:2;left:${center}%;top:46%;translate:-50% -50%;width:clamp(122px,29%,176px);background:radial-gradient(ellipse,#080704e6 0%,#080704a8 42%,transparent 71%);color:#fffaf0;line-height:0`
    cue.innerHTML=`<svg viewBox="0 0 160 136" width="100%" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" style="filter:drop-shadow(0 1px 3px #000b)">
      <text x="80" y="46" text-anchor="middle" fill="currentColor" stroke="none" style="font:500 19px var(--sans)">360°</text>
      <path d="M44 34C17 43 23 63 80 63S143 43 116 34M34 31l10 3-5 8M126 31l-10 3 5 8" stroke="#f8dca8"/>
      <g>
        <circle cx="80" cy="63" r="8" fill="#eac27d" stroke="none" opacity=".38"/>
        <path d="M78 109c-6-4-10-12-17-20-4-5 1-10 6-6l9 7V64a4 4 0 0 1 8 0v11a4 4 0 0 1 8 0v3a4 4 0 0 1 8 0v4a4 4 0 0 1 8 0v8c0 8-3 14-6 19ZM84 75v4M92 78v3M100 82v2" fill="#201c16" transform="rotate(-10 80 63)"/>
      </g></svg>`
    if(view.matches('.design-model')){
      cue.style.cssText+=';left:15%;top:clamp(92px,18%,135px);width:clamp(74px,18%,114px)'
    }else if(view.dataset.mesh || view.dataset.model==='gift' || view.closest('.live')){
      cue.style.cssText+=';left:14%;top:12%;width:clamp(74px,18%,114px)'
    }
    view.append(cue)
    if(!reduced.matches){
      cue.animate([{opacity:0},{opacity:1,offset:.1},{opacity:1,offset:.82},{opacity:0}],2000)
      cue.querySelector('g').animate([0,-19,20,0].map(x=>({
        transform:'translateX('+x+'px)',easing:'ease-in-out'
      })),1800)
    }
    timer=setTimeout(clear,2000)
  }
  for(const name of ['pointerdown','keydown','click'])controls.addEventListener(name,dismiss,true)
  canvas.addEventListener('webglcontextlost',dismiss)
  new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting || entry.intersectionRatio<.04){
        shown=false
        clear()
      }else if(!shown && entry.intersectionRatio>=.5){
        // The editor can also be moving artwork on a flat lid.
        if(view.matches('.placing') || view.querySelector('[data-pose]:not([data-pose="studio"])[aria-pressed="true"]'))continue
        show()
      }
    }
  },{threshold:[0,.04,.5],rootMargin:slider?'0px':'-56px 0px 0px'}).observe(canvas)
}
