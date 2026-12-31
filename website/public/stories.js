// A sticky stage per range. Keep the anchors in the flow for links and native scrolling.
(()=>{
  // Near-square windows use the regular image and text layout so a full-height
  // panel cannot crop the sides of the square product photographs.
  const motion=matchMedia('(prefers-reduced-motion:no-preference) and (min-height:560px) and ((max-aspect-ratio:4/5) or (min-aspect-ratio:5/4))')
  const listen=(target,name,handler,options)=>target.addEventListener(name,handler,options)
  const one=selector=>document.querySelector(selector)
  const all=(selector,root=document)=>[...root.querySelectorAll(selector)]
  function watch(element,threshold,update){
    new IntersectionObserver(([entry])=>update(entry.intersectionRatio>=threshold),{threshold}).observe(element)
  }
  const header=one('.header')
  const links=all('.chapter-nav a')
  const hero=one('.campaign')
  const photos=one('.campaign-photos').children
  const captions=one('.campaign-titles')
  const titles=captions.children
  const pages=all('.campaign-pages button')
  const intros=one('.campaign-intros').children
  const play=one('.play-toggle')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  // Release both rows even if the cover failed or was already in cache.
  const release=root=>all('source[data-tc-wait]',root).forEach(source=>source.remove())
  const cover=photos[0].lastElementChild
  if(cover.complete)release()
  else cover.onload=cover.onerror=()=>release()
  rotateGuides()
  function rotateGuides(){
    const issue=one('#newsletter .issue')
    if(!issue)return
    const links=all('a',issue)
    if(links.length<2)return
    let current=0,visible=false,hovered=false,timer
    function advance(){
      // Skip a missing or slow thumbnail without interrupting the other guides.
      for(let offset=1;offset<links.length;offset++){
        const next=(current+offset)%links.length
        const img=links[next].querySelector('img')
        if(!img.complete || !img.naturalWidth)continue
        links[current].inert=true
        links[next].inert=false
        current=next
        break
      }
      schedule()
    }
    function schedule(){
      clearTimeout(timer)
      if(!visible || document.hidden || hovered || reduced.matches || issue.matches(':focus-within'))return
      timer=setTimeout(advance,6000)
    }
    watch(issue,.5,shown=>{visible=shown;schedule()})
    listen(issue,'pointerenter',()=>{hovered=true;schedule()})
    listen(issue,'pointerleave',()=>{hovered=false;schedule()})
    listen(issue,'focusin',()=>clearTimeout(timer))
    listen(issue,'focusout',schedule)
    listen(document,'visibilitychange',schedule)
    listen(reduced,'change',schedule)
  }

  let slide=0,waiting=null,start,visible=false,paused=false,auto
  function schedule(){
    clearTimeout(auto)
    const run=visible && !paused && !document.hidden && !start &&
      !one('dialog[open]') && !captions.matches(':focus-within,:has(a:hover)')
    if(!run && waiting?.auto)waiting=null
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
    const job=waiting={to:waiting && !waiting.auto?waiting.to:slide,auto:automatic}
    // Keep the displayed frame, caption and links together until a replacement is ready.
    for(let n=0;n<titles.length;n++){
      job.to=target??(job.to+delta+titles.length)%titles.length
      if(job.to===slide)break
      const photo=photos[job.to]
      // An immediate tap or swipe may arrive while the cover is still in flight.
      release(photo)
      const img=photo.lastElementChild
      try{await img.decode()}catch{}
      if(waiting!==job)return
      if(img.complete && img.naturalWidth)break
      if(target!=null){job.to=slide;break}
    }
    waiting=null
    if(job.to===slide)return schedule()
    slide=job.to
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
  // Keep the text below the image still while the visitor reads it.
  watch(hero,.9,shown=>{
    visible=shown
    // Let a visitor scroll straight to the cards on a slow connection.
    if(!shown)release(one('.showcase'))
    schedule()
  })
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
  const stories=all('.series').map(section=>{
    const cues=all('.chapter',section)
    const frames=cues.map(c=>c.firstElementChild)
    const nav=section.querySelector('.chapter-nav')
    const reel=document.createElement('div')
    reel.className='reel'
    function setup(){
      section.classList.toggle('linked',motion.matches)
      if(motion.matches){
        section.prepend(reel)
        // Keep the pagination on the same sticky stage as the text and images.
        reel.append(...frames,nav)
        frames.forEach((frame,i)=>{
          frame.inert=i>0
          frame.hidden=i>1
          frame.style.setProperty('--crop',i?'100%':'0%')
        })
      }else{
        frames.forEach((frame,i)=>{
          cues[i].append(frame)
          frame.inert=false
          frame.hidden=false
          frame.removeAttribute('style')
        })
        section.append(nav)
        reel.remove()
      }
    }
    function draw(top,settled){
      const rect=section.getBoundingClientRect()
      if(rect.top>innerHeight || rect.bottom<0)return
      if(!motion.matches)return rect.top<innerHeight*.5?cues.find(c=>c.getBoundingClientRect().bottom>innerHeight*.5)?.id:null
      const x=Math.max(0,Math.min(frames.length-1,(top-rect.top)/cues[0].getBoundingClientRect().height))
      const from=Math.floor(x)
      const t=Math.max(0,Math.min(1,(x-from-.12)/.76))
      const mix=settled?Math.round(t):t*t*(3-2*t)
      const current=Math.round(x)
      frames.forEach((frame,i)=>{
        const skip=i<from||i>from+1
        if(frame.hidden!==skip)frame.hidden=skip
        if(frame.inert!==(i!==current))frame.inert=i!==current
        if(skip)return
        frame.style.setProperty('--crop',i===from?'0%':(1-mix)*100+'%')
        frame.style.setProperty('--drift',(i-x)*-4.8+'%')
      })
      return rect.top<innerHeight*.5 && rect.bottom>innerHeight*.5?cues[current].id:null
    }
    return {setup,draw}
  })
  let pending,active,timer,lastProgress
  // Settle the two images, never the scroll position. Even short wheel steps accumulate.
  function sync(settled=true){
    pending=false
    header.classList.toggle('scrolled',scrollY>36)
    const progress=motion.matches?Math.min(1,Math.max(0,scrollY/hero.offsetHeight)):0
    if(progress!==lastProgress){
      hero.style.setProperty('--passed',progress)
      lastProgress=progress
    }
    const top=header.offsetHeight
    const here=stories.map(scene=>scene.draw(top,settled)).find(Boolean)
    if(here===active)return
    active=here
    for(const a of links){
      if(a.hash==='#'+here)a.setAttribute('aria-current','location')
      else a.removeAttribute('aria-current')
    }
  }
  function setup(){
    stories.forEach(scene=>scene.setup())
    sync()
  }
  function request(){
    if(!pending)pending=requestAnimationFrame(()=>sync(false))
    clearTimeout(timer)
    timer=setTimeout(sync,165)
  }
  setup()
  listen(motion,'change',setup)
  for(const name of ['scroll','resize','pageshow'])listen(window,name,request,{passive:true})
})()
