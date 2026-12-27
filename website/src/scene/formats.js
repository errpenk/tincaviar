// Prestige Line brochure, p. 4. Reference dimensions only, printed in millimetres.
export const dimensions=[
  ['10 g','63.7','12.0'],['20 g','63.7','12.8'],['30 g','63.7','15.8'],['50 g','63.7','22.0'],
  ['100 g','87.7','21.8'],['125 g','87.7','26.0'],['200 g','102.4','37.2'],['250 g','102.4','37.2'],
  ['500 g','141.7','35.6'],['1 kg','183.1','41.3']
]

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
