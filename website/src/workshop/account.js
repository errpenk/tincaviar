// The server resolves the owner from the WordPress session, never from a
// contact email or an ID in the request. Guests use the existing IndexedDB.
function failure(status){
  const message=status===401||status===403?'Sessione scaduta. Ricarica la pagina ed effettua di nuovo l’accesso.':
    status===409?'La lista è cambiata su un altro dispositivo. Riapri la lista prima di riprovare.':
    status===413?'La lista è troppo grande. Riduci le immagini o il numero di prodotti.':
    'Sincronizzazione non riuscita. Controlla la connessione e riapri la lista.'
  return Object.assign(new Error(message),{userMessage:message})
}

// The proof and artwork are the only binary values in a saved design.
async function serialize(item){
  const copy={...item}
  if(item.design){
    copy.design={...item.design}
    if(item.design.boxMatch)copy.design.boxMatch={...item.design.boxMatch}
    // An inactive box can still be in the local editor after switching back
    // to a single tin. Never upload that logo or the unused lid text.
    if(item.part!=='box' && (!item.design.gift || item.design.options?.boxMode!=='independent')){
      delete copy.design.boxLogo
      delete copy.design.boxLogoFile
      if(copy.design.options)copy.design.options={...copy.design.options,boxText:''}
    }
  }
  for(const node of [copy,copy.design,copy.design?.boxMatch]){
    if(!node)continue
    for(const [key,file] of Object.entries(node)){
      if(!(file instanceof Blob))continue
      const data=await new Promise((resolve,reject)=>{
        const reader=new FileReader()
        reader.onload=()=>resolve(reader.result)
        reader.onerror=()=>reject(reader.error)
        reader.readAsDataURL(file)
      })
      node[key]={__tcBlob:data}
    }
  }
  return copy
}
function restore(key,value){
  if(typeof value?.__tcBlob!=='string')return value
  const data=value.__tcBlob
  const match=/^data:(image\/(?:png|jpeg|webp));base64,/.exec(data)
  if(!match)throw failure()
  const raw=atob(data.slice(match[0].length))
  const bytes=new Uint8Array(raw.length)
  for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
  return new Blob([bytes],{type:match[1]})
}

export function accountStorage(local,account){
  let pending=Promise.resolve(),problem,selected
  // Serialize writes from rapid quantity edits. A version mismatch blocks
  // later edits until the user reloads the list, never overwriting a newer one.
  function queue(task,refresh=false){
    const job=pending.then(async()=>{
      if(problem && !refresh)throw problem
      const result=await task()
      problem=null
      return result
    })
    pending=job.catch(error=>{problem=error})
    return job
  }
  async function request(data){
    try{
      const response=await fetch(account.endpoint,{
        method:'POST',mode:'same-origin',credentials:'same-origin',cache:'no-store',redirect:'error',
        signal:AbortSignal.timeout(45000),
        headers:{'Content-Type':'application/json','X-TC-Nonce':account.nonce},
        body:JSON.stringify(data)
      })
      if(!response.ok)throw failure(response.status)
      const result=JSON.parse(await response.text(),restore)
      if(typeof result.version!=='string' || !Number.isInteger(result.count) ||
         data.op==='list' && !Array.isArray(result.items))throw failure()
      account.version=result.version
      account.count=result.count
      return result.items
    }catch(error){throw error.userMessage?error:failure()}
  }
  function save(changes){
    return request({op:'save',version:account.version,...changes})
  }
  function put(items){
    return queue(async()=>save({put:await Promise.all(items.map(serialize))}))
  }
  return {
    check(){return queue(()=>request({op:'check',version:account.version}))},
    list(key){
      return key==='bag'?queue(()=>request({op:'list'}),true):local.list(key)
    },
    read(key,id){
      if(key!=='bag')return local.read(key,id)
      return queue(async()=>{
        const rows=await request({op:'list'})
        const row=rows.find(row=>row.id===id)
        selected={row,version:account.version}
        return row
      },true)
    },
    put(key,...items){
      return key==='bag'?put(items):local.put(key,...items)
    },
    remove(key,id){
      return key==='bag'?queue(()=>save({remove:[id]})):local.remove(key,id)
    },
    patch(key,id,changes){
      if(key!=='bag')return local.patch(key,id,changes)
      const fields=Object.fromEntries(Object.entries(changes).map(([k,v])=>[k,v===undefined?'':v]))
      return queue(()=>save({patch:[{id,changes:fields}]}))
    },
    updateDesign(id,revision,changes){
      // Do not let an intervening list refresh authorize a stale write.
      // The server also checks this version atomically when it saves.
      return queue(async()=>{
        if(selected?.row?.id!==id || selected.row.revision!==revision || selected.version!==account.version)return false
        await save({put:[await serialize({...selected.row,...changes})]})
        return true
      })
    },
    async addToBag(items,contact){
      if(Object.keys(contact).length)await local.patch('contact','buyer',contact)
      await put(items)
    }
  }
}
