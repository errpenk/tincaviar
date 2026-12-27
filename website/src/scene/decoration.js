import {BufferGeometry,DynamicDrawUsage,Float32BufferAttribute,PlaneGeometry} from 'three'
import {lidSeat} from './formats.js'
import {defaults} from '../workshop/options.js'

const sans='"DM Sans", sans-serif',serif='Cormorant, Georgia, serif'

function line(c,text,x,y,size,width,font=sans){
  if(!text)return
  c.textAlign='center'
  c.textBaseline='middle'
  c.font='600 '+size+'px '+font
  const fit=width/c.measureText(text).width
  if(fit<1)c.font='600 '+size*fit+'px '+font
  c.fillText(text,x,y,width)
}

// Work in a 1000-unit square so typography and keylines scale together.
function lidPrint(c,w,o,weight,above,brand){
  c.translate(w/2,w/2)
  c.scale(w/1000,w/1000)
  const circle=r=>{c.beginPath();c.arc(0,0,r,0,Math.PI*2)}
  if(o.method==='label'){
    circle(498)
    c.fillStyle=o.labelColor||defaults.labelColor
    c.fill()
    const sheen=c.createLinearGradient(-480,-240,480,240)
    sheen.addColorStop(0,'#ffffff0a')
    sheen.addColorStop(.33,'#ffffff19')
    sheen.addColorStop(.72,'#00000012')
    sheen.addColorStop(1,'#ffffff0e')
    c.fillStyle=sheen
    c.fill()
    c.strokeStyle=o.borderColor||defaults.borderColor
    for(const [r,t] of [[472,5],[456,2]]){
      circle(r);c.lineWidth=t;c.stroke()
    }
  }
  c.fillStyle=o.textColor||defaults.textColor
  if(o.caption){
    // Measure each letter rather than stepping around the rim at equal angles.
    c.save()
    c.font='600 49px '+sans
    c.textAlign='center'
    c.textBaseline='middle'
    const chars=Array.from(o.caption.normalize())
    const lengths=chars.map(ch=>c.measureText(ch).width+6)
    const width=lengths.reduce((sum,n)=>sum+n,0)
    const radius=Math.max(397,width/2.1)
    c.scale(397/radius,397/radius)
    c.rotate(-width/(2*radius))
    chars.forEach((ch,i)=>{
      const step=lengths[i]/(2*radius)
      c.rotate(step);c.fillText(ch,0,-radius);c.rotate(step)
    })
    c.restore()
  }
  line(c,brand,0,above?-238:0,above?85:133,above?570:754,serif)
  if(o.seal==='strip'){
    line(c,[o.variety,weight].filter(Boolean).join(' · '),0,219,57,570)
  }else{
    line(c,o.variety,0,222,64,620)
    line(c,weight,0,351,55,370,serif)
  }
}

// Bend the already oriented artwork around the wall. Its local Y coordinates
// compensate for the different height-to-diameter ratios across tin sizes.
function wrap(radius,aspect,width,height,x=0,y=0,angle=0){
  const cos=Math.cos(angle),sin=Math.sin(angle)
  const g=new PlaneGeometry(width,height,Math.ceil(width/.042),Math.max(1,Math.ceil(Math.abs(sin)*height/.042)))
  const pos=g.attributes.position
  for(let i=0;i<pos.count;i++){
    const u=pos.getX(i),v=pos.getY(i)
    const arc=(x+cos*u+sin*v)/radius
    pos.setXYZ(i,radius*Math.sin(arc),.32+(y+cos*v-sin*u)/aspect,radius*Math.cos(arc))
  }
  g.computeVertexNormals()
  return g
}

