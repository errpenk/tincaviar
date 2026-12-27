// From website/ after npm run build, with Chrome and Playwright installed:
// node studio/webgl.mjs public/images [tincaviar gift-preview …]
// Reuse the site's own controls, cameras, label UVs and WebGL shaders.
import {mkdir,readFile} from 'node:fs/promises'
import {createRequire} from 'node:module'
import {join} from 'node:path'
import {build} from 'esbuild'
import sharp from 'sharp'

const {chromium}=createRequire(import.meta.url)('playwright')
const [out,...selection]=process.argv.slice(2)
if(!out)throw Error('Choose an output directory')
// CSS dimensions at 2x, before the renderer's own pixel budgets.
const views={
  'tincaviar':['#designer',692,763],
  'aluminium-preview':['#designer',692,763,'?material=aluminium'],
  'gift-preview':['#designer',660,740,'?gift=1'],
  'packing-study':['#assembly',704,724],
  'cutaway':['#anatomy',612,680],
  'compare-plain':['#compare',720,540],
  'compare-brand':['#compare',720,540]
}
const markup=await readFile('dist/index.html','utf8')
const {outputFiles}=await build({
  stdin:{resolveDir:process.cwd(),contents:`
    import {DefaultLoadingManager} from 'three'
    import './src/scene/main.js'
    DefaultLoadingManager.onProgress=url=>{
      if(url.endsWith('/tc-cofanetto.jpg'))window.labelLoaded=true
    }
    DefaultLoadingManager.onError=url=>{throw Error('Missing texture: '+url)}
  `},bundle:true,format:'iife',write:false
})
await mkdir(out,{recursive:true})
const browser=await chromium.launch({channel:'chrome'})
try{
  for(const name of selection.length?selection:Object.keys(views)){
    const [section,w,h,query='']=views[name]
    const page=await browser.newPage({viewport:{width:1280,height:940},deviceScaleFactor:2,reducedMotion:'reduce'})
    page.on('pageerror',error=>console.error(error))
    // Keep each capture isolated. Only the two original print textures can
    // enter this page, so an old fallback image can never enter the render.
    await page.route('**/*',route=>{
      const path=new URL(route.request().url()).pathname
      if(path==='/')return route.fulfill({contentType:'text/html',body:'<!doctype html><body>'})
      if(path==='/packing.js')return route.fulfill({contentType:'text/javascript',body:outputFiles[0].text})
      if(['/designer.js','/images/tincaviar-pdf26.png','/products/tc-cofanetto.jpg'].includes(path))
        return route.fulfill({path:'public'+path})
      return route.abort()
    })
    await page.goto('http://127.0.0.1/'+query)
    await page.evaluate(({markup,section,w,h,name})=>{
      const template=document.createElement('template')
      template.innerHTML=markup
      const source=template.content
      source.querySelectorAll('img').forEach(el=>el.removeAttribute('src'))
      const designer=source.querySelector('#designer')
      designer.dataset.home='false'
      if(section==='#assembly'){
        designer.hidden=true
        document.body.append(designer)
      }
      const panel=source.querySelector(section)
      document.body.append(panel)
      if(section==='#compare')panel.querySelector('input').value=name==='compare-brand'?0:100
      const canvas=panel.querySelector('canvas')
      canvas.style.cssText=`width:${w}px;height:${h}px`
      const context=canvas.getContext.bind(canvas)
      canvas.getContext=(type,opts)=>context(type,{...opts,preserveDrawingBuffer:true})
    },{markup,section,w,h,name})
    const design=section==='#designer'||section==='#assembly'
    await page.addScriptTag({url:design?'/designer.js':'/packing.js'})
    await page.waitForSelector(section+' :is(#showroom.ready,figure.rendered),'+section+':is(.ready,.depicted)')
    if(section==='#assembly'||name==='gift-preview')await page.waitForFunction(()=>window.labelLoaded)
    const png=await page.locator(section+' canvas').first().evaluate(async canvas=>{
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
      if(canvas.getContext('webgl2').isContextLost())throw Error('WebGL context lost')
      return canvas.toDataURL().split(',')[1]
    })
    const frame=sharp(Buffer.from(png,'base64'))
    const {channels}=await frame.stats()
    if(channels[0].stdev<5)throw Error('Empty frame: '+name)
    const {width,height}=await frame.webp({quality:section==='#compare'?90:94}).toFile(join(out,name+'.webp'))
    console.log(name,width,height)
    await page.close()
  }
}finally{
  await browser.close()
}
