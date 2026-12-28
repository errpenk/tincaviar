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

test('bare numbers match the same weight without matching larger numbers or dimensions',()=>{
  const search=searchIndex([
    {item:'stock',title:'Lattine vuote',keywords:'10g 50g 100g 250g 500g 1kg 125g'},
    {item:'ot',title:'Original Tin da 1 kg',keywords:'OT 1000g'},
    {item:'special',title:'Lattina da 125 g',keywords:'102,4 mm'}
  ])
  assert.deepEqual(search('10'),['stock'])
  assert.deepEqual(search('125'),['special','stock'])
  assert.deepEqual(search('5'),[])
  assert.deepEqual(search('102'),[])
  assert.deepEqual(search('102,4 mm'),['special'])
})

test('match whole words across punctuation and put the full product name first',()=>{
  const search=searchIndex([
    {item:'vacuum',title:'Lattine sottovuoto',keywords:'repacking'},
    {item:'key',title:'Chiave di apertura per Original Tin',keywords:'OT, utensili'},
    {item:'ot',title:'Original Tin (OT)',keywords:'1,7 kg'},
    {item:'original',title:'Original Tin',keywords:'grande formato'},
    {item:'guide',title:'Guida all’acquisto',keywords:'disponibilità'}
  ])
  assert.deepEqual(search('OT'),['ot','key'])
  assert.deepEqual(search('Original Tin'),['original','key','ot'])
  assert.deepEqual(search('original tin ot'),['ot','key'])
  assert.deepEqual(search('OT 1700 g'),['ot'])
  assert.deepEqual(search('1.7001 kg'),[])
  assert.deepEqual(search('king'),[])
  assert.deepEqual(search('...'),[])
  assert.deepEqual(search("all'acquisto disponibilita"),['guide'])
})