// Use the same rolled rim and skirt for the adhered and peeled paper.
function sealProfile(strip,wall,cap){
  return cap?
    [[strip?1.19:1.04,.251],[1.30,.251],[1.34,.274],[1.37,.277],[1.464,.277],
      [1.483,.271],[1.514,.25],[1.536,.235],[1.554,.212],[1.558,.187],
      [1.558,.067],[1.563,.035],[1.561,.018],[1.548,.003]]:
    [[1.548,lidSeat+.003],[1.503,.513],[1.491,.49],[wall+.004,.448],[wall+.004,.20]]
}
const steps=20
const transverse=(strip,v)=>strip?.92+(v-.5)*.264:(v-.5)*.40
const sealUV=(strip,r,x)=>strip?.5+x/2.86:Math.min(1,(r-1.04)/.316)
const sealLight=y=>.6+.4*Math.min(1,Math.max(0,(y-.18)/.067))
function sealGeometry(strip,wall,cap){
  const path=sealProfile(strip,wall,cap)
  const vertices=[],uvs=[],indices=[],colors=[]
  const rows=strip && cap?[...path.slice().reverse().map(([r,y])=>[-r,y]),...path]:path
  for(const [i,[r,y]] of rows.entries()){
    for(let j=0;j<=steps;j++){
      const v=j/steps,z=transverse(strip,v)
      const x=Math.sign(r)*Math.sqrt(r*r-z*z)
      vertices.push(x,y,z)
      // Only the flat area carries text. Keep its UVs straight all the way
      // across the chord, even where the side edges turn down at an angle.
      uvs.push(cap?sealUV(strip,r,x):.997,1-v)
      const shade=cap?sealLight(y):.65
      colors.push(shade,shade,shade)
      const k=i*(steps+1)+j
      if(i && j)indices.push(k-steps-2,k-1,k,k-steps-2,k,k-steps-1)
    }
  }
  const g=new BufferGeometry()
  g.setIndex(indices)
  g.setAttribute('position',new Float32BufferAttribute(vertices,3))
  g.setAttribute('color',new Float32BufferAttribute(colors,3))
  g.setAttribute('uv',new Float32BufferAttribute(uvs,2))
  return g
}

// Place a small one-colour repeat on the printable part of the strip or
// tab. As on the lid, a plain black or white matte can be removed for ink.
function sealMark(c,w,h,source,ink,strip,hasText){
  const maxWidth=w*(strip?(hasText?.15:.34):.72)
  const maxHeight=h*(strip?.6:hasText?.35:.64)
  const width=Math.min(maxWidth,maxHeight*source.width/source.height)
  const height=width*source.height/source.width
  const x=hasText && strip?w*.284:w/2,y=hasText && !strip?h*.292:h/2
  c.drawImage(source,x-width/2,y-height/2,width,height)
  if(source.matte){
    const bitmap=c.getImageData(0,0,w,h),p=bitmap.data
    for(let i=0;i<p.length;i+=4){
      const light=(.2126*p[i]+.7152*p[i+1]+.0722*p[i+2])/255
      p[i+3]*=Math.min(1,Math.max(0,source.matte>0?(.975-light)/.255:(light-.08)/.30))
    }
    c.putImageData(bitmap,0,0)
  }
  c.globalCompositeOperation='source-in'
  c.fillStyle=ink
  c.fillRect(0,0,w,h)
  c.globalCompositeOperation='destination-over'
}

function ease(start,end,t){
  const f=Math.min(1,Math.max(0,(t-start)/(end-start)))
  return f*f*(3-2*f)
}

