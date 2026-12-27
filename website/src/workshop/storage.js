// Blob structured cloning keeps the full artwork out of localStorage and URLs.
let connection
function database(){
  return connection??=new Promise((resolve,reject)=>{
    const req=indexedDB.open('TinCaviarStudio',1)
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
async function run(store,mode,operation){
  const db=await database()
  return new Promise((resolve,reject)=>{
    const tx=db.transaction(store,mode)
    let result
    tx.oncomplete=()=>resolve(result?.result)
    tx.onabort=()=>reject(tx.error)
    try{result=operation(tx.objectStore(Array.isArray(store)?store[0]:store),tx)}
    catch(error){tx.abort();reject(error)}
  })
}
export const list=key=>run(key,'readonly',s=>s.getAll())
export const read=(key,id)=>run(key,'readonly',s=>s.get(id))
export const put=(key,...items)=>run(key,'readwrite',s=>items.forEach(item=>s.put(item)))
export const remove=(key,id)=>run(key,'readwrite',s=>s.delete(id))
export const count=()=>run('bag','readonly',s=>s.count())
function merge(store,id,changes){
  const req=store.get(id)
  req.onsuccess=()=>{
    if(req.result || store.name==='contact')store.put({...req.result,...changes,id})
  }
}
export const patch=(key,id,changes)=>run(key,'readwrite',store=>merge(store,id,changes))
// Adding multiple formats and updating their shared buyer must succeed as one write.
export function addToBag(items,contact){
  if(!Object.keys(contact).length)return put('bag',...items)
  return run(['bag','contact'],'readwrite',(bag,tx)=>{
    for(const item of items)bag.put(item)
    merge(tx.objectStore('contact'),'buyer',contact)
  })
}
