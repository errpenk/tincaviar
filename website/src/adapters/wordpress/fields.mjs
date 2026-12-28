import {readFileSync} from 'node:fs'
import {storeURL} from '../../config.mjs'

// A checked-in ID owns each piece of content. The selector only tells the
// compiler where to bind it. Never allocate an ID from HTML order or copy.
const read=file=>JSON.parse(readFileSync(new URL(file,import.meta.url)))
export const register=read('fields.json')
const index=new Map()
const ids=new Set()
for(const [slug,entries] of Object.entries(register)){
  for(const [id,selector] of Object.entries(entries)){
    const match=JSON.stringify([slug,...selector])
    if(!/^tc\d{5}$/.test(id)||ids.has(id)||index.has(match))throw Error('Duplicate field or selector: '+slug+' '+id)
    index.set(match,id)
    ids.add(id)
  }
}

// Distinguish repeated labels with named controls, not sibling numbers.
export function anchorFor(previous,props,classes){
  const has=name=>classes.includes(name)
  const target=(props.href||props['data-href'])?.content.replace(/^(?:\.\.?\/)+/,'/').replace(/^\/#/,'#')
  // The same photo disclosure now follows the actions on brief product pages.
  if(has('render-note')&&previous==='main')return 'gallery-top'
  // The text stays with its category even when only the tab carries the hash.
  if(props['data-series'])return props['data-series'].content
  if(has('location'))return props['aria-label'].content.split(',')[0]
  if(has('issue'))return 'issue'
  if((previous==='issue'&&target)||props['data-preview'])return (has('menu-title')?'menu:':'link:')+target
  if(has('measure')||has('menu-feature')||has('menu-title'))return classes[0]
  return props['data-format']?.content||props['data-catalog']?.content||props['aria-controls']?.content||props.id?.content||previous||''
}

export function selector(field,anchor=''){
  const group=field.group.replace(/^首页轮播 · \d+$/,'首页轮播')
  const value=field.value.startsWith(storeURL)?'@@STORE@@/'+field.value.slice(storeURL.length):field.value
  return [anchor,group,field.label,field.kind,value]
}

export function fieldIds(){
  const used=new Set()
  function resolve(record,field,anchor){
    const target=[record.slug,...selector(field,anchor)]
    const id=index.get(JSON.stringify(target))
    if(!id)throw Error('Unregistered WordPress field. Bind this selector in fields.json before packaging: '+JSON.stringify(target))
    used.add(id)
    return id
  }
  function verify(){
    const missing=[...ids].filter(id=>!used.has(id))
    if(missing.length)throw Error('Missing WordPress fields. Rebind the existing IDs or explicitly retire them: '+missing.join(', '))
  }
  return {resolve,verify}
}
