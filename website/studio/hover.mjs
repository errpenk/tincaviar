// Pack each sequence as one on-demand WebP. The card displays one square at a time.
import {join} from 'node:path'
import sharp from 'sharp'
import {studioKeys} from '../src/content/catalog.mjs'

const [folder,...keys]=process.argv.slice(2)
if(!folder)throw Error('Provide the folder containing the rendered frames')
for(const key of keys.length?keys:studioKeys){
  const frames=Array.from({length:24},(_,i)=>join(folder,key+'-'+String(i).padStart(2,'0')+'.png'))
  await sharp(frames,{join:{across:frames.length}}).webp({quality:84,effort:5})
    .toFile('public/images/studio/'+key+'-hover.webp')
}
