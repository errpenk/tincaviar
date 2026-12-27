// Update the editorial panel only when a desktop visitor lingers on a link.
(()=>{
  const menu=document.getElementById('menu')
  const feature=menu.querySelector('.menu-feature')
  const base=document.currentScript.src
  const motion=matchMedia('(prefers-reduced-motion:no-preference)')
  if(document.getElementById('dimensions')){
    const links=menu.querySelectorAll('[data-catalog="caviar-tins"] a')
    function currentSection(){
      const target=location.hash==='#dimensions'?'#dimensions':'#empty'
      for(const link of links){
        if(link.hash===target)link.setAttribute('aria-current','location')
        else link.removeAttribute('aria-current')
      }
    }
    addEventListener('hashchange',currentSection)
    currentSection()
  }
  let timer,current
  async function show(link){
    const src=link.dataset.preview
    const photo=src?new Image():document.createElement('div')
    if(src){
      photo.alt=''
      photo.src=new URL(src.slice(1),base).href
      try{await photo.decode()}catch{return}
    }else{
      photo.className='no-photo'
      photo.textContent='Immagine non disponibile'
    }
    if(!menu.open||current!==link)return
    feature.href=link.href
    feature.querySelector('span').textContent=link.textContent==='Tutti'?link.closest('.menu-group').querySelector('.menu-title').textContent:link.textContent
    feature.querySelector('small').textContent='Scopri di più'
    const frame=feature.querySelector('.menu-frame')
    const previous=frame.lastElementChild
    if(photo.src===previous.src)return
    if(!motion.matches)return frame.replaceChildren(photo)
    frame.append(photo)
    const reveal=photo.animate([{opacity:0,transform:'scale(1.035)'},{opacity:1,transform:'none'}],{duration:480,easing:'cubic-bezier(.22,.61,.36,1)'})
    reveal.onfinish=()=>previous.remove()
  }
  function select(link,delay=120){
    if(!link||link===current||!feature.offsetWidth)return
    clearTimeout(timer)
    current=link
    timer=setTimeout(()=>show(link),delay)
  }
  function preview(e){
    select(e.target.closest('a[data-preview]'))
  }
  menu.addEventListener('pointerover',preview)
  menu.addEventListener('focusin',preview)
  for(const section of menu.querySelectorAll('details')){
    function overview(){
      if(section.open)select(section.querySelector('a[aria-current]')||section.querySelector('a[data-preview]'),0)
    }
    section.addEventListener('toggle',overview)
    overview()
  }
  menu.addEventListener('close',()=>{current=null;clearTimeout(timer)})
})()
