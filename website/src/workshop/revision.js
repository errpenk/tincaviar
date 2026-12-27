// The quote API requires UUIDs even in browsers without randomUUID().
export function newId(){
  if(crypto.randomUUID)return crypto.randomUUID()
  const bytes=crypto.getRandomValues(new Uint8Array(16))
  bytes[6]=(bytes[6]&0x0f)|0x40
  bytes[8]=(bytes[8]&0x3f)|0x80
  const hex=Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('')
  return [hex.slice(0,8),hex.slice(8,12),hex.slice(12,16),hex.slice(16,20),hex.slice(20)].join('-')
}

// Old saved rows use a single timestamp (or no revision at all). A paired
// design can advance one side independently. Keep the token a string so
// equality also works after an IndexedDB clone or a WordPress round trip.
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
