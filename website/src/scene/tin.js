import {
  CylinderGeometry, ExtrudeGeometry, InstancedMesh, LatheGeometry, Matrix4, Path, Shape, SphereGeometry, Vector2
} from 'three'

const halfPi = Math.PI/2
const finishes={
  gold:[1,.831,.547],
  silver:[.905,.93,.966],
  black:[.205,.204,.221]
}

export function tin(kit,compact,finish='gold',plain=false) {
  const {group,mesh,material,plane,foil,shadow} = kit
  const body=group(), shell=group(body), lid=group(body)
  const colour=finishes[finish] || finishes.gold
  const liner=finish==='silver'?finishes.silver:finishes.gold
  const alloys=[]
  function metal(tint,part){
    const surface=material(1,tint,null,part)
    alloys.push([surface,part===3])
    return surface
  }
  const disk=(root,mat,r,y,h)=>mesh(root,new CylinderGeometry(r,r,h,128),mat,0,y,0)
  const revolve=curve=>new LatheGeometry(curve.map(([r,y])=>new Vector2(r,y)),144)
  const profile=(root,mat,curve)=>mesh(root,revolve(curve),mat)

  // Revolved sheet, rolled rims and a drawn-in foot. The extra tangent points
  // keep long straight sides separate from the tight bends in the sheet.
  const wall=profile(shell,metal(colour,1),[[0,.038],[1.28,.038],[1.32,.014],[1.36,0],[1.439,0],
    [1.459,.006],[1.47,.018],[1.476,.034],[1.476,.074],[1.474,.084],
    [1.465,.102],[1.453,.108],[1.445,.121],[1.443,.132],[1.445,.145],
    [1.451,.16],[1.456,.174],[1.457,.19],[1.457,.206],[1.457,.438],
    [1.457,.457],[1.454,.471],[1.449,.486],[1.448,.499],[1.451,.511],
    [1.463,.525],[1.488,.56],[1.497,.59],[1.497,.606],[1.483,.622]])
  const inside=metal(liner,3)
  profile(shell,inside,[[1.483,.622],[1.452,.62],[1.448,.605],[1.445,.592],
    [1.407,.536],[1.397,.505],[1.396,.47],[1.396,.442],[1.396,.21],
    [1.395,.183],[1.392,.16],[1.378,.135],[1.354,.118],[1.335,.11],
    [1.31,.106],[1.285,.105],[0,.105]])
  profile(shell,metal(colour,2),[[1.466,.596],[1.496,.595],[1.51,.599],[1.519,.609],
    [1.523,.622],[1.521,.633],[1.515,.644],[1.504,.651],[1.492,.654],
    [1.474,.654],[1.462,.65],[1.454,.643],[1.45,.629],[1.45,.61],[1.466,.596]])

  const cap=profile(lid,metal(colour,2),[[1.524,.009],[1.542,.014],[1.552,.023],[1.555,.034],
    [1.553,.047],[1.545,.057],[1.54,.064],[1.538,.07],[1.538,.084],
    [1.538,.183],[1.538,.201],[1.535,.211],[1.526,.222],[1.497,.234],
    [1.474,.261],[1.461,.268],[1.451,.27],[1.432,.27],[1.417,.264],
    [1.397,.24],[1.385,.234],[1.369,.233],[0,.232],[0,.192],[1.344,.192],
    [1.405,.169],[1.501,.169],[1.514,.029],[1.524,.009]])
  const tinplate=[wall.geometry,cap.geometry]
  let aluminium,presentationLid,standardLid=cap.geometry,standardPart=2
  let closure='standard',vacuumLid,easyLid,ring
  function setMaterial(name,presentation=false){
    const satin=name==='Aluminium'
    // Alternative display profile. Preserve the opening and the lid seat, so
    // the same artwork, fill and gift insert fit both previews.
    if(satin && !aluminium)aluminium=[
      revolve([[0,.038],[1.29,.038],[1.33,.012],[1.36,0],[1.387,0],
        [1.414,.004],[1.439,.014],[1.46,.031],[1.476,.056],[1.482,.083],
        [1.483,.104],[1.483,.132],[1.483,.451],[1.483,.48],[1.485,.51],
        [1.493,.541],[1.497,.575],[1.497,.606],[1.483,.622]]),
      revolve([[1.523,.009],[1.536,.01],[1.547,.016],[1.555,.026],[1.555,.04],
        [1.55,.164],[1.55,.184],[1.544,.207],[1.531,.228],[1.509,.243],
        [1.477,.27],[1.417,.27],[1.402,.266],[1.389,.25],[1.369,.233],
        [0,.232],[0,.192],[1.344,.192],[1.405,.169],[1.501,.169],
        [1.514,.029],[1.523,.009]])
    ]
    const shape=satin?aluminium:tinplate
    wall.geometry=shape[0]
    // The retail example has a broad, softly radiused annulus around the
    // paper label and a second rolled edge at the bottom of its skirt.
    if(presentation && !satin)presentationLid??=revolve([
      [1.525,.009],[1.54,.011],[1.552,.018],[1.555,.03],[1.555,.043],
      [1.552,.056],[1.541,.065],[1.528,.07],[1.518,.08],[1.516,.093],
      [1.516,.199],[1.515,.218],[1.511,.235],[1.503,.248],[1.487,.26],
      [1.464,.267],[1.443,.27],[1.353,.27],[1.338,.265],[1.328,.258],
      [1.324,.243],[1.312,.234],[1.297,.233],[0,.232],[0,.192],
      [1.31,.192],[1.417,.181],[1.50,.17],[1.51,.031],[1.525,.009]])
    standardLid=presentation && !satin?presentationLid:shape[1]
    standardPart=presentation && !satin?4:2
    setClosure(closure)
    for(const [surface] of alloys)surface.uniforms.alloy.value=satin?2:1
  }
  const print=group(lid)
  const lacquer=plain?null:material(6,liner)
  if(lacquer){
    alloys.push([lacquer,true])
    disk(print,lacquer,1.372,.238,.012)
    const markWidth=2.025
    plane(print,foil,markWidth,markWidth*341/900,0,.248,0,-halfPi)
  }

  // All closures share the same seat, outside dimensions and print plane.
  // The hardware changes around and above the artwork, never its placement.
  function setClosure(name='standard'){
    closure=name
    const vacuum=name==='vacuum',easy=name==='easy-open'
    if(vacuum)vacuumLid??=revolve([
      // Compression bead on the skirt, then two concentric pressed channels.
      [1.525,.009],[1.54,.012],[1.551,.022],[1.555,.034],[1.554,.045],
      [1.549,.054],[1.54,.059],[1.535,.066],[1.535,.081],[1.54,.089],
      [1.55,.098],[1.553,.11],[1.553,.164],[1.548,.183],[1.531,.199],
      [1.517,.207],[1.508,.223],[1.496,.249],[1.484,.263],[1.47,.27],
      [1.46,.268],[1.453,.262],[1.446,.243],[1.44,.237],[1.435,.238],
      [1.427,.253],[1.42,.258],[1.414,.257],[1.407,.25],[1.399,.218],
      [1.392,.211],[1.387,.212],[1.379,.228],[1.373,.232],[0,.232],
      [0,.192],[1.35,.192],[1.386,.174],[1.403,.174],[1.438,.195],
      [1.488,.176],[1.509,.158],[1.514,.024],[1.525,.009]
    ])
    if(easy){
      easyLid??=revolve([
        // Folded double seam, countersink and a scored opening panel.
        [1.525,.009],[1.535,.012],[1.541,.023],[1.541,.114],[1.537,.128],
        [1.537,.144],[1.542,.153],[1.552,.166],[1.555,.181],[1.553,.196],
        [1.542,.215],[1.531,.227],[1.512,.241],[1.484,.264],[1.466,.27],
        [1.45,.268],[1.435,.259],[1.424,.237],[1.416,.2],[1.407,.184],
        [1.392,.18],[1.379,.184],[1.37,.203],[1.363,.224],[1.355,.231],
        [1.347,.231],[1.341,.218],[1.334,.218],[1.329,.231],[1.322,.232],
        [1.263,.232],[1.25,.228],[1.233,.209],[1.224,.207],[1.211,.21],
        [1.196,.228],[1.184,.232],[0,.232],[0,.191],[1.18,.191],[1.22,.169],
        [1.267,.191],[1.34,.191],[1.381,.152],[1.409,.151],[1.461,.191],
        [1.493,.19],[1.511,.163],[1.514,.028],[1.525,.009]
      ])
      if(!ring){
        // A bare metal tab contrasts with a lacquered or coloured lid.
        const tab=material(1,inside.uniforms.tint.value.toArray(),null,2)
        tab.uniforms.alloy.value=inside.uniforms.alloy.value
        alloys.push([tab,true])
        // Align the finger hole and rivet on the lid's twelve o'clock axis.
        ring=group(lid,0,0,-.65)
        ring.rotation.y=halfPi
        pullRing(kit,ring,tab)
      }
    }
    if(ring)ring.visible=easy
    cap.geometry=easy?easyLid:vacuum?vacuumLid:standardLid
    cap.material.uniforms.part.value=easy||vacuum?2:standardPart
  }

  const glow = shadow(body,4.6,4.6,0,-.013,0,.94)
  const shade=shadow(body,3.8,3.8,0,-.004,0,.96)
  const contents=group(body)
  let diameter=1
  function resize(width,aspect){
    // The parent scales uniformly with diameter. Vary only the depth of each
    // part in its own frame, so the open lid stays round and the artwork flat.
    shell.scale.y=lid.scale.y=aspect
    contents.position.y=.654*(aspect-1/width)
    contents.scale.y=1/width
    if(width===diameter)return
    diameter=width
    // Rebuild only when the area to cover changes. Release the old instances
    // and their buffers before the next fill, including on repeated resizing.
    for(const obj of contents.children){
      obj.dispose?.()
      obj.geometry.dispose()
      obj.material.dispose()
    }
    contents.clear()
  }
  // Product views can show the empty interior without allocating the roe mesh.
  function fill(_progress=1,cap=0){
    contents.visible=cap<.98
    // The full tin shadows its liner, especially through gaps by the far rim.
    inside.uniforms.shade.value=contents.visible?.095:1
    if(!contents.visible || contents.children.length)return
    // Keep the entire fill inside the tin throughout the lid and box animation.
    pearls(contents,kit,compact,diameter,1.394)
  }
  function setFinish(name,color){
    // Studio shaders take display RGB values, not linearised Three.js colours.
    const exterior=name==='custom' && /^#[a-f0-9]{6}$/i.test(color)
      ? color.slice(1).match(/../g).map(channel=>parseInt(channel,16)/255)
      : finishes[name] || finishes.gold
    for(const [surface,inside] of alloys){
      const tint=inside && name!=='silver' ? finishes.gold : exterior
      surface.uniforms.tint.value.fromArray(tint)
    }
  }
  return {body,lid,print,lacquer,fill,glow,shade,setFinish,setMaterial,setClosure,resize}
}

