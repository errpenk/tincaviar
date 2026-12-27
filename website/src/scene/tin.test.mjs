import {test} from 'node:test'
import assert from 'node:assert/strict'
import {dimensions} from '../content/dimensions.js'
import {proportions} from './formats.js'
import {studio} from './studio.js'
import {tin} from './tin.js'
import {casework,caseWidth,caseDepth} from './gift.js'
import {boxArt} from './box-art.js'
import {branding,sampleTin} from './branding.js'
import {decoration} from './decoration.js'
import {defaults} from '../workshop/options.js'
import {cataloguePrint} from './catalogue-print.js'
import {fitBuffer} from './display.js'
import {BufferGeometry,Float32BufferAttribute,Raycaster,Vector3} from 'three'
import {covers} from './covers.js'
import {pullTab} from './pull-tab.js'

test('the insulated lid clears the rear wall and seats flush in either direction',()=>{
  const kit=studio(null),group=kit.group(),pivot=new Vector3(.12,.989,-1.39)
  const lid={group,pivot,seat:1.295,turn:103,lift:.94}
  const move=covers('cooler',[lid],kit.group(),kit,{},new Vector3())
  const x=new Vector3(1,0,0),poses=[]
  for(let n=0;n<=100;n++){
    move(1-n/100)
    const angle=group.rotation.x+77*Math.PI/180
    // Sample both ends of the underside of the outer flange. The smaller
    // central step fits into the recess below the rim when the lid seats.
    for(const z of [-.995,.995]){
      const edge=new Vector3(0,.085,z).applyAxisAngle(x,angle).add(group.position)
      assert(edge.z<-.995 || edge.y>=1.21-1e-6)
    }
    poses.push(group.position.clone())
  }
  assert(group.position.distanceTo(new Vector3(0,1.295,0))<1e-6)
  assert(Math.abs(group.rotation.x-103*Math.PI/180)<1e-6)
  for(let n=100;n>=0;n--){
    move(1-n/100)
    assert(group.position.equals(poses[n]))
  }
  assert(group.position.equals(pivot))
})

test('paired OT covers clear each collar before spreading and return to their own seats',()=>{
  const kit=studio(null),bed=kit.group()
  const joints=[1.42,.87].map((h,i)=>({
    group:kit.group(),pivot:new Vector3(i?1.06:-1.06,h,i?1.09:-1.09),radius:1.39,depth:.55*h
  }))
  const move=covers('ot',joints,bed,kit,{clientWidth:375},new Vector3())
  for(let n=0;n<=40;n++){
    const t=1-Math.abs(20-n)/20
    move(t)
    for(const {group,pivot,depth} of joints){
      if(!t)assert(group.position.equals(pivot))
      if(group.position.x!==pivot.x)assert(group.position.y-depth>pivot.y)
      if(t===1)assert(Math.abs(group.position.x)>2)
    }
  }
  assert.equal(bed.children.length,2)
  assert.equal(bed.visible,false)
})

test('the tab lifts before the sheet peels and can be reversed mid-pull',()=>{
  const kit=studio(null),moving=kit.group(),bed=kit.group()
  function part(id,point){
    const geometry=new BufferGeometry()
    geometry.setAttribute('position',new Float32BufferAttribute(point,3))
    geometry.setAttribute('normal',new Float32BufferAttribute([0,1,0],3))
    const mesh=kit.mesh(moving,geometry,kit.gold)
    mesh.userData.peel=id
    return geometry.attributes.position
  }
  const sheet=part(1,[0,.664,.15]),ring=part(2,[0,.707,.25])
  const motion=pullTab(moving,bed,kit,{clientWidth:390})
  const rest=[sheet.getY(0),ring.getY(0)]
  motion.draw(.16)
  assert(ring.getY(0)>rest[1] && sheet.getY(0)===rest[0])
  motion.draw(.7)
  const halfway=sheet.getY(0)
  motion.draw(1)
  assert(sheet.getY(0)>halfway && bed.visible)
  motion.draw(.7)
  assert.equal(sheet.getY(0),halfway)
  motion.draw(0)
  assert.deepEqual([sheet.getY(0),ring.getY(0)],rest)
  assert(!bed.visible)
})

