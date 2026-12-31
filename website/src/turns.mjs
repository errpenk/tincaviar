import {mkdir} from 'node:fs/promises'
import sharp from 'sharp'
import {studioKeys} from './content/catalog.mjs'

// The cover already supplies frame zero. Split the remaining frames into
// 1–3, 4–7, …, 20–23 so a turn can begin without decoding a 24 MP image.
export async function turnImages(){
  const dirs=Array.from({length:6},(_,i)=>'dist/turn/'+i+'/images/studio/')
  await Promise.all(dirs.map(dir=>mkdir(dir,{recursive:true})))
  const queue=[...studioKeys]
  async function encode(){
    while(queue.length){
      const name=queue.shift()+'-hover.webp'
      const {data,info}=await sharp('public/images/studio/'+name).removeAlpha().raw().toBuffer({resolveWithObject:true})
      const size=info.height/4
      if(size<1024||size*6!==info.width||!Number.isInteger(size))throw Error('Invalid 6 × 4 turn: '+name)
      const row=size*info.channels
      for(const [part,dir] of dirs.entries()){
        const start=part===0?1:part*4
        const count=part===0?3:4
        const strip=Buffer.allocUnsafe(count*size*row)
        for(let i=0;i<count;i++){
          const index=start+i
          const base=(Math.floor(index/6)*size*6+index%6)*row
          for(let y=0;y<size;y++){
            const at=base+y*6*row
            data.copy(strip,(y*count+i)*row,at,at+row)
          }
        }
        await sharp(strip,{raw:{width:count*size,height:size,channels:info.channels}})
          .webp({quality:90,effort:4,smartSubsample:true}).toFile(dir+name)
      }
    }
  }
  await Promise.all([encode(),encode(),encode()])
}
