(()=>{
  const frames=document.querySelector('.frames')
  if(!frames)return
  const shots=[...frames.querySelectorAll('img')]
  const dialog=document.querySelector('.enlarged')
  const focus=dialog.querySelector('img')
  const index=()=>Math.max(0,Math.min(shots.length-1,Math.round(frames.scrollLeft/frames.clientWidth)))
  const count=document.querySelector('.angle-tools span')
  const angles=document.querySelectorAll('[data-angle]')
  const zoom=dialog.querySelector('.detail-zoom')
  const origin={x:50,y:50}
  function pan(x,y){
    origin.x=Math.min(100,Math.max(0,x))
    origin.y=Math.min(100,Math.max(0,y))
    focus.style.transformOrigin=origin.x+'% '+origin.y+'%'
  }
  const pad=n=>String(n).padStart(2,'0')
  let active=-1
  function sync(){
    const n=index()
    if(n===active)return
    active=n
    if(count)count.textContent=pad(n+1)+' / '+pad(shots.length)
    angles.forEach((button,i)=>button.setAttribute('aria-current',i===n))
    shots.forEach((shot,i)=>shot.parentElement.tabIndex=i===n?0:-1)
  }
  angles.forEach((button,i)=>button.onclick=()=>frames.scrollTo({left:i*frames.clientWidth}))
  function magnify(on,x=50,y=50){
    pan(x,y)
    focus.classList.toggle('zoomed',on)
    zoom.setAttribute('aria-pressed',on)
    zoom.setAttribute('aria-label',on?'Ripristina l’immagine':'Ingrandisci il dettaglio')
  }
  let current=0
  function select(n){
    current=(n+shots.length)%shots.length
    focus.src=shots[current].src
    focus.alt=shots[current].alt
    magnify(false)
  }
  function show(n){
    select(n)
    dialog.showModal()
  }
  function rotate(step){
    if(dialog.open)select(current+step)
    else frames.scrollTo({left:((index()+step+shots.length)%shots.length)*frames.clientWidth})
  }
  document.querySelectorAll('[data-rotate]').forEach(button=>button.onclick=()=>rotate(Number(button.dataset.rotate)))
  for(const button of document.querySelectorAll('[data-finish]')){
    button.addEventListener('click',()=>{
      const tone=button.dataset.finish
      const key=tone==='gold'?'vacuum':'vacuum-'+tone
      shots.forEach((img,i)=>{
        img.src=new URL(key+(i?'-detail':'')+'.webp',img.src).href
        img.alt='Lattina sottovuoto color '+button.textContent.trim().toLowerCase()+' in 3D · '+(i?'dettaglio':'vista d’insieme')
      })
    })
  }
  frames.onscroll=sync
  shots.forEach((img,n)=>img.parentElement.onclick=()=>show(n))
  document.querySelector('.expand-view').onclick=()=>show(index())
  dialog.querySelector('[autofocus]').onclick=()=>dialog.close()
  dialog.onclose=()=>frames.scrollTo({left:current*frames.clientWidth,behavior:'instant'})
  let start,moved=false
  zoom.onpointerdown=e=>{
    if(!e.isPrimary || e.button!==0)return
    moved=false
    start={x:e.clientX,y:e.clientY,origin:{...origin}}
    zoom.setPointerCapture(e.pointerId)
  }
  zoom.onpointercancel=()=>{start=null}
  zoom.onpointerup=e=>{
    if(!e.isPrimary||!start)return
    const dx=e.clientX-start.x,dy=e.clientY-start.y
    start=null
    moved=Math.hypot(dx,dy)>8
    if(Math.abs(dx)>48 && Math.abs(dx)>Math.abs(dy) && !focus.classList.contains('zoomed'))rotate(dx<0?1:-1)
  }
  zoom.onclick=e=>{
    if(e.detail && moved)return
    const rect=zoom.getBoundingClientRect()
    magnify(!focus.classList.contains('zoomed'),e.detail?(e.clientX-rect.x)*100/rect.width:50,e.detail?(e.clientY-rect.y)*100/rect.height:50)
  }
  zoom.onpointermove=e=>{
    if(!focus.classList.contains('zoomed') || !e.isPrimary)return
    const rect=zoom.getBoundingClientRect()
    if(e.pointerType==='mouse')pan((e.clientX-rect.x)*100/rect.width,(e.clientY-rect.y)*100/rect.height)
    else if(start)pan(start.origin.x-(e.clientX-start.x)*100/rect.width,start.origin.y-(e.clientY-start.y)*100/rect.height)
  }
  for(const area of [dialog,document.querySelector('.stills')])area.onkeydown=e=>{
    if(shots.length<2||!['ArrowLeft','ArrowRight'].includes(e.key))return
    e.preventDefault()
    rotate(e.key==='ArrowRight'?1:-1)
  }
  sync()
})()
