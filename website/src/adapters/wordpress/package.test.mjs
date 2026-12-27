import test from 'node:test'
import assert from 'node:assert/strict'
import {siteFiles} from '../../site-files.mjs'
import {baseURL,siteURL,storeURL} from '../../config.mjs'
import {cmsSnapshot} from '../cms.mjs'
import {wordpressFiles} from './package.mjs'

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
  assert.deepEqual(redirects,catalog.redirects)
  assert.equal(Object.keys(pages).length,catalog.routes.length+1)
  for(const [name,data] of Object.entries(files)){
    if(name.endsWith('.html')||name==='sitemap.xml'||name==='robots.txt')continue
    assert(data.equals(plugin['tincaviar/'+assets+name]),name)
  }
  for(const {path,slug} of catalog.routes){
    const relative=slug?'../'.repeat(slug.split('/').length):'./'
    const html=JSON.parse(plugin['tincaviar/'+pages[path]])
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
