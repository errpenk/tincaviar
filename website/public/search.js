(() => {
  const one = (selector, root=document) => root.querySelector(selector)
  const all = (selector, root=document) => Array.from(root.querySelectorAll(selector))

  const search = one('.search-panel')
  window.tcCatalog?.search(search)
  fitFormViewport(search)
  // Pages and assets can live in different directories on the same host.
  const home = one('link[rel=home]').href
  const thumbnails=matchMedia('(max-width:540px) and (max-resolution:4dppx),(pointer:coarse) and (max-width:1024px) and (max-resolution:4dppx)')
  const assets=document.currentScript.src
  const photos=all('img[data-thumb]',search)
  function resize(){
    for(const node of photos)node.src=new URL((thumbnails.matches?'responsive/search/':'')+node.dataset.path,assets).href
  }
  thumbnails.addEventListener('change',resize)
  resize()
  for(const node of all('[data-path]:not([data-thumb])',search)) {
    const path = new URL(node.dataset.path,node.tagName==='IMG'?document.currentScript.src:home)
    if(node.tagName==='IMG') node.src=path.href
    else {
      if(path.protocol==='file:') path.pathname+='index.html'
      node.href=path.href
    }
  }
  const field = one('input',search)
  const list=one('.search-results',search)
  const status=one('#results-count',search)
  const heading=status.textContent
  const lookup=searchIndex(all('[data-keywords]',list).map(item=>({
    item,title:item.lastElementChild.textContent,keywords:item.dataset.keywords
  })))

  let matches=[]
  function filterResults() {
    const query=field.value.trim()
    matches=lookup(query)
    list.replaceChildren(...matches)
    search.scrollTop=0
    const count=matches.length
    status.textContent = !query?heading:count ? count+(count===1?' risultato':' risultati') : 'Nessun risultato'
    one('.search-help').hidden = !query || count>0
  }
  one('.search-trigger').addEventListener('click',()=>{
    const {tcSearch:saved,...state}=history.state||{}
    if(saved)history.replaceState(state,'')
    field.value=saved?.query||''
    filterResults()
    // On return keep the keyboard down and restore the result the user opened.
    field.autofocus=!saved
    one('[data-dismiss]',search).autofocus=!field.autofocus
    search.showModal()
    if(saved){
      matches.find(item=>item.dataset.path===saved.path)?.focus({preventScroll:true})
      search.scrollTop=saved.top
    }else field.focus()
  })
  field.addEventListener('input',filterResults)
  field.addEventListener('keydown',e => {
    if(e.isComposing)return
    if(e.key==='Escape'){
      e.preventDefault()
      search.close()
    }
    if(e.key==='Enter'){
      e.preventDefault()
      if(matches.length===1 && field.value.trim())matches[0].click()
      else field.blur()
    }
  })
  search.addEventListener('click',e => {
    const link=e.target.closest('a')
    if(link){
      if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
      const tcSearch={query:field.value,top:search.scrollTop,path:link.dataset.path}
      try{history.replaceState({...history.state,tcSearch},'')}catch{}
    }
    if(link || e.target.closest('[data-dismiss]'))search.close()
    if (e.target!==search) return
    const r=search.getBoundingClientRect()
    if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) search.close()
  })
})()
