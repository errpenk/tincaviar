import {choices,defaults,normalizeOptions} from '../workshop/options.js'
import {copyMark} from '../workshop/order.js'

// Only the current tin logo is shared between pages. Everything else belongs
// to this project, including the independent artwork for the lid of the box.
export function initEditor(panel,readLogo){
  const el=sel=>panel.querySelector(sel)
  const all=sel=>Array.from(panel.querySelectorAll(sel))
  const state=panel.tinDesign,model=el('#showroom'),form=el('.config')
  const params=new URLSearchParams(location.search)
  const heads=all('.option-head'),fields=all('[data-field]')
  const buttons=all('[data-design-option]'),choicesUI=all('[data-choice]')
  const summary=Object.fromEntries(all('[data-summary]').map(node=>[node.dataset.summary,node]))
  const recap=document.querySelector('[data-project-summary]')
  const recapAction=document.querySelector('.compare-request')
  const hint=el('.file-hint'),boxHint=el('[data-box-hint]'),message=hint.textContent
  const options=state.options={...defaults}
  const picked=new Set()
  const clear=el('[data-clear-design]')
  // The homepage can still preview, save and export local designs when the
  // custom product is unpublished and WordPress has removed its quote buttons.
  const add=el('[data-work=add]'),addLabel=add?.textContent
  const canGift=!window.tcCatalog?.retired?.('caviar-gift-boxes')
  if(!add || (!canGift && model.dataset.part==='box'))delete model.dataset.part
  if(!canGift){
    state.gift=false
    el('[aria-controls=design-gift]').closest('.option-group').hidden=true
  }
  if(add && recapAction){
    const syncAction=()=>{
      recapAction.disabled=add.disabled
      recapAction.textContent=add.textContent
    }
    new MutationObserver(syncAction).observe(add,{attributes:true,attributeFilter:['disabled'],childList:true})
    syncAction()
  }
  let undo
  function forgetUndo(){
    undo=null
    text(clear,'Azzera tutto')
  }
  let chosenFinish=false,tinVersion=0,boxVersion=0
  const uploads=new Set()
  function pending(box,busy){
    if(busy)uploads.add(box)
    else uploads.delete(box)
    for(const action of all('[data-work=add],[data-work=save],[data-work=export],[data-quote=custom-caviar-tins]'))
      action.disabled=uploads.size>0
  }
  const part=model.dataset.part
  const boxOnly=part==='box'
  const guidance=boxOnly?'Le modifiche si applicano solo al cofanetto.':'Le modifiche si applicano solo alla lattina.'
  const value=key=>key==='gift'?(state.gift?'With gift box':'Tin only'):
    key==='size' && boxOnly?state.boxSize||state.size:state[key]
  const text=(node,label)=>{if(node.textContent!==label)node.textContent=label}
  if(part){
    for(const head of heads){
      const key=head.querySelector('[data-summary]').dataset.summary
      head.closest('.option-group').hidden=boxOnly?!['gift','size'].includes(key):key==='gift'
    }
    el('[data-design-option=gift]').closest('.chip-row').hidden=true
    el('.project-links [data-quote=custom-caviar-tins]').hidden=true
    const heading=el('.design-info h1')
    if(heading)text(heading,boxOnly?'Personalizza il cofanetto':'Personalizza la lattina')
    text(el('.design-guidance'),guidance)
    text(clear,'Ripristina')
    add.disabled=true
  }
  function refresh(){
    for(const b of buttons){
      const key=b.dataset.designOption,on=b.value===value(key)
      b.setAttribute('aria-pressed',on)
      if(!on)continue
      text(summary[key],b.textContent.trim())
      if(key==='size'){
        text(el('[data-weight]'),b.value)
        text(el('[data-measurement]'),b.dataset.measure)
        text(el('[data-size-note]'),b.value+'  ·  '+b.dataset.measure)
      }
    }
    const o=options
    if(part)text(el('.design-guidance'),state.gift && state.boxSize && state.boxSize!==state.size?
      'Lattina da '+state.size+' e cofanetto per '+state.boxSize+'. Verifica la compatibilità.':guidance)
    for(const b of choicesUI)b.setAttribute('aria-pressed',b.value===o[b.dataset.choice])
    for(const button of all('[data-ink]'))button.setAttribute('aria-pressed',button.dataset.ink===state.ink)
    const shown={tinLogo:!!model.artwork,boxLogo:!!model.boxArtwork,color:state.finish==='Custom',label:o.method==='label',seal:o.seal!=='none',
      gift:state.gift,box:state.gift && o.boxMode==='independent'}
    for(const node of all('[data-when]'))node.hidden=!shown[node.dataset.when]
    const swatch=shown.color?o.color:{Gold:'#d7b575',Silver:'#b6b9bc',Black:'#222222'}[state.finish]
    panel.style.setProperty('--design-color',swatch)
    if(shown.color)text(summary.finish,o.colorRef.trim() || o.color.toUpperCase())
    if(o.closure!=='standard')text(summary.material,summary.material.textContent+' · '+choices.closure[o.closure])
    text(summary.art,choices.location[o.location])
    text(summary.label,(shown.seal?(o.method==='label'?'Etichetta':'Stampa')+' · Sigillo':choices.method[o.method]))
    if(shown.box)text(summary.gift,'Su misura')
    else if(boxOnly)text(summary.gift,o.boxMode==='match' && state.boxMatch?
      state.boxMatch.logo||state.boxMatch.brand||choices.boxMode.plain:choices.boxMode[o.boxMode])
    if(recap)text(recap,[summary.size,summary.finish,summary.gift].map(n=>n.textContent).join(' · '))
    text(summary.extra,o.other.trim() || o.trace.trim()?'Aggiunte':'')
    for(const field of fields){
      const v=o[field.dataset.field]
      if(field.type==='checkbox')field.checked=v
      else if(field.value!==String(v))field.value=v
      if(field.type==='range')text(field.nextElementSibling,v+'%')
    }
    for(const [sel,key,unit] of [['[data-scale]','scale','%'],['[data-angle]','rotation','°']]){
      const input=el(sel)
      input.value=state[key]
      text(input.nextElementSibling,state[key]+unit)
    }
    text(el('[data-file-name]'),state.logo||'Carica il logo')
    text(el('[data-box-name]'),state.boxLogo||'Carica il logo del cofanetto')
    el('[data-remove]').hidden=el('.art-options').hidden=!model.artwork
    el('[data-place]').hidden=o.location==='body'
    el('[data-box-remove]').hidden=!model.boxArtwork
    el('[data-box-options]').hidden=!model.boxArtwork && !o.boxText
    el('[data-field=bodyColor]').closest('label').hidden=!(o.bodyText || !model.artwork && o.location!=='lid')
    el('[data-field=textColor]').closest('label').hidden=!(o.brand || o.variety || o.caption || o.showWeight)
    el('[data-field=boxInk]').closest('label').hidden=!o.boxText && (!model.boxArtwork || o.boxOriginal)
  }
  function update(reason){
    if(undo && reason!=='clear')forgetUndo()
    refresh()
    panel.updateDesign(reason)
  }
  function contrast(){
    const dark=hex=>{
      const [r,g,b]=hex.slice(1).match(/../g).map(pair=>parseInt(pair,16))
      return r*.299+g*.587+b*.114<133
    }
    const shell=state.finish==='Black'||(state.finish==='Custom'&&dark(options.color))
    const paper=options.method==='label'?dark(options.labelColor):shell
    if(!picked.has('textColor'))options.textColor=paper?'#d6b578':defaults.textColor
    if(!picked.has('bodyColor'))options.bodyColor=shell?'#d6b578':defaults.bodyColor
  }
  function expand(head){
    const group=head?.querySelector('[data-summary]').dataset.summary||''
    model.dataset.group=group
    el('[data-size-note]').hidden=group!=='size'
    model.dispatchEvent(new CustomEvent('edit-group',{detail:group}))
    for(const other of heads){
      other.setAttribute('aria-expanded',other===head)
      other.nextElementSibling.inert=other!==head
    }
  }
  function revealGroup(button){
    if(button.nextElementSibling.inert || document.querySelector('dialog[open]'))return
    const view=window.visualViewport
    if(view && view.scale!==1)return
    const header=document.querySelector('.header').offsetHeight
    const group=button.parentElement.getBoundingClientRect()
    if(!matchMedia('(max-width:780px)').matches){
      if(group.top<header || group.top>innerHeight-164)button.scrollIntoView({block:'start'})
      return
    }
    // Fit the whole group between the sticky preview and actions. For tall
    // groups, keep the heading in view and let the rest scroll normally.
    const stacked=getComputedStyle(model.parentElement).display==='block'
    const top=header+(stacked?model.offsetHeight:0)+8
    const actions=form.querySelector('.design-actions')?.getBoundingClientRect()
    const bottom=Math.min(view?.height??innerHeight,actions?.top??innerHeight)
    if(group.top<top || group.bottom>bottom)window.scrollBy({top:group.top-top})
  }
  function edit(enable=true){
    form.hidden=!enable
    panel.classList.toggle('is-editing',enable)
    if(panel.getBoundingClientRect().top<document.querySelector('.header').offsetHeight-3)
      panel.scrollIntoView({block:'start'})
    if(!enable)el('[data-edit]').focus({preventScroll:true})
  }
  el('[data-edit]')?.addEventListener('click',()=>{
    edit()
    const head=heads.find(h=>h.getAttribute('aria-expanded')==='true') || heads[0]
    head.focus({preventScroll:true})
  })
  el('[data-done]')?.addEventListener('click',()=>{expand(null);edit(false)})
  function restore(){
    Object.assign(state,{x:0,y:0,rotation:0,scale:86})
  }
  el('[data-restore]').onclick=()=>{restore();update('placement')}
  el('[data-center]').onclick=()=>{state.x=state.y=0;update('placement')}
  el('[data-place]').onclick=()=>el('[data-pose=top]').click()
  function setImage(image,name,box=false,saved){
    if(box){
      model.boxArtwork=image
      state.boxLogo=name
      state.boxLogoFile=image?.logoFile||null
      boxHint.classList.remove('bad')
      text(boxHint,image?'Il logo del cofanetto è indipendente da quello della lattina.':message)
      return
    }
    model.artwork=image
    state.logo=name
    state.logoFile=image?.logoFile||null
    state.ink=image?.lowContrast?'White':'Original'
    restore()
    if(image&&saved)for(const key of ['scale','rotation','ink','x','y'])state[key]=saved[key]??state[key]
    hint.classList.remove('bad')
    text(hint,image?.lowContrast?'Logo in bianco per il contrasto.':message)
  }
  // Clearing starts a fresh draft. Detach from any existing project or
  // quote row so a subsequent save cannot accidentally replace that record.
  clear.onclick=()=>{
    if(part){el('[data-work=resume]').click();return}
    tinVersion++
    boxVersion++
    uploads.clear()
    pending(false,false)
    expand(null)
    const url=new URL(location.href)
    if(undo){
      const previous=undo
      forgetUndo()
      chosenFinish=previous.chosenFinish
      for(const field of previous.picked)picked.add(field)
      Object.assign(options,previous.options)
      Object.assign(state,previous.base)
      setImage(previous.image,previous.logo,false,previous.placement)
      setImage(previous.box,previous.boxName,true)
      history.replaceState(history.state,'',previous.url)
      if(add)text(add,previous.addLabel)
      update('resume')
    }else{
      const {size,material,finish,gift,logo,boxLogo,scale,rotation,x,y,ink}=state
      undo={base:{size,material,finish,gift,boxMatch:state.boxMatch,boxSize:state.boxSize},options:{...options},picked:[...picked],chosenFinish,
        placement:{scale,rotation,x,y,ink},logo,boxName:boxLogo,image:model.artwork,box:model.boxArtwork,
        url:url.href,addLabel:add?.textContent}
      for(const key of ['material','gift','voce','progetto'])url.searchParams.delete(key)
      history.replaceState(history.state,'',url)
      if(add)text(add,addLabel)
      picked.clear()
      chosenFinish=false
      Object.assign(options,defaults)
      Object.assign(state,{size:'30 g',material:'Tinplate',finish:'Gold',gift:false,boxSize:undefined,boxMatch:undefined})
      setImage(null,'')
      setImage(null,'',true)
      text(clear,'Annulla')
      update('clear')
    }
  }
  panel.applyLogo=(image,data)=>{
    setImage(image,data?.logo||'',false,data)
    update('shared')
  }
  async function upload(file,box){
    if(!file || part && box!==boxOnly)return
    if(form.hidden)edit()
    forgetUndo()
    const ticket=box?++boxVersion:++tinVersion
    const current=()=>ticket===(box?boxVersion:tinVersion)
    const note=box?boxHint:hint
    expand(el(box?'[aria-controls=design-gift]':'[aria-controls=design-art]'))
    pending(box,true)
    note.classList.remove('bad')
    note.textContent='Creazione dell’anteprima…'
    try{
      const image=await readLogo(file)
      if(!current())return
      if(box)options.boxOriginal=!image.lowContrast
      setImage(image,file.name,box)
      update(box?'boxLogo':'logo')
    }catch(error){
      if(!current())return
      note.classList.add('bad')
      note.textContent=error.message
    }finally{if(current())pending(box,false)}
  }
  for(const box of [false,true]){
    const input=el(box?'#box-logo-file':'#logo-file')
    const button=el(box?'[data-box-upload]':'[data-upload]')
    button.onclick=()=>input.click()
    input.onchange=()=>{upload(input.files[0],box);input.value=''}
    el(box?'[data-box-remove]':'[data-remove]').onclick=()=>{
      if(box)boxVersion++
      else tinVersion++
      pending(box,false)
      setImage(null,'',box)
      update(box?'boxLogo':'logo')
      button.focus({preventScroll:true})
    }
  }
  panel.addEventListener('dragover',e=>{e.preventDefault();panel.classList.add('dragging')})
  panel.addEventListener('dragleave',e=>{if(!panel.contains(e.relatedTarget))panel.classList.remove('dragging')})
  panel.addEventListener('drop',e=>{
    e.preventDefault()
    panel.classList.remove('dragging')
    if(boxOnly && options.boxMode!=='independent')options.boxMode='independent'
    upload(e.dataTransfer.files[0],boxOnly || !!e.target.closest('[data-when=box]'))
  })
  form.addEventListener('input',e=>{
    const input=e.target,key=input.dataset.field
    if(key){
      options[key]=input.type==='checkbox'?input.checked:input.type==='range'?input.valueAsNumber:input.value
      if(['bodyColor','textColor'].includes(key))picked.add(key)
      if(['labelColor','color'].includes(key))contrast()
      if(['colorRef','trace','other'].includes(key)){forgetUndo();refresh()}
      else update(key)
    }else if(input.hasAttribute('data-angle')||input.hasAttribute('data-scale')){
      const angle=input.hasAttribute('data-angle')
      state[angle?'rotation':'scale']=input.valueAsNumber
      update(angle?'placement':'scale')
    }
  })
  form.addEventListener('click',e=>{
    const button=e.target.closest('button')
    if(!button)return
    const {designOption:key,ink,choice}=button.dataset
    if(button.classList.contains('option-head')){
      const open=button.getAttribute('aria-expanded')!=='true'
      expand(open?button:null)
      if(open){
        // The previous group may still be collapsing above this one.
        Promise.allSettled(form.getAnimations({subtree:true}).map(a=>a.finished)).then(()=>revealGroup(button))
      }
    }else if(key){
      if(key==='gift'&&!canGift)return
      if(key==='size' && boxOnly){
        if(state.boxSize)state.boxSize=button.value
        else state.size=button.value
        update('boxSize')
        return
      }
      state[key]=key==='gift'?button.value==='With gift box':button.value
      if(key==='finish')chosenFinish=true
      if(key==='material'&&!chosenFinish)state.finish=state.material==='Aluminium'?'Silver':'Gold'
      if(key==='finish'||key==='material')contrast()
      update(key)
    }else if(ink){
      state.ink=ink
      text(hint,message)
      update('ink')
    }else if(choice){
      if(choice==='boxMode' && button.value==='match'){
        state.boxMatch=boxOnly?copyMark(state):undefined
        model.matchArtwork=boxOnly?model.artwork:null
      }
      options[choice]=button.value
      if(choice==='method')contrast()
      update(choice)
    }
  })
  panel.resume=async data=>{
    const ticket=++tinVersion,boxTicket=++boxVersion
    if(uploads.size){uploads.clear();pending(false,false)}
    const [image,boxImage,match]=await Promise.all([data.logoFile,data.boxLogoFile,data.boxMatch?.logoFile].map(file=>file?readLogo(file):null))
    if(ticket!==tinVersion||boxTicket!==boxVersion)return
    for(const key of ['material','finish','size','gift','boxSize','boxMatch'])state[key]=data[key]
    model.matchArtwork=match
    const saved=normalizeOptions(data.options)
    Object.assign(options,saved)
    picked.clear()
    contrast()
    for(const key of ['textColor','bodyColor']){
      if(data.options?.[key] && options[key]!==saved[key])picked.add(key)
    }
    Object.assign(options,saved)
    chosenFinish=true
    setImage(image,data.logo||'',false,data)
    setImage(boxImage,data.boxLogo||'',true)
    if(form.hidden)edit()
    update('resume')
    if(part){
      expand(boxOnly?el('[aria-controls=design-gift]'):null)
      add.disabled=false
    }
  }
  if(params.get('material')==='aluminium'){state.material='Aluminium';state.finish='Silver'}
  if(canGift && params.get('gift')==='1')state.gift=true
  update()
  if(add && (params.has('progetto') || params.has('voce')))el('[data-work=resume]').click()
}
