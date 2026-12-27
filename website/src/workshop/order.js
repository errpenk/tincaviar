import {variants} from '../content/formats.mjs'
import {aliases} from '../content/redirects.mjs'
export const formats=new Map(variants.map(v=>[v.size,v.unitsPerCarton]))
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
export function specifications(d){
  return [d.material==='Aluminium'?'Alluminio':'Banda stagnata',colors[d.finish],d.size,d.gift?'Con cofanetto':'Solo lattina'].join(' · ')
}
export function lineDetails(item){
  const d=item.design
  const lines=[]
  if(d){
    if(item.title)lines.push('Progetto · '+item.title)
    lines.push(specifications(d))
    if(d.logo){
      lines.push('Logo · '+d.logo+' · '+colors[d.ink])
      lines.push('Scala '+d.scale+'% · Rotazione '+d.rotation+'° · X '+Math.round(d.x*100)+'% · Y '+Math.round(d.y*100)+'%')
    }
  }else if(item.size)lines.push(item.size)
  else if(item.preferred)lines.push(item.preferred)
  if(item.quantity!=null){
    const n=number(item.quantity)
    if(formats.has(item.size)){
      const pack=formats.get(item.size)
      lines.push(n+(item.quantity===1?' cartone':' cartoni')+' × '+number(pack)+' = '+number(item.quantity*pack)+' lattine')
    }else{
      const singular={lattine:'lattina',cofanetti:'cofanetto',pezzi:'pezzo'}
      const unit=(item.quantity===1&&singular[item.unit])||item.unit||''
      lines.push(('Quantità · '+n+' '+unit).trim())
    }
  }
  if(item.notes)lines.push(item.notes)
  return lines
}
// An older saved row can outlive the product page. Keep its identifier, notes
// and attachments accessible without offering the retired SKU as a new order.
export function quoteEntry(item,catalog){
  const product=Object.hasOwn(catalog,item.slug)?catalog[item.slug]:null
  const lines=lineDetails(item)
  if(!product && item.slug)lines.unshift('Codice · '+item.slug)
  const preview=item.preview instanceof Blob && item.preview.size?item.preview:null
  if(item.design&&!preview)lines.push('Anteprima 3D non disponibile.')
  return {name:product?.name||'Articolo da verificare',lines,preview}
}
export function totals(items){
  const stock=items.filter(item=>formats.has(item.size))
  if(!stock.length)return ''
  const cartons=stock.reduce((n,i)=>n+i.quantity,0)
  const units=stock.reduce((n,i)=>n+i.quantity*formats.get(i.size),0)
  return 'Formati standard · '+number(cartons)+(cartons===1?' cartone':' cartoni')+' · '+number(units)+' lattine'
}
