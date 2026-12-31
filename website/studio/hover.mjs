// Six frames across keep 1024 px views below WebP's dimension limit.
import {mkdir} from 'node:fs/promises'
import {join} from 'node:path'
import sharp from 'sharp'
import {studioKeys} from '../src/content/catalog.mjs'

const [folder,...keys]=process.argv.slice(2)
if(!folder)throw Error('Provide the folder containing the rendered frames')
const out=process.env.TC_OUT||'public/images/studio'
await mkdir(out,{recursive:true})
for(const key of keys.length?keys:studioKeys){
  const frames=Array.from({length:24},(_,i)=>join(folder,key+'-'+String(i).padStart(2,'0')+'.png'))
  const views=await Promise.all(frames.map(path=>sharp(path).metadata()))
  const size=views[0].width
  for(const [i,{width,height}] of views.entries()){
    if(width!==size||height!==size)throw Error(frames[i]+' must be '+size+' × '+size)
  }
  await sharp(frames,{join:{across:6}}).webp({quality:90,effort:5,smartSubsample:true})
    .toFile(join(out,key+'-hover.webp'))
}
