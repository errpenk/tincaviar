import {
  DepthTexture, LatheGeometry, LinearMipmapLinearFilter, PerspectiveCamera, Scene,
  ShaderMaterial, Vector2, Vector3, WebGLRenderTarget
} from 'three'
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js'
import {branding} from './branding.js'
import {constrained,fitBuffer} from './display.js'
import {lidSeat,proportions} from './formats.js'
import {studio} from './studio.js'
import {tin} from './tin.js'

// Keep the grain on the sheet as the strip light moves. Positions are local
// to the part, reflection vectors are in camera space.
const vertex=`
varying vec3 P,N,V;
varying vec2 tex;
void main(){
  vec4 mv=modelViewMatrix*vec4(position,1.);
  P=position;
  N=normalMatrix*normal;
  V=-mv.xyz;
  tex=uv;
  gl_Position=projectionMatrix*mv;
}`

const fragment=`
varying vec3 P,N,V;
varying vec2 tex;
uniform sampler2D stamp;
uniform float kind,part;
uniform vec2 lamp,frame;
float beam(float d,float w){return exp(-d*d/(w*w));}
float hash(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z)-.5;
}
float grain(vec2 p){
  vec2 i=floor(p),u=fract(p);
  u=u*u*(3.-2.*u);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
}
// A warm base, champagne midtones and the white reflection of the diffuser.
vec3 gold(float f){
  vec3 c=mix(vec3(.092,.048,.019),vec3(.86,.64,.331),clamp(f,0.,1.));
  return mix(c,vec3(1.,.992,.921),smoothstep(.77,1.73,f));
}
void main(){
  vec3 n=normalize(N),v=normalize(V);
  vec3 r=reflect(-v,n);
  vec2 uv=gl_FragCoord.xy/frame-.5;
  float x=uv.x+.24*uv.y;
  float travel=lamp.x-.5;
  float light=beam(x-travel,.158)*beam(uv.y-lamp.y+.5,.59);
  float tooth=hash(floor((P.xy+P.zz*vec2(.55,.88))*1160.));
  vec3 col;
  float alpha=1.;
  if(kind==6.){
    float d=length(P.xz);
    float aa=max(.0004,fwidth(d));
    float line=1.-smoothstep(-.5*aa,.5*aa,min(abs(d-1.315)-.0065,abs(d-1.276)-.0037));
    float grainy=grain(P.xz*356.)+.48*grain(P.xz*926.);
    float reflection=.102*beam(x+.47,.37)+.067*beam(x-.41,.27)+.148*light;
    col=vec3(.044,.041,.045)+vec3(.93,.934,1.)*reflection;
    col+=(.046*grainy+.027*tooth)*(.5+2.*reflection);
    col*=1.-.55*smoothstep(1.335,1.374,d);
    col=mix(col,gold(.91+.72*light+.44*beam(x+.35,.095)+.11*tooth),line);
  }else if(kind>=4.){
    vec4 print=texture2D(stamp,tex);
    alpha=print.a;
    if(kind!=7. && part!=0.){
      float luminance=dot(print.rgb,vec3(.2126,.7152,.0722));
      alpha*=part>0. ? 1.-smoothstep(.72,.975,luminance) : smoothstep(.08,.38,luminance);
    }
    float edge=clamp(dFdy(alpha)-.6*dFdx(alpha),-1.,1.);
    float foil=.8+.42*beam(x+.4,.17)+.29*beam(x-.34,.24)+.84*light;
    foil+=.22*grain(tex*vec2(512.,220.))+.14*tooth-.58*edge;
    col=kind==4.?gold(foil):(kind==7.?print.rgb:vec3(1.))*(.92+.105*light);
  }else{
    // Follow the circumference, including the slight curve visible at the
    // top and bottom of the brushed section. Filter sub-pixel machining marks.
    float arc=atan(P.x,P.z);
    float pix=fwidth(P.y);
    float wall=part==1.?smoothstep(.131,.181,P.y)*(1.-smoothstep(.44,.505,P.y)):0.;
    vec2 p=vec2(arc,P.y);
    float striae=.113*grain(p*vec2(8.,278.))+.25*grain(p*vec2(15.,684.))*(1.-smoothstep(.001,.003,pix))
      +.25*grain(p*vec2(34.,1220.))*(1.-smoothstep(.0006,.0015,pix));
    float brush=striae*(.14+.86*wall)+tooth*(.035+.053*wall);
    // Large luminous panels and narrow flags reflected by the rolled lip.
    float h=r.y+.14*r.x;
    float bands=.94*beam(h-.77,.28)+.67*beam(h+.62,.17)+.54*beam(h-.12,.13)
      +.56*beam(h-.98,.072)+.49*beam(h+.955,.068);
    float az=r.x+.25*r.y;
    float studio=.18+bands+.48*beam(az+.63,.24)-.33*beam(az-.17,.13)
      +.46*beam(az-.63,.078)+.31*beam(az+.14,.26);
    float satin=.48+.60*beam(x+.39,.218)+.27*beam(x-.39,.12)-.17*beam(x+.02,.23);
    float spot=beam(az-1.2*travel,.34)*(.75+.25*lamp.y);
    float surface=mix(studio+.56*spot,satin+.74*light+.39*spot,wall);
    if(part==1.)surface*=.54+.46*smoothstep(.03,.25,P.y)-.34*smoothstep(.4,.55,P.y);
    col=gold(surface+brush);
    col*=1.+brush*.4;
  }
  gl_FragColor=vec4(col,alpha);
}`

