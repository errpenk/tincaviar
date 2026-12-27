import {variants,specialFormats} from '../content/formats.mjs'
import {aliases} from '../content/redirects.mjs'
import {choices,defaults,normalizeOptions} from './options.js'
export const formats=new Map(variants.map(v=>[v.size,v.unitsPerCarton]))
export const contacts={company:'Azienda',fullName:'Nome e cognome',email:'E-mail',phone:'Telefono',destination:'Paese di destinazione',notes:'Richieste di acquisto'}
export function quoteUnit(product){
  if(product.tailored)return 'unità'
  if(product.category==='accessories')return 'cofanetti'
  if(['accessory','project'].includes(product.category))return 'pezzi'
  return 'lattine'
}
// Match the existing inquiry service. A carton and an individual unit have different limits.
export const quantityLimits={cartons:9999999,units:999999999}
// null denotes a service without quantity controls. An optional field may be left blank.
export const readQuantity=input=>input.disabled?null:input.value===''?undefined:input.valueAsNumber
export function restoreItem(item,catalog){
  if(Object.hasOwn(catalog,item.slug))return item
  const slug=aliases.get('/'+item.slug+'/')?.slice(1,-1)
  return slug&&Object.hasOwn(catalog,slug)?{...item,slug}:item
}

// A stalled model load must not trap a buyer in the review dialog. If rendering
// becomes available later, the next request can still use the same designer.
export async function designPreview(design,mode='studio',hd=false,timeout=hd?20000:8000){
  let timer,expired=false
  const limit=new Promise(resolve=>{
    timer=setTimeout(()=>{expired=true;resolve(null)},timeout)
  })
  try{
    const render=Promise.resolve(design.ready).then(()=>expired?null:design.preview?.(mode,hd))
    const png=await Promise.race([render,limit])
    return png?.size?png:null
  }catch{return null}
  finally{clearTimeout(timer)}
}
export const number=value=>value.toLocaleString('it-IT')
const colors={Gold:'Oro',Silver:'Argento',Black:'Nero',Original:'Originale','Gold foil':'Effetto oro',White:'Bianco'}
// The working state also contains renderer callbacks and promises. Only copy
// editable data, including the files required to reopen each design offline.
export function snapshotDesign(d){
  const {size,material,finish,gift,logo,logoFile,scale,rotation,x,y,ink,boxLogo,boxLogoFile}=d
  const design={size,material,finish,gift,logo,logoFile,scale,rotation,x,y,ink}
  if(d.options)Object.assign(design,{options:normalizeOptions(d.options),boxLogo,boxLogoFile})
  if(d.gift && d.boxSize)design.boxSize=d.boxSize
  if(d.gift && d.boxMatch && d.options?.boxMode==='match')design.boxMatch={...d.boxMatch}
  return design
}

// A matched lid starts as a copy of the mark in the original set. Once the
// customer edits a single line, changing the tin must not reprint the box.
export function copyMark(d){
  if(!d.logo)return {brand:d.options?.brand||''}
  const {logo,logoFile,ink='Original',scale=86,rotation=0,x=0,y=0}=d
  return {logo,logoFile,ink,scale,rotation,x,y}
}
const boxOption=key=>key.startsWith('box') || key==='accessories' || key==='insert'
function separateDesign(d){
  const result={...d,options:normalizeOptions(d.options),boxSize:d.boxSize||d.size}
  if(result.options.boxMode==='match')result.boxMatch=d.boxMatch||copyMark(d)
  else delete result.boxMatch
  return result
}

// Only the selected line is writable, even if a different tab has updated
// the other one since this editor was opened.
export function mergeDesign(saved,edited,part){
  const tin=part==='tin'?edited:saved
  const box=separateDesign(part==='box'?edited:saved)
  const options=normalizeOptions(tin.options)
  for(const key of Object.keys(options))if(boxOption(key))options[key]=box.options[key]
  return snapshotDesign({...tin,options,gift:true,boxSize:box.boxSize,boxMatch:box.boxMatch,
    boxLogo:box.boxLogo,boxLogoFile:box.boxLogoFile})
}

