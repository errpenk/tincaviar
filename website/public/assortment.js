(()=>{
  const bar=document.querySelector('.range-bar')
  if(bar){
    const grid=bar.nextElementSibling
    const density=bar.querySelector('.density')
    const navigation=performance.getEntriesByType('navigation')[0]?.type
    const saved=navigation!=='reload' && history.state?.tcListing
    if(saved && density){
      for(const radio of density.elements)radio.checked=radio.value===saved.density
    }

    // Keep this visit's position on the history entry, not on the product or
    // a separate tab. Use layout coordinates to ignore the tile animation.
    grid.addEventListener('click',event=>{
      const link=event.target.closest('a')
      if(!link || event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)return
      const tcListing={href:link.href,top:link.closest('article').offsetTop-scrollY,
        density:density?.querySelector(':checked')?.value,filter:bar.querySelector('[data-filter][aria-current]')?.hash}
      history.replaceState({...history.state,tcListing},'')
    })
    addEventListener('pageshow',event=>{
      // Do not reuse a previous product's position on the next visit via search.
      if(history.state?.tcListing){
        const {tcListing,...rest}=history.state
        history.replaceState(rest,'')
      }
      if(event.persisted)return
      if(saved){
        const link=[...grid.querySelectorAll('article:not([hidden]) a')].find(a=>a.href===saved.href)
        if(link)requestAnimationFrame(()=>{
          const top=link.closest('article').offsetTop-saved.top
          window.scrollTo({top,behavior:'instant'})
        })
      }else if(navigation==='reload' && (!location.hash || location.hash==='#all' || document.querySelector('[data-series]:target'))){
        requestAnimationFrame(()=>window.scrollTo({top:0,behavior:'instant'}))
      }
    })

    // CSS reflows the grid as soon as the radio is checked, before "change".
    // Remember the first visible product while the previous layout still exists.
    if(density){
      let tile,top
      function anchor(){
        const edge=bar.getBoundingClientRect().bottom
        tile=[...grid.querySelectorAll('article:not([hidden])')].find(card=>card.getBoundingClientRect().bottom>edge)
        if(tile)top=tile.offsetTop-scrollY
      }
      density.addEventListener('pointerdown',anchor)
      density.addEventListener('keydown',anchor)
      density.addEventListener('change',()=>{
        if(!tile)return
        const limit=bar.getBoundingClientRect().bottom-tile.offsetHeight/2
        window.scrollTo({top:tile.offsetTop-Math.max(top,limit),behavior:'instant'})
        tile=null
      })
    }
  }
  // The equipment categories are separate pages. Center the active link
  // inside the rail without scrolling its sticky parent into view.
  const active=document.querySelector('.equipment .range-bar [aria-current]')
  if(active){
    const listing=active.closest('.assortment')
    listing.dataset.visible=listing.querySelectorAll('.tile-grid article').length
    const rail=active.parentElement
    rail.scrollLeft=active.offsetLeft-(rail.clientWidth-active.offsetWidth)/2
  }

  // The initial sources match the two-column layout. Recheck the rendered
  // slot for a single result, large cards, or the recommendations rail.
  const phone=matchMedia('(max-width:810px)')
  function fitCover(image){
    if(!phone.matches)return
    const width=image.getBoundingClientRect().width
    if(!width)return
    const sources=Array.from(image.parentElement.querySelectorAll('source[data-width]'))
    const selected=sources.find(s=>Number(s.dataset.width)>=width*devicePixelRatio)
    for(const source of sources){
      const media=source===selected?phone.media:'not all'
      if(source.media!==media)source.media=media
    }
  }
  const slots=new ResizeObserver(entries=>{
    for(const entry of entries)fitCover(entry.target)
  })
  for(const image of document.querySelectorAll('.card-photo img:not([data-cover])'))slots.observe(image)

  // Keep the first row in the HTML. Load later rows and recommendations near the viewport.
  const reveal=image=>{
    if(!image.dataset.cover)return
    if(image.parentElement.classList.contains('card-photo')){
      fitCover(image)
      slots.observe(image)
    }
    image.src=image.dataset.cover
    image.removeAttribute('data-cover')
  }
  const covers=window.IntersectionObserver && new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting){
      covers.unobserve(entry.target)
      reveal(entry.target)
    }
  },{rootMargin:phone.matches?'80px':'360px'})
  for(const image of document.querySelectorAll('img[data-cover]')){
    if(covers)covers.observe(image)
    else reveal(image)
  }
  // After filtering, previously hidden tiles can become the first row.
  // Start those images now, without waiting for a second visibility pass.
  document.getElementById('range')?.addEventListener('serieschange',event=>{
    const cards=event.currentTarget.querySelectorAll('.tile-grid article:not([hidden])')
    for(const card of Array.from(cards).slice(0,4)){
      const image=card.querySelector('.still img')
      if(!image)continue
      covers?.unobserve(image)
      image.loading='eager'
      reveal(image)
    }
  })
  // Load one alternate on demand. Touch swipes keep the original detail still.
  const hover=matchMedia('(hover:hover) and (pointer:fine)')
  const reduced=matchMedia('(prefers-reduced-motion:reduce)')
  // Preserve the original URL suffix so the print layer can match the
  // correct artwork. The first strip is attached to the existing image.
  const partURL=(src,n)=>src.replace(/\/images\/studio\/[\w-]+-hover\.webp$/,path=>'/turn/'+n+path)
  function fetchStrip(src,part){
    const photo=new Image()
    photo.fetchPriority='low'
    photo.src=partURL(src,part)
    return photo
  }
  function turnSheet(image,src,first,started,ahead,failed,switched){
    const {naturalWidth:w,naturalHeight:h}=image
    let split=first!==null
    let columns=split?(first===0?3:4):w===24*h?24:6
    let sheet=image
    const size=w/columns
    if(!Number.isInteger(size)||(split?size!==h:size*24!==h*columns))return
    const canvas=document.createElement('canvas')
    canvas.className='turn-frame'
    canvas.setAttribute('aria-hidden','true')
    canvas.width=canvas.height=size
    canvas.hidden=true
    const ctx=canvas.getContext('2d')
    if(!ctx)return
    image.after(canvas)
    const strips=[]
    if(split)strips[first]=image
    const queue=ahead?[ahead]:[]
    const interval=650/23,slowest=50
    let position=0,target=0,index=0,last,tick,loading,disposed=false
    let pace=interval,ready=first!==0
    // A slow connection can spend almost the whole turn downloading the
    // last two strips. Observe their bytes without requesting them twice.
    const transfers=new Map()
    const local=/^https?:/.test(src)&&new URL(src).origin===location.origin
    function requestStrip(part){
      if(part<4||ready||!local)return fetchStrip(src,part)
      const photo=new Image()
      const request=new XMLHttpRequest()
      const transfer={request,part,remaining:Infinity}
      const samples=[]
      request.open('GET',partURL(src,part))
      request.responseType='blob'
      request.onprogress=event=>{
        if(!event.lengthComputable||disposed||ready)return
        const now=performance.now()
        samples.push({now,bytes:event.loaded})
        while(samples.length>2&&now-samples[1].now>300)samples.shift()
        const elapsed=now-samples[0].now
        if(elapsed<150)return
        const speed=(event.loaded-samples[0].bytes)/elapsed
        if(speed<=0)return
        transfer.remaining=(event.total-event.loaded)/speed
        transfer.at=now
        checkBuffer(now)
      }
      transfer.file=new Promise(resolve=>{
        request.onloadend=()=>resolve(request.status===200&&request.response)
      })
      try{
        request.send()
      }catch{
        return fetchStrip(src,part)
      }
      transfers.set(photo,transfer)
      return photo
    }
    function checkBuffer(now){
      if(!target||strips.length<4||transfers.size!==2)return
      // Frames 16 and 20 have separate deadlines. Ignore stale samples
      // and reserve time for decoding even at the full playback rate.
      for(const strip of transfers.values()){
        if(strip.part<strips.length)continue
        if(!strip.at||now-strip.at>140)return
        if(strip.remaining+110>(strip.part*4-1)*interval)return
      }
      ready=true
      pace=interval
      schedule()
    }
    async function decode(photo){
      const transfer=transfers.get(photo)
      if(!transfer)return photo.decode()
      const file=await transfer.file
      if(!file||disposed)throw Error('Missing turn strip')
      const url=URL.createObjectURL(file)
      try{
        photo.src=url
        await photo.decode()
      }finally{
        URL.revokeObjectURL(url)
      }
    }
    function draw(){
      canvas.hidden=index===0
      if(canvas.hidden)return
      const part=Math.floor(index/4)
      const source=split?strips[part]:sheet
      const x=split?(part===0?index-1:index%4)*size:index%columns*size
      const y=split?0:Math.floor(index/columns)*size
      if(image.printTurn){
        // Use the global frame number for the artwork and local coordinates
        // inside this strip to sample the paper behind a printed label.
        ctx.clearRect(0,0,size,size)
        image.printTurn(canvas,index,x,y,source)
        ctx.globalCompositeOperation='destination-over'
      }
      ctx.drawImage(source,x,y,size,size,0,0,size,size)
      ctx.globalCompositeOperation='source-over'
    }
    image.refreshTurn=draw
    function schedule(){
      if(!ready||tick||position===target)return
      last=performance.now()
      if(target&&position===0&&!reduced.matches){
        // The cover has been visible during buffering. Enter frame one
        // at its leading edge and give it a full interval on screen.
        position=0.5
        index=1
        draw()
      }
      tick=requestAnimationFrame(step)
    }
    // A missing strip after playback started must not restart the turn.
    // Keep the visible frame and resume from the same position.
    async function recover(){
      if(!index)return failed()
      const full=loading=new Image()
      full.src=src
      try{
        await full.decode()
      }catch{
        if(!disposed)failed(false)
        return
      }
      if(disposed)return
      if(full.naturalWidth!==6*size||full.naturalHeight!==4*size)return failed(false)
      sheet=full
      columns=6
      split=false
      strips.length=0
      loading=null
      schedule()
    }
    // If playback is still waiting after eleven frames, stagger the
    // last two requests. Give frame 16 a head start over frame 20.
    // Already playing turns keep the original parallel downloads.
    async function next(){
      if(!split||!target||loading||strips.length>=6)return
      const part=strips.length
      const end=part<3||(part===3&&!ready)?part+2:6
      while(part+queue.length<end)queue.push(requestStrip(part+queue.length))
      const photo=loading=queue.shift()
      try{
        await decode(photo)
      }catch{
        if(!disposed)recover()
        return
      }
      if(disposed)return
      if(photo.naturalWidth!==4*size||photo.naturalHeight!==size)return recover()
      if(!ready){
        // Start with at least seven frames. On a slow connection buffer
        // until the remaining transfer should fit in the 22 intervals
        // from frame 1 to 23. Aim to finish downloading around the midpoint.
        const frames=part*4+3
        const remaining=(performance.now()-started)*(23-frames)/frames
        // With the final strip in flight, prefer its actual progress.
        // If progress is unavailable, wait for the full decode.
        const tracked=transfers.size>0
        // After cancelling a neighbouring download the previous bandwidth
        // estimate is stale. Use the new strip samples at full speed.
        const useProgress=tracked&&(part===4||(part===3&&switched))
        const budget=part===3&&tracked?20:22
        ready=!useProgress&&remaining<=budget*slowest
        pace=Math.min(slowest,Math.max(interval,remaining/12))
      }
      loading=null
      strips.push(photo)
      schedule()
      next()
    }
    function step(now){
      tick=0
      const delta=target-position
      // Pace a short buffer to the connection. Never skip a rendered frame,
      // and sleep instead of spinning requestAnimationFrame while waiting.
      const buffered=split?strips.length*4-1:23
      const duration=delta>0?pace:interval
      const amount=Math.min(1,Math.abs(delta),Math.max(0,now-last)/duration)
      const to=reduced.matches?target:position+Math.sign(delta)*amount
      if(Math.round(to)>buffered)return
      position=to
      last=now
      if(index!==Math.round(position)){
        // Ease back to full speed over the next few frames.
        if(buffered===23)pace=Math.max(interval,pace-4)
        index=Math.round(position)
        draw()
      }
      if(position!==target)tick=requestAnimationFrame(step)
    }
    return {
      get buffering(){return !ready},
      play(active){
        target=active?23:0
        schedule()
        next()
      },
      dispose(){
        disposed=true
        for(const transfer of transfers.values())transfer.request.abort()
        transfers.clear()
        for(const photo of queue)photo.removeAttribute('src')
        loading?.removeAttribute('src')
        cancelAnimationFrame(tick)
        delete image.refreshTurn
        canvas.remove()
        canvas.width=0
      }
    }
  }
  // Keep the buffer for a brief return to the same card. If the user
  // chooses another, don't spend its bandwidth on a turn that never began.
  let abandoned
  for(const image of document.querySelectorAll('.tile-grid [data-src]')){
    const link=image.closest('a')
    const frame=image.parentElement
    let release,turn,pending,lookahead,preloadTimer
    function reset(){
      if(abandoned===reset)abandoned=null
      clearTimeout(release)
      clearTimeout(preloadTimer)
      lookahead?.removeAttribute('src')
      lookahead=null
      pending=null
      turn?.dispose()
      turn=null
      frame.classList.remove('loaded','sheet')
      image.removeAttribute('src')
    }
    function load(whole=false){
      const switched=hover.matches&&!!abandoned&&abandoned!==reset
      if(hover.matches&&abandoned){
        if(switched)abandoned()
        abandoned=null
      }
      clearTimeout(release)
      if(image.hasAttribute('src'))return turn?.play(true)
      const src=hover.matches?image.dataset.hoverSrc:image.dataset.src
      const rotate=hover.matches&&src!==image.dataset.src
      const url=new URL(src,document.baseURI).href
      const part=reduced.matches?5:0
      const first=rotate&&!whole&&partURL(url,part)!==url?part:null
      const start=performance.now()
      image.src=first===null?src:partURL(url,first)
      // Skip speculative work for an incidental pass over a card. On
      // slower connections overlap the first two requests after a dwell.
      if(first===0)preloadTimer=setTimeout(()=>{lookahead=fetchStrip(url,1)},60)
      // Use the complete sheet for a missing strip or an older catalogue.
      function fallback(retry=true){
        reset()
        if(retry&&first!==null&&hover.matches&&link.matches(':hover,:focus-visible'))load(true)
      }
      const request=pending=image.decode()
      request.then(()=>{
        if(request!==pending)return
        clearTimeout(preloadTimer)
        pending=null
        if(rotate){
          turn=turnSheet(image,url,first,start,lookahead,fallback,switched)
          if(!turn)return fallback()
          lookahead=null
          frame.classList.add('sheet')
          turn.play(link.matches(':hover,:focus-visible'))
        }
        frame.classList.add('loaded')
      },()=>{
        if(request===pending)fallback()
      })
    }
    // Let the turn reverse, then release the decoded frames of idle cards.
    function leave(){
      clearTimeout(release)
      const active=link.matches(':hover,:focus-visible')
      // Avoid retaining several full sheets when the pointer crosses cards
      // before their first frames arrive.
      if(hover.matches&&pending&&!active)return reset()
      turn?.play(active)
      if(!active&&turn?.buffering)abandoned=reset
      if(hover.matches)release=setTimeout(()=>{
        if(!link.matches(':hover,:focus-visible'))reset()
      },2000)
    }
    // A cached page can keep the hover frame after its image request was cancelled.
    // Keep touch galleries at their current swipe position.
    addEventListener('pagehide',()=>{if(hover.matches)reset()})
    hover.addEventListener('change',reset)
    reduced.addEventListener('change',()=>{
      if(!hover.matches)return
      reset()
      if(link.matches(':hover,:focus-visible'))load()
    })
    link.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')load()})
    link.addEventListener('pointerleave',leave)
    link.addEventListener('focus',()=>{if(link.matches(':focus-visible'))load()})
    link.addEventListener('blur',leave)
    if(frame.classList.contains('swipe')){
      // Vertical page scrolling should not fetch a second product photo.
      frame.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')load()})
      frame.addEventListener('scroll',()=>{
        load()
        frame.classList.toggle('detail',frame.scrollLeft>frame.clientWidth/2)
      },{passive:true})
    }
  }

  // The custom page loads its sample via the designer, other pages via assembly.
  const viewer=document.querySelector('.live .model-view')
  if(viewer){
    const live=viewer.closest('.live')
    const heading=live.querySelector('h2'),instructions=live.querySelector('[data-instructions]')
    const title=heading.textContent,help=instructions.textContent
    const links=document.querySelectorAll('a[href="#'+viewer.id+'"]')
    function still(){
      for(const link of links)link.hidden=true
      heading.textContent=viewer.querySelector('.model-still').alt
      instructions.textContent='Anteprima 3D non disponibile. Puoi consultare le immagini nella galleria.'
    }
    viewer.addEventListener('unavailable',still)
    viewer.addEventListener('available',()=>{
      for(const link of links)link.hidden=false
      heading.textContent=title
      instructions.textContent=help
    })
    if(viewer.id==='sample-view'){
      if(!window.WebGL2RenderingContext || !window.IntersectionObserver)still()
      else document.querySelector('#designer #showroom').addEventListener('unavailable',still)
    }
  }

  // Keep the static contact drafts usable offline. Only include public option
  // labels from the current product, never artwork or customer information.
  const contacts=[...document.querySelectorAll('.render-contact a')].map(link=>[link,link.href])
  if(contacts.length && document.querySelector('.format input,[data-finish],[data-design-option]')){
    function selection(){
      const options=document.querySelectorAll('.format input:checked,[data-finish][aria-pressed=true],[data-design-option][aria-pressed=true]')
      const labels=Array.from(options,option=>option.title || option.textContent.trim() || option.value)
      const extra=labels.length?encodeURIComponent('\r\nOpzioni visualizzate · '+labels.join(' · ')):''
      for(const [link,base] of contacts)link.href=base+extra
    }
    document.querySelector('#showroom')?.addEventListener('design',selection)
    document.querySelector('.finishes')?.addEventListener('click',selection)
    document.querySelector('.size-picker')?.addEventListener('change',selection)
    window.addEventListener('pageshow',selection)
    selection()
  }

  const rail=document.getElementById('related-products')
  if(!rail)return
  const tools=rail.nextElementSibling
  const [back,next]=tools.querySelectorAll('[data-slide]')
  const marker=tools.querySelector('i')
  function sync(){
    const total=rail.scrollWidth
    const width=rail.clientWidth
    back.disabled=rail.scrollLeft<1
    next.disabled=rail.scrollLeft>=total-width-1
    marker.style.width=width/total*100+'%'
    marker.style.transform='translateX('+rail.scrollLeft/width*100+'%)'
  }
  function advance(step){
    const stride=rail.children[1].offsetLeft-rail.children[0].offsetLeft
    rail.scrollBy({left:step*stride})
  }
  for(const button of [back,next])button.onclick=()=>advance(Number(button.dataset.slide))
  rail.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return
    e.preventDefault()
    const card=e.target.closest('article')
    const sibling=e.key==='ArrowRight'?card?.nextElementSibling:card?.previousElementSibling
    if(sibling)sibling.querySelector('a').focus()
    else if(!card)advance(e.key==='ArrowRight'?1:-1)
  })
  rail.addEventListener('scroll',sync,{passive:true})
  new ResizeObserver(sync).observe(rail)
  sync()
})()
