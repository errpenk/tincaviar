(() => {
  const dialog = document.getElementById('tq-dialog')
  if (!dialog) return
  fitFormViewport(dialog)
  const phrase = value => window.tcCatalog?.text(value) ?? value
  const home = document.querySelector('link[rel=home]').href

  const find = name => dialog.querySelector('.tq-' + name)
  const heading = dialog.querySelector('#tq-title')
  const form = find('form')
  const { product, size, preferred, cartons, quantity, boxQuantity, notes } = form.elements
  const notesHint = notes.placeholder
  const amount = new Intl.NumberFormat('it-IT')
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
  const designer = document.querySelector('#designer')
  const customize = find('customize')
  let design
  customize.href = new URL('custom-caviar-tins/', home)
  customize.addEventListener('click', event => {
    if (!design) return
    event.preventDefault()
    dialog.close()
    // The product picker can be open over the request list. Both dialogs
    // must release the designer before the file picker takes focus.
    document.querySelector('.tc-work[open]')?.close()
    designer.querySelector('[data-upload]').click()
  })
  function syncDesign() {
    design = category() === 'custom' && designer?.tinDesign
    find('design').hidden = !design
    customize.hidden = category() !== 'custom' || !!design?.logo
    customize.textContent = design ? phrase('Scegli il logo') : phrase('Personalizza la lattina con il tuo logo')
    if (!design) return
    designer.dispatchEvent(new Event('preview'))
    find('special-size').hidden = !workshop.isSpecial(design.size)
    const [summary, ...selections] = workshop.designLines(design)
    const differentSize = design.gift && design.boxSize && design.boxSize !== design.size
    find('package').textContent = summary + (differentSize ? ' da ' + design.boxSize : '')
    find('art').textContent = selections.join('\n') || 'Nessun logo selezionato'
    const {logo, boxLogo, boxMatch} = workshop.requestDesign(design).design
    find('attachment').textContent = [logo, boxLogo, boxMatch?.logo].some(name => /\.svg$/i.test(name))
      ? 'I file SVG vengono convertiti in PNG con sfondo trasparente.'
      : ''
  }

  const guidance = {
    'oem-caviar-tins': ['Per ogni grafica indica formato, finitura e quantità. Ti proponiamo le opzioni di stampa e ti confermiamo i minimi d’ordine.', 'Logo, colori di riferimento e varianti'],
    'printed-caviar-tins': ['Indicaci dove vuoi applicare il logo. Verifichiamo le opzioni di stampa e di etichettatura per il formato scelto.', 'Posizione del logo e colori'],
    'custom-caviar-tins': ['Per la tua grafica verifichiamo la finitura, la tecnica di stampa e la quantità minima.', 'Colori di riferimento e varianti del logo'],
    'caviar-gift-boxes': ['Per abbinare la chiave e l’inserto, indicaci il formato della lattina e il numero di cofanetti.', 'Misure della lattina chiusa e accessori'],
    'wholesale-caviar-tins': ['Specifica i pezzi per formato e la data di consegna desiderata. Per ordini periodici valutiamo condizioni dedicate.', 'Formati, frequenza e data di consegna'],
    'caviar-tins-china': ['Il team di Shanghai verifica con i fornitori le specifiche e le condizioni di esportazione per la tua destinazione.', 'Formati, finiture e documenti richiesti'],
    'machines-accessories': ['Descrivici come lavori il caviale. Ti aiutiamo a individuare gli strumenti compatibili con le tue lattine.', 'Modello, diametro e tipo di chiusura']
  }
  function updateOrder(explicitSize) {
    const stock = category() === 'tins'
    // Explicit product/planner selections and multi-format drafts take priority.
    if(stock && !explicitSize && lines.childElementCount===1){
      const choice=savedStock(cartons)
      if(choice && Array.from(size.options).some(option=>option.value===choice.size)){
        size.value=choice.size
        cartons.value=choice.cartons
      }
    }
    syncDesign()
    find('stock').hidden = !stock
    const [message, hintNotes] = product.selectedOptions[0].hasAttribute('data-tailored')
      ? ['Le immagini e i modelli 3D sono solo esempi. In base alle informazioni che ci fornisci, ti proponiamo una soluzione su misura.', 'Esigenze di lavoro, specifiche e tempi di consegna']
      : guidance[product.value] || []
    find('note').hidden = stock
    notes.placeholder = notesHint && notesHint !== 'Logo, data di consegna desiderata o altre esigenze' ? notesHint : hintNotes || (category() === 'accessory' ? 'Utilizzo, specifiche o data di consegna desiderata' : 'Data di consegna desiderata o altre esigenze')
    find('note').textContent = message || (service() ? 'Raccontaci il tuo progetto. Ti confermeremo servizi disponibili e tempistiche.' : 'Descrivici le tue esigenze. Verifichiamo con te specifiche, disponibilità e tempi di consegna.')
    find('presets').hidden = product.value !== 'special-caviar-tins'
    preferred.disabled = stock || !!design
    quantity.disabled = stock || service()
    boxQuantity.disabled = !design?.gift
    for (const field of [preferred, quantity, boxQuantity]) {
      field.closest('label').hidden = field.disabled
    }
    preferred.closest('label').classList.toggle('tq-wide', service())
    quantity.closest('label').classList.toggle('tq-wide', !!design && !design.gift)
    const [label, hint, unit] = format()
    find('preference').textContent = label + ' (opzionale)'
    preferred.placeholder = hint
    quantity.placeholder = 'Facoltativa'
    find('units').textContent = 'Quantità (' + unit + ')'
    updateStock()
  }
  function updateStock() {
    const stock = category() === 'tins'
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
    updateStock()
    select.focus()
  })
  lines.addEventListener('click', event => {
    const remove = event.target.closest('.tq-remove')
    if (!remove) return
    remove.closest('.tq-line').remove()
    updateStock()
    add.focus()
  })

  // Keep each product's unfinished selections when switching products.
  const drafts = new Map()
  const prompts = new Map()
  const initialProduct = product.value
  let previous = initialProduct
  function selectProduct(slug) {
    if (!Array.from(product.options).some(option => option.value === slug)) return
    product.value = slug
    if (slug === previous) return
    drafts.set(previous, { preferred: preferred.value, quantity: quantity.value, boxQuantity: boxQuantity.value, notes: notes.value })
    const saved = drafts.get(slug)
    preferred.value = saved?.preferred || ''
    quantity.value = saved?.quantity || ''
    boxQuantity.value = saved?.boxQuantity || ''
    notes.value = saved?.notes || ''
    previous = slug
  }

  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-quote]')
    if (!trigger || trigger.hasAttribute('data-work')) return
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
    updateOrder(standardSize)
    dialog.showModal()
    form.scrollTop = dialog.scrollTop = 0
    heading.focus({ preventScroll: true })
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
  lines.addEventListener('change', updateStock)
  lines.addEventListener('input', event => {
    updateStock()
    if(event.target===size || event.target===cartons)rememberStock(size.value,cartons)
  })
  find('close').addEventListener('click', () => dialog.close())
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return
    const rect = dialog.getBoundingClientRect()
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close()
  })

  form.addEventListener('submit', async event => {
    event.preventDefault()
    const stock = category() === 'tins'
    const items = stock
      ? rows().map(({select, input}) => ({size: select.value, quantity: input.valueAsNumber}))
      : [{preferred: design ? '' : preferred.value.trim(), quantity: workshop.readQuantity(quantity), unit: format()[2]}]
    const records = items.map(item => ({...item, slug: product.value, notes: notes.value.trim()}))
    if (design?.gift && boxQuantity.value) records[0].boxQuantity = boxQuantity.valueAsNumber
    dialog.close()
    const added = await workshop.add(records, !!design)
    if (!added) return
    drafts.delete(product.value)
    prompts.delete(product.value)
    preferred.value = quantity.value = boxQuantity.value = notes.value = ''
    if (stock) {
      lines.replaceChildren(lines.firstElementChild)
      cartons.value = '1'
    }
    selectProduct(initialProduct)
  })
})()