test('live views cap high-DPI buffers and reuse the allocation on repeated resize events',()=>{
  const domElement={}
  let allocations=0
  const renderer={domElement,setSize(width,height,style){
    assert.equal(style,false)
    Object.assign(domElement,{width,height})
    allocations++
  }}
  for(const limited of [true,false]){
    const resize=(w,h)=>fitBuffer(renderer,w,h,1.5,1760000,3,limited)
    resize(390,340)
    assert.equal(domElement.width,limited?585:780)
    const before=allocations
    resize(390,340)
    resize(0,0)
    assert.equal(allocations,before)
    resize(2560,1440)
    const {width,height}=domElement
    assert(Math.abs(width/height-16/9)<.004)
    assert(Math.abs(width*height-(limited?820000:1760000))<2200)
  }
})

test('lid label, wrap, seal and independent box keep their own surfaces when switching sizes',()=>{
  const kit=studio(null)
  kit.shadow=kit.group
  kit.texture=()=>kit.material(5,[1,1,1])
  const pack=tin(kit,true,'custom')
  const view={artwork:{width:240,height:100}}
  const options={...defaults,method:'label',location:'both',boxMode:'independent',seal:'strip',
    brand:'Marca',bodyText:'Collezione',showWeight:true}
  const design={options,material:'Tinplate',size:'30 g',scale:86,rotation:0,x:0,y:0,ink:'Original'}
  const art=branding(kit,view,design)
  const lid=pack.print.children.find(m=>m.material===kit.foil)
  const box=kit.group(),outside=kit.plane(box,kit.foil,2,1)
  art.add(pack.print,true)
  art.add(box)
  const layers=decoration(kit,view,design,pack)
  assert.equal(sampleTin(view,design),false)
  for(const [size] of dimensions){
    const {diameter,aspect}=proportions(size)
    pack.resize(diameter,aspect)
    design.size=size
    for(const material of ['Tinplate','Aluminium']){
      pack.setMaterial(material)
      design.material=material
      pack.setFinish('custom','#245448')
      assert.deepEqual(pack.lid.children[0].material.uniforms.tint.value.toArray(),[36/255,84/255,72/255])
      art.apply()
      layers.apply()
      assert(lid.visible && !outside.visible)
      const print=pack.print.children.find(m=>m.renderOrder===-1)
      assert(print.position.y<lid.position.y)
      const sides=pack.body.children.find(group=>group.children.some(m=>m.material===kit.foil))
      assert.equal(sides.scale.y,aspect)
      assert.equal(sides.children.length,4)
      const vertices=sides.children.find(m=>m.material===kit.foil).geometry.attributes.position
      for(let i=0;i<vertices.count;i++){
        const radius=Math.hypot(vertices.getX(i),vertices.getZ(i))
        assert(Math.abs(radius-(material==='Tinplate'?1.461:1.487))<1e-5)
        assert(vertices.getY(i)>.18 && vertices.getY(i)<.46)
      }
    }
  }
  layers.openSeal(1)
  const stripEdge=layers.sealExtent(1,0,0)
  assert(stripEdge>3.7)
  layers.openSeal(0)
  assert.equal(layers.sealExtent(1,0,0),-Infinity)
  options.location='body'
  options.boxMode='match'
  options.seal='tabs'
  art.apply()
  layers.apply()
  assert(!lid.visible && outside.visible)
  assert.equal(pack.lid.children.filter(m=>m.material?.vertexColors).length,2)
  layers.openSeal(1)
  const tabs=pack.lid.children.filter(m=>m.material?.vertexColors)
  assert(tabs.every(m=>!m.visible))
  const separate=pack.body.children.find(n=>n.children.some(m=>m.material===tabs[0].material) && n.position.x>2)
  assert(separate?.visible && separate.children.filter(m=>m.material===tabs[0].material).length===2)
  assert(layers.sealExtent(1,0,0)<stripEdge)
  layers.openSeal(0)
  assert(!separate.visible && tabs.every(m=>m.visible))
  Object.assign(options,defaults)
  art.apply()
  layers.apply()
  assert(lid.visible && outside.visible)
  assert(!pack.print.children.some(m=>m.renderOrder===-1))
  assert(!pack.lid.children.some(m=>m.material?.vertexColors))
  layers.dispose()
})

