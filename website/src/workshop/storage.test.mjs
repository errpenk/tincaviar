import test from 'node:test'
import assert from 'node:assert/strict'
import * as db from './storage.js'

// Model WebKit sessions where an otherwise valid object store rejects blobs.
// IDB returns independent structured clones on every read.
const records={bag:new Map(),projects:new Map(),contact:new Map()}
function transaction(){
  const tx={abort(){},objectStore(name){
    const data=records[name]
    return {
      name,
      get(id){
        const request={result:structuredClone(data.get(id))}
        queueMicrotask(()=>request.onsuccess?.())
        return request
      },
      getAll:()=>({result:structuredClone([...data.values()])}),
      put(item){
        JSON.stringify(item,(key,value)=>{
          if(value instanceof Blob)throw new DOMException('Blob not supported','DataCloneError')
          return value
        })
        data.set(item.id,structuredClone(item))
      },
      delete:id=>data.delete(id),
      count:()=>({result:data.size})
    }
  }}
  setImmediate(()=>tx.oncomplete())
  return tx
}
globalThis.window={tcScope:'-test'}
globalThis.indexedDB={open(){
  const request={result:{transaction}}
  queueMicrotask(()=>request.onsuccess())
  return request
}}

function artwork(){
  const logo=name=>new File([name],name,{type:'image/webp',lastModified:456})
  return {preview:new Blob(['proof'],{type:'image/png'}),design:{
    logoFile:logo('tin'),boxLogoFile:logo('box'),boxMatch:{logoFile:logo('match')}
  }}
}
async function verify({preview,design}){
  assert.equal(preview.type,'image/png')
  assert.equal(await preview.text(),'proof')
  for(const [file,name] of [[design.logoFile,'tin'],[design.boxLogoFile,'box'],[design.boxMatch.logoFile,'match']]){
    assert(file instanceof File)
    assert.equal(file.name,name)
    assert.equal(file.type,'image/webp')
    assert.equal(file.lastModified,456)
    assert.equal(await file.text(),name)
  }
}

test('projects round-trip all artwork and still open old records containing blobs',async()=>{
  const item={id:'saved',...artwork()}
  await db.put('projects',item)
  await verify(item)
  await verify(await db.read('projects','saved'))
  await verify((await db.list('projects'))[0])
  records.projects.set('old',{id:'old',preview:item.preview,design:{logoFile:item.design.logoFile}})
  const old=await db.read('projects','old')
  assert.equal(await old.preview.text(),'proof')
  assert.equal(await old.design.logoFile.text(),'tin')
})

test('bag writes, patches and revision-checked updates preserve images and contact records',async()=>{
  const mark={id:'tc-print',name:'brand',type:'image/png',bytes:new ArrayBuffer(8)}
  await db.put('contact',mark)
  await db.addToBag([{id:'first',revision:1,...artwork()},{id:'second'}],{fullName:'Example'})
  await verify((await db.list('bag'))[0])
  assert.deepEqual(await db.read('contact','buyer'),{id:'buyer',fullName:'Example'})
  assert.deepEqual(await db.read('contact',mark.id),mark)
  await db.patch('bag','second',{...artwork(),quantity:2})
  await verify(await db.read('bag','second'))
  await db.patch('bag','first',{quantity:7})
  assert(await db.updateDesign('first',1,{revision:2,...artwork()}))
  assert(!await db.updateDesign('first',1,{preview:null}))
  const saved=await db.read('bag','first')
  assert.equal(saved.quantity,7)
  await verify(saved)
})

test('slow and failed image reads cannot reorder or block later edits',async()=>{
  const slow=new Blob(['test'])
  slow.arrayBuffer=()=>new Promise(resolve=>setImmediate(()=>resolve(new ArrayBuffer(4))))
  await Promise.all([db.put('bag',{id:'slow',preview:slow}),db.remove('bag','slow')])
  assert.equal(await db.read('bag','slow'),undefined)
  const broken=new Blob()
  broken.arrayBuffer=async()=>{throw Error('unreadable')}
  await assert.rejects(db.addToBag([{id:'broken',preview:broken}],{email:'unused'}),/unreadable/)
  assert.equal(await db.read('bag','broken'),undefined)
  assert.equal((await db.read('contact','buyer'))?.email,undefined)
})

test('a guest quote can be edited with images in memory without persisting products or contacts',async()=>{
  const temp=db.temporaryQuote()
  const item={id:'temporary',revision:4,...artwork()}
  await temp.addToBag([item])
  await temp.patch('contact','buyer',{email:'guest@example.invalid'})
  await temp.patch('bag',item.id,{quantity:300})
  assert.equal(await temp.updateDesign(item.id,3,{revision:5}),false)
  assert.equal(await temp.updateDesign(item.id,4,{revision:5}),true)
  const [saved]=await temp.list('bag')
  assert.equal(saved.quantity,300)
  await verify(saved)
  assert.equal(await db.read('bag',item.id),undefined)
  assert.equal(await db.temporaryQuote().read('contact','buyer'),undefined)
  assert.equal((await temp.read('contact','buyer')).email,'guest@example.invalid')
  await temp.remove('bag',item.id)
  assert.deepEqual(await temp.list('bag'),[])
})
