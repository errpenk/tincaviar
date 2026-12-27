import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {dimensions} from '../content/dimensions.js'
import {defaults} from '../workshop/options.js'
import {lidSeat,proportions} from './formats.js'
import {studio} from './studio.js'
import {tin} from './tin.js'
import {decoration} from './decoration.js'

function fixture(seal){
  const kit=studio(null)
  kit.shadow=kit.group
  kit.texture=()=>kit.material(5,[1,1,1])
  const pack=tin(kit,true,'custom')
  const design={options:{...defaults,seal}}
  const art=decoration(kit,{},design,pack)
  function resize(size,material){
    const {diameter,aspect}=proportions(size)
    Object.assign(design,{size,material})
    pack.setMaterial(material)
    pack.resize(diameter,aspect)
    pack.lid.position.y=lidSeat*aspect
    art.apply()
    return aspect
  }
  function pose(t){
    const lift=art.openSeal(t)
    pack.body.updateMatrixWorld(true)
    const meshes=[]
    pack.body.traverseVisible(m=>{if(m.material?.vertexColors)meshes.push(m)})
    return {meshes,lift}
  }
  return {design,art,resize,pose}
}

// Count the centreline on the surface itself, never the projected width.
function arc(mesh){
  const {uv,position}=mesh.geometry.attributes
  const p=new Vector3(),last=new Vector3()
  let length=0,first=true
  for(let i=0;i<position.count;i++){
    if(uv.getY(i)!==.5)continue
    p.fromBufferAttribute(position,i).applyMatrix4(mesh.matrixWorld)
    if(!first)length+=last.distanceTo(p)
    last.copy(p)
    first=false
  }
  return length
}
const total=meshes=>meshes.reduce((n,m)=>n+arc(m),0)

for(const seal of ['strip','tabs']){
  test(seal+' – full cap and wall length is preserved at every size and metal',()=>{
    const {art,resize,pose}=fixture(seal)
    for(const material of ['Tinplate','Aluminium']){
      for(const [size] of dimensions){
        resize(size,material)
        const closed=pose(0)
        const full=total(closed.meshes)
        assert.equal(closed.meshes.length,seal==='strip'?3:4)
        assert(full>1.9)
        assert.equal(art.sealExtent(1,0,0),-Infinity)
        for(const t of [.001,.14,.26,.38,.55,.72,1]){
          const {meshes}=pose(t)
          assert.equal(meshes.length,seal==='strip'?1:2)
          for(const mesh of meshes)assert(Math.abs(arc(mesh)-full/meshes.length)<1e-5)
        }
      }
    }
    art.dispose()
  })

  test(seal+' – paper clears the rim before the lid rises, settles and reverses exactly',()=>{
    const {art,design,resize,pose}=fixture(seal)
    const aspect=resize('200 g','Aluminium')
    const p=new Vector3(),direction=new Vector3(-1,.35,1.3)
    // At handoff the peeled mesh has extra subdivisions, but every attached
    // corner should still occupy its original place, including the seam.
    const closed=pose(0).meshes
    const corners=meshes=>{
      const points=[]
      for(const mesh of meshes){
        const {position,uv}=mesh.geometry.attributes
        for(let i=0;i<position.count;i++)if(uv.getY(i)===0 || uv.getY(i)===1)
          points.push(new Vector3().fromBufferAttribute(position,i).applyMatrix4(mesh.matrixWorld))
      }
      return points
    }
    const adhered=corners(closed),peeling=corners(pose(1e-6).meshes)
    for(const point of adhered)assert(peeling.some(v=>v.distanceTo(point)<1e-5))
    let previous,mid,lift=0
    for(let i=1;i<=100;i++){
      const frame=pose(i/100),points=[]
      assert(frame.lift>=lift)
      lift=frame.lift
      let bound=-Infinity
      for(const mesh of frame.meshes){
        let floor=Infinity
        const positions=mesh.geometry.attributes.position
        for(let j=0;j<positions.count;j++){
          p.fromBufferAttribute(positions,j).applyMatrix4(mesh.matrixWorld)
          const r=Math.hypot(p.x,p.z)
          if(lift>0)assert(r>1.555)
          if(p.y<.77*aspect)assert(r>1.48)
          floor=Math.min(floor,p.y)
          bound=Math.max(bound,direction.dot(p))
          const k=points.length
          if(previous)assert(Math.hypot(p.x-previous[k],p.y-previous[k+1],p.z-previous[k+2])<.15)
          points.push(p.x,p.y,p.z)
        }
        assert(floor>=0)
        if(i===100)assert(floor<.01)
      }
      assert(Math.abs(art.sealExtent(...direction)-bound)<1e-6)
      if(i===32)mid=points
      previous=points
    }
    assert.equal(lift,1)
    const back=pose(.32)
    assert.equal(back.lift,0)
    let k=0
    for(const mesh of back.meshes){
      const positions=mesh.geometry.attributes.position
      for(let j=0;j<positions.count;j++){
        p.fromBufferAttribute(positions,j).applyMatrix4(mesh.matrixWorld)
        assert.equal(p.x,mid[k++])
        assert.equal(p.y,mid[k++])
        assert.equal(p.z,mid[k++])
      }
    }
    design.options.seal='none'
    art.apply()
    assert.deepEqual(pose(.32),{meshes:[],lift:.32})
    art.dispose()
  })
}
