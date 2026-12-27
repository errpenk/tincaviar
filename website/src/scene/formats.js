import {dimensions} from '../content/dimensions.js'

// A display scale, independent of the dimension table. A log scale lets
// neighbouring portions read clearly while keeping large tins in frame.
function coverage(size){
  const grams=size==='1 kg'?1000:parseInt(size,10)
  return .65+.35*(Math.log10(grams/10)/2)**.8
}
const base=coverage('30 g')
export function proportions(size){
  const fraction=dimensions.some(([name])=>name===size)?coverage(size):base
  const diameter=fraction/base
  const height=1+(diameter-1)*.25
  return {diameter,aspect:height/diameter,coverage:fraction}
}