// Keep inactive settings in local projects, never in the request or attachments.
export function requestDesign(d){
  const {logoFile,boxLogoFile,...design}=snapshotDesign(d)
  const o=design.options
  const separate=design.gift&&o?.boxMode==='independent'
  if(!separate)delete design.boxLogo
  if(o){
    if(design.finish!=='Custom'){delete o.color;delete o.colorRef}
    if(o.method!=='label'){delete o.labelColor;delete o.borderColor}
    if(o.seal==='none'){delete o.sealText;delete o.sealColor}
    if(o.seal==='none'||!design.logo)delete o.sealLogo
    if(!design.boxLogo)delete o.boxOriginal
    if(!design.gift){delete o.accessories;delete o.insert;delete o.boxMode}
    if(!separate){delete o.boxText;delete o.boxColor;delete o.boxInk;delete o.boxScale}
  }
  const match=design.boxMatch
  const boxLogo=match?.logo?match.logoFile:design.boxLogo?boxLogoFile:null
  if(match)delete match.logoFile
  return {design,logo:design.logo?logoFile:null,boxLogo}
}

// A box sold on its own retains the fit and the artwork actually used on
// the lid. In particular a shared logo now belongs to the box attachment.
function boxDesign(d){
  const o=normalizeOptions(d.options)
  const {boxMode,accessories,insert}=o
  const options={boxMode,accessories,insert}
  const result={size:d.boxSize||d.size,gift:true,options}
  if(boxMode==='independent'){
    const {boxColor,boxText,boxInk,boxScale}=o
    Object.assign(options,{boxColor,boxText,boxInk,boxScale})
    if(d.boxLogo){
      result.boxLogo=d.boxLogo
      result.boxLogoFile=d.boxLogoFile
      options.boxOriginal=o.boxOriginal
    }
  }else if(boxMode==='match'){
    const mark=d.boxMatch||copyMark(d)
    if(mark.logo){
      const {logo,logoFile,...placement}=mark
      result.boxLogo=logo
      result.boxLogoFile=logoFile
      result.boxPlacement=placement
    }else if(mark.brand)options.brand=mark.brand
  }
  return result
}

export function editorDesign(item,part){
  const d=item.design
  if(part && isPair(item))return separateDesign(d)
  if(item.part!=='box')return d
  const {boxPlacement,...box}=d
  const result={...box,material:'Tinplate',finish:'Gold'}
  if(boxPlacement){
    result.logo=d.boxLogo
    result.logoFile=d.boxLogoFile
    Object.assign(result,boxPlacement)
    delete result.boxLogo
    delete result.boxLogoFile
  }
  return result
}

// Compare the active settings only. Disabling a gift box, label or seal
// must not turn its hidden fields into a custom quote.
export function isCustomized(d){
  if(!d)return false
  if(d.logo || d.gift || d.size!=='30 g' || d.material==='Aluminium' || d.finish!=='Gold')return true
  const o=requestDesign(d).design.options
  return !!o && Object.entries(o).some(([k,v])=>v!==defaults[k] &&
    (k!=='textColor' || o.brand || o.caption || o.variety || o.showWeight) &&
    (k!=='bodyColor' || o.bodyText || o.location!=='lid'))
}

// Build both the offline and server mail from the exact records displayed in
// the list. Inactive files can be retained in a saved project, never in mail.
export function quotePayload(items,entries=[]){
  const attachments=[]
  let position=0
  const rows=items.map((item,index)=>{
    const first=position++
    const {slug:product,size,quantity,preferred,notes,title}=item
    const row={product,size,quantity,preferred,notes,title}
    if(item.design){
      const files={preview:item.preview}
      if(isPair(item)){
        const tin=entries[first],box=entries[position++]
        if(tin?.id!==item.id || tin?.part!=='tin' || box?.id!==item.id || box?.part!=='box')throw new Error('preview')
        files.preview=tin.preview
        files.boxPreview=box.preview
      }
      if(item.part==='box'){
        const {boxLogoFile,...design}=item.design
        row.part='box'
        row.design=design
        if(design.boxLogo)files.boxLogo=boxLogoFile
      }else{
        const {design,logo,boxLogo}=requestDesign(item.design)
        row.design=design
        Object.assign(files,{logo,boxLogo})
        if(design.gift){
          if(item.boxQuantity!==undefined)row.boxQuantity=item.boxQuantity
          if(item.boxNotes)row.boxNotes=item.boxNotes
        }
      }
      for(const [key,file] of Object.entries(files)){
        // The API indexes projects, but attachment names follow the visible
        // quote numbers. A box retained on its own occupies just one line.
        const second=isPair(item) && (key==='boxPreview'||key==='boxLogo')
        if(file?.size)attachments.push({index,position:first+Number(second),key,file})
        else if(key==='preview'||key==='boxPreview'||row.design[key]||key==='boxLogo' && row.design.boxMatch?.logo)throw new Error(key)
      }
    }
    return row
  })
  return {rows,attachments}
}

