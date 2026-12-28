import test from 'node:test'
import assert from 'node:assert/strict'
import {siteFiles} from '../../site-files.mjs'
import {baseURL,siteURL,storeURL} from '../../config.mjs'
import {cmsSnapshot} from '../cms.mjs'
import {wordpressFiles} from './package.mjs'
import {editorData} from './content.mjs'

test('site and shop have separate public URLs',()=>{
  assert.equal(baseURL('site','https://example.org/tins'),'https://example.org/tins/')
  for(const input of ['https://u:pw@example.org/','https://example.org/?q=1','https://example.org/#path','file:///tmp/']){
    assert.throws(()=>baseURL('site',input))
  }
})

test('WordPress changes asset addresses and SEO only, including nested pages',()=>{
  const files=siteFiles('dist')
  const catalog=cmsSnapshot()
  const plugin=wordpressFiles(files,catalog)
  const {pages,assets,redirects}=JSON.parse(plugin['tincaviar/routes.json'])
  assert(plugin['tincaviar/bag.php']?.length,'Include the signed-in quote handler')
  assert.deepEqual(redirects,catalog.redirects)
  assert.equal(Object.keys(pages).length,catalog.routes.length+1)
  for(const [name,data] of Object.entries(files)){
    if(name.endsWith('.html')||name==='sitemap.xml'||name==='robots.txt')continue
    assert(data.equals(plugin['tincaviar/'+assets+name]),name)
  }
  for(const {path,slug} of catalog.routes){
    const relative=slug?'../'.repeat(slug.split('/').length):'./'
    const html=JSON.parse(plugin['tincaviar/'+pages[path]])
    assert(!html.includes('id="tc-account"'),'Account state must only be injected at request time')
    assert(html.includes('rel="canonical" href="@@HOME@@'+path+'"'),path)
    assert(html.includes('rel="home" href="'+relative+'"'),path)
    assert(html.includes('href="'+storeURL+'products/'),path)
    // All local resources must be hosted in the plugin, including lazy gallery views.
    for(const [,value] of html.matchAll(/\s(?:href|src|srcset|data-src|data-cover|data-hover-src)="([^"]+)"/g)){
      if(value.startsWith('@@ASSETS@@/'))assert(plugin['tincaviar/'+assets+value.slice('@@ASSETS@@/'.length)],value)
      else assert(!/^\..*\.(css|js|webp|jpg|svg|woff2|png|csv)$/.test(value),value)
    }
    const restored=html.replaceAll(/((?:href|src|srcset|data-cover)=")@@ASSETS@@\//g,'$1'+relative)
      .replaceAll('@@ASSETS@@/',siteURL).replaceAll('@@HOME@@/',siteURL)
    assert(restored===files[path.slice(1)+'index.html'].toString(),path)
  }
})

test('all storefront records have stable, non-overlapping editable ranges',()=>{
  const plugin=wordpressFiles(siteFiles('dist'),cmsSnapshot())
  const read=name=>JSON.parse(plugin['tincaviar/'+name])
  const {bindings,pages}=read('routes.json')
  const {records,variants,models}=read('records.json')
  const entries=Object.values(records)
  const products=entries.filter(row=>row.type==='product')
  assert.equal(products.length,31)
  assert.equal(entries.filter(row=>row.type==='article'&&row.body).length,6)
  assert.equal(entries.filter(row=>row.type==='page').length,15)
  assert.equal(variants.length,8)
  for(const product of products){
    assert(models[product.model],product.slug)
    assert(product.gallery.length>=2,product.slug)
    assert(product.fields.card_tins||product.fields.card_equipment,product.slug)
  }
  for(const {slug,type} of entries){
    if(type==='global')continue
    const raw=Buffer.from(read(pages[slug==='@home'?'/':'/'+slug+'/']))
    const ranges=read(bindings[slug])
    let previous=0
    assert(ranges.some(([, ,owner])=>owner===slug),slug)
    for(const [offset,length,owner,key] of ranges){
      assert(offset>=previous&&length>0&&offset+length<=raw.length,slug)
      assert(records[owner]?.fields[key]||Object.hasOwn(records[owner],key),slug+' '+key)
      const value=raw.subarray(offset,offset+length).toString()
      assert(!value.includes('\uFFFD')&&!value.includes('<'),value)
      previous=offset+length
    }
  }
})

test('permanent field IDs survive new siblings and wrappers, and template drift blocks packaging',()=>{
  const {routes}=cmsSnapshot()
  const plugin=wordpressFiles(siteFiles('dist'),{routes})
  const read=name=>JSON.parse(plugin['tincaviar/'+name])
  const {pages}=read('routes.json')
  const views=Object.fromEntries(routes.map(({path})=>[path.slice(1,-1)||'@home',read(pages[path])]))
  const home=views['@home']
  const heading='<h2 id="compare-title">Stampa e finiture</h2>'
  assert(home.includes(heading))
  const compile=html=>editorData({...views,'@home':html}).data.records
  const wrapped=home.replace('<main id="main">','$&<section aria-hidden="true"></section>').replace(heading,'<div>$&</div>')
  assert.notEqual(wrapped,home)
  const records=compile(wrapped)
  assert.deepEqual(JSON.parse(JSON.stringify(records)),read('records.json').records)
  const page=records['@home'].fields, catalog=records['caviar-tins'].fields
  assert.equal(page.tc00420.value,'Stampa e finiture')
  assert(page.tc00397.value.startsWith('Lascia la tua e-mail'))
  assert.equal(page.tc00459.value,'Lattine sottovuoto')
  assert.equal(page.tc00459.label,'折叠标题')
  assert.equal(catalog.tc00684.value,'Lattine sottovuoto')
  assert.equal(catalog.tc02887.value,'Sottovuoto')
  assert.equal(catalog.tc02892.value,'Personalizzata')
  assert(!Object.values(page).some(f=>f.value==='30 g · Oro · Solo lattina'))
  assert.throws(()=>compile(home.replace(heading,heading+heading)),/Two controls/)
  assert.throws(()=>compile(home.replace('Stampa e finiture','Unregistered heading')),/Unregistered WordPress field/)
  assert.throws(()=>compile(home.replace(heading,'')),/Missing WordPress fields.*tc00420/)
})

test('both historical field maps are complete, unique per version and scoped to their original records',()=>{
  const plugin=wordpressFiles(siteFiles('dist'),cmsSnapshot())
  const read=name=>JSON.parse(plugin['tincaviar/'+name])
  const {records,schema}=read('records.json')
  const {v21,v20Changes,retired}=read('legacy.json')
  assert.equal(schema,1)
  function verify(changes){
    const seen=new Set()
    for(const [slug,original] of Object.entries(v21)){
      for(const [key,id] of Object.entries({...original,...changes[slug]})){
        if(id===null)continue
        assert.match(key,/^f_[0-9a-f]{16}$/)
        assert.match(id,/^tc\d{5}$/)
        // Historical keys can refer to removed controls. Keep the original
        // meaning in the review queue, never reassign their permanent IDs.
        if(retired[slug]?.[id])assert(!records[slug].fields[id],slug+' reused '+id)
        else assert(records[slug].fields[id],slug+' '+id)
        assert(!seen.has(id),'Duplicate target '+id)
        seen.add(id)
      }
    }
    return seen.size
  }
  assert.equal(verify({}),2860)
  assert.equal(verify(v20Changes),2637)
  const removed=Object.values(retired).flatMap(Object.keys)
  assert.equal(removed.filter(id=>id.startsWith('f_')).length,15)
  assert.equal(removed.filter(id=>id.startsWith('tc')).length,26)
  const active=new Set(Object.values(records).flatMap(r=>Object.keys(r.fields)))
  for(const [slug,removedFields] of Object.entries(retired)){
    const targets=Object.values(v21[slug])
    for(const id of Object.keys(removedFields)){
      assert(!active.has(id),'Reused retired field '+id)
      if(id.startsWith('tc'))assert(targets.includes(id),slug+' unrecognized retired field '+id)
    }
  }
})
