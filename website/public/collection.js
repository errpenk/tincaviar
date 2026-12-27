// Category URLs work from the drawer, the filter bar and the offline preview.
(()=>{
  const tabs=[...document.querySelectorAll('#range .range-bar a[data-filter]')]
  const menu=document.querySelectorAll('#menu [data-catalog="caviar-tins"] a')
  const cards=document.querySelectorAll('#range [data-category]')
  const count=document.querySelector('#range .range-bar span')
  const rail=tabs[0].parentElement
  const reduced=matchMedia('(prefers-reduced-motion:reduce)')
  let selected=tabs[0]
  function filter(){
    // Keep the grid's height stable on the jump to the 3D selector and back.
    if(!['#products','#range','#top'].includes(location.hash)){
      selected=tabs.find(tab=>tab.hash===location.hash)||tabs[0]
    }
    let visible=0
    for(const card of cards){
      card.hidden=selected.dataset.filter!=='all' && card.dataset.category!==selected.dataset.filter
      if(!card.hidden)visible++
    }
    count.textContent=visible+(visible===1?' prodotto':' prodotti')
    for(const link of [...tabs,...menu]){
      const target=location.hash==='#products'&&link.closest('#menu')?'#products':selected.hash
      if(link.hash===target)link.setAttribute('aria-current','location')
      else link.removeAttribute('aria-current')
    }
    // Keep an active filter visible on narrow screens without moving the page.
    const rect=selected.getBoundingClientRect()
    const bounds=rail.getBoundingClientRect()
    if(rect.x<bounds.x+12 || rect.right>bounds.right-12){
      rail.scrollBy({left:rect.x-bounds.x+(rect.width-bounds.width)/2,behavior:reduced.matches?'instant':'smooth'})
    }
  }
  addEventListener('hashchange',filter)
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
