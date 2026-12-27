// A sticky stage per range. Keep the anchors in the flow for links and native scrolling.
(()=>{
  // Near-square windows use the regular image and text layout so a full-height
  // panel cannot crop the sides of the square product photographs.
  const motion=matchMedia('(prefers-reduced-motion:no-preference) and (min-height:560px) and ((max-aspect-ratio:4/5) or (min-aspect-ratio:5/4))')
  const header=document.querySelector('.header')
  const links=[...document.querySelectorAll('.chapter-nav a')]
  const hero=document.querySelector('.campaign')
  const photos=hero.querySelector('.campaign-photos').children
  const captions=hero.querySelector('.campaign-titles')
  const titles=captions.children
  const arrows=hero.querySelectorAll('.campaign-arrows button')
  const play=hero.querySelector('.play-toggle')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  rotateGuides()
  function rotateGuides(){
    const issue=document.querySelector('#newsletter .issue')
    if(!issue)return
    const links=issue.querySelectorAll('a')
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
    new IntersectionObserver(([entry])=>{
      visible=entry.intersectionRatio>=.5
      schedule()
    },{threshold:.5}).observe(issue)
    issue.addEventListener('pointerenter',()=>{hovered=true;schedule()})
    issue.addEventListener('pointerleave',()=>{hovered=false;schedule()})
    issue.addEventListener('focusin',()=>clearTimeout(timer))
    issue.addEventListener('focusout',schedule)
    document.addEventListener('visibilitychange',schedule)
    reduced.addEventListener('change',schedule)
  }

  let slide=0,waiting=null,start,visible=false,paused=false,auto
  function schedule(){
    clearTimeout(auto)
    const run=visible && !paused && !document.hidden && !start &&
      !document.querySelector('dialog[open]') && !captions.matches(':focus-within,:has(a:hover)')
    if(!run && waiting?.automatic)waiting=null
    captions.setAttribute('aria-live',run?'off':'polite')
    if(run && !waiting)auto=setTimeout(()=>step(1,true),4200)
  }
  function playback(stop){
    paused=stop
    play.hidden=false
    play.classList.toggle('paused',paused)
    play.setAttribute('aria-label',paused?'Avvia la presentazione':'Metti in pausa la presentazione')
    schedule()
  }
  async function step(delta,automatic=false){
    clearTimeout(auto)
    const job=waiting={index:waiting && !waiting.automatic?waiting.index:slide,automatic}
    // Keep the displayed frame, caption and links together until a replacement is ready.
    for(let n=0;n<titles.length;n++){
      job.index=(job.index+delta+titles.length)%titles.length
      if(job.index===slide)break
      const photo=photos[job.index]
      const img=photo.querySelector('img')||photo
      try{await img.decode()}catch{}
      if(waiting!==job)return
      if(img.complete && img.naturalWidth)break
    }
    waiting=null
    if(job.index===slide)return schedule()
    slide=job.index
    for(let i=0;i<titles.length;i++){
      titles[i].inert=i!==slide
      photos[i].setAttribute('aria-hidden',i!==slide)
    }
    hero.querySelector('.campaign-count span').textContent='0'+(slide+1)
    hero.style.setProperty('--slide',slide*100+'%')
    schedule()
  }
  playback(reduced.matches || navigator.connection?.saveData)
  play.onclick=()=>playback(!paused)
  reduced.addEventListener('change',()=>playback(reduced.matches))
  document.addEventListener('visibilitychange',schedule)
  new IntersectionObserver(([entry])=>{
    visible=entry.intersectionRatio>=.38
    schedule()
  },{threshold:.38}).observe(hero)
  new MutationObserver(schedule).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']})
  for(const name of ['focusin','focusout','pointerover','pointerout'])captions.addEventListener(name,()=>queueMicrotask(schedule))
  arrows[0].onclick=()=>step(-1)
  arrows[1].onclick=()=>step(1)
  hero.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return
    e.preventDefault()
    const direction=e.key==='ArrowRight'?1:-1
    step(direction)
    arrows[direction>0?1:0].focus({preventScroll:true})
  })
  hero.addEventListener('touchstart',e=>{
    start=e.touches.length===1 && e.touches[0]
    schedule()
  },{passive:true})
  hero.addEventListener('touchcancel',()=>{start=null;schedule()})
  hero.addEventListener('touchend',e=>{
    if(!start)return
    const end=e.changedTouches[0],x=end.clientX-start.clientX
    if(Math.abs(x)>Math.max(45,1.4*Math.abs(end.clientY-start.clientY)))step(x<0?1:-1)
    start=null
    schedule()
  })
  const stories=[...document.querySelectorAll('.series')].map(section=>{
    const cues=[...section.querySelectorAll('.chapter')]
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
  motion.addEventListener('change',setup)
  addEventListener('scroll',request,{passive:true})
  addEventListener('resize',request)
  addEventListener('pageshow',request)
})()