export function quoteText({buyer,items,total}){
  const intro=items.some(item=>item.paired)?
    'Vorrei un preventivo con prezzi separati per lattine e cofanetti.':
    'Vorrei un preventivo per i seguenti prodotti.'
  const lines=['Buongiorno,',intro]
  for(const [i,item] of items.entries())lines.push('',(i+1)+'. '+item.name,...item.lines)
  if(total)lines.push('',total)
  const contact=Object.entries(contacts).filter(([key])=>buyer[key]?.trim())
  if(contact.length)lines.push('',...contact.map(([key,title])=>title+' · '+buyer[key].trim()))
  return lines.join('\n')
}

export const isSpecial=size=>specialFormats.some(v=>v.size===size)
export function specifications(d,part){
  if(part==='box')return 'Formato · '+(d.boxSize||d.size)
  const finish=d.finish==='Custom'?'Colore '+(d.options?.color||'su richiesta'):colors[d.finish]
  const size=isSpecial(d.size)?d.size+' su richiesta':d.size
  const parts=[d.material==='Aluminium'?'Alluminio':'Banda stagnata',finish,size]
  if(!part)parts.push(d.gift?'Con cofanetto':'Solo lattina')
  return parts.join(' · ')
}

const placementLine=({scale=86,rotation=0,x=0,y=0})=>'Scala '+scale+'% · Rotazione '+rotation+'° · X '+Math.round(x*100)+'% · Y '+Math.round(y*100)+'%'

export function boxLines(d){
  const o=normalizeOptions(d.options)
  const lines=[specifications(d,'box')]
  if(d.boxSize && d.boxSize!==d.size)lines.push('Formati diversi. Verificare la compatibilità.')
  const add=(name,...parts)=>lines.push([name,...parts].join(' · '))
  add('Cofanetto',o.boxMode==='match'?'Grafica coordinata':choices.boxMode[o.boxMode])
  if(o.boxMode==='independent'){
    add('Rivestimento',o.boxColor)
    if(d.boxLogo)add('Logo del cofanetto',d.boxLogo,o.boxOriginal?'Colori originali':o.boxInk)
    if(o.boxText)add('Testo sul cofanetto',o.boxText,o.boxInk)
    if(d.boxLogo || o.boxText)add('Grafica del cofanetto','Scala '+o.boxScale+'%')
  }else if(o.boxMode==='match'){
    if(d.boxPlacement){
      add('Logo del cofanetto',d.boxLogo,colors[d.boxPlacement.ink])
      lines.push(placementLine(d.boxPlacement))
    }else{
      const mark=d.boxMatch||copyMark(d)
      if(mark.logo){
        add('Logo del cofanetto',mark.logo,colors[mark.ink])
        lines.push(placementLine(mark))
      }else if(mark.brand)add('Marchio del cofanetto',mark.brand)
    }
  }
  add('Accessori',choices.accessories[o.accessories])
  add('Inserto',choices.insert[o.insert])
  return lines
}

// Display exactly the same selections in the review, the list, the PDF and the draft.
export function optionLines(d){
  if(!d.options)return []
  const o=normalizeOptions(d.options)
  const lines=[]
  const add=(name,...parts)=>lines.push([name,...parts].join(' · '))
  add('Chiusura',choices.closure[o.closure])
  if(d.finish==='Custom'&&o.colorRef)add('Riferimento colore',o.colorRef)
  add('Posizione del logo',choices.location[o.location])
  add('Grafica del coperchio',choices.method[o.method])
  if(o.method==='label')add('Etichetta','Fondo '+o.labelColor,'Bordo '+o.borderColor)
  if(o.brand)add('Marchio',o.brand)
  if(o.variety)add('Varietà',o.variety)
  if(o.caption)add('Testo circolare',o.caption)
  add('Peso in grafica',o.showWeight?d.size:'No')
  if(o.brand||o.variety||o.caption||o.showWeight)add('Colore del testo',o.textColor)
  const wall=[o.location!=='lid' && !d.logo && o.brand.trim(),o.bodyText].filter(Boolean)
  if(wall.length)add('Testo laterale',...wall,o.bodyColor)
  if(o.seal==='none')add('Sigillo',choices.seal.none)
  else{
    add('Sigillo',choices.seal[o.seal],o.sealColor)
    if(o.sealText)add('Testo sul sigillo',o.sealText)
    if(o.sealLogo && d.logo)add('Logo sul sigillo',d.logo)
  }
  if(d.gift)lines.push(...boxLines(d).slice(1))
  if(o.trace)add('Tracciabilità',o.trace)
  if(o.other)add('Altre richieste',o.other)
  return lines
}
export function designLines(d,part){
  if(part==='box')return boxLines(d)
  const lines=[specifications(d,part)]
  if(d.logo){
    lines.push('Logo · '+d.logo+' · '+colors[d.ink])
    lines.push(placementLine(d))
  }
  return lines.concat(optionLines(part==='tin'?{...d,gift:false}:d))
}