// Trace the paper from the middle outwards. A strip has two joined halves,
// a pair of tabs has two separate starts. Keep segment lengths in actual
// model units, including the vertical scale of the selected tin.
function ribbon(strip,wall,aspect,side){
  const cap=sealProfile(strip,wall,true),skirt=sealProfile(strip,wall,false)
  const profile=cap.map(([r,y])=>[r,lidSeat+y,sealLight(y)])
  if(strip)profile.unshift([0,profile[0][1],1])
  for(const [r,y] of skirt.slice(1))profile.push([r,y,.65])
  const half=[],z0=transverse(strip,.5)
  const chord=(r,z)=>r?Math.sqrt(r*r-z*z):0
  let length=0
  for(const [i,[r,y,light]] of profile.entries()){
    const [previous,height,shade]=profile[i-1]||profile[0]
    const dx=chord(r,z0)-chord(previous,z0),dy=(y-height)*aspect
    const span=Math.hypot(dx,dy),count=Math.max(1,Math.ceil(span/.055))
    for(let n=1;n<=count;n++){
      const f=n/count
      length+=span/count
      half.push({length,step:span/count,angle:Math.atan2(dy,dx),light:shade+(light-shade)*f,
        x:z=>chord(previous,z)*(1-f)+chord(r,z)*f,r:previous+(r-previous)*f})
    }
  }
  const count=(strip?2*half.length-1:half.length)*(steps+1)
  const rows=[],offsets=new Float32Array(count),uvs=new Float32Array(count*2),indices=[]
  for(const sign of strip?[-1,1]:[side]){
    for(const [i,point] of half.entries()){
      const {step,angle,light,r}=point
      // Share the centre seam and keep the strip indexed from tip to tip.
      const start=(strip?half.length-1+i*sign:i)*(steps+1)
      const fraction=point.length/length
      rows.push({step,angle,light,sign,start,first:!i,
        peel:.18*(1-fraction),curl:.78*ease(.72,1,fraction)})
      if(strip && sign>0 && !i)continue
      for(let j=0;j<=steps;j++){
        const k=start+j,v=j/steps,x=point.x(transverse(strip,v))
        offsets[k]=x-point.x(z0)
        const u=sealUV(strip,r,sign*x)
        uvs[2*k]=!strip && sign<0?1-u:u
        uvs[2*k+1]=1-v
        if(start && j)indices.push(k-steps-2,k-1,k,k-steps-2,k,k-steps-1)
      }
    }
  }
  const geometry=new BufferGeometry()
  const positions=new Float32BufferAttribute(count*3,3).setUsage(DynamicDrawUsage)
  const colors=new Float32BufferAttribute(count*3,3).setUsage(DynamicDrawUsage)
  geometry.setIndex(indices)
  geometry.setAttribute('position',positions)
  geometry.setAttribute('color',colors)
  geometry.setAttribute('uv',new Float32BufferAttribute(uvs,2))
  const width=strip?.264:.40
  const crossY=new Float32Array(steps+1),crossZ=new Float32Array(steps+1)
  function bend(t,gap){
    const flat=ease(.17,.34,t),curl=ease(.21,.56,t)
    const roll=.81*curl
    // The front edge rests on the table. The other edge rolls up gently,
    // so the width of the paper stays the same even on the curled part.
    for(let j=0;j<=steps;j++){
      const v=1-j/steps
      crossY[j]=roll?width*(1-Math.cos(roll*v))/roll:0
      crossZ[j]=width*(.5-(roll?Math.sin(roll*v)/roll:v))
    }
    let x,y
    for(const row of rows){
      if(row.first){x=gap;y=0}
      const turn=row.angle*(1-ease(row.peel,row.peel+.17,t))+row.curl*curl
      x+=row.step*Math.cos(turn)
      y+=row.step*Math.sin(turn)
      const light=row.light+(1-row.curl*.33-row.light)*flat
      for(let j=0;j<=steps;j++){
        const k=row.start+j
        positions.setXYZ(k,row.sign*(x+offsets[k]*(1-flat)),y+crossY[j],crossZ[j])
        colors.setXYZ(k,light,light,light)
      }
    }
    positions.needsUpdate=colors.needsUpdate=true
  }
  return {geometry,bend,length}
}

