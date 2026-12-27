// The six views in showroom.js are tin, empty box, assembled set, closed
// box, lid and side/open tin. The footer is separate from all six panels.
const panel=index=>[index%2*840,18+Math.floor(index/2)*674,840,662]
const current=image=>image?.naturalWidth===1680 && image.naturalHeight===2220

async function decode(blob){
  if(!(blob instanceof Blob) || !blob.size || (blob.type && blob.type!=='image/png'))return null
  let url
  try{
    const source=new Image()
    source.src=url=URL.createObjectURL(blob)
    await source.decode()
    return source
  }catch{return null}
  finally{if(url)URL.revokeObjectURL(url)}
}

export async function mergeProof(previous,fresh,part,differentSizes=false){
  const next=await decode(fresh)
  if(!next)return null
  if(!current(next))return differentSizes?null:fresh
  const keep=part==='tin'?[1,3]:part==='box'?[0,4,5]:[]
  const old=keep.length?await decode(previous):null
  if(!current(old) && !differentSizes)return fresh
  try{
    const canvas=document.createElement('canvas')
    canvas.width=next.naturalWidth
    canvas.height=next.naturalHeight
    const ctx=canvas.getContext('2d')
    ctx.drawImage(next,0,0)
    if(current(old))for(const index of keep){
      // Copy the untouched part at 1:1, retaining the new set and watermark.
      const rect=panel(index)
      ctx.clearRect(...rect)
      ctx.drawImage(old,...rect,...rect)
    }
    if(differentSizes){
      // The new tin and box cannot be shown fitted together. Use the two
      // independent views just assembled above, including the retained part.
      const [x,y,w,h]=panel(2)
      ctx.fillStyle='#efefee'
      ctx.fillRect(x,y,w,h)
      ctx.imageSmoothingQuality='high'
      for(const i of [0,1])ctx.drawImage(canvas,...panel(i),x+i*w/2,y+Math.floor(h/4),w/2,h/2)
    }
    return await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
  }catch{return differentSizes?null:fresh}
}

// Quote lines show only their own product. The assembled set stays on the
// project sheet, even when both products are present in the same quote.
export async function splitProof(blob){
  const source=await decode(blob)
  if(!source || source.naturalWidth!==1680 || ![2220,1580].includes(source.naturalHeight))return {}
  try{
    const {naturalWidth:w,naturalHeight:h}=source
    const legacy=h===1580
    function render(tin){
      const canvas=document.createElement('canvas')
      canvas.width=legacy?840:tin?1260:1680
      canvas.height=legacy?(tin?1580:712):840
      const ctx=canvas.getContext('2d')
      ctx.imageSmoothingQuality='high'
      ctx.fillStyle='#efefef'
      ctx.fillRect(0,0,canvas.width,canvas.height)
      if(legacy && !tin){
        // The old upper-left view includes a tin. Only the closed case
        // below it (y=850 to 1384) can represent a box sold on its own.
        ctx.drawImage(source,0,850,840,534,0,10,840,534)
      }else if(legacy){
        // Earlier sheets keep the tin views in the right column.
        ctx.drawImage(source,840,0,840,h-168,0,0,840,h-168)
      }else{
        const tile=(index,x,y,scale)=>ctx.drawImage(source,...panel(index),x,y,840*scale,662*scale)
        if(tin){
          tile(0,0,10,1)
          tile(4,840,10,.5)
          tile(5,840,341,.5)
        }else{
          tile(1,0,10,1)
          tile(3,840,10,1)
        }
      }
      // Copy the original footer at 1:1, including the complete watermark.
      ctx.drawImage(source,w-canvas.width,h-168,canvas.width,168,0,canvas.height-168,canvas.width,168)
      return new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
    }
    const tin=await render(true),box=await render(false)
    return tin && box?{tin,box}:{}
  }catch{return {}}
}
