import test from 'node:test'
import assert from 'node:assert/strict'
import {accountStorage} from './account.js'

function setup(t,respond){
  const calls=[]
  const local=[]
  const account={endpoint:'/wp-admin/admin-ajax.php?action=tc_bag',scope:'account',nonce:'session',version:'0'}
  t.mock.method(globalThis,'fetch',async(url,options)=>{
    assert.equal(url,account.endpoint)
    assert.equal(options.credentials,'same-origin')
    assert.equal(options.headers['X-TC-Nonce'],'session')
    const body=JSON.parse(options.body)
    calls.push(body)
    const result=respond(body,calls.length)
    if(typeof result==='number')return new Response(null,{status:result})
    return Response.json({count:1,version:String(calls.length),...result})
  })
  const db=accountStorage({patch:(...args)=>local.push(args)},account)
  return {db,calls,local}
}

test('sync sends the list without buyer details or an inactive box logo',async t=>{
  const {db,calls,local}=setup(t,()=>({}))
  const design={gift:false,options:{boxText:'Unused'},boxLogo:'unused.png',boxLogoFile:new Blob(['Unused'])}
  const contact={fullName:'Only on this device'}
  await db.addToBag([{id:'one',design}],contact)
  assert.deepEqual(local,[['contact','buyer',contact]])
  assert.equal(calls.length,1)
  assert.equal(calls[0].op,'save')
  assert(!JSON.stringify(calls).includes(contact.fullName))
  assert(!JSON.stringify(calls).includes('Unused'))
  assert(!calls[0].put[0].design.boxLogoFile)
  assert.equal(design.boxLogo,'unused.png')
})

test('account requests preserve artwork, queued quantity changes and cleared quantities',async t=>{
  const item={id:'one',design:{gift:true,logoFile:{__tcBlob:'data:image/png;base64,QUJD'}}}
  const {db,calls}=setup(t,body=>body.op==='list'?{items:[item]}:{})
  const [record]=await db.list('bag')
  assert.equal(record.design.logoFile.type,'image/png')
  assert.equal(await record.design.logoFile.text(),'ABC')
  await Promise.all([
    db.patch('bag','one',{quantity:500}),
    db.patch('bag','one',{boxQuantity:null}),
    db.patch('bag','one',{quantity:undefined}),
    db.check()
  ])
  assert.deepEqual(calls.slice(1).map(row=>row.version),['1','2','3','4'])
  assert.deepEqual(calls.slice(1,4).map(row=>row.patch[0].changes),[{quantity:500},{boxQuantity:null},{quantity:''}])
  assert.equal(calls.at(-1).op,'check')
})

test('an edit conflict stops stale requests until the list is reopened',async t=>{
  const {db,calls}=setup(t,(body,n)=>n===1?409:{items:[],count:0})
  await assert.rejects(db.remove('bag','old'),/altro dispositivo/)
  await assert.rejects(db.check(),/altro dispositivo/)
  assert.equal(calls.length,1)
  assert.deepEqual(await db.list('bag'),[])
  await db.check()
  assert.equal(calls.at(-1).version,'2')
})

test('an expired WordPress session never falls back to the guest list',async t=>{
  const {db,local}=setup(t,()=>403)
  await assert.rejects(db.list('bag'),/Sessione scaduta/)
  await assert.rejects(db.patch('bag','one',{quantity:1}),/Sessione scaduta/)
  assert.equal(local.length,0)
})
