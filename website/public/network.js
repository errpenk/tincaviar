(()=>{
  const map=document.querySelector('.network')
  const atlas=map.querySelector('.atlas')
  const info=map.querySelector('.network-info')
  const intro=info.textContent
  const nodes=[...atlas.querySelectorAll('.location')]
  const paths=atlas.querySelectorAll('.routes path')
  const motion=matchMedia('(prefers-reduced-motion:no-preference)')
  const narrow=matchMedia('(max-width:850px)')
  let selected,pinned,raf,point
  const tabs=[]
  if(map.id==='network'){
    const row=document.createElement('div')
    row.className='city-tabs'
    row.setAttribute('role','group')
    row.setAttribute('aria-label',map.querySelector('h2').textContent)
    for(const node of nodes){
      const tab=document.createElement('button')
      tab.type='button'
      tab.className='bare'
      tab.textContent=node.querySelector('strong').textContent
      tab.setAttribute('aria-pressed','false')
      tab.onclick=()=>{
        pinned=pinned===node?null:node
        select(pinned)
      }
      tabs.push(tab)
      row.append(tab)
    }
    atlas.after(row)
    narrow.addEventListener('change',()=>select(null))
  }
  function select(city){
    if(narrow.matches && !city)city=pinned
    if(selected===city)return
    selected=city
    const n=nodes.indexOf(city)
    nodes.forEach(el=>el.classList.toggle('chosen',el===city))
    tabs.forEach((tab,i)=>tab.setAttribute('aria-pressed',i===n))
    paths.forEach((path,i)=>path.classList.toggle('lit',i===n||i===n-1))
    info.textContent=city?.dataset.intro||intro
    if(motion.matches)info.animate([{opacity:.25,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:280})
  }
  function follow(){
    raf=0
    const box=atlas.getBoundingClientRect()
    const x=(point.clientX-box.left)/box.width
    const y=(point.clientY-box.top)/box.height
    if(motion.matches){
      atlas.style.setProperty('--x',100*x+'%')
      atlas.style.setProperty('--y',100*y+'%')
    }
    const near=nodes.find(el=>Math.hypot((x-parseFloat(el.style.left)/100)*1.6,y-parseFloat(el.style.top)/100)<.145)
    select(point.target.closest('.location')||near||null)
  }
  atlas.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return
    point=e
    if(!raf)raf=requestAnimationFrame(follow)
  })
  atlas.addEventListener('pointerleave',()=>{
    cancelAnimationFrame(raf)
    raf=0
    select(atlas.querySelector('.location:focus-visible'))
  })
  atlas.addEventListener('focusin',e=>select(e.target.closest('.location')))
  atlas.addEventListener('focusout',e=>{if(!atlas.contains(e.relatedTarget))select(null)})
  if(!window.IntersectionObserver)return
  const watch=new IntersectionObserver(([entry])=>{
    if(entry.isIntersecting){map.classList.add('in-view');watch.disconnect()}
  })
  watch.observe(map)
})()
