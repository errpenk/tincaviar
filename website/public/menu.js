// Commit a single decoded preview, its caption and its link together.
(()=>{
  const menu=document.getElementById('menu')
  const main=menu.querySelector('.menu-main')
  const feature=menu.querySelector('.menu-feature')
  const base=document.currentScript.src
  const frame=feature.querySelector('.menu-frame')
  const title=feature.querySelector('span')
  const action=feature.querySelector('small')
  const fallback={href:feature.href,title:title.textContent,action:action.textContent}
  if(document.getElementById('dimensions')){
    const links=menu.querySelectorAll('[data-catalog="caviar-tins"] a')
    function currentSection(){
      const target=location.hash==='#dimensions'?'#dimensions':'#empty'
      for(const link of links){
        if(link.hash===target)link.setAttribute('aria-current','location')
        else link.removeAttribute('aria-current')
      }
    }
    addEventListener('hashchange',currentSection)
    currentSection()
  }
  let current,timer
  async function select(link,opening=false){
    if(!menu.open||!feature.offsetWidth||(!opening&&current===link))return
    current=link
    const src=link?link.dataset.preview:feature.dataset.defaultPreview
    const url=src&&new URL(src.replace(/^\//,''),base).href
    let photo=frame.firstElementChild
    if(opening&&photo?.src!==url)frame.replaceChildren()
    if(url&&photo?.src!==url){
      photo=new Image()
      photo.alt=''
      photo.src=url
      try{await photo.decode()}catch{photo=null}
    }
    if(!menu.open||current!==link)return
    if(!url||!photo){
      photo=document.createElement('div')
      photo.className='no-photo'
      photo.textContent='Immagine non disponibile'
    }
    feature.href=link?.href||link?.dataset.href||fallback.href
    if(feature.protocol==='file:'&&feature.pathname.endsWith('/'))feature.pathname+='index.html'
    title.textContent=link?.matches('details a:first-child')?link.closest('details').querySelector('summary').textContent:link?.textContent||fallback.title
    action.textContent=link?'Scopri di più':fallback.action
    if(photo!==frame.firstElementChild)frame.replaceChildren(photo)
  }
  function preview(e){
    clearTimeout(timer)
    const link=e.target.closest('a[data-preview],details:not([open]) summary')
    if(!link)return
    if(e.type==='focusin')return select(link)
    // Ignore entries the pointer crosses on its way down the menu.
    timer=setTimeout(()=>{if(link.matches(':hover'))select(link)},90)
  }
  menu.addEventListener('pointerover',preview)
  menu.addEventListener('focusin',preview)
  function overview(section){
    return section.querySelector('a[aria-current]')||section.querySelector('a[data-preview]')
  }
  // The same native summary opens the category and returns to the main menu.
  // Keep the title URL for the desktop preview only. Tutti is the first link.
  let scroll=0
  for(const section of menu.querySelectorAll('details')){
    const toggle=section.querySelector('summary')
    toggle.addEventListener('click',()=>{if(!section.open)scroll=main.scrollTop})
    section.addEventListener('toggle',()=>{
      if(section.open)toggle.setAttribute('aria-label','Torna al menu principale · '+toggle.textContent)
      else toggle.removeAttribute('aria-label')
      if(!menu.open)return
      main.scrollTop=section.open?0:scroll
      toggle.focus({preventScroll:true})
      select(section.open?overview(section):toggle)
    })
  }
  menu.addEventListener('cancel',e=>{
    const expanded=menu.querySelector('details[open]')
    if(expanded){
      e.preventDefault()
      expanded.open=false
    }
  })
  menu.addEventListener('close',()=>{
    const expanded=menu.querySelector('details[open]')
    if(expanded)expanded.open=false
    main.scrollTop=0
  })
  // The dialog stays in the DOM between visits. Re-evaluate the active category
  // on every open, including after a filter change or a viewport resize.
  function sync(){
    if(!menu.open||!feature.offsetWidth){clearTimeout(timer);current=undefined;return}
    if(current!==undefined)return
    const expanded=menu.querySelector('details[open]')
    const active=expanded?overview(expanded):menu.querySelector('details a[aria-current]')||menu.querySelector('nav a[aria-current]')
    select(menu.querySelector('a[data-preview]:hover,details:not([open]) summary:hover')||active,true)
  }
  new MutationObserver(sync).observe(menu,{attributes:true,attributeFilter:['open']})
  new ResizeObserver(sync).observe(feature)
  sync()
})()
