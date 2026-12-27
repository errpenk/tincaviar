import {
  CylinderGeometry, InstancedMesh, LatheGeometry, Matrix4, SphereGeometry, Vector2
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
  let aluminium,presentationLid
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
    cap.geometry=presentation && !satin?presentationLid:shape[1]
    cap.material.uniforms.part.value=presentation && !satin?4:2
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
    const bed=material(0,[.01,.01,.009])
    bed.uniforms.shade.value=.18
    disk(contents,bed,1.394,.338,.018)
    pearls(contents,kit,compact,diameter)
  }
  function setFinish(name){
    for(const [surface,inside] of alloys){
      const tint=inside && name!=='silver' ? finishes.gold : finishes[name]
      surface.uniforms.tint.value.fromArray(tint)
    }
  }
  return {body,lid,print,lacquer,fill,glow,shade,setFinish,setMaterial,resize}
}

// Draw a soft shell inside the unit sphere. Only the horizontal contour
// contracts, leaving the two poles and the flat fill level unchanged.
function membrane(n){
  const shell=new SphereGeometry(1,n,Math.round(n*.72))
  const {position,normal}=shell.attributes
  for(let i=0;i<position.count;i++){
    const x=position.getX(i),y=position.getY(i),z=position.getZ(i)
    // Uneven shoulders, a slightly narrower crown and a fuller belly.
    const s=.94-.012*x-.02*y-.045*x*(x*x-3*z*z)
    position.setXYZ(i,s*x,y,s*z)
    // Inverse transpose of the local deformation. Analytic normals keep
    // highlights continuous across the seam and the duplicated pole vertices.
    const dx=-.012-.135*(x*x-z*z),dy=-.02,dz=.27*x*z
    const k=(x*x+z*z)/(s+x*dx+z*dz)
    normal.setXYZ(i,(x-k*dx)/s,y-k*dy,(z-k*dz)/s)
  }
  shell.normalizeNormals()
  return shell
}

export function pearls(body,kit,compact,diameter){
  let seed=5018
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  // Both layers use the same grade. Sample a normal distribution with 20%
  // standard deviation and reject values outside ±30% rather than clipping.
  const size=.056
  function radius(){
    let z
    do z=Math.sqrt(-2*Math.log(1-rand()))*Math.cos(2*Math.PI*rand())
    while(Math.abs(z)>1.5)
    return size*(1+.2*z)
  }
  function layer(wall,level,n){
    const grains=[]
    const step=size*2.08
    const extent=wall*diameter
    // Sample equal areas of a disk, then scatter each point tangentially by
    // up to 1.5 grain spacings so the packing has no regular rows.
    const count=Math.round(Math.PI*(extent/step)**2)
    const goldenAngle=Math.PI*(3-Math.sqrt(5))
    for(let i=0;i<count;i++){
      const d=extent*Math.sqrt((i+rand())/count)
      const a=goldenAngle*i+3*(rand()-.5)*step/d
      grains.push({x:d*Math.cos(a),z:d*Math.sin(a),r:radius(),next:-1})
    }
    settle(grains,extent)
    const balls=new InstancedMesh(membrane(n),kit.material(2,[1,1,1]),grains.length)
    const m=new Matrix4(),turn=new Matrix4()
    grains.forEach((g,i)=>{
      // Independent ovality, orientation and lean, all contained within the
      // original contact radius. Lean shifts the pole sideways, never upwards.
      const angle=rand()*2*Math.PI,c=Math.cos(angle),s=Math.sin(angle)
      const long=g.r/diameter,short=long*(.77+.16*rand())
      const lean=long*(.04+.08*rand()),height=g.r*(.78+.14*rand())
      m.set(c*long,s*lean,s*short,g.x/diameter,
            0,height,0,level-height,
            -s*long,c*lean,c*short,g.z/diameter,
            0,0,0,1)
      // Rotate the asymmetric shoulders before squeezing the egg, so the
      // fullest side needn't coincide with either axis of the oval.
      balls.setMatrixAt(i,m.multiply(turn.makeRotationY(rand()*2*Math.PI)))
    })
    body.add(balls)
  }
  // Resolve contacts in the plane only, keeping a circular footprint.
  function settle(grains,radius){
    const cell=2.65*size
    const width=Math.ceil(2*radius/cell)+2
    // One linked list per cell keeps contact checks local. Iteration only
    // runs when a size is first shown, never on a scroll or drag.
    const grid=new Int32Array(width*width)
    for(let k=0;k<144;k++){
      let touching=false
      grid.fill(-1)
      for(let i=0;i<grains.length;i++){
        const g=grains[i]
        const id=(1+Math.floor((g.x+radius)/cell))+(1+Math.floor((g.z+radius)/cell))*width
        for(let row=id-width;row<=id+width;row+=width){
          for(let col=row-1;col<=row+1;col++){
            for(let j=grid[col];j>=0;j=grains[j].next){
              const b=grains[j]
              const dx=b.x-g.x,dz=b.z-g.z
              const d2=dx*dx+dz*dz
              const reach=(g.r+b.r)*1.012
              if(!d2 || d2>=reach*reach)continue
              if(d2<((g.r+b.r)*1.004)**2)touching=true
              const shift=.54*(reach/Math.sqrt(d2)-1)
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

  const segments=Math.max(10,Math.round((compact?12:16)/Math.sqrt(diameter)))
  // Allow for the widest grain between the layers and the flare at the rim.
  layer(1.394,.49,9)
  layer(1.422,.648,segments)
}
