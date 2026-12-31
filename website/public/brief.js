import {detailZoom} from '../src/image-zoom.js'

(()=>{
  const frames=document.querySelector('.frames')
  if(!frames)return
  const shots=[...frames.querySelectorAll('img')]
  const dialog=document.querySelector('.enlarged')
  const focus=dialog.querySelector('img')
  const panRange=detailZoom(focus,focus,2)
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
    // Keep Enter on the visible shot after an arrow key or a swipe.
    if(frames.contains(document.activeElement))shots[n].parentElement.focus({preventScroll:true})
  }
  angles.forEach((button,i)=>button.onclick=()=>frames.scrollTo({left:i*frames.clientWidth}))
  function magnify(on,x=50,y=50){
    pan(x,y)
    focus.classList.toggle('zoomed',on)
    zoom.setAttribute('aria-pressed',on)
    zoom.setAttribute('aria-label',on?'Ripristina l’immagine':'Ingrandisci il dettaglio')
  }
  // Keep the gallery usable even before the 3D viewer loads or without WebGL.
  const door=document.querySelector('[data-gallery-door]')
  if(door){
    const viewer=document.querySelector('#showroom')
    const fallback=viewer.querySelector('.model-still')
    const photos=shots.map(img=>{
      const caption=img.closest('figure').querySelector('figcaption')
      return {img,src:img.src,alt:img.alt,caption,title:caption.textContent}
    })
    function showDoor(open){
      viewer.dataset.door=open?'open':'closed'
      door.setAttribute('aria-expanded',String(open))
      door.textContent=open?'Chiudi':'Apri'
      door.setAttribute('aria-label',door.textContent+' lo sportello')
      photos.forEach(({img,src,alt,caption,title},i)=>{
        img.src=open?src:src.replace('/studio/sterilizer','/studio/sterilizer-closed')
        img.alt=open?alt:alt+' · sportello chiuso'
        caption.textContent=open?title:i?'Vista laterale':'Sportello chiuso'
      })
      fallback.src=shots[0].src
      fallback.alt=shots[0].alt
      if(dialog.open)select(current)
    }
    viewer.addEventListener('doorchange',event=>showDoor(event.detail))
    door.addEventListener('click',()=>{
      const open=viewer.dataset.door==='closed'
      viewer.dispatchEvent(new CustomEvent('doorchange',{detail:open}))
    })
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
  const originalShots=shots.map(img=>({src:img.src,alt:img.alt}))
  const studioURL=new URL('images/studio/',document.currentScript.src)
  for(const button of document.querySelectorAll('[data-finish]')){
    button.addEventListener('click',()=>{
      const tone=button.dataset.finish
      const key=tone==='gold'?'vacuum':'vacuum-'+tone
      shots.forEach((img,i)=>{
        if(i>1||(tone==='gold'&&!originalShots[i].src.startsWith(studioURL.href))){
          Object.assign(img,originalShots[i])
          return
        }
        img.src=new URL(key+(i?'-detail':'')+'.webp',studioURL).href
        img.alt='Lattina sottovuoto color '+button.textContent.trim().toLowerCase()+' · '+(i?'dettaglio':'vista d’insieme')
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
    else if(start)pan(start.origin.x-(e.clientX-start.x)*100/(rect.width*panRange()),start.origin.y-(e.clientY-start.y)*100/(rect.height*panRange()))
  }
  for(const area of [dialog,document.querySelector('.stills')])area.onkeydown=e=>{
    if(shots.length<2||!['ArrowLeft','ArrowRight'].includes(e.key))return
    e.preventDefault()
    rotate(e.key==='ArrowRight'?1:-1)
  }
  sync()
})()