export function decoration(kit,view,design,pack){
  const shell=kit.group(pack.body)
  const loose=kit.group(pack.body)
  const shadows=[]
  let motion=0
  loose.visible=false
  const layers=new Map()
  let sealSource,revision=0
  function remove(name,keep){
    const layer=layers.get(name)
    if(!layer)return
    for(const obj of [...layer.meshes,...(layer.detached||[])]){
      obj.removeFromParent()
      obj.geometry.dispose()
    }
    // The logo reuses the studio's foil shader, owned by branding().
    if(layer.paint && layer.paint!==keep){
      layer.paint.map?.dispose()
      layer.paint.dispose()
    }
    layers.delete(name)
  }
  // Moving the logo must not redraw the label or allocate new seal textures.
  function layer(name,values,make){
    if(!values)return remove(name)
    const key=JSON.stringify(values)
    const previous=layers.get(name)
    if(previous?.key===key)return
    // Repaint in place while typing instead of allocating a fresh canvas
    // and GPU texture for every keystroke.
    const next=make((draw,w,h)=>{
      const paint=previous?.paint,canvas=paint?.map?.image
      if(canvas?.width!==w || canvas.height!==h)return kit.texture(draw,w,h)
      const c=canvas.getContext('2d')
      c.resetTransform()
      c.clearRect(0,0,w,h)
      draw(c,w,h)
      paint.map.needsUpdate=true
      return paint
    })
    remove(name,next.paint)
    layers.set(name,{key,...next})
  }
  function apply(showSample=true){
    const o=design.options||defaults
    const aspect=shell.scale.y=pack.lid.scale.y
    const radius=design.material==='Aluminium'?1.487:1.461
    const weight=o.showWeight?design.size:''
    const above=!!view.artwork && o.location!=='body'
    const strip=o.seal==='strip'
    const brand=!view.artwork && o.location==='body'?'':o.brand
    const printed=o.method==='label'||brand||o.variety||o.caption||weight
    layer('lid',printed && [o.method,o.labelColor,o.borderColor,o.textColor,brand,o.variety,o.caption,weight,above,strip],texture=>{
      const paint=texture((c,w)=>lidPrint(c,w,o,weight,above,brand),1536,1536)
      const disk=kit.mesh(pack.print,new PlaneGeometry(2.67,2.67),paint,0,.246,0)
      disk.rotation.x=-Math.PI/2
      disk.renderOrder=-1
      return {meshes:[disk],paint}
    })
    const onBody=o.location==='body'||o.location==='both'
    // On the narrow wall, use a legible single-line wordmark until a file
    // is supplied. The actual upload retains its aspect ratio and ink.
    const name=onBody && !view.artwork && (o.brand.trim() || showSample && 'TinCaviar')
    const bodyText=[name,o.bodyText].filter(Boolean).join(' · ')
    const logo=onBody && !!view.artwork
    const span=strip?2.16:3.18,height=.275*aspect
    const logoSpace=logo && bodyText?Math.min(span*.4,height*4):0
    const textWidth=span-logoSpace
    layer('text',bodyText && [bodyText,o.bodyColor,textWidth,logoSpace,radius,aspect],texture=>{
      const paint=texture((c,w,h)=>{
        c.fillStyle=o.bodyColor||defaults.bodyColor
        line(c,bodyText,w/2,h/2,h*.85,w*.96,name && !o.bodyText?serif:sans)
      },1536,Math.round(1536*height/textWidth))
      return {meshes:[kit.mesh(shell,wrap(radius,aspect,textWidth,height,logoSpace/2),paint)],paint}
    })
    const ratio=view.artwork?view.artwork.height/view.artwork.width:341/900
    const {scale=86,rotation=0,x=0,y=0}=design
    layer('logo',logo && [ratio,radius,aspect,span,logoSpace,scale,rotation,x,y,!!view.artwork,o.bodyColor],()=>{
      const angle=Math.PI*rotation/180
      const cos=Math.abs(Math.cos(angle)),sin=Math.abs(Math.sin(angle))
      const width=logoSpace||span
      const w=Math.min(width/(cos+ratio*sin),height/(sin+ratio*cos))*Math.min(1,scale/100)
      const dx=x*(width-w*(cos+ratio*sin))/2-(span-width)/2
      const dy=-y*(height-w*(sin+ratio*cos))/2
      return {meshes:[kit.mesh(shell,wrap(radius,aspect,w,w*ratio,dx,dy,angle),kit.foil)]}
    })
    const image=o.sealLogo && view.artwork
    if(image!==sealSource){sealSource=image;revision++}
    layer('seal',(strip||o.seal==='tabs') && [strip,o.sealColor,o.sealText,radius,aspect,revision],texture=>{
      const paint=texture((c,w,h)=>{
        const color=o.sealColor||defaults.sealColor
        const [r,g,b]=color.slice(1).match(/../g).map(n=>parseInt(n,16))
        const ink=.299*r+.587*g+.114*b>150?'#1e1b14':'#fff4d8'
        if(image)sealMark(c,w,h,image,ink,strip,!!o.sealText)
        c.fillStyle=color
        c.fillRect(0,0,w,h)
        c.globalCompositeOperation='source-over'
        c.fillStyle=ink
        c.globalAlpha=.72
        for(const y of [.084,.9])c.fillRect(0,h*y,w,h*.016)
        c.globalAlpha=1
        const lines=strip?[o.sealText]:(o.sealText||'').trim().split(/\s+/)
        const step=h*Math.min(strip?.55:.32,(image&&!strip?.34:.71)/lines.length)
        const x=image&&strip?.568:.5,y=image&&!strip?.674:.5
        const width=w*(strip?(image?.38:.54):.92)
        lines.forEach((s,i)=>line(c,s,x*w,y*h+step*(i-(lines.length-1)/2),step,width))
      },strip?1536:316,strip?142:400)
      paint.transparent=false
      paint.depthWrite=true
      paint.vertexColors=true
      const meshes=[]
      for(const cap of [true,false]){
        const geometry=sealGeometry(strip,radius,cap)
        const parent=cap?pack.lid:shell
        meshes.push(kit.mesh(parent,geometry,paint))
        if(!strip || !cap){
          const other=geometry.clone().scale(-1,1,1)
          if(cap){
            const uv=other.attributes.uv
            for(let i=0;i<uv.count;i++)uv.setX(i,1-uv.getX(i))
          }
          meshes.push(kit.mesh(parent,other,paint))
        }
      }
      const sheets=(strip?[0]:[-1,1]).map(side=>ribbon(strip,radius,aspect,side))
      const detached=sheets.map(({geometry},i)=>{
        const sheet=kit.mesh(loose,geometry,paint)
        // The entire ribbon is in the view fit, even while its bounds change.
        sheet.frustumCulled=false
        shadows[i]??=kit.shadow(loose,1,1,0,.002,0,.4)
        return sheet
      })
      for(const [i,shade] of shadows.entries()){
        shade.visible=i<sheets.length
        if(!shade.visible)continue
        const length=sheets[i].length
        shade.scale.set((strip?2:1)*length*1.14,strip?.52:.74,1)
        shade.position.x=strip?0:(i?1:-1)*(.11+length/2)
      }
      return {meshes,detached,sheets,strip,paint}
    })
    openSeal(motion)
  }
  // Peel from the tips, clear the rim, then lower the paper onto the table.
  // Use one reversible timeline for the seal and lid, including mid-turns.
  function openSeal(rise){
    motion=rise
    const seal=layers.get('seal')
    if(!seal){loose.visible=false;return rise}
    const t=Math.min(.78,rise)
    if(t!==seal.time){
      seal.time=t
      loose.visible=t>0
      for(const mesh of seal.meshes)mesh.visible=!loose.visible
      if(loose.visible){
        const {strip}=seal
        const forward=ease(.19,.44,t),right=ease(.28,.72,t),settle=ease(.41,.78,t)
        const y=((lidSeat+.251)*shell.scale.y+.26*ease(.11,.29,t))*(1-settle)+.005*settle
        const z=strip?.92:0
        loose.position.set(2.31*right,y,z+(1.87-z)*forward-.38*right)
        loose.rotation.y=.30*right
        const gap=strip?0:1.04-.93*ease(.22,.57,t)
        for(const sheet of seal.sheets)sheet.bend(t,gap)
        for(const shade of shadows){
          shade.position.y=.002-y
          if(shade.material)shade.material.opacity=.08*forward+.36*settle**2
        }
      }
    }
    const lift=Math.max(0,(rise-.44)/.56)
    return lift*lift*(2-lift)
  }
  // Support function for the loose paper and its upturned ends. The camera
  // includes these points in the same frustum fit as the lid and body.
  function sealExtent(u,v,w){
    if(!loose.visible)return -Infinity
    const {x,y,z}=loose.position
    const cos=Math.cos(loose.rotation.y),sin=Math.sin(loose.rotation.y)
    const a=cos*u-sin*w,b=sin*u+cos*w
    let extent=-Infinity
    for(const {geometry} of layers.get('seal').sheets){
      const p=geometry.attributes.position.array
      for(let i=0;i<p.length;i+=3)extent=Math.max(extent,p[i]*a+p[i+1]*v+p[i+2]*b)
    }
    return x*u+y*v+z*w+extent
  }
  function dispose(){
    for(const name of layers.keys())remove(name)
    shell.removeFromParent()
    loose.removeFromParent()
    for(const shade of shadows){
      shade.material?.map?.dispose()
      shade.material?.dispose()
    }
  }
  return {apply,openSeal,sealExtent,dispose}
}
