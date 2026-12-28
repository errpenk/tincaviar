import test from 'node:test'
import assert from 'node:assert/strict'
import {quoteHistory} from './quote-history.js'

// Model the asynchronous popstate, including a previous, unrelated document.
function drawer(){
  const product={tcListing:{filter:'#vacuum',density:'compact'}}
  const entries=[{previous:true},product],moves=[],shown=[]
  let index=1
  const host=new EventTarget()
  const history=host.history={
    get state(){return entries[index]},
    pushState(state){
      entries.splice(++index,Infinity,structuredClone(state))
    },
    go(delta){moves.push(delta)}
  }
  const visit=quoteHistory(step=>{shown.push(step);visit(step)},host)
  function pop(delta=moves.shift()){
    index+=delta
    assert(index>=0 && index<entries.length)
    host.dispatchEvent(new Event('popstate'))
  }
  return {visit,pop,history,product,moves,shown,entries}
}

test('quote steps use the same URL and preserve catalogue state on browser Back',()=>{
  const {visit,pop,history,product,moves,shown,entries}=drawer()
  for(const n of [1,1,2,2,3])visit(n)
  assert.equal(entries.length,5)
  assert.deepEqual(history.state.tcListing,product.tcListing)
  assert.deepEqual(Object.keys(history.state.tcQuote).sort(),['session','step'])
  pop(-1);pop(1);pop(-1);pop(-1);pop(-1)
  assert.deepEqual(shown,[2,3,2,1,0])
  assert.equal(history.state,product)
  assert.deepEqual(moves,[])
  pop(-1)
  assert.deepEqual(history.state,{previous:true})
  assert.equal(shown.length,5)
})

test('in-drawer edits, direct step selection and close consume only drawer entries',()=>{
  const {visit,pop,history,product,moves,shown}=drawer()
  visit(1);visit(2);visit(3);visit(2)
  assert.deepEqual(moves,[-1])
  pop()
  visit(3);visit(1)
  assert.deepEqual(moves,[-2])
  pop()
  visit(2);visit(3);visit(0)
  assert.deepEqual(moves,[-3])
  pop()
  assert.equal(history.state,product)
  assert.deepEqual(shown,[])
})

test('immediately reopening while a close is in flight leaves just one Back to the product',()=>{
  const {visit,pop,history,product,moves,shown}=drawer()
  visit(1);visit(2);visit(3);visit(0);visit(1)
  assert.deepEqual(moves,[-3])
  pop()
  assert.equal(history.state.tcQuote.step,1)
  pop(-1)
  assert.equal(history.state,product)
  assert.deepEqual(shown,[0])
})

test('a blocked or replaced history entry cannot cause a jump to another document',()=>{
  const {visit,history,entries,moves,product}=drawer()
  const push=history.pushState
  history.pushState=()=>{throw new Error('Unavailable')}
  visit(1)
  history.pushState=push
  visit(2);visit(3);visit(0)
  assert.equal(history.state,product)
  visit(1)
  entries[2]={other:true}
  visit(0)
  assert.deepEqual(moves,[])
})
