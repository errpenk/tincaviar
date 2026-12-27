import {DynamicDrawUsage,Vector3} from 'three'
import {pearls} from './tin.js'

const clamp=x=>Math.max(0,Math.min(1,x))
function ease(x){
  const t=clamp(x)
  return t*t*(3-2*t)
}

// Coordinates in the closed can: Y is height, +Z points towards the rivet.
// The front of the scored panel dips under the nose, then a travelling bend
// peels it towards the far rim. Distances along the neutral sheet are preserved.
export function pullTab(moving,bed,kit,view){
  // Sample the deformed silhouettes for camera fitting, reusing the same
  // vectors across every pose and every open/close cycle.
  const stride=101,points=[]
  const parts=moving.children.map(mesh=>{
    const {position,normal}=mesh.geometry.attributes
    for(let i=0;i<position.count;i+=stride)points.push(new Vector3())
    position.setUsage(DynamicDrawUsage)
    normal.setUsage(DynamicDrawUsage)
    mesh.frustumCulled=false
    return {id:mesh.userData.peel,position,normal,rest:position.array.slice(),direction:normal.array.slice()}
  })
  let last
  function draw(open){
    if(open===last)return
    last=open
    if(open>0 && !bed.children.length){
      const scale=1.298/1.422
      bed.scale.setScalar(scale)
      bed.position.y=.515-.648*scale
      pearls(bed,kit,view.clientWidth<760,1,1.44)
    }
    bed.visible=open>0
    let count=0
    // Break the score first, then pivot the tab and the panel together.
    const lever=.57*ease(open/.24)+.81*ease((open-.19)/.39)
    const crease=Math.max(0,1.18*(lever-.16))
    const pull=clamp((open-.21)/.79)
    const angle=1.45*pull*(1.72-.72*pull)
    const radius=.27,heel=.673-1.796*pull
    const level=.659,bridge=.945
    const sin=Math.sin(angle),cos=Math.cos(angle)
    const reach=bridge-heel-radius*angle
    const hingeY=level+radius*(1-cos)+reach*sin
    const hingeZ=heel+radius*sin+reach*cos
    const ls=Math.sin(lever),lc=Math.cos(lever)
    for(const {id,position,normal,rest,direction} of parts){
      const xyz=position.array,n=normal.array
      if(open===0){
        xyz.set(rest)
        n.set(direction)
      }else for(let i=0;i<xyz.length;i+=3){
        let y=rest[i+1],z=rest[i+2],c=cos,s=sin
        if(id===1 && z<heel+radius*angle){
          const a=Math.max(0,(z-heel)/radius)
          c=Math.cos(a)
          s=Math.sin(a)
          if(a>0){
            const r=radius-(y-level)
            y=level+radius-r*c
            z=heel+r*s
          }
        }else{
          if(id===2){
            // The ring moves around the two relief holes. Its punched-out
            // tongue and the rivet (part 3) stay attached to the lid.
            const dy=y-.707,dz=z-bridge
            y=.707+dy*lc-dz*ls
            z=bridge+dy*ls+dz*lc
            c=cos*lc+sin*ls
            s=sin*lc-cos*ls
          }else if(id===1 && z>.926){
            // Only the strip beneath the tab nose folds down. Fall off
            // smoothly to the sides, tilting the transverse normal with it.
            const x=rest[i],u=clamp((Math.abs(x)-.19)/.33)
            const r=.016,a=Math.min(crease*(1-ease(u)),(z-.926)/r)
            const h=r+y-level,d=z-.926-a*r
            const ca=Math.cos(a),sa=Math.sin(a)
            const slope=-Math.sign(x)*crease*6*u*(1-u)/.33
            n[i]=direction[i]+slope*(d*direction[i+1]-(y-level)*direction[i+2])
            y=level-r+h*ca-d*sa
            z=.926+h*sa+d*ca
            c=cos*ca+sin*sa
            s=sin*ca-cos*sa
          }
          const h=y-level,d=z-bridge
          y=hingeY+h*cos+d*sin
          z=hingeZ-h*sin+d*cos
        }
        xyz[i+1]=y
        xyz[i+2]=z
        n[i+1]=direction[i+1]*c+direction[i+2]*s
        n[i+2]=direction[i+2]*c-direction[i+1]*s
      }
      position.needsUpdate=normal.needsUpdate=true
      for(let i=0;i<xyz.length;i+=3*stride)points[count++].fromArray(xyz,i)
    }
  }
  return {draw,points}
}
