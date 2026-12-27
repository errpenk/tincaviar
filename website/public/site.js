(() => {
  const all = (selector, root=document) => Array.from(root.querySelectorAll(selector))

  // The same pages also work when opened from an extracted, offline copy.
  for (const link of all('a[href]')) {
    if (location.protocol === 'file:' && link.protocol === 'file:' && link.pathname.endsWith('/')) {
      link.pathname += 'index.html'
    }
    if (link.closest('header') && !link.hash && link.pathname === location.pathname && link.hostname === location.hostname) {
      link.setAttribute('aria-current', 'page')
    }
  }

  // WebKit can show keyboard focus on dialog autofocus targets after a tap.
  const root=document.documentElement
  addEventListener('pointerdown',()=>root.classList.add('using-pointer'),true)
  addEventListener('keydown',()=>root.classList.remove('using-pointer'),true)

  const trigger=document.querySelector('[data-menu]')
  // Keep the selected category visible in the horizontal mobile navigation.
  const category=document.querySelector('.equipment .range-bar [aria-current="page"]')
  if(category){
    const bar=category.parentElement
    bar.scrollLeft=category.offsetLeft-(bar.clientWidth-category.offsetWidth)/2
  }
  const menu=document.getElementById('menu')
  let menuStyle
  function prepareMenu(){
    return menuStyle??=asset('styles/menu.css',true).catch(()=>{menuStyle=null})
  }
  trigger.addEventListener('pointerenter',prepareMenu)
  trigger.onfocus=prepareMenu
  trigger.onclick=async()=>{
    await prepareMenu()
    if(menu.open)return
    menu.showModal()
    if(!menu.dataset.preview){
      menu.dataset.preview='loading'
      asset('menu.js').catch(()=>delete menu.dataset.preview)
    }
    trigger.setAttribute('aria-expanded','true')
  }
  menu.onclose=()=>trigger.setAttribute('aria-expanded','false')
  menu.addEventListener('click',e=>{
    if(e.target.closest('a,.menu-close')||e.clientX>menu.getBoundingClientRect().right)menu.close()
  })

  // Load each dialog once, on demand, from the same directory as this script.
  const base = document.currentScript.src
  const loaded = new Map()
  function asset(name, css) {
    return new Promise((resolve,reject)=>{
      const el = document.createElement(css?'link':'script')
      const url = new URL(name,base)
      if (css) { el.rel='stylesheet'; el.href=url.href }
      else { el.src=url.href }
      el.onload=resolve
      el.onerror=reject
      document.head.append(el)
    })
  }
  // Keep below-fold resources off the critical path. Deep links request them immediately.
  const home=document.querySelector('[data-home=true]')
  const sections=all(home?'#designer,#compare,#assembly,#network,#dining,#faq':'#delivery.network,#anatomy')
  const near=el=>{
    if(el.id==='anatomy')return asset('packing.js')
    if(el.id==='compare')asset('compare.js')
    if(el.id==='dining')asset('dining.js')
    if(el.id==='network'||el.id==='delivery')asset('network.js')
    if(home)return asset('styles/'+(el.id==='designer'?'options':el.id)+'.css',true)
  }
  const lazy=window.IntersectionObserver&&new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting)load(entry.target)
  },{rootMargin:'1550px'})
  const jobs=new Map()
  function load(el){
    if(!jobs.has(el)){
      lazy?.unobserve(el)
      jobs.set(el,near(el))
    }
    return jobs.get(el)
  }
  // For a long jump, lay out the preceding scenes before settling the anchor.
  function align(initial){
    const target=document.querySelector(':target')
    if(!target||!home)return
    const above=sections.filter(el=>el===target||el.compareDocumentPosition(target)&4)
    if(!above.length)return
    Promise.all(above.map(load)).then(()=>{
      if(target.matches(':target'))target.scrollIntoView({behavior:initial?'instant':'auto'})
    })
  }
  sections.forEach(el=>lazy?lazy.observe(el):load(el))
  const fresh=performance.getEntriesByType('navigation')[0]?.type==='navigate'
  if(fresh)align(true)
  addEventListener('pageshow',()=>{
    if(fresh)align(true)
    document.documentElement.classList.add('loaded')
  },{once:true})
  addEventListener('hashchange',()=>align(false))
  let pending = false
  document.addEventListener('click',async e=>{
    const button=e.target.closest('[data-quote],.search-trigger')
    if(!button) return
    const name=button.matches('[data-quote]')?'quote':'search'
    if(loaded.get(name)===true) return
    e.preventDefault()
    e.stopImmediatePropagation()
    if(pending) return
    pending=true
    button.setAttribute('aria-busy','true')
    try{
      await Promise.all([asset(name+'.css',true),asset(name+'.js',false)])
      loaded.set(name,true)
      button.click()
    } catch {
      location.href=new URL('contact/',base)
    } finally {
      button.removeAttribute('aria-busy')
      pending=false
    }
  },true)
})()

// Use native scroll position so anchors, trackpads and touch all follow the same path.
;(() => {
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  // Campaign stills already have their final framing in the 3D camera.
  const photos=[...document.querySelectorAll('.banner,.feature:not(.portrait) .feature-media')]
    .filter(frame=>!frame.querySelector('img[src*="/campaign/"]'))
  if(!photos.length || !window.IntersectionObserver)return
  const nearby=new Set()
  let tick=0
  function move(){
    tick=0
    if(motion.matches)return
    for(const frame of nearby){
      const img=frame.querySelector('img')
      const rect=frame.getBoundingClientRect()
      const progress=(innerHeight-rect.top)/(innerHeight+rect.height)
      const amplitude=.045
      img.style.transform='translateY('+((progress-.5)*amplitude*155)+'%) scale('+(1+amplitude*1.95)+')'
    }
  }
  function queue(){
    if(!tick && !motion.matches && nearby.size)tick=requestAnimationFrame(move)
  }
  const observer=new IntersectionObserver(changes=>{
    for(const change of changes){
      if(change.isIntersecting)nearby.add(change.target)
      else nearby.delete(change.target)
    }
    queue()
  },{rootMargin:'60px'})
  photos.forEach(photo=>observer.observe(photo))
  motion.addEventListener('change',()=>{
    for(const f of photos)f.querySelector('img').style.removeProperty('transform')
    queue()
  })
  window.addEventListener('scroll',queue,{passive:true})
  window.addEventListener('resize',queue)
})()
