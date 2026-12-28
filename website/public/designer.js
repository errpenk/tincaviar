(() => {
  const panel=document.querySelector('#designer')
  const el=sel=>panel.querySelector(sel)
  const model=el('#showroom')
  const still=el('.design-still')
  const base=document.currentScript.src
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  const params=new URLSearchParams(location.search)
  const part=params.has('voce') && params.get('parte')
  if(part==='box'||part==='tin')model.dataset.part=part
  const state=panel.tinDesign={size:'30 g',material:'Tinplate',finish:'Gold',gift:part==='box',logo:'',boxLogo:'',scale:86,rotation:0,x:0,y:0,ink:'Original'}
  const script=path=>new Promise((resolve,reject)=>{
    const tag=document.createElement('script')
    tag.src=new URL(path,base)
    tag.onload=resolve
    tag.onerror=()=>reject(new Error('Impossibile caricare l’anteprima. Riprova.'))
    document.head.append(tag)
  })
  function preview(){
    const box=model.dataset.part?model.dataset.part==='box':state.gift && (!model.dataset.group || model.dataset.group==='gift')
    const file=box?'gift-preview':state.material==='Aluminium'?'aluminium-preview':'tincaviar'
    const src=new URL('images/'+file+'.webp',base).href
    if(still.src!==src)still.src=src
  }
  model.addEventListener('edit-group',()=>{
    if(!model.classList.contains('ready'))preview()
  })
  function update(reason){
    model.dataset.model=state.gift?'gift':state.finish.toLowerCase()
    if(still.hasAttribute('src') && !model.classList.contains('ready'))preview()
    model.dispatchEvent(new CustomEvent('design',{detail:reason}))
  }
  panel.updateDesign=update
  panel.dispatchEvent(new Event('designer-init'))
  const compare=document.querySelector('.wipe input')
  if(compare)compare.oninput=()=>compare.parentElement.style.setProperty('--cut',compare.value+'%')
  const story=document.getElementById('assembly')
  // The four shipping steps are readable even if the 3D module cannot start.
  if(story){
    const buttons=story.querySelectorAll('.pack-steps button')
    const scenes=story.querySelectorAll('.pack-scenes>div')
    story.showPackStep=n=>{
      if(buttons[n].hasAttribute('aria-current'))return
      buttons.forEach((button,i)=>{
        if(i===n)button.setAttribute('aria-current','step')
        else button.removeAttribute('aria-current')
        scenes[i].setAttribute('aria-hidden',i!==n)
        scenes[i].inert=i!==n
      })
    }
    buttons.forEach((button,i)=>button.onclick=()=>{
      if(!story.classList.contains('ready'))story.showPackStep(i)
    })
  }
  const fallback=()=>{
    preview()
    story?.classList.remove('travel')
    if(el('.proof-note'))return
    const note=document.createElement('span')
    note.className='proof-note'
    note.textContent='Qui vedi un’immagine di esempio. La richiesta includerà le tue scelte.'
    model.append(note)
  }
  model.addEventListener('unavailable',fallback)
  if(!window.WebGL2RenderingContext || !window.IntersectionObserver){fallback();return}
  if(!motion.matches)story?.classList.add('travel')
  // The header can open an inquiry before the designer enters view.
  let watch
  function load(){
    watch?.disconnect()
    preview()
    state.ready??=new Promise(done=>{
      panel.addEventListener('design-ready',done,{once:true})
      model.addEventListener('unavailable',done,{once:true})
      script('packing.js').catch(()=>model.dispatchEvent(new Event('unavailable')))
    })
  }
  if(panel.dataset.home!=='true')load()
  else{
    watch=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting))load()
    },{rootMargin:'540px'})
    document.querySelectorAll('#designer,#compare,#craft,#assembly,#anatomy').forEach(section=>watch.observe(section))
    panel.addEventListener('preview',load,{once:true})
  }
})()
