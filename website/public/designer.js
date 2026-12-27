(() => {
  const panel=document.querySelector('#designer')
  const el=sel=>panel.querySelector(sel)
  const model=el('#showroom')
  const form=el('.config')
  const file=el('#logo-file')
  const hint=el('.file-hint')
  const slider=el('.art-options input')
  const artwork=el('.art-options')
  const state=panel.tinDesign={size:'30 g',material:'Tinplate',finish:'Gold',gift:false,logo:'',scale:86,ink:'Original'}
  const base=document.currentScript.src
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  let source=null,revision=0,decoder,chosenFinish=false
  const script=path=>new Promise((resolve,reject)=>{
    const tag=document.createElement('script')
    tag.src=new URL(path,base)
    tag.onload=resolve
    tag.onerror=()=>reject(new Error('Impossibile caricare l’anteprima. Riprova.'))
    document.head.append(tag)
  })
  function update(reason){
    model.dataset.model=state.gift?'gift':state.finish.toLowerCase()
    if(!model.classList.contains('ready')){
      const file=state.gift?'gift-preview':state.material==='Aluminium'?'aluminium-preview':'tincaviar'
      el('.design-still').src=new URL('images/'+file+'.webp',base)
    }
    model.dispatchEvent(new CustomEvent('design',{detail:reason}))
  }
  function edit(enable=true){
    form.hidden=!enable
    panel.classList.toggle('is-editing',enable)
    if(panel.getBoundingClientRect().top<document.querySelector('.header').offsetHeight-3)
      panel.scrollIntoView({block:'start'})
    if(!enable)el('[data-edit]').focus({preventScroll:true})
  }
  el('[data-edit]')?.addEventListener('click',()=>{edit();el('.art-drop').focus({preventScroll:true})})
  el('[data-done]')?.addEventListener('click',()=>edit(false))
  panel.querySelectorAll('[data-upload]').forEach(button=>button.onclick=()=>file.click())
  const message=hint.textContent
  function select(selector,active){
    panel.querySelectorAll(selector).forEach(b=>b.setAttribute('aria-pressed',active(b)))
  }
  function showFile(image,name){
    source=image
    state.logo=name
    state.logoFile=image?.logoFile || null
    state.ink=image?.lowContrast?'White':'Original'
    slider.value=state.scale=86
    el('output').textContent='86%'
    select('[data-ink]',b=>b.dataset.ink===state.ink)
    el('[data-file-name]').textContent=name || 'Carica il logo'
    el('[data-remove]').hidden=artwork.hidden=!image
    hint.classList.remove('bad')
    hint.textContent=image?'Il logo e l’anteprima 3D appariranno nel riepilogo della richiesta.':message
    if(image?.lowContrast)hint.textContent='Per migliorare il contrasto, il logo appare in bianco. Scegli «Originale» per ripristinarne i colori.'
    model.artwork=source
    update('logo')
  }
  async function upload(f){
    if(!f)return
    edit()
    const ticket=++revision
    hint.classList.remove('bad')
    hint.textContent='Creazione dell’anteprima…'
    try{
      await (decoder??=script('artwork.js').catch(e=>{decoder=null;throw e}))
      const image=await panel.readLogo(f)
      if(ticket===revision)showFile(image,f.name)
    }catch(error){
      if(ticket!==revision)return
      hint.classList.add('bad')
      hint.textContent=error.message
    }
  }
  file.addEventListener('change',()=>{upload(file.files[0]);file.value=''})
  panel.addEventListener('dragover',e=>{e.preventDefault();panel.classList.add('dragging')})
  panel.addEventListener('dragleave',e=>{if(!panel.contains(e.relatedTarget))panel.classList.remove('dragging')})
  panel.addEventListener('drop',e=>{
    e.preventDefault()
    panel.classList.remove('dragging')
    upload(e.dataTransfer.files[0])
  })
  el('[data-remove]').onclick=()=>{revision++;showFile(null,'');el('.art-drop').focus({preventScroll:true})}
  slider.oninput=()=>{
    state.scale=slider.valueAsNumber
    el('output').textContent=state.scale+'%'
    update('scale')
  }
  function choose(button){
    const key=button.dataset.designOption
    select('[data-design-option="'+key+'"]',b=>b===button)
    if(key==='size')el('[data-measurement]').textContent=button.dataset.measure
    state[key]=key==='gift'?button.value==='With gift box':button.value
    if(key!=='material')button.closest('.option-group').querySelector('.option-head span').textContent=button.textContent.trim()
    // Keep an explicitly selected finish when comparing the two metals.
    else if(!chosenFinish)choose(el(state.material==='Aluminium'?'[value="Silver"]':'[value="Gold"]'))
  }
  form.addEventListener('click',e=>{
    const button=e.target.closest('button')
    if(!button)return
    const key=button.dataset.designOption
    if(button.classList.contains('option-head')){
      form.querySelectorAll('.option-head').forEach(head=>{
        const expand=head===button && head.getAttribute('aria-expanded')!=='true'
        head.setAttribute('aria-expanded',expand)
        head.nextElementSibling.inert=!expand
      })
    }else if(key){
      if(key==='finish')chosenFinish=true
      choose(button)
      update(key)
    }else if(button.dataset.ink){
      select('[data-ink]',b=>b===button)
      state.ink=button.dataset.ink
      update('ink')
    }
  })
  const params=new URLSearchParams(location.search)
  if(params.get('material')==='aluminium')choose(el('[value="Aluminium"]'))
  if(params.get('gift')==='1')choose(el('[value="With gift box"]'))
  update()
  const compare=document.querySelector('.wipe input')
  if(compare)compare.oninput=()=>compare.parentElement.style.setProperty('--cut',compare.value+'%')
  const story=document.getElementById('assembly')
  const fallback=()=>{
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
    state.ready??=new Promise(done=>{
      panel.addEventListener('design-ready',done,{once:true})
      model.addEventListener('unavailable',done,{once:true})
      script('packing.js').catch(()=>{fallback();done()})
    })
  }
  if(panel.dataset.home!=='true')load()
  else{
    watch=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting))load()
    },{rootMargin:'540px'})
    document.querySelectorAll('#designer,#compare,#assembly,#anatomy').forEach(section=>watch.observe(section))
    panel.addEventListener('preview',load,{once:true})
  }
})()
