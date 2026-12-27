import {fitBuffer} from './display.js'
import {branding} from './branding.js'
import {proportions,lidSeat} from './formats.js'
import {LatheGeometry, PerspectiveCamera, Scene, ShaderMaterial, Vector3} from 'three'
import {rotationHint} from './gesture.js'
import {studio} from './studio.js'
import {tin} from './tin.js'

// A generic sample, set on the same 900 by 341 grid as the approved artwork.
// The frame, rule and baselines coincide when the divider passes over them.
function samplePrint(kit){
  const plate=document.createElement('canvas')
  plate.width=900
  plate.height=341
  const ink=plate.getContext('2d')
  ink.lineWidth=4.5
  ink.strokeRect(2.25,2.25,895.5,336.5)
  ink.fillRect(112,223,676,5)
  function line(text,baseline,width,height){
    ink.font='160px "Times New Roman",serif'
    const metrics=ink.measureText(text)
    const cap=ink.measureText('H').actualBoundingBoxAscent||106
    ink.save()
    ink.translate((900-width)/2,baseline)
    ink.scale(width/metrics.width,height/cap)
    ink.fillText(text,0,0)
    ink.restore()
  }
  line('Fine Caviar',194,682,114)
  line('Classic Tins · Fine Selection',280,555,32)
  // Diffuse just the ink mask. Drawing its shadow from outside the canvas
  // avoids relying on Canvas filter support and keeps the finish in focus.
  return kit.texture((ctx,w)=>{
    ctx.shadowColor='#fff'
    ctx.shadowOffsetX=w
    ctx.shadowBlur=5
    ctx.drawImage(plate,-w,0)
    ctx.shadowColor='transparent'
    ctx.globalAlpha=.12
    ctx.drawImage(plate,0,0)
  },plate.width,plate.height).map
}

// The comparison sample has a slightly uneven draw. Subdivide only its long
// cylindrical section. The bottom and the lid still register across the wipe.
function drawnWall(mesh){
  const {points}=mesh.geometry.parameters
  const profile=[]
  points.forEach((point,i)=>{
    const next=points[i+1]
    profile.push(point)
    if(next && next.y-point.y>.1){
      for(let j=1;j<16;j++)profile.push(point.clone().lerp(next,j/16))
    }
  })
  const segments=352
  const geo=new LatheGeometry(profile,segments)
  const {position,normal}=geo.attributes
  const {sin,cos,PI}=Math
  for(let i=0;i<=segments;i++){
    const a=2*PI*i/segments
    for(let j=0;j<profile.length;j++){
      const {x:r,y}=profile[j]
      if(y<=.09 || y>=.55)continue
      const t=(y-.09)/.46
      const u=a+.027*sin(7*a+4*t)+.012*sin(14*a-5*t)
      const dr=sin(PI*t)**2*(
        .012*sin(9*u+3*t)+.007*cos(17*u-3*t)+.0045*sin(31*u+2*t)
        +.0019*sin(57*u-1.6*t)+.0021*cos(32*t+3*sin(7*a)))
      position.setXYZ(i*profile.length+j,(r+dr)*sin(a),y,(r+dr)*cos(a))
    }
  }
  geo.computeVertexNormals()
  // LatheGeometry duplicates the first meridian for UVs. Rejoin its normals
  // so the lights do not pop when the seam passes the magnifier.
  const a=new Vector3(),b=new Vector3()
  for(let j=0;j<profile.length;j++){
    const k=j+segments*profile.length
    a.fromBufferAttribute(normal,j).add(b.fromBufferAttribute(normal,k)).normalize()
    normal.setXYZ(j,a.x,a.y,a.z)
    normal.setXYZ(k,a.x,a.y,a.z)
  }
  mesh.geometry.dispose()
  mesh.geometry=geo
  // Keep the studio's lights and metal response. Rough striations follow the
  // local circumference, with fine grooves filtered by the screen footprint.
  mesh.material.fragmentShader=`
    #define main studioFinish
    ${mesh.material.fragmentShader}
    #undef main
    void main(){
      studioFinish();
      float t=P.y;
      float wear=smoothstep(.05,.16,t)*(1.-smoothstep(.475,.55,t));
      float h=t+.005*coating(P.xz*4.5)+.0017*coating(P.xz*17.);
      float width=fwidth(h);
      float coarse=coating(vec2(h*44.,P.x*1.6+P.z*1.4));
      float cut=coating(vec2(h*105.,P.x*5.-P.z*2.));
      float fine=coating(vec2(h*246.,P.x*9.+P.z*6.));
      float lines=.32*coarse+.49*cut*(1.-smoothstep(.005,.015,width))
        +.55*fine*(1.-smoothstep(.002,.006,width));
      float fleck=.14*coating((P.xy+P.zz*vec2(.61,.78))*528.)
        *(1.-smoothstep(.003,.011,width));
      vec3 satin=mix(gl_FragColor.rgb,tint*.55,.18);
      gl_FragColor.rgb=mix(gl_FragColor.rgb,satin*(.93+lines+fleck),wear);
    }`
}

