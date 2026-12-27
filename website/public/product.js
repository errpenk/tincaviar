(() => {
  const one = (selector, root=document) => root.querySelector(selector)
  const all = (selector, root=document) => Array.from(root.querySelectorAll(selector))

  const roll=one('.lookbook')
  const stage=one('.panorama',roll)
  const film=one('.film',roll)
  const shots=all('.shot',roll)
  const nav=one('.film-actions',roll)
  const info=one('.product-info>div')
  const viewer=one('.product-model')
  const toggle=one('[data-viewer]')
  const modal=one('.photo-view')
  const enlarge=one('[data-enlarge]',modal)
  const full=new Image()
  const desktop=matchMedia('(prefers-reduced-motion:no-preference) and (min-width:811px) and (min-height:545px)')
  const pad=n=>String(n).padStart(2,'0')
  const count=i=>pad(i+1)+' / '+pad(shots.length)
  const limit=n=>Math.min(shots.length-1,Math.max(0,n))
  const header=one('.header')
  film.tabIndex=0
  film.setAttribute('aria-label','Galleria del prodotto. Usa le frecce per scorrere e Invio per ingrandire.')
  film.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault()
      go(at+(e.key==='ArrowRight'?1:-1))
    }else if(e.key==='Enter')inspect(at)
  })
  let linked=false,at=-1,frame=0
  function model(show){
    if(!viewer || (show && toggle.hidden))return
    stage.classList.toggle('viewing-model',show)
    viewer.inert=!show
    film.inert=nav.inert=show
    toggle.setAttribute('aria-pressed',show)
    toggle.textContent=show?'Torna alla galleria':'Anteprima 3D'
  }
  toggle?.addEventListener('click',()=>model(viewer.inert))
  if(viewer){
    const showroom=one('#showroom')
    // Let assembly.js start the model only when its panel becomes visible.
    toggle.hidden=!(window.WebGL2RenderingContext && window.IntersectionObserver)
    const unavailable=()=>{model(false);toggle.hidden=true}
    showroom.addEventListener('unavailable',unavailable)
    one('canvas',showroom).addEventListener('webglcontextlost',unavailable)
    one('canvas',showroom).addEventListener('webglcontextrestored',()=>{toggle.hidden=false})
  }
  function mark(root,n){
    for(const button of all('[data-shift]',root)){
      const target=n+Number(button.dataset.shift)
      button.disabled=target!==limit(target)
    }
  }
  function select(index){
    if(index===at)return
    at=index
    stage.classList.toggle('light-frame',shots[at].classList.contains('rendered'))
    model(false)
    shots.forEach((s,n)=>{
      s.setAttribute('aria-hidden',n!==at)
      if(Math.abs(n-at)<=1)one('img',s).loading='eager'
    })
    all('[data-index]',nav).forEach((b,n)=>b.setAttribute('aria-current',n===at))
    one('.photo-count',nav).textContent=count(at)
    mark(nav,at)
  }

  // The desktop gallery follows native page scroll. Short screens, touch
  // layouts and reduced motion use a horizontal scroll-snap strip instead.
  const stride=()=>Math.max(1,(roll.offsetHeight-stage.offsetHeight)/(shots.length-1))
  function position(){
    frame=0
    if(!linked){
      select(limit(Math.round(film.scrollLeft/Math.max(1,film.clientWidth))))
      return
    }
    const progress=limit((header.offsetHeight-roll.getBoundingClientRect().top)/stride())
    select(Math.round(progress))
    shots[at].style.setProperty('--drift',1.03-.06*(progress-at))
  }
  function queue(){
    if(!frame)frame=requestAnimationFrame(position)
  }
  function mode(){
    linked=desktop.matches && stage.offsetHeight<=innerHeight-header.offsetHeight
      && (!info || info.offsetHeight<=innerHeight-header.offsetHeight)
    roll.classList.toggle('linked-photos',linked)
    film.scrollLeft=linked?0:Math.max(at,0)*film.clientWidth
    queue()
  }
  function go(index){
    if(linked){
      const start=scrollY+roll.getBoundingClientRect().top-header.offsetHeight
      scrollTo({top:start+limit(index)*stride()})
    }else film.scrollTo({left:film.clientWidth*limit(index)})
  }
  roll.style.setProperty('--slides',shots.length)
  nav.hidden=false
  mode()
  position()
  if(info)new ResizeObserver(mode).observe(info)
  desktop.addEventListener('change',mode)
  addEventListener('resize',mode)
  addEventListener('scroll',queue,{passive:true})
  film.addEventListener('scroll',queue,{passive:true})
  nav.addEventListener('click',e=>{
    const button=e.target.closest('button')
    if(!button)return
    if(button.hasAttribute('data-magnify'))return inspect(at)
    go(button.hasAttribute('data-shift')?at+Number(button.dataset.shift):Number(button.dataset.index))
  })
  film.addEventListener('click',()=>inspect(at))

  let current=0,zoom=false,drag=null,moved=false,origin={x:50,y:50}
  function magnify(active,x=50,y=50){
    zoom=active
    origin={x,y}
    enlarge.style.setProperty('--focus',x+'% '+y+'%')
    enlarge.setAttribute('aria-pressed',active)
    enlarge.setAttribute('aria-label',active?'Riduci':'Ingrandisci')
  }
  function inspect(index){
    current=limit(index)
    magnify(false)
    const photo=one('img',shots[current])
    full.src=photo.src
    full.alt=photo.alt
    if(!full.isConnected)enlarge.append(full)
    one('p',modal).textContent=count(current)+' · '+photo.alt
    mark(modal,current)
    if(!modal.open)modal.showModal()
  }
  one('[data-close]',modal).addEventListener('click',()=>modal.close())
  for(const btn of all('[data-shift]',modal)){
    btn.addEventListener('click',()=>inspect(current+Number(btn.dataset.shift)))
  }
  modal.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault()
      inspect(current+(e.key==='ArrowRight'?1:-1))
    }
  })
  const clamp=n=>Math.min(100,Math.max(0,n))
  function focus(e){
    const box=enlarge.getBoundingClientRect()
    return [clamp((e.clientX-box.left)*100/box.width),clamp((e.clientY-box.top)*100/box.height)]
  }
  enlarge.addEventListener('pointerdown',e=>{
    if(!e.isPrimary || e.button!==0)return
    enlarge.setPointerCapture(e.pointerId)
    moved=false
    drag={x:e.clientX,y:e.clientY,origin}
  })
  enlarge.addEventListener('pointermove',e=>{
    if(!zoom || !e.isPrimary || (!drag && e.pointerType!=='mouse'))return
    if(e.pointerType==='mouse')magnify(true,...focus(e))
    else if(drag){
      magnify(true,clamp(drag.origin.x-(e.clientX-drag.x)*100/(1.2*enlarge.clientWidth)),
        clamp(drag.origin.y-(e.clientY-drag.y)*100/(1.2*enlarge.clientHeight)))
    }
  })
  enlarge.addEventListener('pointercancel',()=>{drag=null})
  enlarge.addEventListener('pointerup',e=>{
    if(!e.isPrimary||!drag)return
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y
    drag=null
    moved=Math.hypot(dx,dy)>8
    if(!zoom && Math.abs(dx)>48 && Math.abs(dx)>Math.abs(dy))inspect(current+(dx<0?1:-1))
  })
  enlarge.addEventListener('click',e=>{
    if(!e.detail)magnify(!zoom)
    else if(!moved)magnify(!zoom,...focus(e))
  })

  const input = one('#cartons')
  if(input) {
    const formatted = new Intl.NumberFormat('it-IT')
    const euro = digits => new Intl.NumberFormat('it-IT',{style:'currency',currency:'EUR',minimumFractionDigits:digits,maximumFractionDigits:digits})
    const unitPrice=euro(4), totalPrice=euro(2)
    const shopLink = one('[data-shop]')
    const buttons = all('[data-count-step]')
    const quantity = () => Math.min(+input.max,Math.max(1,Math.trunc(input.valueAsNumber)||1))
    function update() {
      const radio=one('.format input:checked')
      const cartons=quantity()
      const model=one('#showroom')
      if(model.dataset.size!==radio.value){
        model.dataset.size=radio.value
        model.dispatchEvent(new CustomEvent('design',{detail:'size'}))
        one('[data-measurement]').textContent=radio.dataset.measure
        for(const row of all('[data-format]'))row.classList.toggle('selected',row.dataset.format===radio.value)
      }
      const tins=Number(radio.dataset.count)
      const cents=Number(radio.dataset.cents)
      one('#unit-price').textContent='Circa '+unitPrice.format(cents/(100*tins))+' a lattina'
      one('#carton-total').textContent='Totale stimato '+totalPrice.format(cartons*cents/100)
      shopLink.href='https://tincaviar.com/cart/'+radio.dataset.variant+':'+cartons+'?storefront=true' 
      one('#pack-size').textContent = tins+' lattine per cartone'
      one('#pack-total').textContent = formatted.format(cartons*tins)+' lattine in totale'
      buttons[0].disabled=cartons===1
      buttons[1].disabled=cartons===+input.max
      all('[data-quote="empty-caviar-tins"]').forEach(btn=>{
        btn.dataset.size = radio.value
        btn.dataset.cartons = cartons
      })
    }
    input.addEventListener('input', update)
    input.addEventListener('change',()=> {input.value=quantity();update()})
    buttons.forEach(btn=>btn.addEventListener('click',()=>{
      input.value=quantity()+Number(btn.dataset.countStep)
      update()
    }))
    all('.format input').forEach(el=>el.addEventListener('change',()=>{
      update()
      model(true)
    }))
    window.addEventListener('pageshow',update)
    update()
  }
})()
