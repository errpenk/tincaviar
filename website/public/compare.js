// The same inspection window works on the live model and the still fallback.
(()=>{
  const wipe=document.querySelector('#compare .wipe')
  const [canvas,lens]=wipe.querySelectorAll('canvas')
  const [brand,sample]=wipe.querySelectorAll('img')
  const slider=wipe.querySelector('input')
  const button=wipe.querySelector('.magnify')
  const context=lens.getContext('2d')
  if(!context)return
  let locked=false,point,frame
  const clamp=(x,min,max)=>Math.max(min,Math.min(max,x))
  function hide(){
    point=null
    lens.hidden=true
    wipe.classList.remove('inspecting')
  }
  function draw(){
    frame=0
    if(!point)return
    const {width:w,height:h}=wipe.getBoundingClientRect()
    if(!w||!h)return
    const size=Math.round(Math.min(w*.42,clamp(w*.3,175,295)))
    const pixels=Math.round(size*clamp(devicePixelRatio,1.5,2))
    if(lens.width!==pixels||lens.height!==pixels){
      lens.width=lens.height=pixels
    }
    lens.style.width=size+'px'
    const x=point.x*w,y=point.y*h,r=size/2
    const left=clamp(x-r,0,w-size),top=clamp(y-r,0,h-size)
    // Keep the inspected point under the cursor, even against an outer edge.
    const zoom=2.6
    const u=(x+(left-x)/zoom)/w,v=(y+(top-y)/zoom)/h
    const span=size/(zoom*w)
    const cut=Math.round(pixels*(slider.valueAsNumber/100-u)/span)
    lens.style.translate=left+'px '+top+'px'
    lens.region={u,v,span,cut}
    if(!canvas.requestDetail){
      if(!brand.naturalWidth||!sample.naturalWidth)return
      function crop(image){
        const sw=image.naturalWidth*span
        context.drawImage(image,image.naturalWidth*u,image.naturalHeight*v,sw,sw,0,0,pixels,pixels)
      }
      crop(brand)
      context.save()
      context.beginPath()
      context.rect(0,0,clamp(cut,0,pixels),pixels)
      context.clip()
      crop(sample)
      context.restore()
      context.fillStyle='#fffe'
      context.fillRect(cut,0,1.5,pixels)
    }
    lens.hidden=false
    canvas.requestDetail?.()
    wipe.classList.add('inspecting')
  }
  function queue(){if(!frame)frame=requestAnimationFrame(draw)}
  function follow(e){
    if(!e.isPrimary||e.target.closest('button'))return
    const {left,top,width,height}=wipe.getBoundingClientRect()
    const x=e.clientX-left,y=e.clientY-top
    if(!locked){
      if(e.pointerType==='touch'||e.buttons||(canvas.requestDetail && e.target===slider))return hide()
      if(Math.hypot(x-width*slider.valueAsNumber/100,y-height*.56)<23)return hide()
    }
    point={x:clamp(x/width,0,1),y:clamp(y/height,0,1)}
    queue()
  }
  function lock(on){
    locked=on
    button.setAttribute('aria-pressed',String(on))
    button.setAttribute('aria-label',on?'Disattiva la lente':'Attiva la lente e spostala con i tasti freccia')
    wipe.classList.toggle('zoom-mode',on)
    if(!on)return hide()
    button.focus({preventScroll:true})
    point={x:.5,y:.38}
    queue()
  }
  button.hidden=false
  button.onclick=()=>lock(!locked)
  for(const control of wipe.querySelectorAll('button'))control.addEventListener('pointerenter',()=>{if(!locked)hide()})
  wipe.addEventListener('pointermove',follow)
  wipe.addEventListener('pointerdown',e=>{
    if(!locked)return hide()
    if(!e.target.closest('button')){
      e.preventDefault()
      wipe.setPointerCapture(e.pointerId)
      follow(e)
    }
  })
  wipe.addEventListener('pointerleave',()=>{if(!locked)hide()})
  wipe.addEventListener('pointercancel',()=>lock(false))
  button.addEventListener('keydown',e=>{
    if(!locked||!e.key.startsWith('Arrow'))return
    e.preventDefault()
    point.x=clamp(point.x+(e.key==='ArrowRight'?.04:e.key==='ArrowLeft'?-.04:0),0,1)
    point.y=clamp(point.y+(e.key==='ArrowDown'?.05:e.key==='ArrowUp'?-.05:0),0,1)
    queue()
  })
  document.addEventListener('keydown',e=>{if(e.key==='Escape')lock(false)})
  document.addEventListener('pointerdown',e=>{if(locked&&!wipe.contains(e.target))lock(false)})
  wipe.addEventListener('focusout',e=>{if(locked&&e.relatedTarget&&!wipe.contains(e.relatedTarget))lock(false)})
  slider.addEventListener('input',()=>{if(point)queue()})
  for(const image of [brand,sample])image.addEventListener('load',queue)
  addEventListener('resize',()=>lock(false))
})()
