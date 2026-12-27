import renders from './imprints.json' with {type:'json'}
import photos from './photo-prints.json' with {type:'json'}

export const prints={...renders,...photos}
export const printPath=k=>k.startsWith('products/')?'/'+k+'.jpg':'/images/'+k+'.webp'

// Invert the homography from the unit print square to its four camera corners.
// Interpolating screen coordinates directly would make lettering slide on a tilted lid.
function inverse([x,y,x1,y1,x2,y2,x3,y3]){
  const u=x1-x2,v=x3-x2,s=y1-y2,t=y3-y2
  const dx=x-x1+x2-x3,dy=y-y1+y2-y3
  const g=(dx*t-dy*v)/(u*t-v*s),h=(dy*u-dx*s)/(u*t-v*s)
  const a=x1-x+g*x1,b=x3-x+h*x3,d=y1-y+g*y1,e=y3-y+h*y3
  return [e-y*h,x*h-b,b*y-x*e,y*g-d,a-x*g,x*d-a*y,d*h-e*g,b*g-a*h,a*e-b*d]
}

const samples=new WeakMap()
function sample(stamp,width){
  if(!samples.has(stamp))samples.set(stamp,new Map())
  const levels=samples.get(stamp)
  const w=Math.min(stamp.width,Math.max(32,2**Math.ceil(Math.log2(width))))
  if(!levels.has(w)){
    const c=document.createElement('canvas').getContext('2d')
    c.canvas.width=w
    c.canvas.height=Math.round(stamp.height*w/stamp.width)
    c.imageSmoothingQuality='high'
    c.drawImage(stamp,0,0,w,c.canvas.height)
    levels.set(w,c.getImageData(0,0,w,c.canvas.height))
  }
  return levels.get(w)
}

function project(ctx,points,stamp){
  const [a,b,c,d,e,f,g,h,i]=inverse(points)
  const xs=points.filter((_,k)=>!(k%2)),ys=points.filter((_,k)=>k%2)
  const x0=Math.floor(Math.min(...xs)),x1=Math.ceil(Math.max(...xs))
  const y0=Math.floor(Math.min(...ys)),y1=Math.ceil(Math.max(...ys))
  if(x1<=x0||y1<=y0||!Number.isFinite(a))return
  const {width:w,height:l,data:src}=sample(stamp,Math.hypot(x1-x0,y1-y0))
  const tile=document.createElement('canvas').getContext('2d')
  tile.canvas.width=x1-x0
  tile.canvas.height=y1-y0
  const patch=tile.createImageData(x1-x0,y1-y0),out=patch.data
  let k=0
  for(let y=y0+.5;y<y1;y++)for(let x=x0+.5;x<x1;x++,k+=4){
    const denom=g*x+h*y+i
    const u=(a*x+b*y+c)/denom*w-.5,v=(d*x+e*y+f)/denom*l-.5
    if(u<0||u>=w-1||v<0||v>=l-1)continue
    const left=Math.floor(u),top=Math.floor(v),offset=(top*w+left)*4
    const tx=u-left,ty=v-top
    for(let n=0;n<4;n++){
      const p=offset+n,q=p+w*4
      out[k+n]=(src[p]*(1-tx)+src[p+4]*tx)*(1-ty)+(src[q]*(1-tx)+src[q+4]*tx)*ty
    }
  }
  tile.putImageData(patch,0,0)
  ctx.drawImage(tile.canvas,x0,y0)
  tile.canvas.width=0
}

// Match the unprinted paper on each turn of the roll. A median excludes the
// existing gold letters and the frame without using a fixed dark rectangle.
function overprint(img,xy,index,frames,transfer){
  const c=document.createElement('canvas').getContext('2d',{willReadFrequently:true})
  // Offline photographs are not readable. Use the neutral tone of an empty sample.
  let tone=55
  if(!img.src.startsWith('file:')){
    const width=img.naturalWidth/frames
    const factor=frames>1?width/512:1
    const xs=xy.filter((_,k)=>!(k%2)),ys=xy.filter((_,k)=>k%2)
    const left=Math.min(...xs),top=Math.min(...ys)
    const dx=Math.max(...xs)-left,dy=Math.max(...ys)-top
    c.drawImage(img,index*width+left*factor,top*factor,dx*factor,dy*factor,0,0,24,16)
    const data=c.getImageData(0,0,24,16).data
    const tones=[]
    for(let i=0;i<data.length;i+=4)if(data[i]<130 && Math.abs(data[i]-data[i+2])<16)tones.push(data[i])
    tone=tones.sort((a,b)=>a-b)[Math.floor(tones.length/2)]??tone
  }
  c.canvas.width=transfer.width
  c.canvas.height=transfer.height
  c.fillStyle='rgb('+tone+','+tone+','+(tone+2)+')'
  c.fillRect(0,0,transfer.width,transfer.height)
  c.drawImage(transfer,0,0)
  return c.canvas
}

