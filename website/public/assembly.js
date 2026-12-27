(() => {
  const section = document.querySelector('#showroom')
  if(!section)return
  const src = new URL('packing.js',document.currentScript.src).href
  const stills={gift:'gift-preview',custom:'tincaviar',empty:'campaign/shell'}
  const supported = window.WebGL2RenderingContext && window.IntersectionObserver
  const fallback=()=>{
    section.classList.remove('travel','ready')
  }
  section.addEventListener('unavailable',fallback)
  function reveal(){
    const top=document.querySelector('.header').offsetHeight
    if(section.offsetHeight+top<innerHeight && section.getBoundingClientRect().top<top)
      section.scrollIntoView({block:'start'})
  }
  section.querySelector('.model-tools')?.addEventListener('click',reveal)
  function show(model){
    if(section.dataset.model!==model && !colours.length)reveal()
    section.dataset.model=model
    section.dispatchEvent(new Event('design'))
  }
  const options = document.querySelectorAll('[data-choice]')
  for(const a of options){
    a.setAttribute('role','button')
    a.setAttribute('aria-pressed',a.dataset.choice===section.dataset.model)
    a.addEventListener('keydown',e=>{ if(e.key===' '){e.preventDefault();a.click()} })
    a.addEventListener('click',e=>{
      if(e.metaKey||e.ctrlKey||e.shiftKey)return
      e.preventDefault()
      const photo=section.querySelector('img')
      photo.src=new URL('images/'+stills[a.dataset.choice]+'.webp',src).href
      photo.alt=a.innerText
      const link=document.querySelector('[data-detail]')
      link.href=a.href
      link.textContent={custom:'Personalizza la lattina',empty:'Scopri le lattine vuote',gift:'Scopri i cofanetti'}[a.dataset.choice]
      options.forEach(b=>b.setAttribute('aria-pressed',a===b))
      show(a.dataset.choice)
    })
  }
  const colours=document.querySelectorAll('[data-finish]')
  for(const button of colours){
    button.addEventListener('click',()=>{
      colours.forEach(el=>el.setAttribute('aria-pressed',el===button))
      show(button.dataset.finish)
      for(const q of document.querySelectorAll('[data-quote="vacuum-caviar-tins"]')){
        q.dataset.initial??=q.dataset.notes||''
        q.dataset.notes=('Potreste confermarmi la disponibilità delle lattine sottovuoto color '+button.textContent.trim().toLowerCase()+'? '+q.dataset.initial).trim()
      }
    })
  }
  colours.forEach(button=>{if(button.getAttribute('aria-pressed')==='true')button.click()})
  if(!supported)return
  function load(){
    const script = document.createElement('script')
    script.src=src
    script.onerror=fallback
    document.head.append(script)
  }
  const watcher = new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting)return
    watcher.disconnect()
    load()
  },{rootMargin:'220px'})
  watcher.observe(section)
})()