// One uninterrupted stone worktop, with matching reflections across the cut.
function surface(){
  return new ShaderMaterial({
    vertexShader:`
      varying vec2 coord;
      void main(){
        coord=position.xy*26.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec2 coord;
      float hash(vec2 p){
        vec3 t=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
        t+=dot(t,t.yzx+33.33);
        return fract((t.x+t.y)*t.z);
      }
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);
      }
      float ridge(float x,float k){return exp(-abs(x)*k);}
      void main(){
        vec2 q=coord, p=mat2(.866,.5,-.5,.866)*q;
        float grit=hash(floor(coord*187.))-.5;
        float dust=noise(p*78.)-.5;
        float a=noise(p*2.7),b=noise(p*6.);
        float stone=.53*noise(p*.85)+.21*a+.14*b+.08*noise(p*15.)+.04*noise(p*45.);
        float wash=clamp(.65+.2*q.y-.19*q.x,0.,1.);
        vec3 col;
          float wave=stone-.55+.24*sin(2.6*p.y+.45*p.x);
          float seamline=sin(p.x*3.1-p.y*.6+stone*2.35+dust*.054);
          float seam=.43*ridge(wave,86.)+.3*ridge(wave-.036,130.);
          float glint=pow(stone,6.)+seam*(.12+.87*b*b);
          col=vec3(.084,.082,.08)*(.25+.61*stone+.18*grit+.26*dust);
          col+=vec3(.19,.178,.168)*stone*(.36+.7*wash);
          col+=glint*vec3(.78,.575,.34)*.53+vec3(.61,.49,.314)*ridge(seamline,46.)*smoothstep(.35,.76,stone);
          col+=vec3(.255,.19,.102)*ridge(p.x-1.6,1.9)*smoothstep(.42,2.4,q.y);
          col+=vec3(.12,.111,.098)*smoothstep(1.45,3.,q.y);
        col*=1.-.54*(1.-smoothstep(1.25,2.4,length((q+vec2(-.41,.22))*vec2(.92,.91))));
        col*=.21+.79*smoothstep(1.44,1.63,length(q));
        float inFront=smoothstep(1.20,1.72,-q.y);
        float glints=.13+.87*ridge(abs(q.x+.08)-.57,6.)+.8*ridge(abs(q.x)-1.12,8.);
        col+=vec3(.48,.285,.119)*inFront*glints*ridge(q.y+1.53+grit*.04,3.55);
        col+=vec3(.046,.032,.019)*smoothstep(1.46,1.63,length(q))*ridge(length(q)-1.58,5.1);
        gl_FragColor=vec4(col,1.);
      }`
  })
}
export function createPair(logo){
  const camera=new PerspectiveCamera(20,4/3,.1,80)
  const d=8.32,elev=.486
  camera.position.set(0,.39+d*Math.sin(elev),Math.cos(elev)*d)
  camera.lookAt(0,.39,0)
  const pair=[]
  for(const basic of [true,false]){
    const scene=new Scene()
    const kit=studio(logo)
    const p=tin(kit,false,'gold')
    kit.foil.uniforms.tint.value.set(1.,.809,.475)
    if(basic){
      kit.foil.uniforms.stamp.value=samplePrint(kit)
      p.lacquer.uniforms.part.value=1
    }
    const {aspect}=proportions()
    p.resize(1,aspect)
    p.lid.position.y=lidSeat*aspect
    scene.add(p.body)
    p.body.rotation.y=-.07
    p.body.traverse(o=>{
      if(o.material?.map && o.renderOrder<0)o.material.opacity*=.45
      const u=o.material?.uniforms
      if(basic && u?.kind?.value===1 && u.part.value===1)drawnWall(o)
    })
    kit.plane(scene,surface(),26,26,0,-.02,0,-Math.PI/2)
    const brand=branding(kit)
    brand.add(p.print,true)
    pair.push({scene,body:p.body,brand})
  }
  return {camera,pair}
}

