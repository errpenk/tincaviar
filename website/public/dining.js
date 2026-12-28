(()=>{
  const list=document.querySelector('.dining-list')
  if(!list)return
  const controls=list.nextElementSibling
  const [prev,play,next]=controls.querySelectorAll('button')
  const track=controls.querySelector('.dining-track')
  const cards=[...list.children]
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let stride,columns,timer,settle,drag,deadline,lead=cards[0]
  let paused=reduced.matches,visible=false,hover=false,touch=false,preventClick=false
  // The interval is measured from the start of one turn to the next.
  // Any pause or manual input gives the reader a fresh two seconds.
  const interval=2000
  function schedule(){
    clearTimeout(timer)
    if(!stride || !visible || paused || hover || touch || drag || document.hidden ||
      list.matches(':focus-within') || document.querySelector('dialog[open]')){
      deadline=null
      return
    }
    if(settle)return
    const now=performance.now()
    if(!deadline || deadline<=now)deadline=now+interval
    timer=setTimeout(()=>{
      deadline=performance.now()+interval
      turn(1,true)
    },deadline-now)
  }
  function playback(stop){
    paused=stop
    play.classList.toggle('paused',paused)
    play.setAttribute('aria-label',paused?'Avvia scorrimento articoli':'Pausa scorrimento articoli')
    schedule()
  }

  // Keep the original links and recycle only offscreen cards at each edge.
  // Counter-scroll by the same distance in the same frame so the loop is seamless.
  function position(){
    return Math.max(0,Math.min(cards.length-columns,Math.round(list.scrollLeft/stride)))
  }
  function align(first,offset=0){
    const shift=first===0 || first>=cards.length-columns-1
    if(shift){
      if(first===0)list.prepend(list.lastElementChild)
      else for(let i=1;i<first;i++)list.append(list.firstElementChild)
      first=1
      list.scrollTo({left:stride+offset,behavior:'instant'})
    }
    lead=list.children[first]
    track.style.setProperty('--distance',cards.indexOf(lead)*100+'%')
    for(const [i,card] of [...list.children].entries()){
      card.tabIndex=i>=first && i<first+columns?0:-1
    }
    return first*stride+offset
  }
  function resize(){
    const style=getComputedStyle(list)
    columns=Number(style.getPropertyValue('--columns'))
    if(!columns)return // On the homepage the stylesheet is loaded on demand.
    deadline=null
    stride=lead.getBoundingClientRect().width+parseFloat(style.columnGap)
    const first=[...list.children].indexOf(lead)
    list.scrollTo({left:first*stride,behavior:'instant'})
    align(first)
    controls.hidden=false
    schedule()
  }
  function turn(direction,automatic=false){
    if(!automatic)deadline=null
    if(!stride)return
    const target=(position()+direction)*stride
    manual()
    list.scrollTo({left:target})
  }
  // Give native swipes, wheel gestures and button turns time to snap into place.
  function manual(){
    clearTimeout(settle)
    settle=setTimeout(()=>{
      settle=null
      if(stride && !touch && !drag)align(position())
      schedule()
    },150)
    schedule()
  }
  list.addEventListener('scroll',()=>{
    if(settle || (touch && list.scrollLeft!==touch.left))manual()
  })
  list.addEventListener('wheel',e=>{
    if(e.deltaX || e.shiftKey){deadline=null;manual()}
  },{passive:true})
  list.addEventListener('touchstart',()=>{touch={left:list.scrollLeft};schedule()},{passive:true})
  for(const name of ['touchend','touchcancel'])list.addEventListener(name,()=>{
    const swiped=touch && touch.left!==list.scrollLeft
    touch=false
    if(swiped)manual()
    else schedule()
  })
  list.addEventListener('focusin',schedule)
  list.addEventListener('focusout',()=>queueMicrotask(schedule))
  list.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return
    const direction=e.key==='ArrowRight'?1:-1
    const i=cards.indexOf(e.target)
    if(i<0)return
    e.preventDefault()
    cards[(i+direction+cards.length)%cards.length].focus({preventScroll:true})
    // Keep focus visible even when the arrow key is held down.
    list.scrollTo({left:(position()+direction)*stride,behavior:'instant'})
    align(position())
  })

  // Keep touch and trackpad gestures native. Capture only horizontal mouse drags.
  list.addEventListener('pointerenter',e=>{
    if(e.pointerType==='mouse'){hover=true;schedule()}
  })
  list.addEventListener('pointerdown',e=>{
    preventClick=false
    if(e.pointerType!=='mouse'||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
    e.preventDefault()
    drag={id:e.pointerId,x:e.clientX,left:list.scrollLeft}
    schedule()
  })
  list.addEventListener('pointermove',e=>{
    if(e.pointerType==='mouse' && !hover){
      hover=true
      schedule()
    }
    if(!drag||drag.id!==e.pointerId||!(e.buttons&1))return
    const dx=drag.x-e.clientX
    if(!drag.moved){
      if(Math.abs(dx)<6)return
      drag.moved=true
      preventClick=true
      list.setPointerCapture(e.pointerId)
      list.classList.add('dragging')
    }
    list.scrollLeft=drag.left+dx
  })
  function release(){
    if(drag?.moved){
      const dx=list.scrollLeft-drag.left
      const advance=Math.abs(dx)>Math.min(58,stride*.18)?Math.sign(dx):0
      const target=Math.round(list.scrollLeft/stride+advance*.38)*stride
      manual()
      list.classList.remove('dragging')
      list.scrollTo({left:target})
    }
    drag=null
    schedule()
  }
  for(const name of ['pointerup','pointercancel','lostpointercapture'])list.addEventListener(name,release)
  list.addEventListener('click',e=>{if(preventClick && e.detail)e.preventDefault()},true)
  list.addEventListener('pointerleave',e=>{
    if(e.pointerType!=='mouse')return
    hover=false
    if(!drag?.moved)release()
  })
  prev.addEventListener('click',()=>turn(-1))
  next.addEventListener('click',()=>turn(1))
  play.addEventListener('click',()=>playback(!paused))
  reduced.addEventListener('change',()=>playback(reduced.matches))
  document.addEventListener('visibilitychange',schedule)
  new MutationObserver(schedule).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']})
  new IntersectionObserver(([entry])=>{
    visible=entry.intersectionRatio>=.25
    schedule()
  },{threshold:.25}).observe(list)
  track.style.setProperty('--visible',100/cards.length+'%')
  new ResizeObserver(resize).observe(list)
  playback(paused)
  resize()
})()
