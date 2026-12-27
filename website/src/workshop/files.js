import {zipSync} from 'fflate'
import {renderQuote} from './pdf-layout.js'
import brand from '../../public/images/tincaviar-pdf26.png'
export {emailDraft} from './mail.js'

export const archive=files=>new Blob([zipSync(files,{level:0})],{type:'application/zip'})

// Scale each proof to its actual inset. Box and multi-view proofs need extra
// space to keep the smaller details legible.
async function previewPng(blob,width,height){
  if(!blob)return null
  const url=URL.createObjectURL(blob)
  try{
    const source=new Image()
    source.src=url
    await source.decode()
    const scale=Math.min(1,4*width/source.naturalWidth,4*height/source.naturalHeight)
    const canvas=document.createElement('canvas')
    canvas.width=Math.max(1,Math.round(source.naturalWidth*scale))
    canvas.height=Math.max(1,Math.round(source.naturalHeight*scale))
    const ctx=canvas.getContext('2d')
    ctx.imageSmoothingQuality='high'
    ctx.drawImage(source,0,0,canvas.width,canvas.height)
    return canvas.toDataURL()
  }finally{URL.revokeObjectURL(url)}
}

export async function pdf(info){
  const context=document.createElement('canvas').getContext('2d')
  context.font='10px sans-serif'
  const measureUnicode=line=>context.measureText(line).width
  function unicodePng(line){
    const canvas=document.createElement('canvas')
    canvas.width=Math.ceil(measureUnicode(line)*4)+8
    canvas.height=60
    const ctx=canvas.getContext('2d')
    ctx.font='40px sans-serif'
    ctx.fillStyle='#333'
    ctx.fillText(line,1,44,canvas.width-2)
    return canvas.toDataURL()
  }
  const bytes=await renderQuote(info,{brand,email:window.tcCatalog?.email||undefined,previewPng,measureUnicode,unicodePng})
  return new Blob([bytes],{type:'application/pdf'})
}
