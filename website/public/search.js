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
  const searchItems = all('[data-keywords]',search)
  const normal = str => str.toLocaleLowerCase('it').normalize('NFD').replace(/\p{M}/gu,'')
    .replace(/\b(chilogramm[io]|chil[oi]|kil[oi])\b/g,'kg').replace(/\bgramm[oi]\b/g,'g')
    .replace(/(\d),(\d)/g,'$1.$2').replace(/[-,‘’']/g,' ').replace(/(\d)\s+(k?g)\b/g,'$1$2').trim()
  function filterResults() {
    search.scrollTop = 0
    const query = normal(field.value)
    const words = query.split(/\s+/)
    let count = 0
    for (const item of searchItems) {
      const content = normal(item.textContent + ' ' + item.dataset.keywords)
      item.hidden = !words.every(word => content.includes(word))
      if(!item.hidden) count++
    }
    one('#results-count').textContent = query ? (count ? count+(count===1?' risultato':' risultati') : 'Nessun risultato') : 'Prodotti e servizi'
    one('.search-help').hidden = count>0
  }
  one('.search-trigger').addEventListener('click',()=>{
    field.value = ''
    filterResults()
    search.showModal()
    field.focus()
  })
  field.addEventListener('input',filterResults)
  field.addEventListener('keydown',e => {
    if(e.isComposing)return
    if(e.key==='Escape'){
      e.preventDefault()
      search.close()
    }
    if (e.key === 'Enter') searchItems.find(el=>!el.hidden)?.click()
  })
  search.addEventListener('click',e => {
    if (e.target.closest('a, [data-dismiss]')) search.close()
    if (e.target!==search) return
    const r=search.getBoundingClientRect()
    if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) search.close()
  })
})()
