// The active print is independent from saved projects, quotes and contact details.
import {read,put,remove} from '../workshop/storage.js'
import {readLogo} from './read-logo.js'
import {placement} from './placement.js'
import {initEditor} from './editor.js'
import {decorate} from './imprint.js'

const base=document.currentScript.src
const editor=document.querySelector('#designer')
const viewer=editor?.querySelector('#showroom')
const key='tc-print'+window.tcScope
const stock=new Image()
const stamps=new Map()
let selected=null,version,revision=0,debounce,storedFile,storedId
const print=window.TinPrint={stamp,get selected(){return selected}}
const repaint=decorate(print)

function publish(next){
  selected=next
  stamps.clear()
  repaint()
  window.dispatchEvent(new Event('tc-print'))
}
stock.onload=()=>{if(!selected)publish(null)}
const stockSource=new URL('images/tincaviar-pdf26.png',base)
if(stockSource.protocol!=='file:')stock.src=stockSource.href

// The same transparent transfer is used on the Blender views and on the live mesh.
function stamp(type){
  if(!selected && (type!=='case'||!stock.naturalWidth))return null
  if(stamps.has(type))return stamps.get(type)
  const canvas=document.createElement('canvas')
  const label=type==='label'||type==='transfer'
  const w=canvas.width=768,h=canvas.height=label?200:w
  const c=canvas.getContext('2d')
  const source=selected?.image||stock
  const ratio=source.height/source.width
  const ink=selected?.ink||'Gold foil'
  const foil=c.createLinearGradient(-w*.5,-h*.14,w*.5,h*.14)
  for(const [t,col] of [[0,'#bc9054'],[.28,'#f3d9a1'],[.5,'#dfb875'],[.73,'#fff0c8'],[1,'#c09250']])foil.addColorStop(t,col)
  c.translate(w/2,h/2)
  c.save()
  if(label){
    const width=Math.min(w*.95,h*.93/ratio)
    c.drawImage(source,-width/2,-width*ratio/2,width,width*ratio)
  }else{
    const fit=selected?placement(selected,ratio):{w:1.75,h:1.75*ratio,x:0,y:0,radians:0}
    const r=w*(type==='royal'?.421:type==='tin'?.46:.5)
    c.translate(fit.x*r,fit.y*r)
    c.rotate(fit.radians)
    c.drawImage(source,-fit.w*r/2,-fit.h*r/2,fit.w*r,fit.h*r)
  }
  c.restore()
  if(ink!=='Original'){
    if(source.matte){
      const image=c.getImageData(0,0,w,h),p=image.data
      for(let i=0;i<p.length;i+=4){
        const l=(.2126*p[i]+.7152*p[i+1]+.0722*p[i+2])/255
        p[i+3]*=Math.min(1,Math.max(0,source.matte>0?(.975-l)/.255:(l-.08)/.30))
      }
      c.putImageData(image,0,0)
    }
    c.globalCompositeOperation='source-in'
    c.fillStyle=ink==='White'?'white':foil
    c.fillRect(-w/2,-h/2,w,h)
  }
  // Replace the whole printable field, including the previous sample lettering.
  c.globalCompositeOperation='destination-over'
  if(type==='tin'||type==='royal'){
    c.beginPath()
    c.arc(0,0,w*.5,0,2*Math.PI)
    const graphite=c.createLinearGradient(-w/2,-h/2,w*.4,h*.3)
    graphite.addColorStop(0,'#19191c')
    graphite.addColorStop(.46,'#3b3b40')
    graphite.addColorStop(1,'#1c1b1e')
    c.fillStyle=graphite
    c.fill()
    if(type==='royal'){
      c.globalCompositeOperation='source-over'
      c.strokeStyle=foil
      for(const size of [.467,.451]){
        c.lineWidth=size>.46?4:1.6
        c.beginPath()
        c.arc(0,0,w*size,0,2*Math.PI)
        c.stroke()
      }
    }
  }else if(type==='label'){
    c.fillStyle='#252529'
    c.fillRect(-w/2,-h/2,w,h)
  }else if(type==='metal'&&ink!=='Original'){
    c.shadowBlur=6
    c.shadowColor='#44341de0'
    c.drawImage(canvas,-w/2,-h/2)
  }
  stamps.set(type,canvas)
  return canvas
}

