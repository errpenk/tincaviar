const limit = 1536
const invalid = 'Scegli un file PNG, JPEG, WebP o SVG statico valido.'
function fail(message=invalid){ throw new Error(message) }

// Bound raster allocations before asking the browser to decompress the image.
function raster(data){
  const u8=i=>data.getUint8(i), u16=i=>data.getUint16(i)
  const type=data.getUint32(0)
  if(type===0x89504e47) return ['image/png',data.getUint32(16),data.getUint32(20)]
  if(type===0x52494646 && data.getUint32(8)===0x57454250){ // RIFF WEBP
    switch(data.getUint32(12)){
      case 0x56503820: return ['image/webp',data.getUint16(26,true)&16383,data.getUint16(28,true)&16383] // VP8
      case 0x5650384c: { // VP8L
        const size=data.getUint32(21,true)
        return ['image/webp',1+(size&16383),1+((size>>>14)&16383)]
      }
      case 0x56503858: { // VP8X
        const dimension=i=>1+data.getUint16(i,true)+(u8(i+2)<<16)
        return ['image/webp',dimension(24),dimension(27)]
      }
    }
    fail()
  }
  if(u16(0)===0xffd8){ // JPEG dimensions follow the start-of-frame marker.
    let i=2
    while(i<data.byteLength && u8(i)===255){
      while(u8(i)===255)i++
      const marker=u8(i++)
      if(marker>=192 && marker<=207 && ![196,200,204].includes(marker))
        return ['image/jpeg',u16(i+5),u16(i+3)]
      const length=u16(i)
      if(length<2 || marker===218 || marker===217)break
      i+=length
    }
    fail()
  }
}

function checkSize(w,h){
  if(!(w>0 && h>0))fail()
  if(w>8192 || h>8192 || w*h>25000000)fail('Scegli un’immagine di massimo 25 megapixel e 8.192 pixel per lato.')
}

function staticSvg(buffer){
  const xml=new TextDecoder().decode(buffer)
  if(!xml.trimStart().startsWith('<'))fail()
  const reject=()=>fail('Scegli un SVG statico privo di script, link esterni e immagini incorporate, oppure usa un PNG.')
  if(/<!DOCTYPE|<!ENTITY|<\?(?!xml\s)/i.test(xml))reject()
  const root=new DOMParser().parseFromString(xml,'image/svg+xml').documentElement
  const ns='http://www.w3.org/2000/svg'
  if(root.localName!=='svg' || root.namespaceURI!==ns)fail()
  const allowed=new Set('svg g defs title desc path circle ellipse rect line polyline polygon text tspan textPath style linearGradient radialGradient stop clipPath mask symbol use pattern'.split(' '))
  const check=value=>{
    const plain=value.replace(/url\(\s*(['"]?)#[\w.:-]+\1\s*\)/gi,'')
    if(/@|\\|\/\*|(?:url|image|image-set|src)\s*\(/i.test(plain))reject()
  }
  const elements=root.querySelectorAll('*')
  if(elements.length>20000)fail('Il file SVG è troppo complesso. Usa un PNG con sfondo trasparente.')
  for(const node of [root,...elements]){
    if(node.namespaceURI!==ns || !allowed.has(node.localName))reject()
    if(node.localName==='style')check(node.textContent)
    for(const {localName:name,value} of node.attributes){
      if(/^(on|base$|src$)/i.test(name) || (name==='href' && !/^#[\w.:-]+$/.test(value)))reject()
      check(value)
    }
  }
  const view=root.viewBox.baseVal
  const w=view.width || root.width.baseVal.value, h=view.height || root.height.baseVal.value
  if(!(w>0 && h>0))fail('Specifica le dimensioni o il viewBox del file SVG, oppure usa un PNG.')
  if(!view.width)root.setAttribute('viewBox',`0 0 ${w} ${h}`)
  const scale=limit/Math.max(w,h)
  root.setAttribute('width',Math.max(1,Math.round(w*scale)))
  root.setAttribute('height',Math.max(1,Math.round(h*scale)))
  // Only decode as a standalone image. Never insert user markup into the page.
  return new Blob([new XMLSerializer().serializeToString(root)],{type:'image/svg+xml'})
}

function trim(image){
  const w=image.naturalWidth,h=image.naturalHeight
  checkSize(w,h)
  const ratio=Math.min(1,limit/Math.max(w,h))
  const canvas=document.createElement('canvas')
  const width=canvas.width=Math.max(1,Math.round(w*ratio))
  const height=canvas.height=Math.max(1,Math.round(h*ratio))
  const ctx=canvas.getContext('2d')
  ctx.imageSmoothingQuality='high'
  ctx.drawImage(image,0,0,width,height)
  const pixels=ctx.getImageData(0,0,width,height)
  let left=width,top=height,right=-1,bottom=-1
  let clear=0,dark=0,light=0
  for(let y=0,i=3;y<height;y++)for(let x=0;x<width;x++,i+=4){
    if(pixels.data[i]<16){clear++;continue}
    const shade=(pixels.data[i-1]+pixels.data[i-2]+pixels.data[i-3])/3
    if(shade<96)dark++
    if(shade>238)light++
    left=Math.min(left,x);right=Math.max(right,x)
    top=Math.min(top,y);bottom=y
  }
  if(right<0)fail('L’immagine è completamente trasparente. Scegli un file in cui il logo sia visibile.')
  if(right-left+1!==width || bottom-top+1!==height){
    canvas.width=right-left+1
    canvas.height=bottom-top+1
    ctx.putImageData(pixels,-left,-top)
  }
  // Infer a matte for single-colour proofs only. Never change the original artwork.
  const area=width*height
  if(clear<area*.01){
    if(light>area*.30 && dark>0)canvas.matte=1
    else if(dark>area*.30 && light>0)canvas.matte=-1
  }
  canvas.lowContrast=dark>(area-clear)*.95 && clear>0
  return canvas
}

export async function readLogo(file){
  if(!file?.size)fail()
  if(file.size>8*1024*1024)fail('Scegli un logo di massimo 8 MB.')
  const bytes=await file.arrayBuffer().catch(()=>fail('Impossibile leggere il file. Selezionalo di nuovo.'))
  if(bytes.byteLength<12)fail()
  let format
  try { format=raster(new DataView(bytes)) } catch { fail() }
  let source
  if(format){
    checkSize(format[1],format[2])
    source=file.slice(0,file.size,format[0])
  }else source=staticSvg(bytes)
  const url=URL.createObjectURL(source)
  try{
    const image=new Image()
    image.src=url
    await image.decode().catch(()=>fail())
    const result=trim(image)
    if(format)result.logoFile=new File([bytes],file.name,{type:format[0]})
    else{
      const png=await new Promise(resolve=>result.toBlob(resolve,'image/png'))
      if(!png)fail('Impossibile elaborare il file SVG. Usa un PNG.')
      result.logoFile=new File([png],file.name.replace(/\.svg$/i,'')+'.png',{type:'image/png'})
    }
    return result
  }finally{URL.revokeObjectURL(url)}
}