// Keep one editable design and one set of source files. Quote each component
// separately, including projects saved before independent box quantities.
export const isPair=item=>!!item.design?.gift && !item.part
export function quoteParts(item,proofs={}){
  if(!isPair(item))return [item]
  const quantity=item.boxQuantity===undefined?item.quantity:item.boxQuantity
  return [
    {...item,paired:true,part:'tin',unit:'lattine',preview:proofs.tin||null},
    {...item,paired:true,part:'box',slug:'caviar-gift-boxes',unit:'cofanetti',
      quantity:quantity??undefined,notes:item.boxNotes,preview:proofs.box||null}
  ]
}
// Replace the original record in one write. Never fall back to a composite
// preview here, since it would still picture the removed product.
export function keepPart(item,part,preview){
  const row=quoteParts(item).find(line=>line.part===part)
  const {paired,boxQuantity,boxNotes,design,...rest}=row
  return {...rest,design:partDesign(design,part),preview:preview||null,revision:Date.now()}
}
export function partDesign(design,part){
  if(part==='box')return boxDesign(design)
  const {boxLogo,boxLogoFile,boxMatch,boxSize,...tin}=design
  if(tin.options){
    tin.options=Object.fromEntries(Object.entries(tin.options).filter(([key])=>!boxOption(key)))
  }
  return {...tin,gift:false}
}
export function quantityText(item,packs=formats){
  const n=number(item.quantity)
  if(packs.has(item.size)){
    const pack=packs.get(item.size)
    return n+(item.quantity===1?' cartone':' cartoni')+' × '+number(pack)+' = '+number(item.quantity*pack)+' lattine'
  }
  const singular={lattine:'lattina',cofanetti:'cofanetto',pezzi:'pezzo'}
  const unit=(item.quantity===1&&singular[item.unit])||item.unit||''
  return (n+' '+unit).trim()
}
export function lineDetails(item,packs=formats){
  const d=item.design
  const lines=[]
  if(d){
    if(item.title)lines.push('Progetto · '+item.title)
    lines.push(...designLines(d,item.part))
  }else if(item.size)lines.push(item.size)
  else if(item.preferred)lines.push(item.preferred)
  if(item.quantity!=null)lines.push((packs.has(item.size)?'':'Quantità · ')+quantityText(item,packs))
  if(item.notes)lines.push(item.notes)
  return lines
}
// An older saved row can outlive the product page. Keep its identifier, notes
// and attachments accessible without offering the retired SKU as a new order.
export function quoteEntry(item,catalog,packs=formats){
  const product=Object.hasOwn(catalog,item.slug)?catalog[item.slug]:null
  // A standalone tin uses the same mail and PDF layout as a retained tin.
  // Keep the saved editor state unchanged so it can still add a gift box.
  if(item.design && !item.design.gift && !item.part)item={...item,part:'tin'}
  const lines=lineDetails(item,packs)
  if(!product && item.slug)lines.unshift('Codice · '+item.slug)
  const preview=item.preview instanceof Blob && item.preview.size?item.preview:null
  if(item.design&&!preview)lines.push('Anteprima 3D non disponibile.')
  const entry={name:product?.name||'Articolo da verificare',lines,preview}
  if(item.part)entry.part=item.part
  if(item.paired)entry.paired=true
  const o=item.design?.options
  if(o && (item.design.gift || o.bodyText || ['body','both'].includes(o.location)))entry.largePreview=true
  return entry
}
export function totals(items,packs=formats){
  const stock=items.filter(item=>packs.has(item.size))
  if(!stock.length)return ''
  const cartons=stock.reduce((n,i)=>n+i.quantity,0)
  const units=stock.reduce((n,i)=>n+i.quantity*packs.get(i.size),0)
  return 'Formati standard · '+number(cartons)+(cartons===1?' cartone':' cartoni')+' · '+number(units)+' lattine'
}
