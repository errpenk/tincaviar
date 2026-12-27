import {readFile} from 'node:fs/promises'
import sharp from 'sharp'
import {renderQuote} from './workshop/pdf-layout.js'

const brand=await readFile(new URL('../public/images/tincaviar-pdf26.png',import.meta.url))
const pngSignature=Buffer.from('89504e470d0a1a0a','hex')

// Accept the bounded raster proof from the quote service, never a document,
// path, URL or SVG. Re-encode the decoded pixels before passing them to pdf-lib.
async function previewPng(blob,width,height){
  if(!(blob instanceof Blob) || !blob.size || blob.size>8*1024*1024)return null
  const data=Buffer.from(await blob.arrayBuffer())
  if(!data.subarray(0,8).equals(pngSignature))return null
  const image=sharp(data,{limitInputPixels:4000000,failOn:'error'})
  const meta=await image.metadata()
  if(meta.format!=='png' || meta.width>8192 || meta.height>8192 || meta.pages>1)return null
  return image.resize(4*width,4*height,{fit:'inside',withoutEnlargement:true}).png().toBuffer()
}

// Estimate the line width before rasterizing. Rendering each candidate word
// through Pango would be expensive for long unspaced text. The layout also
// checks the final bitmap's real width and fits it into the available column.
function measureUnicode(text){
  let width=0
  for(const char of text){
    const code=char.codePointAt(0)
    if(code>=0x2e80)width+=10
    else if(' ilI.,:;!|'.includes(char))width+=3
    else width+=code<128?6:7
  }
  return width
}

async function unicodePng(line){
  // Pango parses markup. Escape plain user text even inside the fixed span.
  const text=line.toWellFormed().replace(/[\x00-\x1f\ufffe\uffff]/g,'�')
    .replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  const ink='<span foreground="#333333">'+text+'</span>'
  try{
    return await sharp({text:{text:ink,font:'sans-serif 40',rgba:true}})
      .resize({height:44,withoutEnlargement:true}).png().toBuffer()
  }catch(error){
    // Pango has no glyphs to draw for a line of zero-width characters.
    if(error.message.includes('no text to render'))return null
    throw error
  }
}

export async function quotePdf(info,email){
  const bytes=await renderQuote(info,{brand,email,previewPng,measureUnicode,unicodePng})
  return Buffer.from(bytes.buffer,bytes.byteOffset,bytes.byteLength)
}
