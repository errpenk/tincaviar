import * as local from './storage.js'
import {accountStorage} from './account.js'
import {newId as id,canEdit,nextRevision} from './revision.js'
import {formats,number,specifications,quoteEntry,quoteParts,isPair,keepPart,partDesign,editorDesign,mergeDesign,totals,quantityLimits,readQuantity,restoreItem,designPreview,snapshotDesign,designLines,requestDesign,isSpecial,isCustomized,quotePayload,quoteText,contacts} from './order.js'
import {splitProof,mergeProof} from './proof.js'
import {icon} from '../icons.mjs'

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
  const db=window.tcAccount?accountStorage(local,window.tcAccount):local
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
  dialog.innerHTML=`<header class="tq-head"><button class="bare" data-act="back" aria-label="Indietro" hidden>${icon('prev')}</button>
    <h2 tabindex="-1" autofocus id="tc-title"></h2><button class="bare" data-act="close" aria-label="Chiudi">${icon('close')}</button></header>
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
      return 'Impossibile salvare il progetto con le immagini. Riprova o usa «Preventivo singolo» senza salvare.'
    return 'Operazione non riuscita. Riprova senza chiudere la pagina.'
  }
  let urls=[],items=[],entries=[],projects=[],busy=false,files,back,editing,undo,projectDraft,lastRequest,defaultRow
  panel?.querySelector('#showroom').addEventListener('design',event=>{
    if(event.detail==='clear'||event.detail==='resume')defaultRow=null
  })
  const imageURL=blob=>{
    const src=URL.createObjectURL(blob)
    urls.push(src)
    return src
  }
  function clean(){urls.forEach(src=>URL.revokeObjectURL(src));urls=[]}
  function show(title,html,actions='',parent=null){
    clearReview()
    el('#tc-title').textContent=title
    el('[data-act=back]').hidden=!parent
    back=parent
    body.innerHTML=html
    foot.innerHTML=actions
    status.textContent=''
    if(!dialog.open)dialog.showModal()
    body.scrollTop=0
    el('#tc-title').focus({preventScroll:true})
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
      body.animate([{opacity:.25,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:200,easing:'ease-in-out'})
  }
  async function perform(task){
    if(busy)return
    busy=true
    dialog.setAttribute('aria-busy','true')
    try{await task()}catch(error){
      if(!error?.userMessage)console.error(error)
      if(!dialog.open)show('TinCaviar','')
      el('.tc-wait')?.remove()
      status.textContent=errorMessage(error)
    }finally{
      busy=false
      dialog.removeAttribute('aria-busy')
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
  function projectInfo(design,part){
    const lines=designLines(design,part).slice(1)
    if(!lines.length)return ''
    const note=part!=='box'&&isSpecial(design.size)?'<p class="tc-special-size">Formato speciale. Misure e disponibilità da confermare.</p>':''
    return note+`<details class="tc-specs"><summary>Dettagli del progetto</summary><p class="tc-hint">${escape(lines.join('\n'))}</p></details>`
  }
  function rowImage(item){
    const preview=item.preview instanceof Blob && item.preview.size
    const customized=item.part || isCustomized(item.design)
    if(customized){
      if(!preview)return '<div class="tc-none">Anteprima non disponibile</div>'
      const label=item.part==='box'?'Il tuo cofanetto':isPair(item)?'Lattina, cofanetto e confezione completa':'La tua lattina'
      return `<button type="button" class="bare tc-render" data-act="magnify" aria-expanded="false">
        <img alt="${label}" src="${imageURL(item.preview)}"><span>Ingrandisci</span></button>`
    }
    const src=preview?imageURL(item.preview):catalog[item.slug]?.image
    return src?`<img alt="" loading="lazy" src="${preview?src:escape(url(src.replace(/^\//,'')).href)}">`:'<div class="tc-none">Immagine non disponibile</div>'
  }
  function editorURL(key,value,part){
    const target=page(custom)
    target.searchParams.set(key,value)
    if(part)target.searchParams.set('parte',part)
    return target
  }
  function customizeLink(item,label,style=''){
    if(!item.design || unavailable(item.design,item.part))return ''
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
  async function add(records,customized,contact={}){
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
    const project=customized?await snapshot(true):{}
    // Replace this editor's untouched example on the first customization.
    // Never merge saved projects, other products or separately specified rows.
    const direct=customized && records[0].direct && !editId && !projectId()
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
      await writeDesign(saved,project)
    }else{
      const additions=records.map((item,i)=>({...item,id:id(),created:stamp+i,revision:stamp,...project}))
      await db.addToBag(additions,contact)
      if(direct)defaultRow=additions[0].id
    }
    if(direct && isCustomized(project.design))defaultRow=null
    undo=null
    await bag()
    status.textContent=saved?'Progetto aggiornato.':'Aggiunto alla lista preventivo.'
    if(customized&&!project.preview)status.textContent+=' Specifiche salvate senza anteprima 3D.'
  }
  function quantityAttrs(item){
    const stock=formats.has(item.size)
    return `type="number" inputmode="numeric" min="1" step="1" max="${stock?quantityLimits.cartons:quantityLimits.units}" ${stock?'required':'placeholder="—"'} value="${escape(item.quantity)}"`
  }
  function controls(item){
    if(item.quantity===null)return ''
    const unit=formats.has(item.size)?'Cartoni':escape(item.unit)
    const button=(key,label)=>`<button type="button" class="bare tc-step" data-act="${key}" aria-label="${label}">${icon(key)}</button>`
    return `<div class="tc-qty">${button('minus','Riduci la quantità')}<input ${quantityAttrs(item)} aria-label="Quantità · ${unit}">${button('plus','Aumenta la quantità')}<span>${unit}</span></div>`
  }
  function cartonText(item){
    return formats.has(item.size)?number(formats.get(item.size)*item.quantity)+' lattine · '+number(formats.get(item.size))+' per cartone':''
  }
  async function bag(){
    if(window.tcAccount && !dialog.open)loading('Lista preventivo')
    items=(await db.list('bag')).map(item=>restoreItem(item,catalog)).sort((a,b)=>b.created-a.created)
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
        <div><h3>${escape(quoteEntry(item,catalog).name)}</h3>
        ${!Object.hasOwn(catalog,item.slug)&&item.slug?`<p>Codice · ${escape(item.slug)}</p>`:''}
        ${item.design&&item.title?`<p>Progetto · ${escape(item.title)}</p>`:''}
        ${details?`<p>${escape(details)}</p>`:''}
        ${item.design?projectInfo(item.design,item.part):''}
        ${item.notes?`<p class="tc-summary">${escape(item.notes)}</p>`:''}
        ${controls(item)}<p class="tc-pack">${cartonText(item)}</p>
        <div class="tc-links">${link('edit','Modifica')}${customize}${remove}</div>
        </div></article>`
    }).join('')
    const empty=`<div class="tc-empty">${icon('bag')}<h3>La tua lista è vuota</h3><p>Aggiungi una lattina, un cofanetto o un accessorio per richiedere un preventivo.</p></div>`
    const login=document.querySelector('meta[name="tc-login"]')?.content
    const scope=window.tcAccount?'Lista sincronizzata con il tuo account. <a href="'+escape(window.tcAccount.logout)+'">Esci</a>':
      'Questa lista resta nel browser.'+(login?' <a href="'+escape(login)+'">Accedi alla lista del tuo account</a>':'')
    show('Lista preventivo ('+entries.length+')',(rows||empty)+'<p class="tc-scope">'+scope+'</p>',
      (items.length?`<p class="tc-total">${totals(items)}</p>`+action('contact','Completa la richiesta')+link('pdf','Scarica PDF'):'')+
      `<a class="${items.length?'tc-link':'tc-main'}" href="${page('caviar-tins')}">Esplora le lattine</a><a class="tc-link" href="${page('machines-accessories')}">Macchinari e accessori</a>`)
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
  let reviewURLs=[],checking
  function clearReview(){
    el('.tc-share')?.remove()
    el('.tc-transfer')?.replaceChildren()
    reviewURLs.forEach(src=>URL.revokeObjectURL(src))
    reviewURLs=[]
  }
  async function contact(){
    await db.check?.()
    const buyer=await db.read('contact','buyer')||{}
    const limits={company:100,fullName:90,email:150,destination:80}
    const autocomplete={company:'organization',fullName:'name',email:'email',destination:'country-name'}
    const html=Object.entries(contacts).map(([key,title])=>`<label class="tc-field">${title}${key==='notes'?
      `<textarea maxlength="1800" name="notes" placeholder="Tempi, consegna o altre esigenze">${escape(buyer.notes)}</textarea>`:
      `<input maxlength="${limits[key]}" autocomplete="${autocomplete[key]}" type="${key==='email'?'email':'text'}" name="${key}" value="${escape(buyer[key])}">`}</label>`).join('')
    const hint=items.some(item=>item.design)?'La richiesta include le specifiche, il PDF, le anteprime 3D e i loghi utilizzati.':'La richiesta include le specifiche e il PDF.'
    show('Dati per il preventivo',`<div class="tc-contact"><p class="tc-hint">${hint} <span data-delivery></span></p>
        <div class="tc-buyer">${html}</div>${link('clear','Cancella i recapiti')}</div>
      <div class="tc-mail" hidden><div class="tc-transfer"></div>
        <p class="tc-message" dir="auto"></p>
        <div class="tc-links">${link('text','Scarica testo (.txt)')}</div></div>`,
      '<button type="button" class="bare tc-main" data-act="send" disabled>Verifica dell’invio…</button>'+
      link('review','Anteprima e-mail')+link('pdf','Scarica PDF')+link('bag','Rivedi la lista'),bag)
    const form=el('.tc-buyer')
    // Do not hold perform()'s drawer-wide lock during the network check.
    checking=deliveryMode()
    checking.then(mode=>{
      if(!form.isConnected || !dialog.open)return
      const send=el('[data-act=send]')
      send.dataset.mode=mode
      const delivery=el('[data-delivery]')
      if(mode==='draft'){
        delivery.textContent=(staticPreview?'':'Invio dal sito non disponibile. ')+'Verifica gli allegati e invia la richiesta dalla tua app di posta.'
        send.hidden=true
        if(el('.tc-mail').hidden){
          const button=el('[data-act=review]')
          button.className='bare tc-main'
          button.textContent='Rivedi la richiesta'
        }
        return
      }
      send.disabled=false
      send.textContent=mode==='preview'?'Salva richiesta di prova':'Invia richiesta con PDF'
      for(const key of ['fullName','email','destination'])el('[name='+key+']').setAttribute('aria-required','true')
      delivery.textContent='Indica nome, e-mail e paese di destinazione.'
      if(mode==='preview'){
        const note=document.createElement('p')
        note.className='tc-trial'
        note.textContent='Prova locale. Nessuna e-mail verrà inviata.'
        foot.prepend(note)
      }
    })
  }
  async function prepareQuote(text,attachments,info){
    const exporter=await tools()
    try{return await exporter.prepareQuote(recipient,text,attachments,info)}
    catch{fail(exportError)}
  }
  async function prepareReview(info){
    const summary=el('.tc-transfer')
    const primary=document.createElement('div')
    primary.className='tc-share'
    foot.prepend(primary)
    summary.textContent='Preparazione degli allegati…'
    try{
      const [mode,mount]=await Promise.all([checking,prepareQuote(quoteText(info),payload().attachments,info)])
      if(!dialog.open || !primary.isConnected)return
      mount(summary,mode==='draft'?primary:null,status,reviewURLs)
    }catch(error){
      if(primary.isConnected)summary.textContent=error.userMessage||exportError
    }
  }
  async function review(){
    const opening=el('.tc-mail').hidden
    if(opening){
      const info=await details()
      if(!info)return
      prepareReview(info)
      el('.tc-message').innerHTML=escape(quoteText(info)).replace(/^(\d+\. .+)$/gm,'<strong>$1</strong>')
    }else clearReview()
    el('.tc-contact').hidden=opening
    el('.tc-mail').hidden=!opening
    const button=el('[data-act=review]')
    const offline=el('[data-act=send]').dataset.mode==='draft'
    button.textContent=opening?'Modifica dati':offline?'Rivedi la richiesta':'Anteprima e-mail'
    button.className=offline && !opening?'bare tc-main':'bare tc-link'
    el('#tc-title').textContent=opening?'Riepilogo della richiesta':'Dati per il preventivo'
    back=opening?review:bag
    body.scrollTop=0
    status.textContent=''
    el('#tc-title').focus({preventScroll:true})
  }
  async function details(){
    await db.check?.()
    if(!valid())return
    const form=el('.tc-buyer')
    const buyer=form?fields():await db.read('contact','buyer')||{}
    if(buyer.email && !form){
      const test=document.createElement('input')
      test.type='email'
      test.value=buyer.email
      if(!test.validity.valid){await contact();el('[name=email]').reportValidity();return}
    }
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
    const mode=el('[data-act=send]').dataset.mode
    if(!['preview','smtp'].includes(mode))return
    await db.check?.()
    for(const key of ['fullName','email','destination']){
      const field=el('[name='+key+']')
      field.value=field.value.trim()
      if(!field.value || !field.validity.valid){
        if(!el('.tc-mail').hidden)await review()
        field.focus()
        if(!field.value)fail('Completa il campo '+contacts[key]+'.')
        field.reportValidity()
        return
      }
    }
    if(!valid())return
    const {rows,attachments}=payload()
    const data={...fields(),items:rows}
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
    show(mode==='smtp'?'Richiesta inviata':'Prova salvata',`<p>${mode==='smtp'?'Richiesta inviata a TinCaviar con il PDF allegato.':'E-mail con PDF salvata in locale. Nessuna e-mail inviata.'} Riferimento · ${escape(result.reference)}</p>`,action('close','Chiudi')+link('pdf','Scarica PDF')+link('bag','Rivedi la lista'))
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
      if(input.closest('.tc-buyer'))await db.patch('contact','buyer',{[input.name]:input.value})
      else if(input.closest('.tc-qty'))await quantity(input.closest('article'))
      else if(input.closest('.tc-views'))updateViews()
      else if(el('[name=size]'))el('.tc-pack').textContent=valid()?cartonText(fields()):''
    }catch(error){status.textContent=errorMessage(error)}
  })
  dialog.addEventListener('keydown',e=>{
    if(e.key==='Enter'&&e.target.matches('[name=title]')){
      e.preventDefault()
      el('.tc-main').click()
    }
  })
  dialog.addEventListener('cancel',e=>{if(busy)e.preventDefault()})
  dialog.addEventListener('close',()=>{if(!dialog.open){clean();clearReview();undo=null;projectDraft=null}})
  dialog.addEventListener('click',event=>{
    if(event.target===dialog && !busy && (event.clientX<dialog.getBoundingClientRect().left||event.clientY<dialog.getBoundingClientRect().top))dialog.close()
    const button=event.target.closest('button[data-act]')
    if(!button)return
    const row=button.closest('article')
    const i=Number(row?.dataset.index)
    const actions={
      close:()=>dialog.close(),back,bag,library,contact,review,pdf,send,download,saveScreen,
      text:()=>file(new Blob(['\ufeff',el('.tc-message').textContent],{type:'text/plain;charset=utf-8'}),'Richiesta.txt'),
      magnify:()=>{
        const zoom=button.getAttribute('aria-expanded')!=='true'
        button.setAttribute('aria-expanded',zoom)
        button.querySelector('span').textContent=zoom?'Riduci':'Ingrandisci'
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
    const actions={bag,library,save:saveScreen,export:exportScreen,
      add:()=>add([{direct:true,slug:custom,unit:'lattine'}],true)}
    perform(actions[button.dataset.work])
  })
  async function quotePreview(d){
    const preview=await designPreview(d)
    return differentSizes(d)?mergeProof(null,preview,null,true):preview
  }
  return {readQuantity,designPreview:quotePreview,designLines,requestDesign,isSpecial,prepareQuote,contacts,id,add:(...args)=>perform(()=>add(...args))}
}
