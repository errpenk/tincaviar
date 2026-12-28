import * as local from './storage.js'
import {accountStorage} from './account.js'
import {quoteHistory} from './quote-history.js'
import {newId as id,canEdit,nextRevision} from './revision.js'
import {formats,number,quantityText,specifications,quoteEntry,quoteParts,isPair,keepPart,partDesign,editorDesign,mergeDesign,totals,quantityLimits,readQuantity,restoreItem,designPreview,snapshotDesign,designLines,requestDesign,isSpecial,isCustomized,quotePayload,quoteText,contacts} from './order.js'
import {splitProof,mergeProof} from './proof.js'
import {icon} from '../icons.mjs'
import {contactPhone,parseInternational} from '../phone.mjs'
import {inquiryLabels,quoteContactFields} from '../quote.mjs'

const escape=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const subjects={tin:'Solo lattina',case:'Solo cofanetto',set:'Cofanetto con lattina'}
const modes={current:'Vista attuale',studio:'Aperta',closed:'Chiusa',top:'Dall’alto',side:'Profilo'}
const angles={current:'Vista attuale',open:'Lattina aperta',top:'Lattina dall’alto',side:'Lattina di profilo',closed:'Cofanetto chiuso',box:'Esterno dall’alto'}
const file=(blob,name)=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(blob)
  a.download='TinCaviar-'+name
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
export function init(base,catalog,fit){
  window.tcCatalog?.quote(document.getElementById('tq-dialog'),catalog,formats)
  const copy=Object.fromEntries(Object.entries(inquiryLabels).map(([key,value])=>[key,window.tcCatalog?.text(value)??value]))
  const label=key=>escape(copy[key])
  let db=window.tcAccount?accountStorage(local,window.tcAccount):local
  // Only an empty, unsynced guest request can fall back to page memory.
  // Never replace an account list or a list the buyer is editing.
  async function guestRequest(operation){
    try{return await operation()}
    catch(error){
      if(db!==local || items.length || editingRow() ||
         !['SecurityError','NotAllowedError','InvalidStateError'].includes(error?.name))throw error
      db=local.temporaryQuote()
      return operation()
    }
  }
  const panel=document.querySelector('#designer')
  const counter=document.querySelector('#bag-count')
  const url=path=>new URL(path,base)
  const home=document.querySelector('link[rel=home]').href
  const endpoint=new URL(document.querySelector('#tc-account,meta[name="tc-login"]')?'api/quote?catalog=wordpress':'api/quote',home)
  const recipient=window.tcCatalog?.email||'info@tincaviar.com'
  const page=slug=>new URL(slug+'/'+(location.protocol==='file:'?'index.html':''),home)
  const custom='custom-caviar-tins'
  const editingRow=()=>new URL(location.href).searchParams.get('voce')
  const editingPart=()=>panel?.querySelector('#showroom')?.dataset.part
  const differentSizes=d=>!!d.boxSize && d.boxSize!==d.size
  const retired=slug=>window.tcCatalog?.retired?.(slug)
  const unavailable=(design,part)=>retired(custom) || (part!=='tin' && design?.gift && retired('caviar-gift-boxes'))
  const discontinued='Questo prodotto non è più disponibile. La lista è invariata.'
  let opened
  const projectId=()=>new URL(location.href).searchParams.get('progetto')
  const dialog=document.createElement('dialog')
  dialog.className='tc-work'
  dialog.setAttribute('aria-labelledby','tc-title')
  dialog.innerHTML=`<header class="tq-head"><div class="tc-toolbar"><button class="bare" data-act="back" aria-label="Indietro" hidden>${icon('prev')}</button>
    <h2 tabindex="-1" autofocus id="tc-title"></h2><button class="bare" data-act="close" aria-label="Chiudi">${icon('close')}</button></div>
    <nav class="tc-steps" aria-label="Passaggi della richiesta"></nav></header>
    <div class="tc-body"></div><footer><div class="tc-status" role="status"></div><div class="tc-foot"></div></footer>`
  document.body.append(dialog)
  fit(dialog)
  const el=sel=>dialog.querySelector(sel)
  const body=el('.tc-body'),foot=el('.tc-foot'),status=el('.tc-status')
  function errorMessage(error){
    if(error?.userMessage)return error.userMessage
    if(error?.name==='QuotaExceededError')return 'Spazio esaurito. Libera spazio sul dispositivo e riprova.'
    if(['SecurityError','InvalidStateError','NotAllowedError'].includes(error?.name))
      return 'Il browser non consente il salvataggio. Apri il sito in una finestra normale e consenti i dati del sito.'
    if(['UnknownError','DataCloneError','NotReadableError'].includes(error?.name))
      return 'Impossibile salvare il progetto con le immagini. Controlla i file del logo e riprova.'
    return 'Operazione non riuscita. Riprova senza chiudere la pagina.'
  }
  let urls=[],items=[],entries=[],projects=[],busy=false,files,back,editing,undo,projectDraft,lastRequest,defaultRow,lastDirect
  panel?.querySelector('#showroom').addEventListener('design',event=>{
    if(event.detail==='clear'||event.detail==='resume')defaultRow=lastDirect=null
  })
  const imageURL=blob=>{
    const src=URL.createObjectURL(blob)
    urls.push(src)
    return src
  }
  function clean(){urls.forEach(src=>URL.revokeObjectURL(src));urls=[]}
  function steps(current){
    if(!current)return ''
    return ['Prodotti','Contatti','Conferma'].map((name,i)=>{
      const step=i+1
      const content=`<b>0${step}</b>${name}`
      if(step<current)return `<button type="button" class="bare" data-act="${i?'contact':'bag'}">${content}</button>`
      return `<span${step===current?' aria-current="step"':''}>${content}</span>`
    }).join('')
  }
  function show(title,html,actions='',parent=null,step=0){
    clearReview()
    dialog.dataset.step=step
    el('.tc-steps').innerHTML=steps(step)
    el('#tc-title').textContent=title
    el('[data-act=back]').hidden=!parent
    back=parent
    body.innerHTML=html
    foot.innerHTML=actions
    status.textContent=''
    if(!dialog.open)dialog.showModal()
    dialog.scrollTop=body.scrollTop=0
    el('#tc-title').focus({preventScroll:true})
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
      body.animate([{opacity:.25,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:200,easing:'ease-in-out'})
  }
  // Native Back and the toolbar use the same screens. Wait for in-flight
  // edits before restoring and never use navigation to repeat a submission.
  let pendingStep
  const visit=quoteHistory(restoreStep)
  function restoreStep(step){
    if(!dialog.open)return
    if(busy){pendingStep=step;return}
    if(!step || receipt){
      document.getElementById('tq-dialog')?.close()
      dialog.close()
      return
    }
    const current=Number(dialog.dataset.step)
    if(step===current)return
    if(step===1)return perform(bag)
    if(step>current && (!items.length || !valid()))return visit(current)
    perform(step===3 && current===2?review:contact)
  }
  async function perform(task){
    if(busy)return
    busy=true
    dialog.setAttribute('aria-busy','true')
    try{return await task()}catch(error){
      if(!error?.userMessage)console.error(error)
      if(!dialog.open)show('TinCaviar','')
      el('.tc-wait')?.remove()
      status.textContent=errorMessage(error)
    }finally{
      busy=false
      dialog.removeAttribute('aria-busy')
      const target=pendingStep
      pendingStep=undefined
      // A receipt needs a single Back to dismiss it, never another review.
      const step=receipt?1:Number(dialog.dataset.step)
      if(target!==undefined)restoreStep(target)
      else if(dialog.open && step)visit(step)
    }
  }
  const action=(key,label,style='main')=>`<button type="button" class="bare tc-${style}" data-act="${key}">${label}</button>`
  const link=(key,label)=>action(key,label,'link')
  const fail=msg=>{throw Object.assign(new Error(msg),{userMessage:msg})}
  function loading(title){
    show(title,'<p class="tc-wait" role="status">Preparazione in corso…</p>')
  }
  function tools(){
    if(!files)files=new Promise((resolve,reject)=>{
      const script=document.createElement('script')
      script.src=url('files.js')
      script.onerror=()=>{
        files=null
        script.remove()
        reject({userMessage:'Impossibile caricare gli strumenti di esportazione. Verifica la connessione e riprova.'})
      }
      script.onload=()=>window.TinFiles?resolve(window.TinFiles):script.onerror()
      document.head.append(script)
    })
    return files
  }
  function syncCount(){
    counter.textContent=entries.length||''
    if(db.temporary)return
    try{localStorage.setItem('tc-count'+window.tcScope,counter.textContent)}catch{}
  }
  async function proof(mode='studio',hd=false,optional=false){
    panel.dispatchEvent(new Event('preview'))
    const png=await designPreview(panel.tinDesign,mode,hd)
    if(png||optional)return png
    fail('Anteprima non disponibile. Puoi aggiungere le specifiche alla lista preventivo senza immagine.')
  }
  async function snapshot(optional=false){
    const design=snapshotDesign(panel.tinDesign)
    let preview=await proof('studio',false,optional)
    if(differentSizes(design))preview=await mergeProof(null,preview,null,true)
    return {design,preview}
  }
  function projectInfo(design,part,extra=''){
    const lines=designLines(design,part).slice(1)
    if(!lines.length && !extra)return ''
    const note=part!=='box'&&isSpecial(design.size)?'<p class="tc-special-size">Formato speciale. Misure e disponibilità da confermare.</p>':''
    return `<details class="tc-specs"><summary>Dettagli del progetto</summary>${note}<p class="tc-hint">${escape(lines.join('\n'))}</p>${extra}</details>`
  }
  function rowImage(item){
    const preview=item.preview instanceof Blob && item.preview.size
    if(item.design){
      if(!preview)return '<div class="tc-none">Anteprima non disponibile</div>'
      const label=item.part==='box'?'Il tuo cofanetto':!item.part&&isPair(item)?'Lattina, cofanetto e confezione completa':'La tua lattina'
      return `<button type="button" class="bare tc-render" data-act="magnify" aria-label="Ingrandisci · ${label}" aria-expanded="false">
        <span class="tc-image"><img alt="${label}" src="${imageURL(item.preview)}"></span>${icon('expand')}</button>`
    }
    const src=preview?imageURL(item.preview):catalog[item.slug]?.image
    return src?`<img alt="" loading="lazy" src="${preview?src:escape(url(src.replace(/^\//,'')).href)}">`:'<div class="tc-none">Immagine non disponibile</div>'
  }
  // The split proofs contain multiple views plus a footer. The thumbnail
  // frames the main view. Expanding it always reveals the full original.
  body.addEventListener('load',event=>{
    const img=event.target
    if(!img.matches('.tc-products .tc-image img') || img.naturalHeight!==840)return
    if(img.naturalWidth===1260)img.parentNode.dataset.sheet='tin'
    if(img.naturalWidth===1680)img.parentNode.dataset.sheet='box'
  },true)
  function editorURL(key,value,part){
    const target=page(custom)
    target.searchParams.set(key,value)
    if(part)target.searchParams.set('parte',part)
    return target
  }
  function customizeLink(item,label,style=''){
    if(!item.design || db.temporary || unavailable(item.design,item.part))return ''
    return `<a${style?` class="${style}"`:''} href="${editorURL('voce',item.id,item.part)}">${label}</a>`
  }
  function switchURL(value){
    const u=new URL(location.href)
    if(value)u.searchParams.set('progetto',value)
    else u.searchParams.delete('progetto')
    history.replaceState(history.state,'',u)
  }
  function editTarget(part){
    const add=panel.querySelector('[data-work=add]')
    if(add)add.textContent=part==='box'?'Aggiorna il cofanetto':part==='tin'?'Aggiorna la lattina':'Aggiorna la lista preventivo'
  }
  function setGift(value){
    if(panel.tinDesign.gift!==value)
      panel.querySelector(`[data-design-option=gift][value="${value?'With gift box':'Tin only'}"]`).click()
  }
  async function resume(){
    const editId=editingRow()
    const item=await db.read(editId?'bag':'projects',editId||projectId())
    if(!item?.design){
      if(!editId)switchURL(null)
      fail(editId?'Questa voce non è più nella lista preventivo.':'Questo progetto non è più disponibile in questo browser.')
    }
    const part=editingPart()
    if(unavailable(item.design,part))fail(discontinued)
    if(part && !isPair(item) && part!==item.part)fail('Questa voce è stata rimossa dalla lista preventivo.')
    await panel.resume(editorDesign(item,part))
    if(editId)opened={id:item.id,revision:item.revision}
    if(item.part==='box')panel.querySelector('[aria-controls=design-gift][aria-expanded=false]')?.click()
    if(editId)editTarget(part||item.part)
  }
  async function saveScreen(){
    loading('Salva progetto')
    const entry=projectId()?await db.read('projects',projectId()):null
    projectDraft=await snapshot()
    clean()
    show('Salva progetto',`<img class="tc-proof" src="${imageURL(projectDraft.preview)}" alt="Anteprima del progetto">
      <h3>${escape(specifications(projectDraft.design))}</h3>
      ${projectInfo(projectDraft.design)}
      <label class="tc-field">Nome del progetto<input maxlength="84" required name="title" value="${escape(entry?.title||'Prestige · '+panel.tinDesign.size)}"></label>
      <p class="tc-hint">Il progetto, i file e l’anteprima restano in questo browser.</p>`,
      action(entry?'update':'save',entry?'Aggiorna progetto':'Salva progetto')+(entry?action('save','Salva una copia','outline'):'')+link('library','Progetti salvati'))
  }
  async function save(replace){
    const input=el('[name=title]')
    input.value=input.value.trim()
    if(!input.reportValidity())return
    const title=input.value
    const key=replace?projectId():id()
    status.textContent='Salvataggio…'
    const record={id:key,title,created:Date.now(),slug:custom,...projectDraft}
    await db.put('projects',record)
    projectDraft=null
    if(!editingRow())switchURL(key)
    await library()
    status.textContent='Progetto salvato in questo browser.'
  }
  async function library(){
    projects=(await db.list('projects')).sort((a,b)=>b.created-a.created)
    clean()
    const rows=projects.map((item,i)=>{
      const active=!unavailable(item.design)
      const open=active?`<a href="${editorURL('progetto',item.id)}">Apri</a>`:''
      const use=active?link('use','Aggiungi alla lista'):''
      return `<article data-index="${i}">${rowImage(item)}
        <div><h3>${escape(item.title)}</h3><p>${escape(specifications(item.design))}</p>
        ${projectInfo(item.design)}
        <p>${new Date(item.created).toLocaleDateString('it-IT')}</p>
        <div class="tc-links">${open}${link('png','Scarica PNG')}${use}${link('delete','Elimina')}</div></div></article>`
    }).join('')
    show('Progetti salvati',rows||'<p class="tc-wait">Non hai ancora salvato un progetto.</p>',
      action('saveScreen','Salva progetto attuale')+(retired(custom)?'':`<a class="tc-link" href="${page(custom)}">Nuovo progetto</a>`))
  }
  async function exportScreen(){
    loading('Esporta in HD')
    clean()
    const gift=panel.tinDesign.gift
    const choice=(key,name,img='')=>`<label>${img}<input type="checkbox" value="${key}" ${!gift&&key==='current'?'checked':''}><span>${name}</span></label>`
    let preview=''
    if(gift){
      for(const [key,name] of Object.entries(subjects)){
        if(key==='set' && differentSizes(panel.tinDesign))continue
        const src=imageURL(await proof(key))
        preview+=choice(key,name,`<img src="${src}" alt="">`)
      }
      preview=`<h3>Scegli una o più immagini</h3><div class="tc-views tc-subjects">${preview}</div><h3>Altre viste</h3>`
    }else preview=`<img class="tc-proof" src="${imageURL(await proof('current'))}" alt="Vista attuale">`
    show('Esporta in HD',`${preview}
      <div class="tc-views">${Object.entries(gift?angles:modes).map(([k,v])=>choice(k,v)).join('')}</div>
      <p class="tc-hint">PNG · Lattina 2560 × 1920 px${gift?' · Cofanetto 2048 × 2560 px':''}. Le immagini includono il marchio TinCaviar. Più viste in un unico ZIP.</p>`,
      action('download','Scarica PNG')+link('all','Seleziona tutte le viste'))
    updateViews()
  }
  const allViewsSelected=()=>!body.querySelector('.tc-views input:not(:checked)')
  function updateViews(){
    const n=body.querySelectorAll('input:checked').length
    const button=el('[data-act=download]')
    button.disabled=!n
    button.textContent=n>1?'Scarica ZIP ('+n+')':'Scarica PNG'
    el('[data-act=all]').textContent=allViewsSelected()?'Deseleziona tutto':'Seleziona tutte le viste'
  }
  async function download(){
    const selected=[...body.querySelectorAll('input:checked')]
    const archive={}
    for(const [i,input] of selected.entries()){
      status.textContent='Preparazione delle anteprime '+(i+1)+' / '+selected.length
      const blob=await proof(input.value,true)
      const viewName=subjects[input.value]?.toLowerCase().replaceAll(' ','-')||input.value
      const box=['case','box'].includes(input.value) || giftView(input.value)
      const name='Prestige-'+(box && panel.tinDesign.boxSize||panel.tinDesign.size).replace(' ','')+'-'+viewName+'.png'
      if(selected.length===1)file(blob,name)
      else archive['TinCaviar-'+name]=new Uint8Array(await blob.arrayBuffer())
    }
    if(selected.length>1)file((await tools()).archive(archive),'Prestige.zip')
    status.textContent='Download avviato.'
  }
  function giftView(mode){
    if(!panel.tinDesign.gift)return false
    return mode==='closed' || mode==='current' && panel.querySelector('#showroom').dataset.subject==='box'
  }
  const conflict='La lista è cambiata. Riapri la voce dalla lista preventivo.'
  async function writeDesign(saved,changes,part){
    const revision=nextRevision(saved.revision,part)
    if(!await db.updateDesign(saved.id,saved.revision,{...changes,revision}))fail(conflict)
    // Keep our own token rather than adopting a concurrent edit that could
    // already be present in the list fetched just after the write.
    if(editingRow()===saved.id)opened={id:saved.id,revision}
    return revision
  }
  async function updateLine(saved,part){
    if(!isPair(saved) && saved.part!==part)fail('Questa voce è stata rimossa dalla lista preventivo.')
    let design=snapshotDesign(panel.tinDesign)
    if(isPair(saved)){
      design=mergeDesign(saved.design,design,part)
      if(opened.revision!==saved.revision)await panel.resume(design)
    }else if(part==='tin' && design.gift){
      setGift(false)
      design=snapshotDesign(panel.tinDesign)
    }
    const fresh=await proof('studio',false,true)
    let preview=fresh
    if(isPair(saved)){
      preview=await mergeProof(saved.preview,fresh,part,differentSizes(design))
    }else{
      if(part==='box')preview=(await splitProof(fresh)).box
      design=partDesign(design,part)
    }
    if(!preview && saved.preview)fail('Anteprima non disponibile. Riprova per aggiornare la voce. La lista è invariata.')
    await writeDesign(saved,{design,preview},part)
    undo=null
    await bag()
    status.textContent=part==='box'?'Cofanetto aggiornato.':'Lattina aggiornata.'
    if(!preview)status.textContent+=' Specifiche salvate senza anteprima 3D.'
  }
  async function add(records,customized){
    if(customized && unavailable(panel.tinDesign,editingPart()))fail(discontinued)
    loading('Lista preventivo')
    const stamp=Date.now()
    const editId=editingRow()
    const updating=customized && editId && records[0].direct
    let saved=updating?await db.read('bag',editId):null
    if(updating&&!saved)fail('La voce è stata rimossa. Apri un nuovo progetto per aggiungerla di nuovo.')
    // The row may already have changed before this fresh read. Compare to
    // what the customer actually opened, then guard the render-to-save gap.
    if(saved && !canEdit(opened,saved,editingPart()))fail(conflict)
    if(saved && editingPart())return updateLine(saved,editingPart())
    if(saved?.part==='box' && !panel.tinDesign.gift)fail('Seleziona «Con cofanetto» per aggiornare il cofanetto.')
    // Reopening the same design from the main button must not add another
    // copy. Check file identity too, since different artwork can share a name.
    const fromDesigner=customized && records[0].direct && !editId
    if(fromDesigner && lastDirect){
      const current=snapshotDesign(panel.tinDesign)
      const previous=lastDirect.design
      if(current.logoFile===previous.logoFile && current.boxLogoFile===previous.boxLogoFile &&
         current.boxMatch?.logoFile===previous.boxMatch?.logoFile && JSON.stringify(current)===JSON.stringify(previous)){
        const row=await db.read('bag',lastDirect.id)
        if(row?.preview?.size && canEdit(lastDirect,row))return bag()
      }
    }
    const project=customized?await snapshot(true):{}
    // Replace this editor's untouched example on the first customization.
    // Never merge saved projects, other products or separately specified rows.
    const direct=fromDesigner && !projectId()
    if(direct && defaultRow){
      const prior=await db.read('bag',defaultRow)
      if(prior?.direct && prior.slug===custom && prior.quantity==null && !prior.notes &&
         !prior.title && !isCustomized(prior.design))saved=prior
    }
    if(saved){
      if(saved.part==='box'){
        project.preview=(await splitProof(project.preview)).box
        project.design=partDesign(project.design,'box')
      }else if(!project.design.gift){
        project.boxQuantity=project.boxNotes=undefined
      }else if(saved.part==='tin')project.part=undefined
      if(!project.preview && saved.preview)fail('Anteprima non disponibile. Riprova per aggiornare la voce. La lista è invariata.')
      const revision=await writeDesign(saved,project)
      if(fromDesigner)lastDirect={id:saved.id,revision,design:project.design}
    }else{
      const additions=records.map((item,i)=>({...item,id:id(),created:stamp+i,revision:stamp,...project}))
      await guestRequest(()=>db.addToBag(additions,{}))
      if(fromDesigner)lastDirect={id:additions[0].id,revision:stamp,design:project.design}
      if(direct)defaultRow=additions[0].id
    }
    if(direct && isCustomized(project.design))defaultRow=null
    undo=null
    await bag()
    if(saved)status.textContent='Progetto aggiornato.'
  }
  function quantityAttrs(item){
    const stock=formats.has(item.size)
    return `type="number" inputmode="numeric" min="1" step="1" max="${stock?quantityLimits.cartons:quantityLimits.units}" ${stock?'required':'placeholder="Quantità"'} value="${escape(item.quantity)}"`
  }
  function controls(item){
    if(item.quantity===null)return ''
    const unit=formats.has(item.size)?'Cartoni':escape(item.unit)
    const button=(key,label)=>`<button type="button" class="bare tc-step" data-act="${key}" aria-label="${label}">${icon(key)}</button>`
    return `<div class="tc-qty">${item.design?'':`<span>${unit}</span>`}
      <div>${button('minus','Riduci la quantità')}<input ${quantityAttrs(item)} aria-label="Quantità · ${unit}">${button('plus','Aumenta la quantità')}</div></div>`
  }
  function cartonText(item){
    return formats.has(item.size)?number(formats.get(item.size)*item.quantity)+' lattine · '+number(formats.get(item.size))+' per cartone':''
  }
  async function bag(){
    if(window.tcAccount && !dialog.open)loading('Lista preventivo')
    items=(await guestRequest(()=>db.list('bag'))).map(item=>restoreItem(item,catalog)).sort((a,b)=>b.created-a.created)
    clean()
    entries=[]
    for(const item of items){
      const proofs=isPair(item) && item.preview?await splitProof(item.preview):{}
      entries.push(...quoteParts(item,proofs))
    }
    syncCount()
    const rows=entries.map((item,i)=>{
      const details=item.design?specifications(item.design,item.part):item.size||item.preferred
      const customize=customizeLink(item,'Personalizza')
      const remove=item.part?`<button type="button" class="bare tc-link" data-act="remove" aria-label="Rimuovi ${item.part==='tin'?'la lattina':'il cofanetto'}">Rimuovi</button>`:link('remove','Rimuovi')
      return `<article data-index="${i}" data-part="${item.part||''}">${rowImage(item)}
        <div class="tc-item"><h3>${escape(quoteEntry(item,catalog).name)}</h3>
        ${!Object.hasOwn(catalog,item.slug)&&item.slug?`<p>Codice · ${escape(item.slug)}</p>`:''}
        ${item.design&&item.title?`<p>Progetto · ${escape(item.title)}</p>`:''}
        ${details?`<p>${escape(details)}</p>`:''}
        ${item.design?projectInfo(item.design,item.part,link('edit',item.notes?'Modifica la nota':'Aggiungi una nota')):''}
        ${item.notes?`<p class="tc-summary">${escape(item.notes)}</p>`:''}
        ${controls(item)}<p class="tc-pack">${cartonText(item)}</p>
        <div class="tc-links">${customize||link('edit',label('edit'))}${remove}</div>
        </div></article>`
    }).join('')
    const empty=`<div class="tc-empty">${icon('bag')}<h3>La tua lista è vuota</h3><p>Aggiungi una lattina, un cofanetto o un accessorio per richiedere un preventivo.</p></div>`
    const login=document.querySelector('meta[name="tc-login"]')?.content
    const scope=db.temporary?'Il browser blocca il salvataggio. La richiesta resta disponibile solo finché tieni aperta questa pagina.':
      window.tcAccount?'Lista sincronizzata con il tuo account. <a href="'+escape(window.tcAccount.logout)+'">Esci</a>':
      'Questa lista resta nel browser.'+(login?' <a href="'+escape(login)+'">Accedi alla lista del tuo account</a>':'')
    const another=`<button type="button" class="bare tc-another" data-quote="" aria-haspopup="dialog">${icon('plus')}Aggiungi un prodotto</button>`
    const missing=entries.some(item=>item.design&&!item.preview?.size)
    const hint=items.some(isPair)?'Puoi indicare quantità diverse per lattine e cofanetti.':
      entries.some(item=>item.quantity===undefined)?'Se conosci già la quantità, puoi indicarla qui.':''
    const problem=missing?'<p class="tc-missing">Manca un’anteprima. Apri «Personalizza» e aggiorna il progetto per allegare l’immagine.</p>':''
    const content=items.length?`${problem}${hint?`<p class="tc-intro">${hint}</p>`:''}<div class="tc-products">${rows}</div>${another}`:empty
    show(copy.products,content+'<p class="tc-scope">'+scope+'</p>',
      !items.length?another:`<p class="tc-total">${totals(items)}</p>`+action('contact','Continua ai contatti'),null,1)
    if(undo){
      const message=undo.part==='tin'?'Lattina rimossa.':undo.part==='box'?'Cofanetto rimosso.':'Rimosso dalla lista.'
      status.innerHTML=message+' '+link('undo','Annulla')
    }
  }
  async function removeLine(line){
    const source=items.find(item=>item.id===line.id)
    const previous={source,part:line.part}
    if(line.paired){
      const part=line.part==='tin'?'box':'tin'
      const proofs=await splitProof(source.preview)
      const kept=keepPart(source,part,proofs[part])
      kept.revision=nextRevision(source.revision,line.part)
      await db.put('bag',kept)
      // When the buyer is editing this very row, saving the open editor
      // must not silently add the removed box back to the list.
      if(panel?.tinDesign && editingRow()===line.id && (!editingPart() || editingPart()===part)){
        if(canEdit(opened,source,editingPart()))opened={id:kept.id,revision:kept.revision}
        previous.gift=panel.tinDesign.gift
        setGift(part==='box')
        editTarget(part)
      }
    }else await db.remove('bag',source.id)
    undo=previous
    await bag()
  }
  async function undoRemoval(){
    const {source}=undo
    // Keep edits made to the other row after removal, including a cleared
    // optional quantity. Preserve inheritance when it was left untouched.
    const kept=items.find(item=>item.id===source.id)
    if(kept?.part==='box'){
      if(kept.quantity!==quoteParts(source)[1].quantity)source.boxQuantity=kept.quantity??null
      source.boxNotes=kept.notes
    }else if(kept?.part==='tin'){
      source.quantity=kept.quantity
      source.notes=kept.notes
    }
    await db.put('bag',source)
    if(kept && canEdit(opened,kept,editingPart()))opened={id:source.id,revision:source.revision}
    if(undo.gift!==undefined && editingRow()===source.id){
      setGift(undo.gift)
      editTarget(editingPart()||source.part)
    }
    undo=null
    await bag()
  }
  function edit(item){
    editing=item
    const size=formats.has(item.size)
    const field=size?`<label class="tc-field">Formato<select name="size">${[...formats.keys()].map(s=>`<option ${s===item.size?'selected':''}>${s}</option>`).join('')}</select></label>`:
      item.design?`<p>${escape(specifications(item.design,item.part))}</p>${projectInfo(item.design,item.part)}${customizeLink(item,'Modifica il progetto','tc-link')}`:
      `<label class="tc-field">Specifiche<input name="preferred" maxlength="100" value="${escape(item.preferred)}"></label>`
    show('Modifica prodotto',`<h3>${escape(quoteEntry(item,catalog).name)}</h3>${field}
      ${item.quantity===null?'':`<label class="tc-field">${size?'Cartoni':'Quantità facoltativa · '+escape(item.unit)}<input name="quantity" ${quantityAttrs(item)}></label>`}
      <p class="tc-pack">${cartonText(item)}</p>
      <label class="tc-field">Note sul prodotto<textarea name="notes" maxlength="600">${escape(item.notes)}</textarea></label>`,
      action('apply','Salva modifiche'),bag)
  }
  function fields(){
    return Object.fromEntries([...body.querySelectorAll('[name]')].map(input=>[input.name,input.type==='number'?readQuantity(input):input.value]))
  }
  function valid(){
    return [...body.querySelectorAll('input,textarea')].every(input=>input.reportValidity())
  }
  // GitHub Pages and the extracted ZIP have no server-side mail endpoint.
  const staticPreview=endpoint.protocol==='file:' || endpoint.hostname.endsWith('.github.io')
  async function deliveryMode(){
    if(staticPreview)return 'draft'
    try{
      const response=await fetch(endpoint,{cache:'no-store',mode:'same-origin',redirect:'error',signal:AbortSignal.timeout(4000)})
      const mode=response.ok && (await response.json()).mode
      if(mode==='smtp' || mode==='preview')return mode
    }catch{ /* Local export still works when the service is unreachable. */ }
    return 'draft'
  }
  const exportError='Impossibile preparare gli allegati. Riprova o scarica il PDF. La lista è ancora disponibile.'
  let reviewURLs=[],confirmation,receipt
  function clearReview(){
    confirmation=receipt=null
    reviewURLs.forEach(src=>URL.revokeObjectURL(src))
    reviewURLs=[]
  }
  async function contact(){
    await db.check?.()
    if(dialog.dataset.step==='1')payload()
    const buyer=await db.read('contact','buyer')||{}
    clean()
    show('I tuoi contatti',`<p class="tc-intro">${label('contactHint')} ${label('requiredHint')} <span data-delivery></span></p>
      <div class="tc-buyer">${quoteContactFields(buyer,copy)}</div>
      ${link('clear','Cancella i recapiti')}`,action('review',label('review')),bag,2)
    const form=el('.tc-buyer')
    const button=el('[data-act=review]')
    // Keep the drawer usable and ignore stale results if the buyer navigated back.
    button.disabled=true
    el('[data-delivery]').textContent='Verifica delle modalità di invio…'
    deliveryMode().then(mode=>{
      if(!form.isConnected || !dialog.open)return
      button.dataset.mode=mode
      el('[data-delivery]').textContent=mode==='draft'?copy.draftHint:''
      button.disabled=false
    })
  }
  function updatePhone(input){
    const select=el('[data-country]')
    const phone=el('[name=phone]')
    // A pasted international number replaces the chosen prefix, never doubles it.
    if(input===phone){
      const number=parseInternational(phone.value)
      if(number?.country){
        select.value=number.country
        phone.value=number.nationalNumber
      }
    }
    const option=select.selectedOptions[0]
    select.previousElementSibling.textContent=option.value+' '+option.dataset.code
    return {phone:phone.value,phoneCountry:select.value}
  }
  function contactDetails(review=false){
    const buyer=Object.fromEntries(Object.entries(fields()).map(([key,value])=>[key,value.trim()]))
    const missing=!buyer.email && !buyer.phone
    const phone=contactPhone(buyer.phone,el('[data-country]').value)
    let first
    for(const input of el('.tc-buyer').querySelectorAll('input,textarea')){
      const key=input.name
      const value=buyer[key]
      const method=key==='phone'||key==='email'
      let message=''
      if(input.required && !value)message='Compila questo campo.'
      else if(method && missing)message=copy.contactHint
      else if(key==='email' && value && (!input.validity.valid || !/@[^@]+\.[^.]+$/.test(value)))
        message='Inserisci un indirizzo e-mail valido.'
      else if(key==='phone' && value && !phone)message='Verifica il prefisso e il numero di telefono.'
      const error=el('#tc-error-'+key)
      // Both controls share a single message when neither has been filled in.
      error.textContent=key==='email' && missing?'':message
      if(message){
        first??=input
        input.setAttribute('aria-invalid','true')
        input.setAttribute('aria-describedby',method && missing?'tc-error-phone':error.id)
      }else{
        input.removeAttribute('aria-invalid')
        input.removeAttribute('aria-describedby')
      }
    }
    if(first){
      if(review)first.focus()
      return
    }
    return {...buyer,phone}
  }
  async function prepareQuote(text,attachments,info){
    const exporter=await tools()
    try{return await exporter.prepareQuote(recipient,text,attachments,info)}
    catch{fail(exportError)}
  }
  async function prepareReview(){
    const {info,attachments}=confirmation
    const summary=el('.tc-transfer')
    const primary=el('.tc-share')
    summary.textContent='Preparazione degli allegati…'
    if(primary)primary.textContent=summary.textContent
    try{
      const mount=await prepareQuote(quoteText(info),attachments,info)
      if(!dialog.open || !summary.isConnected)return
      mount(summary,primary,status,reviewURLs)
    }catch(error){
      if(!summary.isConnected)return
      summary.textContent=error.userMessage||exportError
      if(primary)primary.innerHTML=action('retry','Riprova')
    }
  }
  function reviewProduct(item,entry){
    const spec=item.design?specifications(item.design,item.part):item.size||item.preferred
    const quantity=item.quantity==null?'Quantità da definire':quantityText(item)
    return `<article data-part="${item.part||''}">${rowImage(item)}
      <div class="tc-item"><h3>${escape(entry.name)}</h3>
      ${item.design&&item.title?`<p>Progetto · ${escape(item.title)}</p>`:''}
      ${spec?`<p>${escape(spec)}</p>`:''}
      ${item.quantity===null?'':`<p class="tc-amount">${escape(quantity)}</p>`}
      ${item.design?projectInfo(item.design,item.part):''}
      ${item.notes?`<p>${escape(item.notes)}</p>`:''}</div></article>`
  }
  function reviewFiles(attachments){
    const logos=attachments.filter(({key})=>key==='logo'||key==='boxLogo')
    const previews=attachments.length-logos.length
    const labels=['PDF con le specifiche']
    if(previews)labels.push(previews===1?'1 anteprima 3D':previews+' anteprime 3D')
    if(logos.length)labels.push(logos.length===1?'1 logo':logos.length+' loghi')
    const marks=logos.map(({file,key,position})=>{
      const d=entries[position].design
      const box=key==='boxLogo'
      const name=(box?(d.boxMatch?.logo||d.boxLogo):d.logo)||file.name
      return `<div><img src="${imageURL(file)}" alt="Logo ${box?'cofanetto':'lattina'}"><span>${escape(name)}</span></div>`
    }).join('')
    return `<section class="tc-attachments"><div class="tc-section"><h3>Allegati</h3>${link('pdf',label('download'))}</div>
      <p>${labels.join(' · ')}</p>${marks?`<div class="tc-marks">${marks}</div>`:''}</section>`
  }
  async function review(){
    const mode=el('[data-act=review]').dataset.mode
    if(!mode)return
    const info=await details()
    if(!info)return
    const {rows,attachments}=payload()
    const {fullName,company,email,phone,destination,notes}=info.buyer
    const lines=[[fullName,company].filter(Boolean).join(' · '),email,phone,destination,notes].filter(Boolean)
    const sections=(title,key)=>`<div class="tc-section"><h3>${title}</h3>${link(key,label('edit'))}</div>`
    clean()
    const products=entries.map((item,i)=>reviewProduct(item,info.items[i])).join('')
    const draft=mode==='draft'
    const options=`<details class="tc-options"><summary>${label('options')}</summary>
      <div class="tc-transfer"></div>
      <div class="tc-links">${link('copy',label('copy'))}${link('text','Scarica testo (.txt)')}</div>
      <p class="tc-message" dir="auto">${escape(quoteText(info))}</p></details>`
    const content=`<section>${sections('Prodotti ('+entries.length+')','bag')}<div class="tc-products">${products}</div></section>
      <section class="tc-address">${sections('Contatti','contact')}<p dir="auto">${escape(lines.join('\n'))}</p></section>
      ${reviewFiles(attachments)}${options}`
    const actions=draft?'<div class="tc-share" role="status"></div>':
      (mode==='preview'?'<p class="tc-trial">Prova locale. Nessuna e-mail verrà inviata.</p>':'')+
      action('send',mode==='preview'?'Simula invio':'Invia richiesta')
    show('Conferma la richiesta',content,actions,contact,3)
    // The preview, downloads and POST must all refer to the same reviewed data.
    confirmation={info,rows,attachments,mode}
    if(draft)prepareReview()
    else el('.tc-options').addEventListener('toggle',event=>{
      if(event.target.open && event.target.isConnected)prepareReview()
    },{once:true})
    track('review')
  }
  function track(action){
    document.dispatchEvent(new CustomEvent('tc:quote',{detail:{action,product:items[0]?.slug}}))
  }
  async function details(){
    if(receipt)return receipt
    if(confirmation)return confirmation.info
    await db.check?.()
    const buyer=contactDetails(true)
    if(!buyer)return
    return {buyer,contacts,items:entries.map(item=>quoteEntry(item,catalog)),total:totals(items)}
  }
  async function pdf(){
    const info=await details()
    if(!info)return
    status.textContent='Preparazione del PDF…'
    const exporter=await tools()
    try{file(await exporter.pdf(info),'Richiesta.pdf')}
    catch{fail('Impossibile preparare il PDF. La lista è ancora disponibile. Riprova o apri una bozza e-mail.')}
    status.textContent='PDF pronto.'
  }
  function payload(){
    try{return quotePayload(items,entries)}
    catch{fail('Manca un’immagine. Riapri il progetto e aggiorna la lista prima di inviare la richiesta.')}
  }
  async function send(){
    const {mode,info,rows,attachments}=confirmation
    if(!['preview','smtp'].includes(mode))return
    await db.check?.()
    const data={...info.buyer,items:rows}
    const signature=JSON.stringify([mode,data,items.map(item=>[item.id,item.created,item.revision])])
    if(lastRequest?.signature!==signature)lastRequest={signature,id:id()}
    const body=new FormData()
    body.append('details',JSON.stringify({...data,id:lastRequest.id}))
    for(const {file,key,index} of attachments)body.append(key+'-'+index,file)
    status.textContent=mode==='smtp'?'Invio in corso…':'Salvataggio della prova…'
    let response,result
    try{
      response=await fetch(endpoint,{method:'POST',mode:'same-origin',redirect:'error',body,signal:AbortSignal.timeout(40000),
        headers:{'X-TinCaviar-Request':'quote','X-TinCaviar-Mode':mode}})
      result=await response.json()
    }catch{fail('Invio non confermato. Riprova o scarica la bozza.')}
    if(response.status===413)fail('Allegati troppo grandi. Riduci i loghi o scarica la bozza.')
    if(!response.ok || !result?.ok || !result.reference || result.mode!==mode)fail('Controlla i dati e gli allegati e riprova. La lista è ancora disponibile.')
    const trial=mode==='preview'
    clean()
    show('Preventivo',`<div class="tc-receipt">
      ${icon('check')}<h3>${trial?'Prova completata':'Richiesta inviata'}</h3>
      <p>${trial?'La richiesta e gli allegati sono stati salvati in locale. Nessuna e-mail inviata.':
        info.buyer.email?'Grazie per la richiesta. Ti risponderemo all’indirizzo '+escape(info.buyer.email)+'.':
        'Grazie per la richiesta. Ti contatteremo al numero '+escape(info.buyer.phone)+'.'}</p>
      <small>Numero della richiesta</small><strong>${escape(result.reference)}</strong>
      ${link('pdf',label('download'))}</div>`,action('close',label('close')))
    receipt=info
    track(trial?'preview':'sent')
  }
  async function quantity(row,value){
    const i=+row.dataset.index
    const item=entries[i]
    const input=row.querySelector('input')
    if(value!==undefined)input.value=value
    if(!input.validity.valid)return
    item.quantity=readQuantity(input)
    row.querySelector('.tc-pack').textContent=cartonText(item)
    el('.tc-total').textContent=totals(items)
    const source=items.find(record=>record.id===item.id)
    if(item.paired && item.part==='tin' && source.boxQuantity===undefined){
      entries[i+1].quantity=item.quantity
      el(`article[data-index="${i+1}"] .tc-qty input`).value=input.value
    }
    const change=item.paired && item.part==='box'?{boxQuantity:item.quantity??null}:{quantity:item.quantity}
    Object.assign(source,change)
    await db.patch('bag',item.id,change)
  }
  body.addEventListener('input',async event=>{
    const input=event.target
    try{
      if(input.closest('.tc-buyer')){
        const change=input.matches('[name=phone],[data-country]')?updatePhone(input):{[input.name]:input.value}
        if(el('.tc-buyer [aria-invalid]'))contactDetails()
        await db.patch('contact','buyer',change)
      }
      else if(input.closest('.tc-qty'))await quantity(input.closest('article'))
      else if(input.closest('.tc-views'))updateViews()
      else if(el('[name=size]'))el('.tc-pack').textContent=valid()?cartonText(fields()):''
    }catch(error){status.textContent=errorMessage(error)}
  })
  dialog.addEventListener('keydown',e=>{
    if(e.key==='Escape' && !e.isComposing){
      e.preventDefault()
      if(!busy)dialog.close()
      return
    }
    if(e.key==='Enter' && !e.isComposing && e.target.matches('.tc-buyer input')){
      e.preventDefault()
      el('[data-act=review]').click()
    }
    if(e.key==='Enter'&&e.target.matches('[name=title]')){
      e.preventDefault()
      el('.tc-main').click()
    }
  })
  // Some mobile browsers send dialog cancel instead of traversing history.
  dialog.addEventListener('cancel',e=>{
    if(busy || back)e.preventDefault()
    if(back)perform(back)
  })
  dialog.addEventListener('close',()=>{
    if(dialog.open)return
    visit(0)
    clean();clearReview();undo=null;projectDraft=null
  })
  dialog.addEventListener('click',event=>{
    if(event.target===dialog && !busy && (event.clientX<dialog.getBoundingClientRect().left||event.clientY<dialog.getBoundingClientRect().top))dialog.close()
    const button=event.target.closest('button[data-act]')
    if(!button || busy)return
    if(button.dataset.act==='close')return dialog.close()
    const row=button.closest('article')
    const i=Number(row?.dataset.index)
    const actions={
      back,bag,library,contact,review,pdf,send,download,saveScreen,
      retry:()=>{prepareReview()},
      copy:async()=>{
        const message=el('.tc-message')
        try{
          await navigator.clipboard.writeText(message.textContent)
          status.textContent='Testo copiato.'
          track('copy')
        }catch{
          window.getSelection()?.selectAllChildren(message)
          status.textContent='Testo selezionato. Usa il comando Copia del dispositivo.'
        }
      },
      text:()=>file(new Blob(['\ufeff',el('.tc-message').textContent],{type:'text/plain;charset=utf-8'}),'Richiesta.txt'),
      magnify:()=>{
        const zoom=button.getAttribute('aria-expanded')!=='true'
        button.setAttribute('aria-expanded',zoom)
        button.setAttribute('aria-label',(zoom?'Riduci':'Ingrandisci')+' · '+button.querySelector('img').alt)
        button.querySelector('svg').outerHTML=icon(zoom?'minus':'expand')
        button.scrollIntoView({block:'nearest'})
      },
      save:()=>save(false),update:()=>save(true),
      all:()=>{
        const select=!allViewsSelected()
        body.querySelectorAll('.tc-views input').forEach(input=>input.checked=select)
        updateViews()
      },
      png:()=>file(projects[i].preview,'Prestige-'+projects[i].design.size.replace(' ','')+'.png'),
      use:async()=>{
        if(unavailable(projects[i].design))fail(discontinued)
        await db.put('bag',{...projects[i],id:id(),created:Date.now(),unit:'lattine'})
        undo=null
        await bag()
      },
      delete:async()=>{
        if(!button.dataset.confirm){button.dataset.confirm='1';button.textContent='Conferma eliminazione';return}
        await db.remove('projects',projects[i].id)
        if(projectId()===projects[i].id)switchURL(null)
        await library()
      },
      remove:()=>removeLine(entries[i]),
      undo:undoRemoval,
      edit:()=>edit(entries[i]),
      apply:async()=>{
        if(!valid())return
        const values=fields()
        await db.patch('bag',editing.id,editing.paired && editing.part==='box'?{boxQuantity:values.quantity??null,boxNotes:values.notes}:values)
        await bag()
      },
      plus:()=>quantity(row,Math.min(Number(row.querySelector('input').max),(entries[i].quantity||0)+1)),
      minus:()=>quantity(row,entries[i].quantity>1?entries[i].quantity-1:formats.has(entries[i].size)?1:''),
      clear:async()=>{await db.remove('contact','buyer');await contact()}
    }
    const key=button.dataset.act
    if(key==='contact'&&!valid())return
    perform(actions[key])
  })
  let restoring
  document.addEventListener('click',event=>{
    const button=event.target.closest('[data-quote]')
    if(!button)return
    // A saved design can still be decoding its logos. Replay the tap only
    // after a successful restore, never against the default tin or an error.
    if(restoring){
      event.preventDefault()
      event.stopImmediatePropagation()
      restoring.then(()=>{if(!dialog.open)button.click()})
      return
    }
    if(!button.dataset.work)return
    event.preventDefault()
    if(button.dataset.work==='resume'){
      restoring=perform(resume).finally(()=>{restoring=null})
      return
    }
    const request=async()=>{
      await add([{direct:true,slug:custom,unit:'lattine'}],true)
      track('open')
    }
    const actions={bag,library,save:saveScreen,export:exportScreen,request,add:request}
    perform(actions[button.dataset.work])
  })
  return {readQuantity,designLines,requestDesign,isSpecial,add:(...args)=>perform(async()=>{await add(...args);return true})}
}