function compose(canvas,frames,print,img){
  const ctx=canvas.getContext('2d')
  const width=canvas.width/frames.length
  for(const [index,surfaces] of frames.entries()){
    for(const [type,...corners] of surfaces){
      const xy=corners.map((v,k)=>v*(k%2?canvas.height:width))
      if(type==='mask'){
        // Clear any part of the tin that has disappeared behind the rotating flap.
        ctx.save()
        ctx.globalCompositeOperation='destination-out'
        ctx.beginPath()
        for(let i=0;i<8;i+=2)ctx.lineTo(xy[i],xy[i+1])
        ctx.fill()
        ctx.restore()
      }else{
        const stamp=type==='label'?overprint(img,xy,index,frames.length,print.stamp('transfer')):print.stamp(type)
        if(stamp)project(ctx,xy,stamp)
        if(type==='label')stamp.width=0
      }
    }
    ctx.translate(width,0)
  }
  ctx.resetTransform()
}

export function decorate(print){
  const views=new WeakMap()
  function release(img){
    const old=views.get(img)
    if(!old)return
    if(old.layer){
      old.layer.remove()
      old.layer.width=0
    }
    if(old.url){
      img.style.removeProperty('content')
      if(old.background!==undefined)img.style.background=old.background
      URL.revokeObjectURL(old.url)
    }
    views.delete(img)
  }
  function apply(img){
    const src=img.currentSrc||img.src
    if(!img.complete||!img.naturalWidth||!img.isConnected||views.get(img)?.src===src)return
    release(img)
    const key=src.match(/\/(?:images\/([^?#]+)\.webp|(products\/[^/?#]+)\.jpg)(?:[?#]|$)/)
    const frames=key&&prints[key[1]||key[2]]
    if(!frames||!print.selected&&!frames.some(row=>row.some(s=>s[0]==='case')))return
    const job={src}
    views.set(img,job)
    const layer=document.createElement('canvas')
    if(frames.length>1){
      // A transparent strip shares the image's frame counter and reverse transition.
      layer.height=512
      layer.width=layer.height*frames.length
      layer.className='turn-print'
      layer.setAttribute('aria-hidden','true')
      compose(layer,frames,print,img)
      job.layer=layer
      img.after(layer)
    }else{
      layer.width=img.naturalWidth
      layer.height=img.naturalHeight
      compose(layer,frames,print,img)
      const offline=src.startsWith('file:')
      if(!offline){
        const ctx=layer.getContext('2d')
        ctx.globalCompositeOperation='destination-over'
        ctx.drawImage(img,0,0)
      }
      // Preserve source URLs, responsive image selection and gallery zoom controls.
      try{
        layer.toBlob(blob=>{
          layer.width=0
          if(!blob||views.get(img)!==job||!img.isConnected)return
          job.url=URL.createObjectURL(blob)
          // Keep the original local photograph under the transparent print without
          // drawing a file:// image into a canvas that needs to be read back.
          if(offline){
            const {objectFit,objectPosition}=getComputedStyle(img)
            job.background=img.style.background
            const size=objectFit==='cover'||objectFit==='contain'?objectFit:'100% 100%'
            img.style.background='url("'+src+'") '+objectPosition+' / '+size+' no-repeat'
          }
          img.style.content='url("'+job.url+'")'
        },'image/webp',.96)
      }catch{layer.width=0;release(img)}
    }
  }
  document.addEventListener('load',e=>{if(e.target instanceof HTMLImageElement)apply(e.target)},true)
  const watch=new MutationObserver(records=>{
    for(const {target,removedNodes,addedNodes} of records){
      for(const node of addedNodes)if(node instanceof HTMLImageElement)apply(node)
      if(target instanceof HTMLImageElement){
        release(target)
        if(target.hasAttribute('src'))apply(target)
      }
      for(const node of removedNodes){
        if(node instanceof HTMLImageElement)release(node)
        else node.querySelectorAll?.('img').forEach(release)
      }
    }
  })
  watch.observe(document.body,{subtree:true,attributes:true,attributeFilter:['src'],childList:true})
  return ()=>{
    for(const img of document.images){
      release(img)
      apply(img)
    }
  }
}