// Stamped lever with an open finger hole, relief slot and domed fixing rivet.
function pullRing(kit,root,metal){
  const plate=new Shape()
  plate.moveTo(.029,.244)
  plate.bezierCurveTo(-.397,.294,-.397,-.294,.029,-.244)
  plate.lineTo(.517,-.14)
  plate.bezierCurveTo(.685,-.107,.685,.107,.517,.14)
  plate.closePath()
  const hole=new Path()
  hole.absellipse(-.023,0,.202,.176,0,Math.PI*2,true)
  const slot=new Path()
  slot.absarc(.476,0,.093,.65,Math.PI*2-.65,false)
  slot.absarc(.476,0,.079,Math.PI*2-.65,.65,true)
  slot.closePath()
  plate.holes.push(hole,slot)
  const tab=new ExtrudeGeometry(plate,{depth:.005,bevelThickness:.0045,bevelSize:.004,bevelSegments:4,curveSegments:32})
  tab.rotateX(-halfPi)
  const recess=kit.material(0,[.112,.089,.057])
  // Keep the perforated lever just above the highest ink layer (.248).
  // Normal depth testing hides the artwork only where the metal covers it.
  const shade=kit.mesh(root,tab,recess,0,.2497,.005)
  shade.scale.set(1.015,.1,1.045)
  kit.mesh(root,tab,metal,0,.2555,0)
  const turned=(mat,x,curve)=>{
    const g=new LatheGeometry(curve.map(([r,y])=>new Vector2(r,y)),64)
    return kit.mesh(root,g,mat,x,0,0)
  }
  const lip=turned(metal,-.023,[[.2,.252],[.2,.262],[.205,.267],[.21,.269],
    [.215,.268],[.219,.266],[.22,.263]])
  lip.scale.z=.176/.202
  turned(recess,.476,[[0,.2],[.044,.2],[.044,.262],[.073,.264],[.073,.266],[0,.266]])
  turned(metal,.476,[[.067,.265],[.065,.267],[.059,.268],[.048,.269],[.025,.2695],[0,.27]])
}

