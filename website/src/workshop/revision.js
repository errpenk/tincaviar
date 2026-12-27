// Old saved rows use a single timestamp (or no revision at all). A paired
// design can advance one side independently. Keep the token a string so
// equality also works after an IndexedDB clone or a WordPress round trip.
export const newId=()=>crypto.randomUUID?.()??Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-')

function version(revision,part){
  if(!part)return revision
  const [tin,box=tin]=String(revision??'').split(':')
  return part==='box'?box:tin
}

export function canEdit(opened,current,part){
  return !!opened && current?.id===opened.id && version(opened.revision,part)===version(current.revision,part)
}

export function nextRevision(previous,part){
  const token=newId()
  if(!part)return token
  return part==='tin'?token+':'+version(previous,'box'):version(previous,'tin')+':'+token
}
