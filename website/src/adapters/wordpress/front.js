// Loaded only when a published change affects storefront interactions.
(()=>{
  const {updates,removed,changes,email,labels}=JSON.parse(document.getElementById('tc-catalog').textContent)
  function localize(root){
    if(!Object.keys(labels).length)return
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
    while(walker.nextNode()){
      const node=walker.currentNode
      const value=node.data.trim()
      if(Object.hasOwn(labels,value))node.data=node.data.replace(value,()=>labels[value])
    }
    for(const input of root.querySelectorAll('[placeholder]')){
      if(Object.hasOwn(labels,input.placeholder))input.placeholder=labels[input.placeholder]
    }
  }
  window.tcCatalog={
    email,
    retired:slug=>removed.includes(slug),
    text:value=>Object.hasOwn(labels,value)?labels[value]:value,
    search(panel){
      localize(panel)
      const list=panel.querySelector('.search-results')
      const bySlug=new Map([...list.children].map(row=>[row.dataset.path.slice(0,-1),row]))
      for(const key of removed)bySlug.get(key)?.remove()
      for(const [key,record] of Object.entries(updates)){
        const link=bySlug.get(key)||document.createElement('a')
        link.dataset.path=key+'/'
        link.dataset.keywords=[link.dataset.keywords,record.keywords].filter(Boolean).join(' ')
        const title=document.createElement('span')
        title.textContent=record.name
        const photo=document.createElement(record.image?'img':'span')
        if(record.image){
          photo.dataset.path=record.image
          photo.alt=''
          photo.loading='lazy'
        }else photo.className='no-photo'
        link.replaceChildren(photo,title)
        if(!link.isConnected)list.append(link)
      }
    },
    quote(panel,catalog,formats){
      localize(panel)
      const select=panel.querySelector('select[name=product]')
      const options=new Map([...select.options].map(opt=>[opt.value,opt]))
      if(removed.includes('special-caviar-tins'))panel.querySelector('.tq-special')?.remove()
      for(const key of removed){
        options.get(key)?.remove()
        delete catalog[key]
      }
      for(const [key,row] of Object.entries(updates)){
        if(!row.category&&!options.has(key))continue
        const option=options.get(key)||new Option(row.name,key)
        option.textContent=row.name
        if(row.category)option.dataset.category=row.category
        if(!option.isConnected)select.add(option)
        catalog[key]={name:row.name,image:row.image}
      }
      for(const option of panel.querySelectorAll('select[name=size] option')){
        const pack=changes[option.value]?.pack
        if(pack){
          option.dataset.pack=pack
          formats.set(option.value,pack)
        }
      }
    }
  }
})()