test('a matched box keeps its original artwork, ink and placement when only the tin is edited',()=>{
  const kit=studio(null),lid=kit.group(),box=kit.group()
  const facing=kit.plane(box,kit.foil,2.85,1,0,.381,1.925)
  const initial={width:405,height:154,matte:1},replacement={width:285,height:301}
  const view={artwork:initial}
  const design={options:{...defaults},logo:'first.png',scale:71,rotation:32,x:-.13,y:.19,ink:'Original'}
  const marks=branding(kit,view,design)
  marks.add(lid,true)
  marks.add(box)
  const pose=()=>[...facing.position,...facing.scale,facing.rotation.z]
  marks.apply()
  const old=pose()
  design.boxMatch={...design}
  view.matchArtwork=initial
  view.artwork=replacement
  Object.assign(design,{scale:43,rotation:-7,x:.15,y:-.09,ink:'White'})
  marks.apply()
  assert(facing.visible && lid.children[0].visible)
  assert.deepEqual(pose(),old)
  assert.notEqual(facing.material,kit.foil)
  assert.equal(kit.foil.uniforms.stamp.value.image,replacement)
  const u=facing.material.uniforms
  assert.equal(u.stamp.value.image,initial)
  assert.equal(u.kind.value,7)
  assert.equal(u.part.value,1)
  assert.equal(kit.foil.uniforms.kind.value,5)
  view.artwork=null
  marks.apply(false)
  assert(facing.visible && !lid.children[0].visible)
  assert.deepEqual(pose(),old)
  for(const [ink,kind] of [['White',5],['Gold foil',4]]){
    design.boxMatch.ink=ink
    marks.apply()
    assert.equal(u.kind.value,kind)
  }
  view.artwork=replacement
  design.boxMatch={brand:''}
  marks.apply()
  assert(!facing.visible)
  delete design.boxMatch
  marks.apply()
  assert(facing.visible && facing.material===kit.foil)
  assert.notDeepEqual(pose(),old)
})

test('independent gift artwork and accessory cutouts follow the chosen options',()=>{
  const kit=studio(null)
  kit.shadow=kit.group
  kit.texture=()=>kit.black
  const gift=casework(kit)
  const original=gift.leather.uniforms.tint.value.clone()
  const options={boxMode:'independent',boxColor:'#123456',boxInk:'#ffffff',boxScale:80}
  const image={width:180,height:540,matte:1}
  const art=boxArt(kit,{boxArtwork:image},{gift:true,options},gift)
  art.apply()
  const mark=gift.flap.children.find(p=>p.material?.uniforms?.stamp.value?.image===image)
  assert(mark && mark.scale.y<3.85 && Math.abs(mark.scale.x*3-mark.scale.y)<1e-6)
  assert.equal(mark.material.uniforms.part.value,1)
  assert.equal(kit.foil.uniforms.stamp.value,null)
  assert(!gift.leather.uniforms.tint.value.equals(original))
  const height=mark.scale.y
  options.boxScale=40
  options.boxOriginal=true
  art.apply()
  assert.equal(mark.material.uniforms.kind.value,7)
  assert.equal(mark.scale.y,height/2)
  options.boxMode='plain'
  art.apply()
  assert(!mark.parent && gift.leather.uniforms.tint.value.equals(original))
  const tray=gift.body.children[0].children.find(p=>p.material?.uniforms?.part.value===6)
  for(const [selection,count] of [['key',2],['both',3],['spoon',2],['none',1],['key',2]]){
    options.accessories=selection
    art.apply()
    const holes=tray.geometry.parameters.shapes.holes.map(h=>h.getPoints())
    assert.equal(holes.length,count,selection)
    for(let i=1;i<holes.length;i++){
      // Allow the velvet bevel on either side of every cut.
      for(const point of holes[i]){
        assert(point.x<2.18 && Math.abs(point.y)<1.74,selection)
        assert(holes.slice(0,i).every(path=>path.every(p=>p.distanceTo(point)>.068)),selection)
      }
    }
  }
  art.dispose()
})

