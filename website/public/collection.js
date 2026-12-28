// Category URLs work from the drawer, the filter bar and the offline preview.
(()=>{
  const rail=document.querySelector('#range .range-bar nav')
  const links=[...rail.querySelectorAll('a')]
  const tabs=links.filter(link=>link.hasAttribute('data-filter'))
  const menu=document.querySelectorAll('#menu [data-catalog="caviar-tins"] a')
  const cards=document.querySelectorAll('#range [data-category]')
  const summaries=document.querySelectorAll('#range [data-series]')
  const count=document.querySelector('#range .range-bar span')
  const reduced=matchMedia('(prefers-reduced-motion:reduce)')
  const previous=performance.getEntriesByType('navigation')[0]?.type!=='reload' && history.state?.tcListing
  let selected=tabs.find(tab=>tab.hash===previous?.filter)||tabs[0]
  // Scroll only the category rail, leaving the page's anchor jump intact.
  function revealCurrent(behavior='instant'){
    const rect=rail.querySelector('[aria-current]').getBoundingClientRect()
    const bounds=rail.getBoundingClientRect()
    if(rect.x<bounds.x+12 || rect.right>bounds.right-12){
      rail.scrollBy({left:rect.x-bounds.x+(rect.width-bounds.width)/2,behavior})
    }
  }
  function highlight(active){
    for(const link of [...links,...menu]){
      if(link.hash===active.hash)link.setAttribute('aria-current','location')
      else link.removeAttribute('aria-current')
    }
    revealCurrent(reduced.matches?'instant':'smooth')
  }
  function filter(){
    // Keep the grid's height stable on the jump to the 3D selector and back.
    if(!['#products','#range','#top'].includes(location.hash)){
      selected=tabs.find(tab=>tab.hash===location.hash)||tabs[0]
    }
    for(const text of summaries)text.hidden=text.dataset.series!==selected.dataset.filter
    let visible=0
    for(const card of cards){
      card.hidden=selected.dataset.filter!=='all' && card.dataset.category!==selected.dataset.filter
      if(!card.hidden)visible++
    }
    const range=document.getElementById('range')
    range.dataset.visible=visible
    range.dispatchEvent(new Event('serieschange'))
    count.textContent=visible+(visible===1?' prodotto':' prodotti')
    // The packaging link is a destination, independent of the grid filter.
    highlight(links.find(link=>link.hash===location.hash)||selected)
  }
  function navigate(){
    filter()
    if(!location.hash || location.hash===selected.hash)window.scrollTo({top:0,behavior:'instant'})
  }
  // A category hash identifies a filter, not a scroll destination. Keep the
  // browser's normal anchor handling for the packaging selector and chart.
  document.addEventListener('click',event=>{
    if(event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)return
    const link=event.target.closest('a[href]')
    if(!link || link.pathname!==location.pathname || link.origin!==location.origin || !tabs.some(tab=>tab.hash===link.hash))return
    event.preventDefault()
    if(link.hash!==location.hash)history.pushState(null,'',link.hash)
    navigate()
  })
  addEventListener('hashchange',navigate)
  filter()
  new ResizeObserver(()=>revealCurrent()).observe(rail)

  // Scrolling back from the packaging anchor must restore the selected
  // category and its layout controls, even when the URL is still #products.
  const packaging=links.find(link=>link.hash==='#products')
  const bar=rail.parentElement
  if(window.IntersectionObserver && packaging){
    // Measure after layout, including late styles in an offline preview and rotation.
    const header=document.querySelector('.header')
    let observer,edge
    const resize=new ResizeObserver(()=>{
      const height=header.offsetHeight+bar.offsetHeight
      if(height===edge)return
      edge=height
      observer?.disconnect()
      observer=new IntersectionObserver(([entry])=>{
        const active=!entry.isIntersecting && entry.boundingClientRect.bottom<=edge?packaging:selected
        if(!active.hasAttribute('aria-current'))highlight(active)
      },{rootMargin:'-'+edge+'px 0px 0px'})
      observer.observe(bar.nextElementSibling)
    })
    resize.observe(header)
    resize.observe(bar)
  }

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
