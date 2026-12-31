import {mkdir,readFile,writeFile} from 'node:fs/promises'
import {dirname} from 'node:path'
import sharp from 'sharp'
import {studioKeys} from './content/catalog.mjs'
import {covers,banners,supplies,showcase} from './renditions.mjs'

// Always resample the master. Do not recompress a smaller variant or upscale.
export async function mobileAssets(pages){
  const files=[
    ...Array.from(studioKeys,key=>['studio/'+key+'-tile',covers]),
    ...banners.map(key=>['campaign/'+key,[1560,2340]]),
    ...supplies.map(key=>['campaign/'+key,[960,1344]]),
    ...showcase.map(key=>['campaign/card-'+key,[704]])
  ]
  const queue=files.slice()
  async function encode(){
    while(queue.length){
      const [key,sizes]=queue.shift()
      const path='/images/'+key+'.webp'
      const original=await readFile('public'+path)
      const {width}=await sharp(original).metadata()
      for(const size of sizes){
        if(size>=width)continue
        const target='dist/responsive/'+size+path
        await mkdir(dirname(target),{recursive:true})
        const image=await sharp(original).resize({width:size,kernel:'lanczos3'})
          .webp({quality:93,smartSubsample:true,effort:5}).toBuffer()
        await writeFile(target,image)
      }
    }
  }
  await Promise.all([encode(),encode(),encode()])
  // The mobile search layout uses 54px squares. Keep both sides above 4x
  // even when a wide header is cropped, retaining the original focal point.
  const thumbnails=[...new Set(pages.filter(p=>p.slug).map(p=>p.tile||p.image).filter(Boolean))]
  async function thumbnail(){
    while(thumbnails.length){
      const path=thumbnails.shift()
      const target='dist/responsive/search'+path
      await mkdir(dirname(target),{recursive:true})
      const image=sharp('public'+path).resize(240,240,{fit:'outside',withoutEnlargement:true})
      if(path.endsWith('.webp'))image.webp({quality:93,smartSubsample:true})
      else image.jpeg({quality:94,chromaSubsampling:'4:4:4'})
      await image.toFile(target)
    }
  }
  await Promise.all([thumbnail(),thumbnail(),thumbnail()])
}
