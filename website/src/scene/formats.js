import {dimensions} from '../content/dimensions.js'

// Outside of the assembled metal shell, including the rolled lip. Keep the
// physical scale independent of how much of the viewport the camera fills.
export const closedDiameter=3.11, lidSeat=.545, closedHeight=lidSeat+.27
const formats=new Map(dimensions.map(([key,d,h])=>[key,{d:Number(d),h:Number(h)}]))
const reference=formats.get('30 g')
const largest=formats.get('1 kg')
export function proportions(size){
  const {d,h}=formats.get(size)??reference
  return {
    diameter:d/reference.d,
    aspect:(h/d)*(closedDiameter/closedHeight),
    coverage:.9+.1*(d-reference.d)/(largest.d-reference.d)
  }
}
