import {test} from 'node:test'
import assert from 'node:assert/strict'
import {dimensions} from '../content/dimensions.js'
import {proportions} from './formats.js'
import {studio} from './studio.js'
import {tin} from './tin.js'

for(const compact of [false,true])test((compact?'mobile':'desktop')+' tins have level, separate grains of varying sizes and shapes',()=>{
  const kit=studio(null)
  kit.shadow=kit.group // no canvas needed for a geometry check
  const pack=tin(kit,compact)
  for(const [name] of dimensions){
    const {diameter,aspect}=proportions(name)
    pack.resize(diameter,aspect)
    pack.fill(0)
    const grains=[]
    const layers=[]
    pack.body.traverseVisible(part=>{
      if(!part.isInstancedMesh)return
      const top=layers.length===1
      layers.push(part)
      const edgeSectors=new Set()
      const shapes=new Set()
      const {position,normal}=part.geometry.attributes
      let normalOffset=0
      for(let j=0;j<position.count;j++){
        const nx=normal.getX(j),ny=normal.getY(j),nz=normal.getZ(j)
        assert(Math.abs(Math.hypot(nx,ny,nz)-1)<1e-6,name+' unit normals')
        normalOffset=Math.max(normalOffset,Math.abs(nx*position.getZ(j)-nz*position.getX(j)))
      }
      assert(normalOffset>.08,name+' normals follow asymmetric shell')
      const m=part.instanceMatrix.array
      for(let i=0;i<part.count*16;i+=16){
        const x=m[i+12]*diameter,y=m[i+13],z=m[i+14]*diameter
        const lean=Math.hypot(m[i+4],m[i+6])*diameter
        // The lean points along the short axis, independently of the turn
        // applied to the membrane before compression.
        const s=m[i+4]*diameter/lean,c=m[i+6]*diameter/lean
        const r=Math.hypot(c*m[i]-s*m[i+2],c*m[i+8]-s*m[i+10])*diameter
        const minor=Math.hypot(s*m[i]+c*m[i+2],s*m[i+8]+c*m[i+10])*diameter
        const height=m[i+5]
        assert(minor/r>.76 && minor/r<.94,name+' oval outline')
        assert(lean/r>.039 && lean/r<.121,name+' offset pole')
        shapes.add([minor/r,lean/r,height/r].join(','))
        // Measure the rendered contour as well as the contact envelope.
        let summit=-Infinity
        let left=Infinity,right=-Infinity,front=Infinity,back=-Infinity
        for(let j=0;j<position.count;j++){
          const px=position.getX(j),py=position.getY(j),pz=position.getZ(j)
          const u=(m[i]*px+m[i+4]*py+m[i+8]*pz)*diameter
          const v=height*py
          const w=(m[i+2]*px+m[i+6]*py+m[i+10]*pz)*diameter
          assert(u*u+v*v+w*w<=r*r+1e-9,name+' shell within contact radius')
          summit=Math.max(summit,y+v)
          left=Math.min(left,c*u-s*w)
          right=Math.max(right,c*u-s*w)
          front=Math.min(front,s*u+c*w)
          back=Math.max(back,s*u+c*w)
        }
        assert(back-front<.99*(right-left),name+' non-circular silhouette')
        assert(Math.hypot(left+right,front+back)>.005*r,name+' asymmetric shoulders')
        const edge=(Math.hypot(x,z)+r)/diameter
        assert(r>=.056*.7 && r<=.056*1.3,name+' grade')
        assert(edge<=(top?1.423:1.395),name+' wall')
        if(edge>1.36)edgeSectors.add(Math.floor((Math.atan2(z,x)+Math.PI)*8/Math.PI))
        assert(Math.abs(summit-(top?.648:.49))<1e-7,name+' level surface')
        assert(part.parent.position.y+(y+height)*part.parent.scale.y<.654*aspect,name+' rim')
        assert(y-height>(top?.49:.347),name+' lower layer clearance')
        for(const b of grains){
          const d2=(x-b.x)**2+(y-b.y)**2+(z-b.z)**2
          assert(d2+1e-8>=(r+b.r)**2,name+' contact')
        }
        grains.push({x,y,z,r})
      }
      assert.equal(shapes.size,part.count,name+' independent deformation')
      assert.equal(edgeSectors.size,16,name+' circular coverage')
    })
    assert.equal(layers.length,2,name+' fill layers')
    const surface=grains.slice(layers[0].count)
    const spread=Math.sqrt(surface.reduce((sum,g)=>sum+(g.r/.056-1)**2,0)/surface.length)
    assert(spread>.13 && spread<.17,name+' surface radius variation')
    assert(surface.filter(g=>g.r<.056*.82).length>surface.length*.09,name+' small grains')
    assert(surface.filter(g=>g.r>.056*1.18).length>surface.length*.09,name+' large grains')
    const initial=layers.map(part=>part.instanceMatrix.array.slice())
    for(const [progress,cap] of [[.25,0],[.5,0],[1,.5],[1,1],[1,.6],[.1,0],[0,0]]){
      pack.fill(progress,cap)
      for(const [index,part] of layers.entries()){
        assert.equal(part.parent.visible,cap<.98,name+' lid visibility')
        assert.deepEqual(part.instanceMatrix.array,initial[index],name+' no airborne grains')
      }
    }
  }
})