function current(){
  try{return localStorage.getItem(key)}catch{return null}
}
// A numeric marker is a design saved before placement was stored separately.
// Only small placement fields go in localStorage. The artwork lives in IndexedDB.
function settings(token){
  try{
    const {id,scale,rotation,x,y,ink}=JSON.parse(token)
    if(typeof id==='string' && [scale,rotation,x,y].every(Number.isFinite)
      && scale>=10 && scale<=100 && Math.abs(rotation)<=180 && Math.hypot(x,y)<=1.001
      && ['Original','White','Gold foil'].includes(ink))return {id,scale,rotation,x,y,ink}
  }catch{}
}
async function restore(){
  const token=current()
  if(token===version)return
  clearTimeout(debounce)
  debounce=null
  const turn=++revision
  let data,image,id
  if(token){
    try{
      const saved=settings(token)
      id=saved?.id||token
      if(id===storedId && selected){
        data={logo:selected.logo}
        image=selected.image
      }else{
        data=await read('contact',key)
        if(!data || (data.fileId && data.fileId!==id))return
        image=await readLogo(new File([data.bytes],data.name,{type:data.type}))
      }
      if(saved)Object.assign(data,saved)
    }catch{return}
  }
  if(turn!==revision)return
  version=token
  storedId=id
  storedFile=image?.logoFile
  if(image || selected){
    publish(image?{logo:data.logo,ink:data.ink,x:data.x,y:data.y,rotation:data.rotation,scale:data.scale,image}:null)
    editor?.applyLogo(image,data)
  }
}
async function persist(){
  debounce=null
  const {logo,logoFile,scale,rotation,x,y,ink}=editor.tinDesign
  const data=logoFile?{id:key,logo,scale,rotation,x,y,ink}:null
  const turn=++revision
  publish(data?{...data,image:viewer.artwork}:null)
  // Remove the marker immediately, even if the browser blocks storage.
  if(!data){
    version=null
    storedFile=storedId=null
    try{localStorage.removeItem(key)}catch{}
  }
  try{
    if(!data)return await remove('contact',key)
    // WebKit private windows can clone bytes but reject File and Blob values.
    if(storedFile!==logoFile){
      const bytes=await logoFile.arrayBuffer()
      if(turn!==revision)return
      const fileId=String(Date.now())+'-'+turn
      await put('contact',{...data,fileId,bytes,name:logoFile.name,type:logoFile.type})
      if(turn!==revision)return
      storedId=fileId
      storedFile=logoFile
    }
    version=JSON.stringify({id:storedId,scale,rotation,x,y,ink})
    localStorage.setItem(key,version)
  }catch{
    if(turn===revision && data)editor.querySelector('.file-hint').textContent='Memoria locale non disponibile. Il logo resta attivo solo in questa pagina.'
  }
}
function start(){
  if(editor){
    initEditor(editor,readLogo)
    // A quote line owns its saved image. Neither another tab's current logo
    // nor opening a box with no tin should replace it or the shared draft.
    // A standalone tin uses ?voce=… without a parte parameter.
    if(new URLSearchParams(location.search).has('voce'))return
    const flush=()=>{if(debounce){clearTimeout(debounce);persist()}}
    addEventListener('pagehide',flush)
    document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()})
    viewer.addEventListener('design',e=>{
      if(!['logo','resume','clear','scale','placement','ink'].includes(e.detail))return
      clearTimeout(debounce)
      if(['scale','placement'].includes(e.detail))debounce=setTimeout(persist,120)
      else persist()
    })
  }
  addEventListener('storage',e=>{if(e.key===key||!e.key)restore()})
  addEventListener('pageshow',restore)
  restore()
}
if(editor&&!editor.updateDesign)editor.addEventListener('designer-init',start,{once:true})
else start()
