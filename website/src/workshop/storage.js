// Some WebKit sessions can store buffers in IndexedDB but reject File and
// Blob values. Only transform the artwork in local bag and project records.
function images(row){
  const design=row.design
  return [[row,'preview'],[design,'logoFile'],[design,'boxLogoFile'],[design?.boxMatch,'logoFile']]
}
async function encode(item){
  const row={...item}
  if(item.design)row.design={...item.design}
  if(item.design?.boxMatch)row.design.boxMatch={...item.design.boxMatch}
  for(const [owner,key] of images(row)){
    const file=owner?.[key]
    if(file instanceof Blob){
      owner[key]={bytes:await file.arrayBuffer(),type:file.type,name:file.name,lastModified:file.lastModified}
    }
  }
  return row
}
function decode(row){
  if(!row)return row
  for(const [owner,key] of images(row)){
    const data=owner?.[key]
    // Older entries already contain a usable Blob or File.
    if(!(data?.bytes instanceof ArrayBuffer))continue
    const {bytes,type,name,lastModified}=data
    owner[key]=typeof name==='string'?new File([bytes],name,{type,lastModified}):new Blob([bytes],{type})
  }
  return row
}

let connection
function database(){
  return connection??=new Promise((resolve,reject)=>{
    const req=indexedDB.open('TinCaviarStudio'+window.tcScope,1)
    req.onupgradeneeded=()=>{
      for(const key of ['bag','projects','contact'])req.result.createObjectStore(key,{keyPath:'id'})
    }
    req.onerror=()=>reject(req.error)
    req.onsuccess=()=>{
      const db=req.result
      db.onversionchange=()=>{db.close();connection=null}
      db.onclose=()=>{connection=null}
      resolve(db)
    }
  }).catch(error=>{connection=null;throw error})
}
// Finish reading the image bytes before opening a transaction. Keep calls
// ordered so a later edit or deletion cannot overtake a slow file read.
let pending=Promise.resolve()
function run(store,mode,operation,rows){
  const job=pending.then(async()=>{
    const data=rows && store!=='contact'?await Promise.all(rows.map(encode)):rows
    return transact(store,mode,operation,data)
  })
  pending=job.catch(()=>{})
  return job
}
async function transact(store,mode,operation,data){
  const db=await database()
  return new Promise((resolve,reject)=>{
    const tx=db.transaction(store,mode)
    let result
    tx.oncomplete=()=>resolve(result?.result)
    tx.onabort=()=>reject(tx.error)
    try{result=operation(tx.objectStore(Array.isArray(store)?store[0]:store),tx,data)}
    catch(error){tx.abort();reject(error)}
  })
}
export async function list(key){
  const rows=await run(key,'readonly',s=>s.getAll())
  return key==='contact'?rows:rows.map(decode)
}
export async function read(key,id){
  const row=await run(key,'readonly',s=>s.get(id))
  return key==='contact'?row:decode(row)
}
export const put=(key,...items)=>run(key,'readwrite',(s,tx,rows)=>rows.forEach(item=>s.put(item)),items)
export const remove=(key,id)=>run(key,'readwrite',s=>s.delete(id))
export const count=()=>run('bag','readonly',s=>s.count())
function merge(store,id,changes){
  const req=store.get(id)
  req.onsuccess=()=>{
    if(req.result || store.name==='contact')store.put({...req.result,...changes,id})
  }
}
export const patch=(key,id,changes)=>run(key,'readwrite',(store,tx,[row])=>merge(store,id,row),[changes])
// Rendering can take several seconds. Preserve quantity/note changes and
// never recreate a removed line or overwrite a newer design in another tab.
export async function updateDesign(id,revision,changes){
  let written=false
  await run('bag','readwrite',(store,tx,[row])=>{
    const request=store.get(id)
    request.onsuccess=()=>{
      const current=request.result
      if(!current || current.revision!==revision)return
      store.put({...current,...row})
      written=true
    }
  },[changes])
  return written
}
// Adding multiple formats and updating their shared buyer must succeed as one write.
export function addToBag(items,contact){
  if(!Object.keys(contact).length)return put('bag',...items)
  return run(['bag','contact'],'readwrite',(bag,tx,rows)=>{
    for(const item of rows)bag.put(item)
    merge(tx.objectStore('contact'),'buyer',contact)
  },items)
}

// A guest may still request a quote when the browser blocks IndexedDB.
// Keep that request within this page. Never pretend a project was saved.
export function temporaryQuote(){
  const stores={bag:new Map(),contact:new Map()}
  return {
    temporary:true,
    list(key){
      return key==='projects'?list(key):structuredClone([...stores[key].values()])
    },
    read(key,id){
      return key==='projects'?read(key,id):structuredClone(stores[key].get(id))
    },
    put(key,row){
      if(key==='projects')return put(key,row)
      stores[key].set(row.id,structuredClone(row))
    },
    remove(key,id){
      if(key==='projects')return remove(key,id)
      stores[key].delete(id)
    },
    patch(key,id,changes){
      const row=stores[key].get(id)
      if(row || key==='contact')this.put(key,{...row,...changes,id})
    },
    addToBag(items){
      for(const row of items)this.put('bag',row)
    },
    updateDesign(id,revision,changes){
      const row=stores.bag.get(id)
      if(!row || revision!==row.revision)return false
      this.patch('bag',id,changes)
      return true
    }
  }
}