// Draw a soft shell inside the unit sphere. Only the horizontal contour
// contracts, leaving the two poles and the flat fill level unchanged.
function membrane(n){
  const shell=new SphereGeometry(1,n,2*Math.round(n*.36))
  const {position,normal}=shell.attributes
  for(let i=0;i<position.count;i++){
    const x=position.getX(i),y=position.getY(i),z=position.getZ(i)
    // Uneven shoulders, a slightly narrower crown and a fuller belly.
    const s=.963-.004*x-.012*y-.032*x*(x*x-3*z*z)
    position.setXYZ(i,s*x,y,s*z)
    // Inverse transpose of the local deformation. Analytic normals keep
    // highlights continuous across the seam and the duplicated pole vertices.
    const dx=-.004-.096*(x*x-z*z),dy=-.012,dz=.192*x*z
    const k=(x*x+z*z)/(s+x*dx+z*dz)
    normal.setXYZ(i,(x-k*dx)/s,y-k*dy,(z-k*dz)/s)
  }
  shell.normalizeNormals()
  return shell
}

export function pearls(body,kit,compact,diameter,bedRadius=1.422){
  const size=.056,top=.648,wall=1.422
  // The packed interior rises a little at the wall. It catches the last
  // slivers of metal visible between the two courses at grazing angles.
  const bed=kit.material(0,[.01,.01,.009])
  bed.uniforms.shade.value=.18
  const profile=[[0,.535],[bedRadius-.08,.535],[bedRadius-.022,.565],[bedRadius,.578],[bedRadius,.34]]
  kit.mesh(body,new LatheGeometry(profile.map(([r,y])=>new Vector2(r,y)),144),bed)
  let seed=5018
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  // Both layers use the same grade. Sample a normal distribution with 20%
  // standard deviation and reject values outside ±30% rather than clipping.
  function radius(){
    let z
    do z=Math.sqrt(-2*Math.log(1-rand()))*Math.cos(2*Math.PI*rand())
    while(z< -1.45 || z>1.5)
    return size*(1+.2*z)
  }
  // Support of the tilted ellipsoid along a separating axis. Its short
  // direction takes less room than the long axis in the instance matrix.
  function support(g,x,y,z){
    const u=g.c*x-g.s*z,v=g.s*x+g.c*z
    const a=g.r*u,b=g.minor*v,c=g.lean*v+g.height*y
    return Math.sqrt(a*a+b*b+c*c)
  }
  function layer(extent){
    const grains=[]
    let area=0
    // Stop at a coverage fraction, independent of the random mix of sizes.
    while(area<.781*extent*extent){
      const r=radius(),angle=rand()*2*Math.PI,c=Math.cos(angle),s=Math.sin(angle)
      const minor=r*(.78+.15*rand()),lean=r*(.04+.08*rand()),height=r*(.78+.14*rand())
      grains.push({r,c,s,minor,lean,height,x:0,y:top-height,z:0,next:-1})
      area+=r*Math.sqrt(minor*minor+lean*lean)
    }
    const step=extent*Math.sqrt(Math.PI/grains.length)
    for(const [i,g] of grains.entries()){
      const d=(extent-size)*Math.sqrt((i+.5)/grains.length)
      const a=2.39996323*i+2*(rand()-.5)*step/d
      g.x=d*Math.cos(a)
      g.z=d*Math.sin(a)
    }
    return grains
  }

  // A shared grid bounds both the in-plane contact search and the search
  // for the upper neighbours that rest on each grain in the second layer.
  const cell=2.65*size,extent=wall*diameter
  const width=Math.ceil(2*extent/cell)+2
  const grid=new Int32Array(width*width)
  const bin=g=>1+Math.floor((g.x+extent)/cell)+(1+Math.floor((g.z+extent)/cell))*width
  function compress(g,scale){
    g.r*=scale
    g.minor*=scale
    g.lean*=scale
    g.height*=scale
    g.y=top-g.height
  }
  function settle(grains,radius){
    const passes=96
    for(let k=0;k<=passes;k++){
      let touching=false
      grid.fill(-1)
      for(let i=0;i<grains.length;i++){
        const g=grains[i],id=bin(g)
        for(let row=id-width;row<=id+width;row+=width){
          for(let col=row-1;col<=row+1;col++){
            for(let j=grid[col];j>=0;j=grains[j].next){
              const b=grains[j]
              const dx=b.x-g.x,dz=b.z-g.z
              const d2=dx*dx+dz*dz
              if(!d2 || d2>=(g.r+b.r)**2)continue
              const a=support(g,dx,0,dz),bReach=support(b,dx,0,dz),reach=a+bReach
              if(d2>=reach)continue
              // Final pass fixes the centres. Let the two soft skins yield
              // slightly where the packed neighbours leave no room to move.
              if(k===passes){
                const u=1-size*.7/g.r,v=1-size*.7/b.r
                const pressure=(reach-d2)/(a*u+bReach*v)
                compress(g,1-pressure*u)
                compress(b,1-pressure*v)
                continue
              }
              touching=true
              const shift=.54*(reach/d2-1)
              g.x-=shift*dx
              g.z-=shift*dz
              b.x+=shift*dx
              b.z+=shift*dz
            }
          }
        }
        g.next=grid[id]
        grid[id]=i
      }
      for(const g of grains){
        const scale=(radius-g.r)/Math.hypot(g.x,g.z)
        if(scale<1){g.x*=scale;g.z*=scale}
      }
      if(!touching && k>1)break
    }
  }
  const lower=layer(1.394*diameter),upper=layer(extent)
  settle(lower,1.394*diameter)
  settle(upper,extent)
  // Keep the fill level at the rim. Nest the less visible grains into
  // the gaps below it, instead of leaving a fixed air gap between layers.
  for(const g of lower){
    g.y-=size
    const id=bin(g)
    for(let row=id-width;row<=id+width;row+=width){
      for(let col=row-1;col<=row+1;col++){
        for(let j=grid[col];j>=0;j=upper[j].next){
          const b=upper[j],dx=b.x-g.x,dz=b.z-g.z
          const d2=dx*dx+dz*dz,reach=g.r+b.r
          if(d2>=reach*reach)continue
          const dy=Math.sqrt(reach*reach-d2)
          const gap=(support(g,dx,dy,dz)+support(b,dx,dy,dz)-d2)/dy
          g.y=Math.min(g.y,b.y-gap)
        }
      }
    }
  }
  function drawLayer(grains,n,shade){
    const material=kit.material(2,[1,1,1])
    material.uniforms.shade.value=shade
    const balls=new InstancedMesh(membrane(n),material,grains.length)
    const m=new Matrix4(),turn=new Matrix4()
    grains.forEach(({x,y,z,c,s,r,minor,lean,height},i)=>{
      m.set(c*r/diameter,s*lean/diameter,s*minor/diameter,x/diameter,
            0,height,0,y,
            -s*r/diameter,c*lean/diameter,c*minor/diameter,z/diameter,
            0,0,0,1)
      balls.setMatrixAt(i,m.multiply(turn.makeRotationY(rand()*2*Math.PI)))
    })
    body.add(balls)
  }
  const segments=Math.max(10,Math.round((compact?12:16)/Math.sqrt(diameter)))
  drawLayer(lower,9,.62)
  drawLayer(upper,segments,1)
}
