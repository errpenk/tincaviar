import {strict as assert} from 'node:assert'
import {test} from 'node:test'
import {Box3,Raycaster,Vector3} from 'three'
import {dimensions} from '../content/dimensions.js'
import {lidSeat,proportions} from './formats.js'
import {studio} from './studio.js'
import {tin} from './tin.js'

test('all closures keep the traditional dimensions and artwork placement',()=>{
  const kit=studio(null)
  kit.shadow=kit.group
  const pack=tin(kit,false)
  const cap=pack.lid.children[0]
  const bounds=new Box3(),size=new Vector3()
  for(const material of ['Tinplate','Aluminium']){
    pack.setMaterial(material)
    const standard=cap.geometry
    for(const [name,d,h] of dimensions){
      const {diameter,aspect}=proportions(name)
      pack.resize(diameter,aspect)
      pack.body.scale.setScalar(diameter)
      pack.lid.position.y=lidSeat*aspect
      const profiles=new Set()
      for(const closure of ['easy-open','vacuum','standard']){
        pack.setClosure(closure)
        profiles.add(cap.geometry)
        const ring=pack.lid.children.find(m=>m.isGroup && m!==pack.print && m.visible)
        assert.equal(!!ring,closure==='easy-open')
        bounds.setFromObject(pack.body,true).getSize(size).multiplyScalar(63.7/3.11)
        assert(size.distanceTo(new Vector3(+d,+h,+d))<.001,name+' '+closure)
        assert.deepEqual(pack.print.scale.toArray(),[1,1,1])
        assert.deepEqual(pack.print.position.toArray(),[0,0,0])
      }
      assert.equal(profiles.size,3)
      assert.equal(cap.geometry,standard)
    }
  }
})

test('vacuum channels clear the artwork and the metal lever covers only its own footprint',()=>{
  const kit=studio(null)
  kit.shadow=kit.group
  const pack=tin(kit,false)
  const cap=pack.lid.children[0]
  const disk=pack.print.children.find(m=>m.material===pack.lacquer)
  const logo=pack.print.children.find(m=>m.material===kit.foil)
  const radius=disk.geometry.parameters.radiusTop
  const ray=new Raycaster(new Vector3(0,1,0),new Vector3(0,-1,0))
  pack.setClosure('vacuum')
  pack.body.updateMatrixWorld(true)
  // Outer radii of the logo, gift example, paper label and lacquer.
  for(const x of [1.235,1.253,1.335,radius]){
    ray.ray.origin.x=x
    assert(ray.intersectObject(cap)[0].point.y<.24)
  }
  pack.setClosure('easy-open')
  pack.body.updateMatrixWorld(true)
  const ring=pack.lid.children.find(m=>m.isGroup && m!==pack.print)
  const hole=ring.localToWorld(new Vector3(-.023,0,0))
  const rivet=ring.localToWorld(new Vector3(.476,0,0))
  assert(Math.abs(hole.x)<1e-8 && Math.abs(rivet.x)<1e-8)
  assert(rivet.z<hole.z && hole.z<0)
  assert(new Box3().setFromObject(ring,true).min.z>-1.33)
  function hits(x){
    ray.ray.origin.set(x,1,0).applyMatrix4(ring.matrixWorld)
    return ray.intersectObject(ring,true)
  }
  assert.equal(hits(-.023).length,0)
  const contact=hits(.31)[0].point
  assert(contact.y>logo.position.y)
  assert(Math.hypot(contact.x,contact.z)<radius)
})
