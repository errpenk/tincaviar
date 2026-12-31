import {rememberStock,savedStock} from '../src/stock-choice.js'
import {detailZoom} from '../src/image-zoom.js'

(() => {
  const one = (selector, root=document) => root.querySelector(selector)
  const all = (selector, root=document) => Array.from(root.querySelectorAll(selector))

  const roll=one('.lookbook')
  const stage=one('.panorama',roll)
  const film=one('.film',roll)
  const shots=all('.shot',roll)
  const nav=one('.film-actions',roll)
  const modal=one('.photo-view')
  const enlarge=one('[data-enlarge]',modal)
  const zoomLayer=document.createElement('span')
  const full=new Image()
  zoomLayer.append(full)
  enlarge.append(zoomLayer)
  const panRange=detailZoom(full,zoomLayer,2.2,available=>{
    enlarge.setAttribute('aria-disabled',!available)
    if(!available)magnify(false)
  })
  // Reuse the resolved source, including offline, without preloading distant slides.
  function backdrop(layer,photo){
    layer.style.setProperty('--scene-image','url("'+photo.src+'")')
  }
  const pad=n=>String(n).padStart(2,'0')
  const count=i=>pad(i+1)+' / '+pad(shots.length)
  const limit=n=>Math.min(shots.length-1,Math.max(0,n))
  film.tabIndex=0
  film.setAttribute('aria-label','Galleria del prodotto. Usa le frecce per scorrere e Invio per ingrandire.')
  film.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault()
      go(at+(e.key==='ArrowRight'?1:-1))
    }else if(e.key==='Enter')inspect(at)
  })
  let at=-1
  // The custom gallery has room beside the image for the active caption.
  // Keep the original in each figure for the stacked phone layout.
  const sideCaption=roll.classList.contains('editorial')?document.createElement('div'):null
  if(sideCaption){
    sideCaption.className='gallery-copy'
    sideCaption.setAttribute('aria-live','polite')
    roll.append(sideCaption)
  }
  const credit=one('.render-note strong',roll)
  const renderLabel=credit.textContent
  let releaseSamples
  function prepare(){
    if(releaseSamples || at<0)return
    for(const shot of shots.slice(Math.max(0,at-1),at+2)){
      const photo=one('img',shot)
      photo.loading='eager'
      const scene=photo.closest('.scene')
      if(scene)backdrop(scene,photo)
    }
  }
  // The designer signals initialization before drawing. Wait for the first
  // rendered frame, including the texture upload, before loading the gallery.
  if(sideCaption){
    const sources=all('source[data-tc-model]')
    const model=one('#designer #showroom')
    let paint,visible,timer
    const show=()=>{
      if(!releaseSamples)return
      releaseSamples=null
      paint?.disconnect()
      visible?.disconnect()
      clearTimeout(timer)
      model?.removeEventListener('unavailable',show)
      window.removeEventListener('scroll',show)
      for(const source of sources)source.remove()
      prepare()
    }
    releaseSamples=show
    const ready=()=>model.classList.contains('ready')
    if(!model || ready() || one('.proof-note',model) || !window.IntersectionObserver ||
       location.hash==='#gallery' || location.hash==='#sample-view')show()
    else{
      paint=new MutationObserver(()=>{if(ready())show()})
      paint.observe(model,{attributes:true,attributeFilter:['class']})
      model.addEventListener('unavailable',show)
      // Respect deep links, restored scroll positions and early interaction.
      visible=new IntersectionObserver(entries=>{
        if(entries.some(entry=>entry.intersectionRatio>0))show()
      })
      for(const section of all('#gallery,#sample-view'))visible.observe(section)
      window.addEventListener('scroll',show,{passive:true})
      timer=setTimeout(show,6000)
    }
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
    credit.textContent=shots[at].dataset.credit||renderLabel
    if(sideCaption)sideCaption.replaceChildren(...all('figcaption > *',shots[at]).map(el=>el.cloneNode(true)))
    shots.forEach((s,n)=>s.setAttribute('aria-hidden',n!==at))
    prepare()
    all('[data-index]',nav).forEach((b,n)=>b.setAttribute('aria-current',n===at))
    one('.photo-count',nav).textContent=count(at)
    mark(nav,at)
  }

  // Horizontal browsing leaves vertical scrolling free for the 3D section.
  function go(index,behavior='auto'){
    releaseSamples?.()
    film.scrollTo({left:film.clientWidth*limit(index),behavior})
  }
  function position(){
    select(limit(Math.round(film.scrollLeft/Math.max(1,film.clientWidth))))
  }
  nav.hidden=false
  position()
  film.addEventListener('scroll',()=>{releaseSamples?.();position()},{passive:true})
  new ResizeObserver(position).observe(film)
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
  let shown=0
  async function inspect(index){
    releaseSamples?.()
    const target=current=limit(index)
    const photo=one('img',shots[current])
    // Keep the photo, background and caption together during slow or rapid turns.
    if(modal.open && !photo.complete){
      photo.loading='eager'
      modal.setAttribute('aria-busy','true')
      try{await photo.decode()}catch{}
      if(!modal.open || target!==current)return
    }
    modal.removeAttribute('aria-busy')
    if(modal.open && !photo.naturalWidth){current=shown;return}
    shown=current
    magnify(false)
    zoomLayer.classList.toggle('handheld',shots[current].classList.contains('handheld'))
    full.src=photo.src
    full.alt=photo.alt
    if(zoomLayer.classList.toggle('scene',!!photo.closest('.scene')))backdrop(zoomLayer,photo)
    one('p',modal).textContent=count(current)+' · '+photo.alt
    mark(modal,current)
    if(!modal.open)modal.showModal()
  }
  one('[data-close]',modal).addEventListener('click',()=>modal.close())
  modal.addEventListener('close',()=>{
    modal.removeAttribute('aria-busy')
    go(shown,'instant')
    position()
  })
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
      magnify(true,clamp(drag.origin.x-(e.clientX-drag.x)*100/(panRange()*enlarge.clientWidth)),
        clamp(drag.origin.y-(e.clientY-drag.y)*100/(panRange()*enlarge.clientHeight)))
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
    if(!panRange())return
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
    const sizes=one('#sizes')
    if(location.hash==='#sizes' || matchMedia('(min-width:811px) and (min-height:640px)').matches)sizes.open=true
    addEventListener('hashchange',()=>{if(location.hash==='#sizes')sizes.open=true})
    // Reveal the quote without scrolling past the size controls on a short screen.
    sizes.querySelector('summary').addEventListener('click',()=>{
      if(sizes.open)return
      requestAnimationFrame(()=>{
        if(!sizes.open)return
        const bottom=one('.product-actions [data-quote]',roll).getBoundingClientRect().bottom
        const room=sizes.getBoundingClientRect().top-one('.header').offsetHeight-6
        const delta=Math.min(room,bottom+16-innerHeight)
        if(delta>0)window.scrollBy({top:delta})
      })
    })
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
      one('.pack-summary',sizes).textContent=[radio.value,cartons===1?'1 cartone':formatted.format(cartons)+' cartoni',formatted.format(cartons*tins)+' lattine'].join(' · ')
      const cents=Number(radio.dataset.cents)
      one('#unit-price').textContent='Circa '+unitPrice.format(cents/(100*tins))+' a lattina'
      one('#carton-total').textContent='Totale stimato '+totalPrice.format(cartons*cents/100)
      shopLink.href=CART_BASE_URL+radio.dataset.variant+CART_SEPARATOR+cartons+CART_QUERY
      one('#pack-size').textContent = tins+' lattine per cartone'
      one('#pack-total').textContent = formatted.format(cartons*tins)+' lattine in totale'
      buttons[0].disabled=cartons===1
      buttons[1].disabled=cartons===+input.max
      all('[data-quote="empty-caviar-tins"]').forEach(btn=>{
        btn.dataset.size = radio.value
        btn.dataset.cartons = cartons
      })
    }
    const options=all('.format input')
    function restore(){
      const choice=savedStock(input)
      const option=options.find(el=>el.value===choice?.size)
      if(option){
        option.checked=true
        input.value=choice.cartons
      }
      update()
    }
    function changed(){
      update()
      rememberStock(one('.format input:checked').value,input)
    }
    input.addEventListener('input', changed)
    input.addEventListener('change',()=> {input.value=quantity();changed()})
    buttons.forEach(btn=>btn.addEventListener('click',()=>{
      input.value=quantity()+Number(btn.dataset.countStep)
      changed()
    }))
    options.forEach(el=>el.addEventListener('change',changed))
    document.addEventListener('close',e=>{if(e.target.id==='tq-dialog')restore()},true)
    window.addEventListener('pageshow',restore)
    restore()
  }
})()
