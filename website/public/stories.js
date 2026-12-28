(()=>{
  // Near-square windows use the regular image and text layout so a full-height
  // panel cannot crop the sides of the square product photographs.
  const motion=matchMedia('(prefers-reduced-motion:no-preference) and (min-height:560px) and ((max-aspect-ratio:4/5) or (min-aspect-ratio:5/4))')
  const listen=(target,name,handler,options)=>target.addEventListener(name,handler,options)
  const one=selector=>document.querySelector(selector)
  const header=one('.header')
  const hero=one('.campaign')
  const photos=one('.campaign-photos').children
  const captions=one('.campaign-titles')
  const titles=captions.children
  const pages=hero.querySelectorAll('.campaign-pages button')
  const intros=one('.campaign-intros').children
  const play=one('.play-toggle')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let slide=0,waiting=null,start,visible=false,paused=false,auto
  function schedule(){
    clearTimeout(auto)
    const run=visible && !paused && !document.hidden && !start &&
      !one('dialog[open]') && !captions.matches(':focus-within,:has(a:hover)')
    if(!run && waiting?.automatic)waiting=null
    captions.setAttribute('aria-live',run?'off':'polite')
    if(run && !waiting)auto=setTimeout(()=>step(1,true),4200)
  }
  function playback(stop){
    paused=!!stop
    play.hidden=false
    play.classList.toggle('paused',paused)
    play.setAttribute('aria-label',paused?'Avvia la presentazione':'Metti in pausa la presentazione')
    schedule()
  }
  async function step(delta,automatic=false,target){
    clearTimeout(auto)
    const job=waiting={index:waiting && !waiting.automatic?waiting.index:slide,automatic}
    // Keep the displayed frame, caption and links together until a replacement is ready.
    for(let n=0;n<titles.length;n++){
      job.index=target??(job.index+delta+titles.length)%titles.length
      if(job.index===slide)break
      const photo=photos[job.index]
      const img=photo.querySelector('img')||photo
      try{await img.decode()}catch{}
      if(waiting!==job)return
      if(img.complete && img.naturalWidth)break
      if(target!=null){job.index=slide;break}
    }
    waiting=null
    if(job.index===slide)return schedule()
    slide=job.index
    for(let i=0;i<titles.length;i++){
      titles[i].inert=intros[i].inert=i!==slide
      pages[i].setAttribute('aria-current',i===slide)
      photos[i].setAttribute('aria-hidden',i!==slide)
    }
    schedule()
  }
  playback(reduced.matches || navigator.connection?.saveData)
  play.onclick=()=>playback(!paused)
  listen(reduced,'change',()=>playback(reduced.matches))
  listen(document,'visibilitychange',schedule)
  new IntersectionObserver(([entry])=>{
    // Keep the text below the image still while the visitor reads it.
    visible=entry.intersectionRatio>=.9
    schedule()
  },{threshold:.9}).observe(hero)
  new MutationObserver(schedule).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']})
  for(const name of ['focusin','focusout','pointerover','pointerout'])listen(captions,name,()=>queueMicrotask(schedule))
  pages.forEach((button,i)=>button.onclick=()=>step(0,false,i))
  listen(hero,'keydown',e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return
    e.preventDefault()
    const direction=e.key==='ArrowRight'?1:-1
    step(direction).then(()=>pages[slide].focus({preventScroll:true}))
  })
  listen(hero,'touchstart',e=>{
    start=e.touches.length===1 && e.touches[0]
    schedule()
  },{passive:true})
  listen(hero,'touchcancel',()=>{start=null;schedule()})
  listen(hero,'touchend',e=>{
    if(!start)return
    const end=e.changedTouches[0],x=end.clientX-start.clientX
    if(Math.abs(x)>Math.max(45,1.4*Math.abs(end.clientY-start.clientY)))step(x<0?1:-1)
    start=null
    schedule()
  })
  // The ten former scroll chapters remain linkable inside their disclosures.
  function reveal(){
    // At deferred-script time WebKit may not have set :target yet.
    const target=document.getElementById(location.hash.slice(1))
    if(!target)return
    let group=target.closest('details')
    while(group){
      group.open=true
      group=group.parentElement.closest('details')
    }
    if(target.id==='craft')one('#craft details').open=true
  }
  reveal()
  listen(window,'hashchange',reveal)
  listen(document,'click',e=>{
    const link=e.target.closest('a')
    if(link?.hash && link.href===location.href)reveal()
  })
  const anatomy=one('.anatomy-panel')
  if(matchMedia('(min-width:851px)').matches)anatomy.open=true
  for(const edit of document.querySelectorAll('#compare a[href="#designer"]')){
    edit.onclick=()=>one('#designer [data-edit]').click()
  }
  let pending,lastProgress
  function sync(){
    pending=false
    header.classList.toggle('scrolled',scrollY>36)
    const progress=motion.matches?Math.min(1,Math.max(0,scrollY/hero.offsetHeight)):0
    if(progress!==lastProgress){
      hero.style.setProperty('--passed',progress)
      lastProgress=progress
    }
  }
  function request(){
    if(!pending)pending=requestAnimationFrame(sync)
  }
  sync()
  listen(motion,'change',request)
  addEventListener('scroll',request,{passive:true})
  addEventListener('resize',request)
  addEventListener('pageshow',request)
})()