test('gift sides stay flush across the corners of the inset and the lid panel',()=>{
  const kit=studio(null)
  kit.shadow=kit.group
  kit.texture=()=>kit.black
  const {body,flap,leather}=casework(kit)
  body.updateMatrixWorld()
  const ray=new Raycaster()
  for(const [part,heights] of [[body.children[0],[.12,.46,.85]],[flap,[.98,1.15,1.16,1.17,1.24]]]){
    const walls=part.children.filter(o=>o.material===leather)
    for(const side of [-1,1]){
      ray.ray.direction.set(-side,0,0)
      for(const y of heights)for(const inset of [.06,.08,.088,.09,.11,caseDepth/2]){
        ray.ray.origin.set(side*3,y,side*(caseDepth/2-inset))
        const [hit]=ray.intersectObjects(walls)
        assert(hit && Math.abs(hit.point.x-side*caseWidth/2)<1e-5)
      }
    }
  }
})

test('the gift hinge meets both rear edges throughout the turn at every tin size',()=>{
  const kit=studio(null)
  kit.shadow=kit.group
  kit.texture=()=>kit.black
  const {body,flap,leather,resize}=casework(kit)
  const spine=body.children.find(o=>o.geometry?.type==='CylinderGeometry')
  const walls=root=>root.children.filter(o=>o.material===leather)
  const base=walls(body.children[0]),lid=walls(flap)
  const ray=new Raycaster()
  for(const [size] of dimensions){
    resize(proportions(size).aspect)
    for(const angle of [0,-.42,-.84,-1.25,-1.674]){
      flap.rotation.x=angle
      body.updateMatrixWorld()
      assert(spine.position.equals(flap.position))
      for(const x of [0,caseWidth/2-.02,.02-caseWidth/2]){
        spine.getWorldPosition(ray.ray.origin).x=x
        // From the axis the ray must enter each rim before leaving the sleeve.
        for(const [parts,direction] of [[base,new Vector3(0,-1,1)],[lid,new Vector3(0,1,1).applyQuaternion(flap.quaternion)]]){
          ray.ray.direction.copy(direction).normalize()
          const [edge]=ray.intersectObjects(parts,false)
          const [surface]=ray.intersectObject(spine)
          assert(edge && surface && edge.distance<surface.distance,size+' at '+angle)
        }
      }
    }
  }
})

test('gift artwork stays on the outer cover in the designer and catalogue',()=>{
  const kit=studio(null)
  kit.shadow=kit.group
  kit.texture=()=>kit.black
  const {flap}=casework(kit)
  const marks=flap.children.filter(item=>item.material===kit.foil)
  assert.equal(marks.length,1)
  assert(marks[0].position.y>.378 && marks[0].rotation.x<0)

  const hinge={angle:-105,pivot:[0,1.26,.5015]}
  const print=cataloguePrint('gift',{cataloguePrintMaps:()=>({})},hinge)
  const lining={defines:{},uniforms:{}},cover={defines:{},uniforms:{}}
  print(lining,16,true)
  print(cover,15,true)
  assert.equal(lining.defines.TC_IMPRINT,undefined)
  assert.equal(cover.defines.TC_PANELS,1)
  const center=new Vector3(0,-1.26,.282).applyAxisAngle(new Vector3(1,0,0),hinge.angle*Math.PI/180)
  center.add(new Vector3(...hinge.pivot))
  assert(center.applyMatrix4(cover.uniforms.printPanels.value[0]).length()<1e-6)
})

