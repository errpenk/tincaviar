import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Raycaster,ShapeUtils,Vector3} from 'three'
import {studio} from './studio.js'
import {casework,tinOffset} from './gift.js'
import {boxArt} from './box-art.js'

// Check the mesh below the tray surface and where its edges enter the cut.
// The underside of the bowl is narrower than its freely overhanging rim.
function checkFit(tool,hole,bevel){
  function inside({x,z}){
    const y=-z
    let crossed=false
    for(let i=0;i<hole.length;i++){
      const a=hole[i],b=hole[(i+1)%hole.length]
      const dx=b.x-a.x,dy=b.y-a.y
      if((a.y>y)!==(b.y>y) && x<a.x+(y-a.y)*dx/dy)crossed=!crossed
      const t=Math.max(0,Math.min(1,((x-a.x)*dx+(y-a.y)*dy)/(dx*dx+dy*dy)))
      assert((x-a.x-t*dx)**2+(y-a.y-t*dy)**2>bevel**2,tool.name+' bevel')
    }
    assert(crossed,tool.name+' pocket')
  }
  tool.traverse(part=>{
    if(!part.isMesh)return
    const {index,attributes:{position}}=part.geometry
    const points=Array.from({length:position.count},(_,i)=>new Vector3().fromBufferAttribute(position,i).applyMatrix4(part.matrixWorld))
    const at=i=>points[index?index.getX(i):i]
    for(let i=0;i<(index?.count??position.count);i++){
      const a=at(i),b=at(i%3===2?i-2:i+1)
      if(a.y<=.704)inside(a)
      if((a.y>.704)!==(b.y>.704))inside(a.clone().lerp(b,(.704-a.y)/(b.y-a.y)))
    }
  })
}

test('the ivory tray fits the actual accessories and wrapped tin with room for their bevels',()=>{
  const kit=studio(null)
  kit.shadow=kit.group
  kit.texture=()=>kit.black
  const gift=casework(kit)
  const options={boxMode:'plain'}
  const art=boxArt(kit,{},{gift:true,options},gift)
  const body=gift.body.children[0]
  const tray=body.children.find(o=>o.material?.uniforms?.part.value===6)
  const openings=()=>tray.geometry.parameters.shapes.holes.map(h=>h.getPoints())
  const rings=()=>body.children.filter(o=>o.visible && o.geometry?.type==='TorusGeometry')
  const ray=new Raycaster(new Vector3(),new Vector3(0,-1,0))
  for(const [accessories,count] of [['key',2],['spoon',2],['both',3],['none',1]]){
    options.accessories=accessories
    art.apply()
    const standard=openings()
    assert.equal(standard.length,count)
    options.insert='custom'
    art.apply()
    gift.body.updateMatrixWorld(true)
    const holes=openings(),{bevelSize}=tray.geometry.parameters.options
    assert.equal(holes.length,count)
    for(const [i,h] of holes.entries())assert(Math.abs(ShapeUtils.area(h))<Math.abs(ShapeUtils.area(standard[i])))
    const bore=holes[0][0].x-tinOffset-bevelSize
    assert(bore>1.49 && bore<1.52)
    const tools=[]
    body.traverseVisible(o=>{if(['gift-key','pearl-spoon'].includes(o.name))tools.push(o)})
    assert.equal(tools.length,count-1)
    tools.forEach((tool,i)=>checkFit(tool,holes[i+1],bevelSize))
    if(accessories==='both'){
      const [key,spoon]=tools
      assert.equal(key.parent.rotation.y,spoon.parent.rotation.y)
      assert.equal(spoon.geometry.attributes.position.count,2962)
      assert.equal(spoon.geometry.index.count,17760)
    }
    assert(tray.material.uniforms.tint.value.z>.7)
    assert.equal(rings().length,1)
    const [ring]=rings()
    const {radius}=ring.geometry.parameters
    for(let i=0;i<24;i++){
      const a=i*Math.PI/12
      ray.ray.origin.set(tinOffset+radius*Math.cos(a),1,radius*Math.sin(a))
      const [top]=ray.intersectObject(ring)
      const [seat]=ray.intersectObject(tray)
      assert(top && seat && top.point.y>seat.point.y && top.point.y-seat.point.y<.02)
    }
    options.insert='standard'
    art.apply()
    assert.deepEqual(openings(),standard)
    assert(tray.material.uniforms.tint.value.z<.1)
    assert.equal(rings().length,0)
  }
})
