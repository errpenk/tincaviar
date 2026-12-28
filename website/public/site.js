(() => {
  const one=selector=>document.querySelector(selector)
  const all=selector=>Array.from(document.querySelectorAll(selector))

  // The same pages also work when opened from an extracted, offline copy.
  for (const link of all('a[href]')) {
    if (location.protocol === 'file:' && link.protocol === 'file:' && link.pathname.endsWith('/')) {
      link.pathname += 'index.html'
    }
    if (link.closest('header') && !link.hash && link.pathname === location.pathname && link.hostname === location.hostname) {
      link.setAttribute('aria-current', 'page')
    }
  }

  // Keep the index open on desktop, with independent sections on mobile.
  const narrowFooter=matchMedia('(max-width:950px)')
  function footerLayout(){
    for(const group of all('.foot-group'))group.open=!narrowFooter.matches
  }
  narrowFooter.addEventListener('change',footerLayout)
  footerLayout()

  // WebKit can show keyboard focus on dialog autofocus targets after a tap.
  const root=document.documentElement
  addEventListener('pointerdown',()=>root.classList.add('using-pointer'),true)
  addEventListener('keydown',()=>root.classList.remove('using-pointer'),true)

  const trigger=one('[data-menu]')
  // Logged-in pages receive an opaque, site-specific account key.
  // Guest keys stay unchanged so existing local projects remain available.
  const account=window.tcAccount=JSON.parse(document.getElementById('tc-account')?.textContent||'null')
  const scope=window.tcScope=account?':'+account.scope:''
  const session='tc-session:'+one('link[rel=home]').pathname
  try{localStorage.setItem(session,scope)}catch{}
  addEventListener('storage',e=>{
    if(e.key===session && e.newValue!==scope)location.reload()
  })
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
    print()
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
  const loaded = {}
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
  const home=one('[data-home=true]')
  // Only the artwork module reads local designs. No file data goes in page URLs.
  const print=()=>window.artworkReady??=asset('artwork.js')
  if(document.body.hasAttribute('data-print'))print()
  function stored(){try{if(localStorage['tc-print'+scope])print()}catch{}}
  stored()
  addEventListener('pageshow',stored)
  addEventListener('storage',e=>{if(e.key==='tc-print'+scope)print()})
  const sections=all(home?'#designer,#compare,#assembly,#network,#dining,#faq':'#delivery.network,#anatomy')
  let workshopStyles
  const near=el=>{
    if(el.id==='anatomy')return asset('packing.js')
    if(el.id==='compare')asset('compare.js')
    if(el.id==='dining')asset('dining.js')
    if(el.id==='network'||el.id==='delivery')asset('network.js')
    // Both panels precede the first sticky chapter. Settle their height together,
    // even on browsers without scroll anchoring. The comparison script waits.
    if(home && (el.id==='designer'||el.id==='compare')){
      return workshopStyles??=Promise.all(['options','compare'].map(name=>asset('styles/'+name+'.css',true)))
    }
    if(home)return asset('styles/'+el.id+'.css',true)
  }
  const lazy=window.IntersectionObserver&&new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting)load(entry.target)
  },{rootMargin:'1100px'})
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
    const target=one(':target')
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
  document.addEventListener('click',async e=>{
    const button=e.target.closest('[data-quote],.search-trigger')
    if(!button) return
    const name=button.matches('[data-quote]')?'quote':'search'
    if(loaded[name]===true) return
    e.preventDefault()
    e.stopImmediatePropagation()
    // A project restore can already be loading the drawer. Other controls
    // must share that load and still receive their own first tap.
    if(button.hasAttribute('aria-busy'))return
    print()
    button.setAttribute('aria-busy','true')
    try{
      await (loaded[name]??=Promise.all([asset(name+'.css',true),asset(name+'.js')]))
      loaded[name]=true
      button.click()
    } catch {
      location.href=new URL('contact/',one('link[rel=home]').href)
    } finally {
      button.removeAttribute('aria-busy')
    }
  },true)

  if(one('.banner,.feature:not(.portrait) .feature-media'))asset('parallax.js').catch(()=>{})
  const countKey='tc-count'+scope
  const badge=document.getElementById('bag-count')
  if(account)badge.textContent=account.count||''
  else try{badge.textContent=localStorage.getItem(countKey)||''}catch{}
  addEventListener('pageshow',e=>{
    if(history.state?.tcSearch)one('.search-trigger').click()
    if(!e.persisted)return
    try{
      if(localStorage.getItem(session)!==scope)return location.reload()
      badge.textContent=localStorage.getItem(countKey)||''
    }catch{}
  })
  addEventListener('storage',e=>{if(e.key===countKey)badge.textContent=e.newValue||''})
})()
