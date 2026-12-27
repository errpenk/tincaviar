import * as db from './storage.js'
import {formats,number,specifications,quoteEntry,totals,quantityLimits,readQuantity,restoreItem,designPreview} from './order.js'
import {icon} from '../icons.mjs'

const escape=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const id=()=>crypto.randomUUID?.()??Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-')
const modes={studio:'Aperta',closed:'Chiusa',top:'Dall’alto',side:'Profilo',current:'Vista attuale'}
const contacts={company:'Azienda',fullName:'Nome e cognome',email:'E-mail',destination:'Paese di destinazione',notes:'Richieste di acquisto'}
const file=(blob,name)=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(blob)
  a.download='TinCaviar-'+name
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
export function init(base,catalog,fit){
  window.tcCatalog?.quote(document.getElementById('tq-dialog'),catalog,formats)
  const panel=document.querySelector('#designer')
  const counter=document.querySelector('#bag-count')
  const url=path=>new URL(path,base)
  const home=document.querySelector('link[rel=home]').href
  const page=slug=>new URL(slug+'/'+(location.protocol==='file:'?'index.html':''),home)
  const custom='custom-caviar-tins'
  const editId=new URL(location.href).searchParams.get('voce')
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
  const errors='Operazione non riuscita. Controlla lo spazio disponibile e i permessi di archiviazione del browser.'
  let urls=[],items=[],projects=[],busy=false,files,back,editing,undo,projectDraft
  const imageURL=blob=>{
    const src=URL.createObjectURL(blob)
    urls.push(src)
    return src
  }
  function clean(){urls.forEach(src=>URL.revokeObjectURL(src));urls=[]}
  function show(title,html,actions='',parent=null){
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
      if(!error.userMessage)console.error(error)
      if(!dialog.open)show('TinCaviar','')
      el('.tc-wait')?.remove()
      status.textContent=error.userMessage||errors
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
  async function syncCount(){
    const n=await db.count()
    counter.textContent=n||''
    try{localStorage.setItem('tc-count',counter.textContent)}catch{}
  }
  async function proof(mode='studio',hd=false,optional=false){
    panel.dispatchEvent(new Event('preview'))
    const png=await designPreview(panel.tinDesign,mode,hd)
    if(png||optional)return png
    fail('Anteprima non disponibile. Puoi aggiungere le specifiche alla lista preventivo senza immagine.')
  }
  async function snapshot(optional=false){
    const {size,material,finish,gift,logo,logoFile,scale,rotation,x,y,ink}=panel.tinDesign
    const preview=await proof('studio',false,optional)
    return {design:{size,material,finish,gift,logo,logoFile,scale,rotation,x,y,ink},preview}
  }
  function rowImage(item){
    const preview=item.preview instanceof Blob && item.preview.size
    const src=preview?imageURL(item.preview):!item.design&&catalog[item.slug]?.image
    return src?`<img alt="" loading="lazy" src="${preview?src:escape(url(src.replace(/^\//,'')).href)}">`:'<div class="tc-none">Immagine non disponibile</div>'
  }
  function editorURL(key,value){
    const target=page(custom)
    target.searchParams.set(key,value)
    return target
  }
  function switchURL(value){
    const u=new URL(location.href)
    if(value)u.searchParams.set('progetto',value)
    else u.searchParams.delete('progetto')
    history.replaceState(history.state,'',u)
  }
  async function resume(){
    const item=await db.read(editId?'bag':'projects',editId||projectId())
    if(!item?.design){
      if(!editId)switchURL(null)
      fail('Questo progetto non è più disponibile in questo browser.')
    }
    await panel.resume(item.design)
    if(editId)panel.querySelector('[data-work=add]').textContent='Aggiorna la lista preventivo'
  }
  async function saveScreen(){
    loading('Salva progetto')
    const entry=projectId()?await db.read('projects',projectId()):null
    projectDraft=await snapshot()
    clean()
    show('Salva progetto',`<img class="tc-proof" src="${imageURL(projectDraft.preview)}" alt="Anteprima del progetto">
      <h3>${escape(specifications(projectDraft.design))}</h3>
      <label class="tc-field">Nome del progetto<input maxlength="84" required name="title" value="${escape(entry?.title||'Prestige · '+panel.tinDesign.size)}"></label>
      <p class="tc-hint">Il progetto, il logo e l’immagine con il marchio TinCaviar restano in questo browser.</p>`,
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
    if(!editId)switchURL(key)
    await library()
    status.textContent='Progetto salvato in questo browser.'
  }
  async function library(){
    projects=(await db.list('projects')).sort((a,b)=>b.created-a.created)
    clean()
    const rows=projects.map((item,i)=>`<article data-index="${i}">${rowImage(item)}
      <div><h3>${escape(item.title)}</h3><p>${escape(specifications(item.design))}</p>
      <p>${new Date(item.created).toLocaleDateString('it-IT')}</p>
      <div class="tc-links"><a href="${editorURL('progetto',item.id)}">Apri</a>${link('png','Scarica PNG')}${link('use','Aggiungi alla lista')}${link('delete','Elimina')}</div></div></article>`).join('')
    show('Progetti salvati',rows||'<p class="tc-wait">Non hai ancora salvato un progetto.</p>',
      action('saveScreen','Salva progetto attuale')+`<a class="tc-link" href="${page(custom)}">Nuovo progetto</a>`)
  }
  async function exportScreen(){
    loading('Esporta in HD')
    const preview=await proof('current')
    clean()
    const gift=panel.tinDesign.gift
    show('Esporta in HD',`<img class="tc-proof" src="${imageURL(preview)}" alt="Vista attuale">
      <h3>Immagini PNG · ${gift?'2048 × 2560':'2560 × 1920'} px</h3>
      <p class="tc-hint">Ogni immagine include il marchio TinCaviar. Più viste vengono scaricate in un unico file ZIP.</p>
      <div class="tc-views">${['current','studio','closed','top','side'].map(key=>`<label><input type="checkbox" value="${key}" ${key==='current'?'checked':''}>${modes[key]}</label>`).join('')}</div>`,
      action('download','Scarica PNG')+link('all','Seleziona tutte le viste'))
  }
  function updateViews(){
    const n=body.querySelectorAll('input:checked').length
    const button=el('[data-act=download]')
    button.disabled=!n
    button.textContent=n>1?'Scarica ZIP ('+n+')':'Scarica PNG'
    el('[data-act=all]').textContent=n===5?'Deseleziona tutto':'Seleziona tutte le viste'
  }
  async function download(){
    const selected=[...body.querySelectorAll('input:checked')]
    const archive={}
    for(const [i,input] of selected.entries()){
      status.textContent='Preparazione delle anteprime '+(i+1)+' / '+selected.length
      const blob=await proof(input.value,true)
      const name='Prestige-'+panel.tinDesign.size.replace(' ','')+'-'+input.value+'.png'
      if(selected.length===1)file(blob,name)
      else archive['TinCaviar-'+name]=new Uint8Array(await blob.arrayBuffer())
    }
    if(selected.length>1)file((await tools()).archive(archive),'Prestige.zip')
    status.textContent='Download avviato.'
  }
  async function add(records,customized,contact={}){
    loading('Lista preventivo')
    const stamp=Date.now()
    const updating=customized && editId && records[0].direct
    const saved=updating?await db.read('bag',editId):null
    if(updating&&!saved)fail('La voce è stata rimossa. Apri un nuovo progetto per aggiungerla di nuovo.')
    if(saved){
      records[0].quantity=saved.quantity
      records[0].notes=saved.notes
      records[0].title=saved.title
    }
    const design=customized?await snapshot(true):{}
    const additions=records.map((item,i)=>({...item,id:saved?.id||id(),created:saved?.created||stamp+i,...design}))
    await db.addToBag(additions,contact)
    undo=null
    await bag()
    status.textContent=saved?'Progetto aggiornato.':'Aggiunto alla lista preventivo.'
    if(customized&&!design.preview)status.textContent+=' Specifiche salvate senza anteprima 3D.'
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
    items=(await db.list('bag')).map(item=>restoreItem(item,catalog)).sort((a,b)=>b.created-a.created)
    clean()
    await syncCount()
    const rows=items.map((item,i)=>{
      const details=item.design?specifications(item.design):item.size||item.preferred
      return `<article data-index="${i}">${rowImage(item)}
        <div><h3>${escape(quoteEntry(item,catalog).name)}</h3>
        ${!Object.hasOwn(catalog,item.slug)&&item.slug?`<p>Codice · ${escape(item.slug)}</p>`:''}
        ${item.design&&item.title?`<p>Progetto · ${escape(item.title)}</p>`:''}
        ${details?`<p>${escape(details)}</p>`:''}
        ${item.design?.logo?`<p>${escape(item.design.logo)}</p>`:''}
        ${item.notes?`<p class="tc-summary">${escape(item.notes)}</p>`:''}
        ${controls(item)}<p class="tc-pack">${cartonText(item)}</p>
        <div class="tc-links">${link('edit','Modifica')}${item.design?`<a href="${editorURL('voce',item.id)}">Personalizza</a>`:''}${link('remove','Rimuovi')}</div>
        </div></article>`
    }).join('')
    const empty=`<div class="tc-empty">${icon('bag')}<h3>La tua lista è vuota</h3><p>Aggiungi una lattina, un cofanetto o un accessorio per richiedere un preventivo.</p></div>`
    show('Lista preventivo ('+items.length+')',rows||empty,
      (items.length?`<p class="tc-total">${totals(items)}</p>`+action('contact','Completa la richiesta')+link('pdf','Scarica PDF'):'')+
      `<a class="${items.length?'tc-link':'tc-main'}" href="${page('caviar-tins')}">Esplora le lattine</a><a class="tc-link" href="${page('machines-accessories')}">Macchinari e accessori</a>`)
    if(undo)status.innerHTML='Rimosso dalla lista. '+link('undo','Annulla')
  }
  function edit(item){
    editing=item
    const size=formats.has(item.size)
    const field=size?`<label class="tc-field">Formato<select name="size">${[...formats.keys()].map(s=>`<option ${s===item.size?'selected':''}>${s}</option>`).join('')}</select></label>`:
      item.design?`<p>${escape(specifications(item.design))}</p><a class="tc-link" href="${editorURL('voce',item.id)}">Modifica il progetto</a>`:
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
  async function contact(){
    const buyer=await db.read('contact','buyer')||{}
    const html=Object.entries(contacts).map(([key,title])=>`<label class="tc-field">${title}${key==='notes'?
      `<textarea maxlength="1800" name="notes" placeholder="Tempi, consegna o altre esigenze">${escape(buyer.notes)}</textarea>`:
      `<input maxlength="150" type="${key==='email'?'email':'text'}" name="${key}" value="${escape(buyer[key])}">`}</label>`).join('')
    show('Dati per il preventivo',`<p class="tc-hint">Dati facoltativi, salvati in questo browser per tutta la lista. Il PDF non viene inviato automaticamente.</p><div class="tc-buyer">${html}</div>${link('clear','Cancella i recapiti')}`,
      action('pdf','Scarica preventivo PDF')+link('draft','Apri bozza e-mail')+link('bag','Rivedi la lista'),bag)
  }
  async function details(){
    if(!valid())return
    const form=el('.tc-buyer')
    const buyer=form?fields():await db.read('contact','buyer')||{}
    if(buyer.email && !form){
      const test=document.createElement('input')
      test.type='email'
      test.value=buyer.email
      if(!test.validity.valid){await contact();el('[name=email]').reportValidity();return}
    }
    return {buyer,contacts,items:items.map(item=>quoteEntry(item,catalog)),total:totals(items)}
  }
  async function pdf(){
    const info=await details()
    if(!info)return
    status.textContent='Preparazione del PDF…'
    const exporter=await tools()
    try{file(await exporter.pdf(info),'Richiesta.pdf')}
    catch{fail('Impossibile preparare il PDF. La lista è ancora disponibile. Riprova o apri una bozza e-mail.')}
    status.textContent='PDF pronto. Ricorda di allegarlo alla tua e-mail.'
  }
  async function draft(){
    const info=await details()
    if(!info)return
    const lines=['Buongiorno,','vorrei un preventivo per i seguenti prodotti.',...info.items.flatMap((item,i)=>['',(i+1)+'. '+item.name,...item.lines]),'',info.total]
    for(const [key,title] of Object.entries(contacts))if(info.buyer[key])lines.push(title+' · '+info.buyer[key])
    status.textContent='Allega il PDF alla bozza prima di inviarla.'
    location.href='mailto:'+(window.tcCatalog?.email||'info@tincaviar.com')+'?subject=Richiesta%20di%20preventivo&body='+encodeURIComponent(lines.join('\n'))
  }
  async function quantity(row,value){
    const item=items[+row.dataset.index]
    const input=row.querySelector('input')
    if(value!==undefined)input.value=value
    if(!input.validity.valid)return
    item.quantity=readQuantity(input)
    row.querySelector('.tc-pack').textContent=cartonText(item)
    el('.tc-total').textContent=totals(items)
    await db.patch('bag',item.id,{quantity:item.quantity})
  }
  body.addEventListener('input',async event=>{
    const input=event.target
    try{
      if(input.closest('.tc-buyer'))await db.patch('contact','buyer',{[input.name]:input.value})
      else if(input.closest('.tc-qty'))await quantity(input.closest('article'))
      else if(input.closest('.tc-views'))updateViews()
      else if(el('[name=size]'))el('.tc-pack').textContent=valid()?cartonText(fields()):''
    }catch{status.textContent=errors}
  })
  dialog.addEventListener('keydown',e=>{
    if(e.key==='Enter'&&e.target.matches('[name=title]')){
      e.preventDefault()
      el('.tc-main').click()
    }
  })
  dialog.addEventListener('cancel',e=>{if(busy)e.preventDefault()})
  dialog.addEventListener('close',()=>{if(!dialog.open){clean();undo=null;projectDraft=null}})
  dialog.addEventListener('click',event=>{
    if(event.target===dialog && !busy && (event.clientX<dialog.getBoundingClientRect().left||event.clientY<dialog.getBoundingClientRect().top))dialog.close()
    const button=event.target.closest('button[data-act]')
    if(!button)return
    const row=button.closest('article')
    const i=Number(row?.dataset.index)
    const actions={
      close:()=>dialog.close(),back,bag,library,contact,pdf,draft,download,saveScreen,
      save:()=>save(false),update:()=>save(true),
      all:()=>{
        const select=body.querySelectorAll('input:checked').length!==5
        body.querySelectorAll('input').forEach(input=>input.checked=select)
        updateViews()
      },
      png:()=>file(projects[i].preview,'Prestige-'+projects[i].design.size.replace(' ','')+'.png'),
      use:async()=>{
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
      remove:async()=>{await db.remove('bag',items[i].id);undo=items[i];await bag()},
      undo:async()=>{await db.put('bag',undo);undo=null;await bag()},
      edit:()=>edit(items[i]),
      apply:async()=>{if(valid()){await db.patch('bag',editing.id,fields());await bag()}},
      plus:()=>quantity(row,Math.min(Number(row.querySelector('input').max),(items[i].quantity||0)+1)),
      minus:()=>quantity(row,items[i].quantity>1?items[i].quantity-1:formats.has(items[i].size)?1:''),
      clear:async()=>{await db.remove('contact','buyer');await contact()}
    }
    const key=button.dataset.act
    if(key==='contact'&&!valid())return
    perform(actions[key])
  })
  document.addEventListener('click',event=>{
    const button=event.target.closest('[data-work]')
    if(!button)return
    event.preventDefault()
    const actions={bag,library,save:saveScreen,export:exportScreen,resume,
      add:()=>add([{direct:true,slug:custom,unit:'lattine'}],true)}
    perform(actions[button.dataset.work])
  })
  return {readQuantity,designPreview,add:(...args)=>perform(()=>add(...args))}
}
