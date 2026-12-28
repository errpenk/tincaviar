import {test} from 'node:test'
import assert from 'node:assert/strict'
import {normalizeSearch,searchIndex} from './search.mjs'

const lookup=searchIndex([
  {item:'guide',title:'Guida ai formati',keywords:'30 g, 50 g, 125 g, 250 g'},
  {item:'stock',title:'Lattine vuote',keywords:'30 g / 50 g / 125 g / 250 g'},
  {item:'special',title:'Lattina vuota da 125 g',keywords:'su richiesta'},
  {item:'large',title:'Lattina da 250 g',keywords:'oro'},
  {item:'equipment',title:'Chiave di apertura',keywords:'utensili'}
])

test('Italian units, case and decimal commas use the same search term',()=>{
  for(const text of ['30g','30 g','30 GR.','30 grammi'])assert.equal(normalizeSearch(text),'30g')
  for(const text of ['1,7 kg','1.7kg','1700 g'])assert.equal(normalizeSearch(text),'1700g')
})

test('weight in a title wins over keywords without matching part of another weight',()=>{
  assert.deepEqual(lookup('125 gr'),['special','guide','stock'])
  assert.deepEqual(lookup('50g'),['guide','stock'])
  assert.deepEqual(lookup('5 g'),[])
})

test('all terms are required and clearing the query restores catalogue order',()=>{
  assert.deepEqual(lookup('vuote 30 grammi'),['stock'])
  assert.deepEqual(lookup('chiave'),['equipment'])
  assert.deepEqual(lookup('chiave 30g'),[])
  assert.deepEqual(lookup('  '),['guide','stock','special','large','equipment'])
})
