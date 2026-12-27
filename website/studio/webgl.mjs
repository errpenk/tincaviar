// From website/ after npm run build, with Chrome and Playwright installed:
// node studio/webgl.mjs public/images [tincaviar gift-preview …]
// Use craft for all three close-ups, or name individual craft-* files.
// Reuse the site's own controls, cameras, label UVs and WebGL shaders.
import {mkdir,readFile} from 'node:fs/promises'
import {createRequire} from 'node:module'
import {join} from 'node:path'
import {build} from 'esbuild'
import sharp from 'sharp'

const {chromium}=createRequire(import.meta.url)('playwright')
const [out,...selection]=process.argv.slice(2)
if(!out)throw Error('Choose an output directory')
const craft=['craft-print','craft-lacquer','craft-brush']
// CSS dimensions at 2x, before the renderer's own pixel budgets.
const views={
  'tincaviar':['#designer',692,763],
  'aluminium-preview':['#designer',692,763,'?material=aluminium'],
  'gift-preview':['#designer',660,740,'?gift=1'],
  'packing-study':['#assembly',704,724],
  'cutaway':['#anatomy',612,680],
  'compare-plain':['#compare',720,540],
  'compare-brand':['#compare',720,540],
  'craft':['#craft',540,450]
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
  const jobs=selection.length?new Set(selection.map(key=>craft.includes(key)?'craft':key)):Object.keys(views)
  for(const name of jobs){
    const [section,w,h,query='']=views[name]
    const macro=section==='#craft'
    const page=await browser.newPage({viewport:{width:macro?w*craft.length+32:1280,height:940},deviceScaleFactor:2,reducedMotion:'reduce'})
    page.on('pageerror',error=>console.error(error))
    // Keep each capture isolated. Only the two original print textures can
    // enter this page, so an old fallback image can never enter the render.
    await page.route('**/*',route=>{
      const path=new URL(route.request().url()).pathname
      if(path==='/')return route.fulfill({contentType:'text/html',body:'<!doctype html><body>'})
      if(path==='/packing.js')return route.fulfill({contentType:'text/javascript',body:outputFiles[0].text})
      if(path==='/artwork.js')return route.fulfill({path:'dist/artwork.js'})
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
      const panel=source.querySelector(section)
      if(section==='#craft'){
        // Keep all three observed views onscreen together. The shared WebGL
        // renderer copies each detail into its own visible 2D canvas.
        panel.querySelector('.craft-grid').style.display='flex'
        panel.querySelectorAll('figure').forEach(el=>el.style.margin='0')
        panel.querySelectorAll('img').forEach(el=>el.hidden=true)
        panel.querySelectorAll('.craft-view,canvas').forEach(el=>{
          el.style.cssText=`display:block;width:${w}px;height:${h}px`
        })
        document.body.append(panel)
        return
      }
      const designer=source.querySelector('#designer')
      designer.dataset.home='false'
      if(section==='#assembly'){
        designer.hidden=true
        document.body.append(designer)
      }
      document.body.append(panel)
      if(section==='#compare')panel.querySelector('input').value=name==='compare-brand'?0:100
      const canvas=panel.querySelector('canvas')
      canvas.style.cssText=`width:${w}px;height:${h}px`
      const context=canvas.getContext.bind(canvas)
      canvas.getContext=(type,opts)=>context(type,{...opts,preserveDrawingBuffer:true})
    },{markup,section,w,h,name})
    const design=section==='#designer'||section==='#assembly'
    // The editor reads the gift and material options at designer-init.
    if(design)await page.addScriptTag({url:'/artwork.js'})
    await page.addScriptTag({url:design?'/designer.js':'/packing.js'})
    if(macro)await page.waitForFunction(count=>document.querySelectorAll('#craft .craft-view.lit').length===count,craft.length)
    else await page.waitForSelector(section+' :is(#showroom.ready,figure.rendered),'+section+':is(.ready,.depicted)')
    if(section==='#assembly'||name==='gift-preview')await page.waitForFunction(()=>window.labelLoaded)
    const canvases=page.locator(macro?'#craft .craft-view canvas':section+' canvas')
    for(const [index,file] of (macro?craft:[name]).entries()){
      if(macro&&selection.length&&!selection.includes(name)&&!selection.includes(file))continue
      const png=await canvases.nth(index).evaluate(async (canvas,macro)=>{
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
        if(!macro&&canvas.getContext('webgl2').isContextLost())throw Error('WebGL context lost')
        return canvas.toDataURL().split(',')[1]
      },macro)
      const frame=sharp(Buffer.from(png,'base64'))
      if(macro){
        const {width,height}=await frame.metadata()
        if(width!==w*2||height!==h*2)throw Error(`Unexpected size for ${file}: ${width}x${height}`)
      }
      const {channels}=await frame.stats()
      if(channels[0].stdev<5)throw Error('Empty frame: '+file)
      const {width,height}=await frame.webp({quality:section==='#compare'?90:94}).toFile(join(out,file+'.webp'))
      console.log(file,width,height)
    }
    await page.close()
  }
}finally{
  await browser.close()
}
