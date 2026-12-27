import {pearls} from './tin.js'

const clamp=t=>Math.max(0,Math.min(1,t))
const ease=t=>t*t*(3-2*t)

// Each cover has its own centre and skirt depth, including both capacities
// in the OT pair. Keep the unfilled packaging samples visibly empty.
export function covers(key,joints,bed,kit,view,origin){
  if(key==='cooler'){
    // The loose plug starts upright behind the box. Follow the same arc
    // as the catalogue frames, then seat the stepped lip in the recess.
    const [{group,pivot,seat,turn,lift}]=joints
    const closed=origin.clone()
    closed.y+=seat
    return open=>{
      const t=1-open
      group.position.lerpVectors(pivot,closed,ease(t))
      group.position.y+=lift*Math.sin(Math.PI*t)
      group.rotation.x=t*turn*Math.PI/180
    }
  }
  const filled=['ot','ot-1000','ot-1700','stapled','traditional','custom'].includes(key)
  const salmon=key==='roe',ajar=key==='125g'
  const release=key==='sterile'?.18:key==='stapled'?.12:0
  function fill(){
    const sample=kit.group(bed)
    pearls(sample,kit,view.clientWidth<760,1)
    for(const [i,{pivot,radius,depth}] of joints.entries()){
      const eggs=i?sample.clone():sample
      if(i)bed.add(eggs)
      const scale=(radius-(depth?.045:.033))/1.422
      eggs.scale.setScalar(scale)
      eggs.position.copy(pivot)
      eggs.position.y-=(depth?.075:.03)+.648*scale
    }
  }
  return open=>{
    const lifted=clamp((open-release)/(1-release))
    if(filled && lifted>0 && !bed.children.length)fill()
    bed.visible=lifted>0
    for(const [index,{group,pivot,radius:r,depth}] of joints.entries()){
      group.position.copy(pivot)
      if(salmon){
        // The separate cover stands on its edge with the inside facing us.
        // Turn it over above the eggs before lowering it onto the mouth.
        const t=1-open,turn=ease(clamp((t-.05)/.78))
        group.rotation.x=turn*104*Math.PI/180
        group.position.x+=(origin.x-pivot.x)*turn
        group.position.z+=(origin.z-pivot.z)*turn
        group.position.y+=(origin.y+.812-pivot.y)*t+1.23*Math.sin(t*Math.PI)
        continue
      }
      if(ajar && open<=.5){
        // Reach the exact photographed offset at half travel.
        const t=2*open
        group.rotation.set(0,0,0)
        group.position.z+=(origin.z-pivot.z)*(1-ease(clamp((t-.24)/.76)))
        group.position.y+=depth*(ease(clamp(t/.24))-1)+.075*Math.sin(Math.PI*t)
        continue
      }
      const t=ajar?2*open-1:lifted
      // Deep OT sleeves must come straight up past the gold liner before
      // they can move sideways. Paired lids fan out in opposite directions.
      const clearance=ajar?0:depth+.04
      const slide=ease(clamp((t-(clearance>.2?.32:.12))/(clearance>.2?.68:.88)))
      const side=joints.length===1?.7:index?.95:-.77
      group.position.x+=side*r*slide
      group.position.z-=(ajar?.52:1.04)*r*slide
      group.position.y+=clearance*ease(clamp(t/.34))+r*1.14*t
      group.rotation.set(.77*slide,-.16*side*slide,-.13*side*slide)
    }
  }
}
