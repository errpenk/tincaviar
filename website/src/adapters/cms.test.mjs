import test from 'node:test'
import assert from 'node:assert/strict'
import {statSync} from 'node:fs'
import {cmsSnapshot} from './cms.mjs'
import {storeVariants} from '../storefront.mjs'
import {pages} from '../content/site.mjs'

const raw=JSON.stringify(cmsSnapshot())
const snapshot=JSON.parse(raw)
const {routes,products,collections}=snapshot
const slugs=new Set(routes.map(r=>r.slug))
const productBySlug=new Map(products.map(p=>[p.slug,p]))

test('CMS routes preserve canonical URLs, redirects and cross-collection products',()=>{
  assert.equal(slugs.size,pages.length)
  const paths=new Set(routes.map(r=>r.path))
  assert.equal(paths.size,pages.length)
  for(const [from,to] of Object.entries(snapshot.redirects)){
    assert(!paths.has(from),from)
    assert(paths.has(to),to)
  }
  const inquiries=new Set(snapshot.inquiries.map(i=>i.slug))
  for(const route of routes){
    assert(route.seo.title && route.seo.description,route.slug)
    if(route.inquiry)assert(inquiries.has(route.inquiry),route.inquiry)
    if(route.parent)assert(slugs.has(route.parent),route.parent)
  }
  assert.equal(products.length,productBySlug.size)
  assert.equal(products.length,routes.filter(r=>r.type==='product').length)
  for(const p of products){
    assert(p.collections.includes(p.primaryCollection),p.slug)
    for(const slug of p.related)assert(slugs.has(slug),slug)
  }
  for(const c of collections){
    for(const slug of c.items)assert(productBySlug.get(slug)?.collections.includes(c.slug),slug)
    if(c.filters)assert.deepEqual(new Set(c.filters.flatMap(f=>f.items)),new Set(c.items))
  }
  const gift=productBySlug.get('caviar-gift-boxes')
  assert(gift.collections.includes('caviar-tins') && gift.collections.includes('caviar-gift-accessories'))
  for(const article of snapshot.articles)assert(slugs.has(article.related),article.related)
})

test('only whole-carton products export variants, without checkout identifiers',()=>{
  assert.deepEqual(products.filter(p=>p.orderMode==='carton').map(p=>p.slug),['empty-caviar-tins'])
  const stock=productBySlug.get('empty-caviar-tins')
  assert.equal(stock.currency,'EUR')
  assert.equal(new Set(stock.variants.map(v=>v.id)).size,8)
  for(const {storeId,...variant} of storeVariants){
    assert(!raw.includes(storeId))
    assert.deepEqual(stock.variants.find(v=>v.id===variant.id),variant)
    assert(variant.diameterMm>0 && variant.heightMm>0)
    assert(Number.isInteger(variant.unitsPerCarton) && variant.unitsPerCarton>0)
    assert(Number.isInteger(variant.estimateCents) && variant.estimateCents>0)
  }
  for(const p of products.filter(p=>p.orderMode==='inquiry')){
    assert.deepEqual(p.variants,[])
    assert(!('currency' in p))
  }
  assert.equal(productBySlug.get('caviar-tin-125g').format.referenceUnitsPerCarton,300)
  assert.equal(productBySlug.get('caviar-tin-200g').format.referenceUnitsPerCarton,140)
  assert.equal(productBySlug.get('original-tin-1700g').series,'original-caviar-tins')
})

test('CMS images resolve in public and keep their Italian alternative text',()=>{
  const files=new Set([...raw.matchAll(/"(\/(?:images|products)\/[^"]+)"/g)].map(match=>match[1]))
  assert(files.size>0)
  for(const file of files)assert(statSync('public'+file).isFile(),file)
  for(const p of products){
    for(const photo of p.gallery)assert(photo.alt && files.has(photo.src),p.slug)
  }
  for(const slide of snapshot.home.slides)assert(slide.alt && files.has(slide.src))
  for(const slug of ['fish-roe-tins','ot-caviar-tin-opener','digital-scale','insulated-cooler-box','cooling-packs',
    'caviar-repacking-equipment','vacuum-sealer-for-caviar-tins','tin-tool-sterilizer','refrigerated-workstation']){
    assert.equal(productBySlug.get(slug).gallery.length,2,slug)
  }
  assert.doesNotMatch(raw,/localhost|127\.0\.0\.1|github\.io|storeId|cartBase/)
})

test('recommendations keep related products distinct and retain the equipment pairings',()=>{
  const required={
    'vacuum-caviar-tins':['vacuum-sealer-for-caviar-tins'],
    'original-caviar-tins':['ot-caviar-tin-opener'],
    'original-tin-1000g':['ot-caviar-tin-opener'],
    'original-tin-1700g':['ot-caviar-tin-opener'],
    'stapled-caviar-tins':['ot-caviar-tin-opener'],
    'caviar-repacking-equipment':['digital-scale','plastic-repacking-spoon','caviar-spatula'],
    'insulated-cooler-box':['cooling-packs'],
    'caviar-gift-boxes':['custom-caviar-tins','caviar-tin-opener']
  }
  for(const product of products){
    const cards=product.related.filter(slug=>productBySlug.has(slug))
    assert.equal(cards.length,5,product.slug)
    assert.equal(new Set(cards).size,cards.length,product.slug)
    assert(!cards.includes(product.slug),product.slug)
    for(const slug of required[product.slug]||[]){
      assert(cards.includes(slug),slug)
      assert(productBySlug.get(slug).related.includes(product.slug),slug)
    }
  }
})