export function comparison(root,renderer,logo,reduced){
  const {pair,camera}=createPair(logo)
  const canvas=renderer.domElement
  const wipe=root.querySelector('.wipe')
  const slider=wipe.querySelector('input')
  const controls=root.querySelector('.compare-turn')
  const spin=controls.querySelector('.spin')
  const reset=root.querySelector('.face-front')
  const lens=root.querySelector('.loupe')
  const detail=lens.getContext('2d')
  const tau=Math.PI*2
  let angle=0,aim=0,active=false,tick=0,flight=null,drag=null
  const refreshPrint=()=>{
    for(const {brand} of pair)brand.apply()
    queue()
  }
  window.addEventListener('tc-print',refreshPrint)
  refreshPrint()
  renderer.setScissorTest(true)

  function draw(w,h,x){
    renderer.setViewport(0,0,w,h)
    pair.forEach(({body,scene},i)=>{
      if(i?x>=w:x<=0)return
      const cut=Math.min(w,Math.max(0,x))
      body.rotation.y=angle-.07
      renderer.setScissor(i?cut:0,0,i?w-cut:cut,h)
      renderer.render(scene,camera)
    })
  }
  function paint(now){
    tick=0
    if(!active)return
    if(flight){
      const t=Math.min(1,Math.max(0,(now-flight.start)/flight.duration))
      angle=flight.from+t*tau-Math.sin(t*tau)
      if(t<1)queue()
      else {angle=flight.from;stop()}
    }else{
      const delta=aim-angle
      if(reduced.matches||Math.abs(delta)<.001)angle=aim
      else {angle+=delta*.18;queue()}
    }
    const w=canvas.width,h=canvas.height
    if(!lens.hidden && lens.region){
      // Off-axis detail pass at the lens's native resolution. Reuse this
      // context, then restore the main view before the browser composites it.
      const {u,v,span,cut}=lens.region
      const size=lens.width
      camera.setViewOffset(4,3,u*4,v*3,span*4,span*4)
      draw(size,size,cut)
      detail.drawImage(canvas,0,h-size,size,size,0,0,size,size)
      detail.fillStyle='#fffe'
      detail.fillRect(cut,0,1.5,size)
      camera.clearViewOffset()
    }
    draw(w,h,Math.round(w*slider.valueAsNumber/100))
    const hideReset=!!flight||Math.abs(Math.sin(angle*.5))<.001
    if(reset.hidden!==hideReset)reset.hidden=hideReset
    if(!canvas.requestDetail){
      root.classList.add('rendered')
      canvas.requestDetail=()=>{if(!tick&&active)paint(performance.now())}
    }
  }
  function queue(){if(!tick&&active)tick=requestAnimationFrame(paint)}
  function resize(){
    const w=canvas.clientWidth
    if(!w)return
    fitBuffer(renderer,w,w*.75,1.45,1520*1140)
    queue()
  }
  function stop(target=angle){
    flight=null
    aim=target
    root.classList.remove('turning')
    spin.title='Ruota di 360°'
    spin.setAttribute('aria-label','Ruota entrambe le lattine di 360°')
  }
  function interrupt(){
    if(flight)stop()
    queue()
  }
  rotationHint(wipe,root,slider)
  new ResizeObserver(resize).observe(canvas)
  new IntersectionObserver(([entry])=>{
    active=entry.isIntersecting
    if(active)resize()
    else if(flight)stop(0)
  }).observe(root)
  controls.addEventListener('click',event=>{
    const button=event.target.closest('button')
    if(!button)return
    if(button!==spin){
      if(flight)stop()
      aim+=Number(button.dataset.turn)*Math.PI/6
    }else if(flight)stop()
    else {
      const from=angle%tau
      stop()
      flight={start:performance.now(),duration:3800,from}
      root.classList.add('turning')
      spin.title='Sospendi la rotazione'
      spin.setAttribute('aria-label','Sospendi la rotazione')
    }
    queue()
  })
  reset.addEventListener('click',()=>{
    angle=Math.atan2(Math.sin(angle),Math.cos(angle))
    stop(0)
    spin.focus({preventScroll:true})
    queue()
  })
  slider.addEventListener('input',interrupt)
  // The range input retains native pointer and keyboard handling at the cut.
  // Drags elsewhere rotate both tins in lockstep, except in magnifier mode.
  wipe.addEventListener('pointerdown',e=>{
    if(!e.isPrimary || e.button!==0 || !canvas.requestDetail)return
    interrupt()
    if(e.target.closest('input,button') || wipe.classList.contains('zoom-mode'))return
    wipe.setPointerCapture(e.pointerId)
    wipe.classList.add('rotating')
    drag={id:e.pointerId,x:e.clientX,from:angle}
  })
  wipe.addEventListener('pointermove',e=>{
    if(drag?.id!==e.pointerId)return
    angle=aim=drag.from+(e.clientX-drag.x)*tau/wipe.clientWidth
    queue()
  })
  wipe.addEventListener('lostpointercapture',e=>{
    if(drag?.id!==e.pointerId)return
    drag=null
    wipe.classList.remove('rotating')
  })
  reduced.addEventListener('change',()=>{stop(0);queue()})
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault()
    root.classList.remove('rendered')
    reset.hidden=true
    canvas.requestDetail=null
    active=false
    stop(0)
  })
  canvas.addEventListener('webglcontextrestored',()=>{active=true;resize()})
  stop()
}