for(const compact of [false,true])test((compact?'mobile':'desktop')+' tins have closely packed, separate grains with a level surface',()=>{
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
      let area=0,supported=0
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
        if(top)assert(Math.abs(summit-.648)<1e-7,name+' level surface')
        else assert(summit<=.592001 && y-height<.535,name+' lower layer seated in the fill')
        assert(part.parent.position.y+(y+height)*part.parent.scale.y<.654*aspect,name+' rim')
        assert(y-height>.347,name+' floor clearance')
        area+=r*Math.hypot(minor,lean)
        // Project the actual instance transform onto a separating axis.
        // Circular bounds would reject two ovals touching on their short sides.
        const extent=(u,v,w)=>Math.hypot(
          diameter*(u*m[i]+w*m[i+2]),
          diameter*(u*m[i+4]+w*m[i+6])+v*m[i+5],
          diameter*(u*m[i+8]+w*m[i+10]))
        let resting=false
        for(const b of grains){
          const dx=x-b.x,dz=z-b.z,d2=dx*dx+dz*dz
          const reach=(r+b.r)**2
          if(d2>=reach)continue
          const dy=top===b.top?0:Math.sqrt(reach-d2)
          const gap=d2+(y-b.y)*dy-extent(dx,dy,dz)-b.extent(dx,dy,dz)
          assert(gap>=-1e-7,name+' no intersecting shells')
          if(dy>0 && gap<.006*dy)resting=true
        }
        if(resting)supported++
        grains.push({x,y,z,r,extent,top})
      }
      assert(area/((top?1.422:1.394)*diameter)**2>.75,name+' dense coverage')
      if(top)assert(supported>part.count*.72,name+' staggered layers in contact')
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

import {Box3} from 'three'
import {lidSeat,closedDiameter} from './formats.js'

test('closed shell matches Prestige p.4 in millimetres, including the highest point of the rim',()=>{
  const kit=studio(null)
  kit.shadow=kit.group
  const pack=tin(kit,false)
  const mm=63.7/closedDiameter
  for(const [size,d,h] of dimensions){
    const {diameter,aspect}=proportions(size)
    pack.body.scale.setScalar(diameter)
    pack.resize(diameter,aspect)
    pack.lid.position.y=lidSeat*aspect
    for(const [material,gift] of [['Tinplate',false],['Aluminium',false],['Tinplate',true]]){
      pack.setMaterial(material,gift)
      const bounds=new Box3().setFromObject(pack.body,true)
      for(const [axis,value] of [['x',d],['y',h],['z',d]]){
        const measured=(bounds.max[axis]-bounds.min[axis])*mm
        assert(Math.abs(measured-value)<.001,[size,material,gift,axis,measured].join(' '))
      }
    }
  }
})

import {placement} from './placement.js'
test('dragging, scaling and turning artwork keeps all four corners inside the foil rules',()=>{
  for(const ratio of [.05,.4,1,1.8,20])for(const scale of [10,65,86,100]){
    for(let rotation=-180;rotation<=180;rotation+=15)for(const [x,y] of [[0,0],[.01,-.02],[-2,1],[.3,.8]]){
      const p=placement({rotation,scale,x,y},ratio)
      const c=Math.cos(p.radians),s=Math.sin(p.radians)
      for(const u of [-p.w/2,p.w/2])for(const v of [-p.h/2,p.h/2]){
        assert(Math.hypot(p.x+u*c-v*s,p.y+u*s+v*c)<=1+1e-10)
      }
      if(scale<90 && Math.hypot(x,y)<.1)assert.deepEqual([p.x,p.y],[x,y])
    }
  }
})
