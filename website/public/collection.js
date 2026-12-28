// Category URLs work from the drawer, the filter bar and the offline preview.
(()=>{
  const range=document.getElementById('range')
  const bar=range.querySelector('.range-bar')
  const rail=bar.querySelector('.range-tabs')
  const tabs=[...rail.querySelectorAll('a')]
  const tools=bar.querySelector('.range-tools')
  const packaging=tools.querySelector('[href$="#products"]')
  const model=document.getElementById('products')
  const header=document.querySelector('.header')
  const menu=document.querySelectorAll('#menu [data-catalog="caviar-tins"] a')
  const cards=[...range.querySelectorAll('[data-category]')]
  const summaries=range.querySelectorAll('[data-series]')
  const count=bar.querySelector(':scope > span')
  const radios=bar.querySelectorAll('.density input')
  const reduced=matchMedia('(prefers-reduced-motion:reduce)')
  const narrow=matchMedia('(max-width:1024px)')
  const compact=matchMedia('(max-width:1380px)')
  const small=matchMedia('(max-width:360px)')
  const previous=performance.getEntriesByType('navigation')[0]?.type!=='reload' && history.state?.tcListing
  let selected=tabs.find(tab=>tab.hash===previous?.filter)||tabs[0]

  // Only shorten labels on the rail. The drawer and accessible names remain complete.
  const title=range.querySelector('.range-title')
  const labels=[...range.querySelectorAll('[data-short]')]
  for(const label of labels)label.closest('a').setAttribute('aria-label',label.textContent)
  function layout(){
    for(const label of labels){
      const shorten=label===packaging?small:label.hasAttribute('data-filter')?compact:narrow
      label.textContent=shorten.matches?label.dataset.short:label.closest('a').getAttribute('aria-label')
    }
    if(narrow.matches)title.append(count)
    else tools.parentElement.after(count)
  }
  narrow.addEventListener('change',layout)
  compact.addEventListener('change',layout)
  small.addEventListener('change',layout)
  layout()

  function revealCurrent(behavior='instant'){
    if(!rail.clientWidth)return
    const rect=selected.getBoundingClientRect()
    const bounds=rail.getBoundingClientRect()
    if(rect.x<bounds.x+12 || rect.right>bounds.right-12){
      rail.scrollBy({left:rect.x-bounds.x+(rect.width-bounds.width)/2,behavior})
    }
  }
  function highlight(active){
    bar.classList.toggle('is-packaging',active===packaging)
    for(const link of [...tabs,packaging,...menu]){
      if(link.hash===active.hash)link.setAttribute('aria-current','location')
      else link.removeAttribute('aria-current')
    }
    revealCurrent(reduced.matches?'instant':'smooth')
  }
  function filter(){
    const hash=['#products','#range','#top'].includes(location.hash)
      ?history.state?.tcRange?.filter||selected.hash:location.hash
    selected=tabs.find(tab=>tab.hash===hash)||tabs[0]
    for(const text of summaries)text.hidden=text.dataset.series!==selected.dataset.filter
    let visible=0
    for(const card of cards){
      card.hidden=selected.dataset.filter!=='all' && card.dataset.category!==selected.dataset.filter
      if(!card.hidden)visible++
    }
    range.dataset.visible=visible
    range.dispatchEvent(new Event('serieschange'))
    count.textContent=visible+(visible===1?' prodotto':' prodotti')
    highlight(location.hash==='#products'?packaging:selected)
  }

  // Keep the category rail while browsing. The packaging viewer has its own
  // controls and no density switch. Neither mode changes the grid's position.
  let last=0
  function sync(){
    const y=scrollY
    const inViewer=model.getBoundingClientRect().top<=header.offsetHeight+tools.offsetHeight+8
    const active=inViewer?packaging:selected
    if(!active.hasAttribute('aria-current'))highlight(active)
    if(inViewer||y<110||last-y>5)bar.classList.remove('tools-hidden')
    else if(y-last>5)bar.classList.add('tools-hidden')
    if(inViewer||y<110||Math.abs(last-y)>5)last=y
  }
  addEventListener('scroll',sync,{passive:true})
  new ResizeObserver(()=>{revealCurrent();sync()}).observe(bar)

  // Remember the actual item and its offset, so a change of orientation
  // between the catalogue and its viewer needn't send the visitor back to row 1.
  function snapshot(){
    const edge=bar.getBoundingClientRect().bottom
    const card=cards.find(el=>!el.hidden&&el.getBoundingClientRect().bottom>edge)
    return {filter:selected.hash,density:bar.querySelector(':checked')?.value,
      href:card?.querySelector('a').href,top:card?card.offsetTop-scrollY:0,y:scrollY}
  }
  function navigate(){
    const saved=history.state?.tcRange
    if(saved?.density)for(const radio of radios)radio.checked=radio.value===saved.density
    filter()
    if(location.hash==='#products')model.scrollIntoView({behavior:'instant'})
    else if(!location.hash||location.hash==='#range'||location.hash===selected.hash){
      const card=saved?.href&&cards.find(el=>!el.hidden&&el.querySelector('a').href===saved.href)
      const top=card?card.offsetTop-saved.top:saved?.y||0
      window.scrollTo({top,behavior:'instant'})
    }
    last=scrollY
    bar.classList.remove('tools-hidden')
    sync()
  }
  document.addEventListener('click',event=>{
    if(event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)return
    const link=event.target.closest('a[href]')
    if(!link||link.pathname!==location.pathname||link.origin!==location.origin)return
    const hash=link.hash
    if(hash!=='#range'&&hash!=='#products'&&!tabs.some(tab=>tab.hash===hash))return
    event.preventDefault()
    let state=null
    if(hash==='#products'||hash==='#range'){
      let tcRange=history.state?.tcRange
      if(hash==='#products'&&!bar.classList.contains('is-packaging')){
        tcRange=snapshot()
        history.replaceState({...history.state,tcRange},'')
      }
      state={tcRange:tcRange||{filter:selected.hash}}
    }
    if(hash!==location.hash)history.pushState(state,'',hash)
    else history.replaceState(state,'')
    navigate()
  })
  addEventListener('hashchange',navigate)
  filter()

  const chart=document.getElementById('format-chart')
  function showChart(){
    chart.showModal()
    chart.scrollTop=0
  }
  document.querySelector('[aria-controls="format-chart"]').addEventListener('click',showChart)
  // On this page, the drawer and its desktop preview can reuse the same
  // dialog. Other pages keep their direct link to the full product table.
  document.getElementById('menu').addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
    if(!event.target.closest('a[href$="#dimensions"]'))return
    event.preventDefault()
    showChart()
  })
  chart.addEventListener('click',event=>{
    if(event.target===chart)chart.close()
  })
})()
