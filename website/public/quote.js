(() => {
  const dialog = document.getElementById('tq-dialog')
  if (!dialog) return
  fitFormViewport(dialog)
  const email = window.tcCatalog?.email||'info@tincaviar.com'
  const phrase = value => window.tcCatalog?.text(value) ?? value
  const home = document.querySelector('link[rel=home]').href
  const endpoint = new URL('api/quote', home)

  const find = name => dialog.querySelector('.tq-' + name)
  const heading = dialog.querySelector('#tq-title')
  const form = find('form')
  const { product, size, preferred, cartons, quantity, notes } = form.elements
  const notesHint = notes.placeholder
  const amount = new Intl.NumberFormat('it-IT')
  const colors = {Gold:'oro', Silver:'argento', Black:'nero', Original:'colori originali', 'Gold foil':'effetto oro', White:'bianco'}
  const lines = find('lines')
  const add = find('add')
  const category = () => product.selectedOptions[0].dataset.category
  const rows = () => Array.from(lines.children, row => {
    const select = row.querySelector('select')
    const input = row.querySelector('input')
    const pack = Number(select.selectedOptions[0].dataset.pack)
    return { row, select, input, pack, units: input.valueAsNumber * pack }
  })
  const totalTins = items => {
    const total = amount.format(items.reduce((sum, item) => sum + item.units, 0))
    return 'Totale ' + total + ' lattine'
  }
  const track = action => document.dispatchEvent(new CustomEvent('tc:quote', {
    detail: {action, product: product.value}
  }))

  // Request-only products never inherit a carton count or a published pack size.
  const formats = {
    requestTin: ['Formato desiderato', 'Es. 50 g', 'lattine'],
    accessory: ['Utilizzo', 'Tipo di lattina o di coperchio', 'pezzi'],
    accessories: ['Formato della lattina', 'Es. 50 g', 'cofanetti'],
    project: ['Progetto', 'Prodotto o formato', 'pezzi']
  }
  const service = () => ['repacking-training','testing-documents','supply-agreement'].includes(product.value)
  const equipmentFormats = {
    'ot-caviar-tin-opener': ['Formato Original Tin', 'Peso e profilo del bordo', 'pezzi'],
    'caviar-tin-opener': ['Formato della lattina', 'Diametro e tipo di apertura', 'pezzi'],
    'vacuum-sealer-for-caviar-tins': ['Tipo di lattina', 'Diametro, altezza e coperchio', 'unità'],
    'caviar-repacking-equipment': ['Riconfezionamento', 'Peso del lotto e formati', 'unità'],
    'digital-scale': ['Pesatura', 'Portata e precisione', 'unità'],
    'tin-tool-sterilizer': ['Articoli da sterilizzare', 'Dimensioni e materiali', 'unità'],
    'insulated-cooler-box': ['Imballaggio', 'Formato e lattine per collo', 'pezzi'],
    'refrigerated-workstation': ['Postazione', 'Spazio e lattine per lotto', 'unità'],
    'cooling-packs': ['Trasporto', 'Dimensioni e durata del viaggio', 'pezzi']
  }
  const format = () => equipmentFormats[product.value] || formats[category()] || formats.requestTin
  const save = find('save')
  const send = find('send')
  const noPreview = find('no-preview')?.querySelector('input')
  const status = find('status')
  let review, lastSend, sending = false
  let design
  const customize=find('customize')
  customize.href = new URL('custom-caviar-tins/', home)
  customize.addEventListener('click', event => {
    if (!design) return
    event.preventDefault()
    dialog.close()
    document.querySelector('#designer .art-drop').click()
  })
  const designer=document.querySelector('#designer')
  designer?.addEventListener('design-ready',()=>{ if(design)save.hidden=false })
  function syncDesign() {
    design = category() === 'custom' && designer?.tinDesign
    if(design)designer.dispatchEvent(new Event('preview'))
    find('design').hidden = !design
    customize.hidden = category() !== 'custom' || !!design?.logo
    customize.textContent = design ? 'Scegli il logo' : phrase('Personalizza la lattina con il tuo logo')
    save.hidden = typeof design?.preview !== 'function'
    find('error').textContent = ''
    if (!design) return
    const { size, finish, gift, logo, scale, ink } = design
    preferred.value = size
    find('package').textContent = [design.material==='Aluminium'?'Alluminio':'Banda stagnata', size, 'colore '+(colors[finish] || finish), gift ? 'con cofanetto' : 'solo lattina'].join(' · ')
    find('art').textContent = logo
      ? 'Logo · ' + logo.replace(/[\r\n]/g, ' ') + ' · ' + (colors[ink] || ink) + ' · scala ' + scale + '% · ' + design.rotation + '° · X ' + Math.round(design.x*100) + '% · Y ' + Math.round(design.y*100) + '%'
      : 'Nessun logo selezionato'
    find('attachment').textContent = logo
      ? 'Nel passaggio successivo puoi verificare il logo nell’anteprima.'
      : 'Nel passaggio successivo puoi verificare l’anteprima.'
    if (/\.svg$/i.test(logo)) find('attachment').textContent += ' Il logo SVG verrà convertito in un PNG con sfondo trasparente.'
  }
  save.addEventListener('click', async () => {
    const current = design
    save.disabled = true
    find('error').textContent = ''
    try {
      const blob = review?.preview || await workshop.designPreview(current)
      if (!dialog.open || current !== design) return
      if (!blob?.size) throw new Error()
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = 'TinCaviar-anteprima.' + (blob.type.split('/')[1] || 'png')
      link.click()
      setTimeout(() => URL.revokeObjectURL(link.href), 30000)
    } catch {
      const notice = review ? status : find('error')
      notice.textContent = 'Impossibile salvare l’anteprima. Puoi comunque rivedere la richiesta.'
    } finally {
      save.disabled = false
    }
  })
  const guidance = {
    'oem-caviar-tins': ['Per ogni grafica indica formato, finitura e quantità. Ti proponiamo le opzioni di stampa e ti confermiamo i minimi d’ordine.', 'Logo, colori di riferimento e varianti'],
    'printed-caviar-tins': ['Indicaci dove vuoi applicare il logo. Verifichiamo le opzioni di stampa e di etichettatura per il formato scelto.', 'Posizione del logo e colori'],
    'custom-caviar-tins': ['Per la tua grafica verifichiamo la finitura, la tecnica di stampa e la quantità minima.', 'Colori di riferimento e varianti del logo'],
    'caviar-gift-boxes': ['Per abbinare la chiave e l’inserto, indicaci il formato della lattina e il numero di cofanetti.', 'Misure della lattina chiusa e accessori'],
    'wholesale-caviar-tins': ['Specifica i pezzi per formato e la data di consegna desiderata. Per ordini periodici valutiamo condizioni dedicate.', 'Formati, frequenza e data di consegna'],
    'caviar-tins-china': ['Il team di Shanghai verifica con i fornitori le specifiche e le condizioni di esportazione per la tua destinazione.', 'Formati, finiture e documenti richiesti'],
    'machines-accessories': ['Descrivici come lavori il caviale. Ti aiutiamo a individuare gli strumenti compatibili con le tue lattine.', 'Modello, diametro e tipo di chiusura']
  }
  function updateOrder() {
    const stock = category() === 'tins'
    const estimate = ['requestTin', 'accessory', 'project'].includes(category())
    syncDesign()
    find('stock').hidden = !stock
    const [message, hintNotes] = guidance[product.value] || []
    find('note').hidden = stock
    notes.placeholder = notesHint && notesHint !== 'Logo, data di consegna desiderata o altre esigenze' ? notesHint : hintNotes || (category() === 'accessory' ? 'Utilizzo, specifiche o data di consegna desiderata' : 'Data di consegna desiderata o altre esigenze')
    find('note').textContent = message || (service() ? 'Raccontaci il tuo progetto. Ti confermeremo servizi disponibili e tempistiche.' : 'Descrivici le tue esigenze. Verifichiamo con te specifiche, disponibilità e tempi di consegna.')
    find('presets').hidden = product.value !== 'special-caviar-tins'
    for (const field of [quantity, preferred]) {
      field.disabled = stock || (service() && field===quantity)
      field.closest('label').hidden = field.disabled || (field === preferred && !!design)
    }
    quantity.closest('label').classList.toggle('tq-wide', !!design)
    const [label, hint, unit] = format()
    find('preference').textContent = label + ' (opzionale)'
    preferred.placeholder = hint
    quantity.required = !!send && !stock && !estimate
    quantity.placeholder = quantity.required ? '' : 'Facoltativa'
    find('units').textContent = 'Quantità (' + unit + ')'
    const items = rows()
    const used = new Set(items.map(item => item.select.value))
    for (const { row, select, input, pack, units } of items) {
      select.disabled = input.disabled = !stock
      for (const option of select.options) {
        option.disabled = !option.selected && used.has(option.value)
      }
      row.querySelector('.tq-remove').setAttribute('aria-label', 'Rimuovi il formato da ' + select.value)
      row.querySelector('.tq-subtotal').textContent = amount.format(pack) + ' pezzi per cartone' +
        (items.length > 1 && input.validity.valid ? ' · ' + amount.format(units) + ' lattine' : '')
    }
    add.hidden = items.length >= size.options.length
    find('total').textContent = stock && items.every(item => item.input.validity.valid) ? totalTins(items) : ''
  }

  add.addEventListener('click', () => {
    const available = Array.from(size.options).find(option => !option.disabled && !option.selected)
    if (!available) return
    const row = lines.firstElementChild.cloneNode(true)
    const select = row.querySelector('select')
    select.removeAttribute('name')
    select.value = available.value
    const input = row.querySelector('input')
    input.removeAttribute('name')
    input.value = '1'
    row.querySelector('.tq-remove').hidden = false
    lines.append(row)
    updateOrder()
    select.focus()
  })
  lines.addEventListener('click', event => {
    const remove = event.target.closest('.tq-remove')
    if (!remove) return
    remove.closest('.tq-line').remove()
    updateOrder()
    add.focus()
  })

  function showStep(isReview, complete = false) {
    form.hidden = isReview || complete
    find('review').hidden = !isReview
    if (send) find('receipt').hidden = !complete
    if (isReview) find('tools').append(save)
    else find('selection').after(save)
    find('design').hidden = complete || isReview || !design
    status.textContent = ''
    heading.textContent = isReview ? 'Riepilogo della richiesta' : phrase('Richiedi un preventivo')
    dialog.scrollTop = 0
    heading.focus({ preventScroll: true })
  }

  // Keep each product's draft in this dialog only. Customer details stay shared.
  const drafts = new Map()
  const prompts = new Map()
  let previous = product.value
  function selectProduct(slug) {
    if (!Array.from(product.options).some(option => option.value === slug)) return
    product.value = slug
    if (slug === previous) return
    drafts.set(previous, { preferred: preferred.value, quantity: quantity.value, notes: notes.value })
    const saved = drafts.get(slug)
    preferred.value = saved?.preferred || ''
    quantity.value = saved?.quantity || ''
    notes.value = saved?.notes || ''
    previous = slug
  }

  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-quote]')
    if (!trigger || trigger.hasAttribute("data-work")) return
    event.preventDefault()
    const data = trigger.dataset
    if (data.quote) selectProduct(data.quote)
    const standardSize = Array.from(size.options).some(option => option.value === data.size)
    if (category() === 'tins' && data.size && !standardSize) selectProduct('special-caviar-tins')
    if (category() === 'tins') {
      if (standardSize) {
        // Move an existing variant to the first line without duplicating it.
        const prior = rows().slice(1).find(item => item.select.value === data.size)
        if (prior) {
          prior.select.value = size.value
          const previousCartons = cartons.value
          cartons.value = prior.input.value
          prior.input.value = previousCartons
        }
        size.value = data.size
      }
      if (data.cartons) cartons.value = data.cartons
    } else if (data.size) {
      preferred.value = data.size
    }
    if (data.notes) {
      // Update the generated request when the buyer changes the finish or service.
      const last = prompts.get(product.value)
      if (last && notes.value.includes(last)) {
        notes.value = notes.value.replace(last, () => data.notes)
      } else if (!notes.value.includes(data.notes)) {
        notes.value = [notes.value, data.notes].filter(Boolean).join('\n')
      }
      prompts.set(product.value, data.notes)
    }
    updateOrder()
    dialog.showModal()
    showStep(false)
    track('open')
  })

  product.addEventListener('change', () => {
    selectProduct(product.value)
    updateOrder()
  })
  find('special')?.addEventListener('click', () => {
    selectProduct('special-caviar-tins')
    updateOrder()
    preferred.focus()
  })
  find('presets').addEventListener('click', event => {
    const button = event.target.closest('[data-intent]')
    if (!button) return
    preferred.value = button.dataset.intent
    if (preferred.value) quantity.focus()
    else preferred.focus()
  })
  lines.addEventListener('change', updateOrder)
  lines.addEventListener('input', updateOrder)
  find('close').addEventListener('click', () => { if (!sending) dialog.close() })
  find(send ? 'done' : 'finish').addEventListener('click', () => dialog.close())
  find('edit').addEventListener('click', () => { clearReview(); showStep(false) })
  dialog.addEventListener('cancel', event => { if (sending) event.preventDefault() })
  dialog.addEventListener('close', clearReview)
  dialog.addEventListener('click', event => {
    if (sending || event.target !== dialog) return
    const rect = dialog.getBoundingClientRect()
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close()
  })

  find('to-bag').onclick=async()=>{
    for(const input of [quantity,...rows().map(r=>r.input)]){
      if(!input.disabled&&!input.reportValidity())return
    }
    const items=category()==='tins'
      ?rows().map(({select,input})=>({size:select.value,quantity:input.valueAsNumber}))
      :[{preferred:design?'':preferred.value.trim(),quantity:workshop.readQuantity(quantity),unit:category()==='custom'?'lattine':format()[2]}]
    const contact=Object.fromEntries(['company','fullName','email','destination'].map(key=>[key,form.elements[key].value.trim()]).filter(([,v])=>v))
    const records=items.map(item=>({...item,slug:product.value,notes:notes.value.trim()}))
    dialog.close()
    await workshop.add(records,!!design,contact)
  }

  function orderDetails() {
    if (category() === 'tins') {
      const items = rows()
      const order = items.map(({ select, input, units }) =>
        [select.value, amount.format(input.valueAsNumber) + (input.valueAsNumber === 1 ? ' cartone' : ' cartoni'), amount.format(units) + ' lattine'].join(' · '))
      if (items.length > 1) order.push(totalTins(items))
      return order
    }
    const [label, , unit] = format()
    const order = []
    if (design) order.push(find('package').textContent, find('art').textContent)
    else if (preferred.value.trim()) order.push(label + ' · ' + preferred.value.trim())
    if (!quantity.disabled && quantity.value) order.push('Quantità (' + unit + ') · ' + amount.format(quantity.valueAsNumber))
    return order
  }

  find('files').addEventListener('click', event => {
    const card = event.target.closest('.tq-file')
    if (!card) return
    const expand = card.getAttribute('aria-expanded') !== 'true'
    for (const item of find('files').children) {
      const open = item === card && expand
      item.setAttribute('aria-expanded', open)
      item.title = (open ? 'Riduci ' : 'Ingrandisci ') + 'l’anteprima'
    }
    card.scrollIntoView({block:'nearest'})
  })
  function clearReview() {
    review?.urls.forEach(url => URL.revokeObjectURL(url))
    review = null
    const card = find('preview')
    card.setAttribute('aria-expanded', 'false')
    card.title = 'Ingrandisci l’anteprima'
    card.querySelector('img').removeAttribute('src')
    card.hidden = find('files').hidden = true
    find('delivery').textContent = ''
    find('compose')?.removeAttribute('href')
    if (send) {
      noPreview.checked = false
      find('no-preview').hidden = find('mode').hidden = send.disabled = true
    }
  }
  function attach(name, file) {
    if(name==='logo'){
      // Keep client source artwork private. Only branded proofs are downloadable.
      review.logo=file
      return
    }
    const url = URL.createObjectURL(file)
    review.urls.push(url)
    review[name] = file
    const card = find(name)
    card.querySelector('img').src = url
    card.querySelector('.tq-filename').textContent = file.name
    card.hidden = find('files').hidden = false
  }
  async function deliveryMode() {
    try {
      const response = await fetch(endpoint, {
        cache: 'no-store', mode: 'same-origin', redirect: 'error', signal: AbortSignal.timeout(7000)
      })
      if (response.ok) return (await response.json()).mode
    } catch { /* Offline previews can still be reviewed and copied. */ }
    return 'offline'
  }
  function enableSend() {
    send.disabled = sending || !review?.ready || (!find('no-preview').hidden && !noPreview.checked)
  }
  noPreview?.addEventListener('change', enableSend)
  async function prepare(details) {
    clearReview()
    const current = review = {details, urls: []}
    showStep(true)
    const mode = send && deliveryMode()
    if (send) send.textContent = 'Preparazione della richiesta…'
    else if (design) find('delivery').textContent = 'Creazione dell’anteprima…'
    if (design) {
      const {size, finish, gift, logo, scale, ink, logoFile} = design
      details.design = {size, material:design.material, finish, gift, logo, scale, ink}
      if (logo) Object.assign(details.design,{x:design.x,y:design.y,rotation:design.rotation})
      if (logo && !logoFile?.size) {
        status.textContent = 'File del logo non trovato. Chiudi il modulo e seleziona di nuovo il logo.'
        find('delivery').textContent = ''
        if (send) send.textContent = 'Invia la richiesta'
        return
      }
      if (logo) attach('logo', logoFile)
      const blob=await workshop.designPreview(design)
      if (review !== current || !dialog.open) return
      if (blob?.size) attach('preview', new File([blob], 'TinCaviar-3D.png', {type:'image/png'}))
      else if (send) find('no-preview').hidden = false
      else {
        save.hidden = true
        status.textContent = 'L’anteprima non è disponibile. Puoi comunque verificare gli altri dati.'
      }
    }
    // The preview offers a local draft. Only the visitor's email app can send it.
    if (!send) {
      const body=find('message').textContent
      find('compose').href='mailto:'+email+'?subject='+encodeURIComponent('Richiesta di preventivo TinCaviar · '+product.selectedOptions[0].textContent)+'&body='+encodeURIComponent(body)
      find('delivery').textContent='Si aprirà una bozza nel tuo programma di posta. Controllala prima di inviarla a '+email+'.'+(current.urls.length?' Ricorda di allegare i file scaricati.':'')
      return
    }
    current.mode = await mode
    if (review !== current || !dialog.open) return
    const local = current.mode === 'preview'
    current.ready = local || current.mode === 'smtp'
    send.textContent = local ? 'Salva la richiesta di prova' : 'Invia la richiesta'
    find('mode').hidden = !local
    find('mode').textContent = 'Modalità di prova. La richiesta verrà salvata in locale senza inviare e-mail.'
    find('delivery').textContent = !current.ready
      ? 'Invio non disponibile. Torna al modulo per riprovare o copia il testo della richiesta.'
      : current.urls.length
        ? 'Le immagini verranno allegate automaticamente.'
        : local ? '' : 'TinCaviar riceverà la richiesta e i tuoi recapiti.'
    enableSend()
  }

  form.addEventListener('submit', event => {
    event.preventDefault()
    const data = new FormData(form)
    const field = key => data.get(key)?.trim() || ''
    const productName = product.selectedOptions[0].textContent
    const signature = [field('fullName'), field('company'), field('email')].filter(Boolean)
    const request = [
      'Buongiorno,',
      service()?'vorrei ricevere informazioni sul servizio indicato e sapere come procedere.':category() === 'tins'
        ? 'vorrei ricevere un preventivo per i formati indicati, con costi di spedizione e tempi di consegna.'
        : 'potreste confermarmi la disponibilità e indicarmi il prezzo, i costi di spedizione e i tempi di consegna?',
      '',
      productName,
      ...orderDetails(),
      ...(field('destination') ? ['Destinazione · ' + field('destination')] : []),
      ...(field('notes') ? ['', field('notes')] : []),
      '',
      signature.length ? 'Grazie e cordiali saluti,' : 'Grazie e cordiali saluti.',
      ...signature
    ].join('\n').trim()
    find('message').textContent = request
    const details = {
      product: product.value, fullName: field('fullName'), email: field('email'),
      company: field('company'), destination: field('destination'), notes: field('notes'),
      preferred: field('preferred'), quantity: Number(field('quantity')) || null
    }
    if (category() === 'tins') {
      details.lines = rows().map(({select, input}) => ({size: select.value, cartons: input.valueAsNumber}))
    }
    prepare(details)
    track('review')
  })

  send?.addEventListener('click', async () => {
    if (sending || send.disabled || !review?.ready) return
    const {details, logo, preview, mode} = review
    if (details.design && !preview) {
      if (!noPreview.checked) return
      details.design.withoutPreview = true
    }
    // Preserve the request ID across retries, even after reopening an unchanged draft.
    const signature = JSON.stringify([details, mode])
    if (lastSend?.signature !== signature || lastSend.logo !== logo) {
      lastSend = {signature, logo, id: crypto.randomUUID()}
    }
    const body = new FormData()
    body.append('details', JSON.stringify({...details, id: lastSend.id}))
    if (logo) body.append('logo', logo)
    if (preview) body.append('preview', preview)
    sending = true
    send.disabled = find('edit').disabled = find('close').disabled = noPreview.disabled = true
    status.textContent = ''
    send.textContent = 'Invio in corso…'
    try {
      const response = await fetch(endpoint, {
        method:'POST', body, mode:'same-origin', redirect:'error', signal:AbortSignal.timeout(45000),
        headers: {'X-TinCaviar-Request':'quote', 'X-TinCaviar-Mode':mode}
      })
      const result = await response.json()
      if (!response.ok || !result.ok || !result.reference || result.mode !== mode) {
        status.textContent = 'Invio non confermato. Controlla i dati e riprova.'
        return
      }
      lastSend = null
      clearReview()
      showStep(false, true)
      const local = mode === 'preview'
      heading.textContent = local ? 'Richiesta di prova salvata' : 'Richiesta inviata'
      find('result').textContent = local
        ? 'Richiesta salvata in locale. Nessuna e-mail inviata.'
        : 'Grazie per aver contattato TinCaviar. Abbiamo ricevuto la tua richiesta.'
      find('reference').textContent = result.reference
      track(local ? 'preview' : 'sent')
    } catch {
      status.textContent = 'Invio non confermato. Controlla la connessione e riprova.'
    } finally {
      sending = false
      find('edit').disabled = find('close').disabled = noPreview.disabled = false
      send.textContent = mode === 'preview' ? 'Salva la richiesta di prova' : 'Invia la richiesta'
      enableSend()
    }
  })
  find('copy').addEventListener('click', async () => {
    const message = find('message')
    try {
      await navigator.clipboard.writeText(message.textContent)
      find('status').textContent = 'Testo della richiesta copiato.'
      track('copy')
    } catch {
      const selection = window.getSelection()
      selection.selectAllChildren(message)
      find('status').textContent = 'Il testo è selezionato. Usa il comando Copia del dispositivo.'
    }
  })
})()