// Use the focus distance of each lens to soften foreground and background.
// The material and its lighting are resolved before taking the depth sample.
function lens(target,camera){
  return new FullScreenQuad(new ShaderMaterial({
    uniforms:{film:{value:target.texture},depth:{value:target.depthTexture},
      near:{value:camera.near},far:{value:camera.far},focus:{value:0},aperture:{value:0}},
    vertexShader:`
      varying vec2 coord;
      void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`
      varying vec2 coord;
      uniform sampler2D film,depth;
      uniform float near,far,focus,aperture;
      void main(){
        float z=texture2D(depth,coord).x;
        float distance=near*far/(far-z*(far-near));
        float blur=abs(1.-focus/distance)*aperture;
        float lod=log2(clamp(blur,1.,10.));
        vec3 col=textureLod(film,coord,lod).rgb;
        col*=1.-.42*dot(coord-.5,coord-.5);
        gl_FragColor=vec4(col,1.);
      }`
  }))
}

export function craft(root,renderer,logo,reduced){
  const scene=new Scene(),camera=new PerspectiveCamera(20,1.2,.1,12)
  const kit=studio(logo),pack=tin(kit,false)
  const {aspect}=proportions()
  pack.resize(1,aspect)
  pack.lid.position.y=lidSeat*aspect
  pack.glow.visible=pack.shade.visible=false
  scene.add(pack.body)
  const brand=branding(kit)
  brand.add(pack.print,true)
  const frame={value:new Vector2()},lamp={value:new Vector2()}
  pack.body.traverse(o=>{
    if(!o.isMesh || !o.material.uniforms)return
    if(o.geometry.type==='LatheGeometry'){
      const old=o.geometry
      o.geometry=new LatheGeometry(old.parameters.points,512)
      old.dispose()
    }
    Object.assign(o.material.uniforms,{frame,lamp})
    o.material.vertexShader=vertex
    o.material.fragmentShader=fragment
  })
  const touch=matchMedia('(hover: none), (pointer: coarse)')
  const film=new WebGLRenderTarget(1,1,{
    depthTexture:new DepthTexture(1,1),generateMipmaps:true,minFilter:LinearMipmapLinearFilter,
    samples:touch.matches||constrained?0:2
  })
  const focus=lens(film,camera)
  const controls=focus.material.uniforms
  const buffer=renderer.domElement,gl=renderer.getContext()
  renderer.setClearColor(0x161414,1)
  renderer.debug.onShaderError=()=>{throw Error('Macro shader unavailable')}
  // Target, elevation, roll, working distance, field width and defocus.
  const shots=[
    [-.036,(lidSeat+.248)*aspect,0, .87,-.22,3.54,1.74,14],
    [.76,(lidSeat+.24)*aspect,1.08, .75,.17,2.77,1.19,24],
    [0,.328*aspect,1.457, .17,-.265,2.38,.71,86]
  ]
  const mark=pack.print.children.find(m=>m.material===kit.foil)
  const aim=new Vector3(),corner=new Vector3()
  function compose(index){
    const [x,y,z,el,roll,d,span,blur]=shots[index]
    const custom=index===0 && window.TinPrint?.selected
    if(custom)mark.getWorldPosition(aim)
    else aim.set(x,y,z)
    camera.position.set(0,Math.sin(el)*d,Math.cos(el)*d).add(aim)
    camera.lookAt(aim)
    camera.rotateZ(roll)
    let width=span
    if(custom){
      // Frame the actual transfer, including off-centre and rotated logos.
      camera.updateMatrixWorld()
      for(const u of [-.5,.5])for(const v of [-.5,.5]){
        corner.set(u,v,0).applyMatrix4(mark.matrixWorld).applyMatrix4(camera.matrixWorldInverse)
        const extent=Math.max(Math.abs(corner.x),Math.abs(corner.y)*camera.aspect)
        width=Math.max(width,2.18*extent*d/-corner.z)
      }
    }
    camera.fov=360/Math.PI*Math.atan(width/(camera.aspect*2*d))
    camera.updateProjectionMatrix()
    kit.foil.visible=index===0
    controls.focus.value=d
    controls.aperture.value=blur*film.width/800
  }
  function expose({index,ctx,point}){
    const {canvas}=ctx
    const {width:w,height:h}=film
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
    compose(index)
    lamp.value.copy(point)
    renderer.setRenderTarget(film)
    renderer.render(scene,camera)
    renderer.setRenderTarget(null)
    focus.render(renderer)
    ctx.drawImage(buffer,0,0)
    canvas.parentElement.classList.add('lit')
  }

  // One context for the three macro cameras. Leave each captured exposure
  // on its own canvas while the light and artwork are at rest.
  let tick=0,last=0,lost=false
  const queue=()=>{if(!lost&&!tick)tick=requestAnimationFrame(draw)}
  const tiles=Array.from(root.querySelectorAll('.craft-view'),(view,index)=>{
    const ctx=view.querySelector('canvas').getContext('2d',{alpha:false})
    const rest=new Vector2([.4,.56,.63][index],.58)
    const target=rest.clone()
    view.addEventListener('pointermove',e=>{
      if(reduced.matches||e.pointerType==='touch')return
      const box=view.getBoundingClientRect()
      target.set((e.clientX-box.left)/box.width,1-(e.clientY-box.top)/box.height)
      queue()
    })
    function reset(){target.copy(rest);queue()}
    view.addEventListener('pointerleave',reset)
    view.addEventListener('pointercancel',reset)
    return {view,ctx,index,rest,target,point:rest.clone(),visible:false,dirty:true}
  }).filter(tile=>tile.ctx)
  if(!tiles.length)return
  function fallback(){
    lost=true
    cancelAnimationFrame(tick)
    tick=0
    for(const {view} of tiles)view.classList.remove('lit')
  }
  function draw(now){
    tick=0
    if(touch.matches&&now-last<31){queue();return}
    if(!tiles.some(tile=>tile.visible))return
    try{paint(now)}catch(e){
      fallback()
      console.warn('Macro views unavailable',e)
    }
  }
  function paint(now){
    const dt=Math.min(48,now-last)
    last=now
    // Closed disclosures have zero width. Size the shared target from the open detail.
    const current=tiles.find(tile=>tile.visible&&tile.view.clientWidth)
    if(!current)return
    const {clientWidth:w,clientHeight:h}=current.view
    if(!w||!h)return
    fitBuffer(renderer,w,h,1.5,1100000)
    renderer.getDrawingBufferSize(frame.value)
    camera.aspect=frame.value.x/frame.value.y
    if(film.width!==frame.value.x||film.height!==frame.value.y){
      film.setSize(frame.value.x,frame.value.y)
      renderer.setRenderTarget(film)
      if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Unsupported render target')
      renderer.setRenderTarget(null)
    }
    for(const tile of tiles){
      if(!tile.visible)continue
      const {point,target,rest}=tile
      if(reduced.matches)target.copy(rest)
      else if(touch.matches){
        const {top,height}=tile.view.getBoundingClientRect()
        const t=Math.max(0,Math.min(1,(innerHeight-top)/(innerHeight+height)))
        target.set(.05+.9*t,.32+.43*t)
      }
      if(point.equals(target)&&!tile.dirty)continue
      if(tile.dirty||reduced.matches||point.distanceTo(target)<.002)point.copy(target)
      else{point.lerp(target,1-Math.exp(-dt/100));queue()}
      expose(tile)
      tile.dirty=false
    }
  }
  const visible=new IntersectionObserver(entries=>{
    for(const e of entries){
      const tile=tiles.find(t=>t.view===e.target)
      tile.visible=e.isIntersecting
      if(tile.visible){tile.dirty=true;queue()}
    }
  },{rootMargin:'80px'})
  function refresh(){
    for(const tile of tiles)tile.dirty=true
    queue()
  }
  const resize=new ResizeObserver(refresh)
  for(const {view} of tiles){visible.observe(view);resize.observe(view)}
  function reprint(){brand.apply();refresh()}
  window.addEventListener('tc-print',reprint)
  reprint()
  window.addEventListener('scroll',()=>{
    if(touch.matches&&!reduced.matches&&tiles.some(t=>t.visible))queue()
  },{passive:true})
  reduced.addEventListener('change',refresh)
  buffer.addEventListener('webglcontextlost',event=>{
    event.preventDefault()
    fallback()
  })
  buffer.addEventListener('webglcontextrestored',()=>{lost=false;refresh()})
}
