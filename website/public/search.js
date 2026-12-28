(() => {
  const one = (selector, root=document) => root.querySelector(selector)
  const all = (selector, root=document) => Array.from(root.querySelectorAll(selector))

  const search = one('.search-panel')
  window.tcCatalog?.search(search)
  fitFormViewport(search)
  // Pages and assets can live in different directories on the same host.
  const home = one('link[rel=home]').href
  for(const node of all('[data-path]',search)) {
    const path = new URL(node.dataset.path,node.tagName==='IMG'?document.currentScript.src:home)
    if(node.tagName==='IMG') node.src=path.href
    else {
      if(path.protocol==='file:') path.pathname+='index.html'
      node.href=path.href
    }
  }
  const field = one('input',search)
  const list=one('.search-results',search)
  const start=one('.search-start',search)
  const sizes=one('.search-sizes',start)
  const links=one('.search-links',start)
  const items=all('[data-keywords]',list)
  const lookup=searchIndex(items.map(item=>({
    item,title:item.lastElementChild.textContent,keywords:item.dataset.keywords
  })))
  // Use the published names and links, including any CMS changes or removals.
  for(const slug of ['caviar-tins','empty-caviar-tins','custom-caviar-tins','caviar-gift-boxes','machines-accessories','wholesale-caviar-tins']){
    const item=items.find(a=>a.dataset.path===slug+'/')
    if(!item)continue
    const link=document.createElement('a')
    link.href=item.href
    link.dataset.path=item.dataset.path
    link.textContent=item.lastElementChild.textContent
    links.append(link)
  }
  for(const button of all('button',sizes)){
    if(!lookup(button.textContent).length)button.remove()
  }
  for(const group of [sizes,links])group.parentElement.hidden=!group.childElementCount

  let matches=[]
  function filterResults() {
    const query=field.value.trim()
    start.hidden=!!query
    list.hidden=!query
    matches=query?lookup(query):[]
    list.replaceChildren(...matches)
    search.scrollTop=0
    const count=matches.length
    one('#results-count').textContent = !query?'':count ? count+(count===1?' risultato':' risultati') : 'Nessun risultato'
    one('.search-help').hidden = !query || count>0
  }
  one('.search-trigger').addEventListener('click',()=>{
    const {tcSearch:saved,...state}=history.state||{}
    if(saved)history.replaceState(state,'')
    field.value=saved?.query||''
    filterResults()
    // On touchscreens leave all shortcuts accessible above the keyboard.
    field.autofocus=!saved && !matchMedia('(pointer:coarse)').matches
    one('[data-dismiss]',search).autofocus=!field.autofocus
    search.showModal()
    if(saved){
      const visible=start.hidden?matches:all('a',links)
      visible.find(item=>item.dataset.path===saved.path)?.focus({preventScroll:true})
      search.scrollTop=saved.top
    }
  })
  sizes.addEventListener('click',e=>{
    const button=e.target.closest('button')
    if(!button)return
    field.value=button.textContent
    filterResults()
    matches[0]?.focus({preventScroll:true})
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
