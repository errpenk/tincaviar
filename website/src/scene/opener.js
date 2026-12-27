import {ExtrudeGeometry, Path, ShaderMaterial, Shape, Vector2} from 'three'
import {toCreasedNormals} from 'three/addons/utils/BufferGeometryUtils.js'

// The tool and the cut in the velvet share the same shoulder and handle profile.
// In the drawing +Y is the head. It faces the back of the case after rotation.
function outline(clearance=0){
  const c=clearance
  const path=new Shape()
  path.moveTo(-.298,1.14+c)
  path.lineTo(.298,1.14+c)
  path.bezierCurveTo(.476+c,1.14+c,.585+c,.995+c,.585+c,.81)
  path.bezierCurveTo(.585+c,.523,.171+c,.538,.171+c,.115)
  path.lineTo(.171+c,-1.033-c)
  path.quadraticCurveTo(.171+c,-1.075-c,.135,-1.075-c)
  path.lineTo(-.135,-1.075-c)
  path.quadraticCurveTo(-.171-c,-1.075-c,-.171-c,-1.033-c)
  path.lineTo(-.171-c,.115)
  path.bezierCurveTo(-.171-c,.538,-.585-c,.523,-.585-c,.81)
  path.bezierCurveTo(-.585-c,.995+c,-.476-c,1.14+c,-.298,1.14+c)
  return path
}

const vertexShader=`
varying vec3 P,N,V;
varying float face;
void main(){
  vec4 mv=modelViewMatrix*vec4(position,1.);
  P=position;
  N=normalMatrix*normal;
  V=-mv.xyz;
  face=abs(normal.z);
  gl_Position=projectionMatrix*mv;
}`

const fragmentShader=`
varying vec3 P,N,V;
varying float face;
float beam(float x,float s){
  return exp(-x*x/(s*s));
}
float hash(vec2 p){
  vec3 t=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  t+=dot(t,t.yzx+33.33);
  return fract((t.x+t.y)*t.z)-.5;
}
float brushing(vec2 p){
  vec2 a=floor(p),b=fract(p);
  b=b*b*(3.-2.*b);
  return mix(mix(hash(a),hash(a+vec2(1.,0.)),b.x),
    mix(hash(a+vec2(0.,1.)),hash(a+vec2(1.,1.)),b.x),b.y);
}
void main(){
  vec3 v=normalize(V),n=normalize(N),r=reflect(-v,n);
  float h=P.y;
  // Elongated grooves in the sheet catch the light across the width of the key.
  float footprint=fwidth(h);
  float brush=brushing(P.xy*vec2(6.,312.))*(1.-smoothstep(.003,.01,footprint))
    +.62*brushing(P.xy*vec2(9.,104.))*(1.-smoothstep(.009,.028,footprint));
  float flecks=hash(floor(P.xy*640.));
  float streak=.85*P.x+.35*h+2.6*r.x+.32*r.z;
  float satin=.57+.48*beam(streak+.28,.62)+.19*beam(streak-.68,.26)
    +.46*beam(h+.95-.2*r.x,.067)-.16*beam(h+.71,.21)
    +.095*beam(h-.69-.18*r.z,.24)-.14*beam(h-1.11,.25);
  float edge=.13+.28*beam(r.y-.28,.47)+.47*beam(r.y+.62,.25)
    +1.02*beam(r.y-.85,.11)+1.08*beam(r.x+.56,.12)
    +1.16*beam(r.y+.022,.15)+.81*beam(r.x-.82,.065);
  edge=(edge*.39+.86*beam(r.x+.887,.04))*(1.+1.72*smoothstep(.05,.81,face));
  float light=mix(edge,satin,smoothstep(.93,.998,face))+.47*beam(face-.88,.045);
  light*=1.+.112*brush+.022*flecks;
  vec3 gold=pow(vec3(1.,.823,.514),vec3(1.48-.48*min(1.,light)));
  vec3 color=mix(gold*min(.995,light),vec3(1.,.985,.935),smoothstep(.87,1.56,light));
  gl_FragColor=vec4(clamp(color,0.,1.),1.);
}`

function opener(kit,parent){
  const tool=kit.group(parent)
  const gold=new ShaderMaterial({vertexShader,fragmentShader})
  const bevel={bevelThickness:.013,bevelSize:.013,bevelSegments:5,curveSegments:18}
  const blade=outline()
  const slot=new Path()
  slot.absarc(.26,.873,.158,-Math.PI/2,Math.PI/2)
  slot.absarc(-.26,.873,.158,Math.PI/2,3*Math.PI/2)
  slot.closePath()
  blade.holes.push(slot)
  const flat=new ExtrudeGeometry(blade,{...bevel,depth:.064})
  // Roll the end up and back on itself. This profile runs across the width
  // of the handle, leaving the inside of the fold visible in side view.
  const fold=new Shape()
  fold.moveTo(-.975,0)
  fold.lineTo(-1.033,0)
  fold.bezierCurveTo(-1.15,0,-1.151,.14,-1.045,.14)
  fold.lineTo(-1.017,.14)
  fold.lineTo(-1.017,.101)
  fold.bezierCurveTo(-1.076,.101,-1.08,.064,-1.034,.064)
  fold.lineTo(-.975,.064)
  fold.closePath()
  const lip=new ExtrudeGeometry(fold,{...bevel,depth:.342})
  // Place both meshes in the same local coordinates so the grain lines up.
  lip.rotateX(Math.PI/2).rotateZ(Math.PI/2).translate(-.171,0,0)
  for(const g of [flat,lip]){
    // Keep broad faces perfectly flat. Interpolating a bevel normal across
    // the whole width would produce a diagonal crease in the reflection.
    const raw=g.attributes.normal
    const finished=toCreasedNormals(g)
    for(let i=0;i<raw.count;i++){
      if(Math.abs(raw.getZ(i))>.9999)finished.attributes.normal.setXYZ(i,0,0,Math.sign(raw.getZ(i)))
    }
    kit.mesh(tool,finished,gold,0,.013,0).rotation.x=-Math.PI/2
  }
  return {tool,blade}
}

export function fitOpener(kit,body,pad){
  const angle=.024,size=.637,x=1.69,z=.049
  const {tool}=opener(kit,body)
  tool.scale.setScalar(size)
  tool.rotation.y=angle
  tool.position.set(x,.65,z)
  const origin=new Vector2(),offset=new Vector2(x,-z)
  const points=outline(.139).getPoints(18).map(p=>p.multiplyScalar(size).rotateAround(origin,angle).add(offset))
  pad.holes.push(new Path(points))
  const base=new Shape(points)
  const felt=kit.material(0,[.01,.009,.012])
  felt.uniforms.shade.value=.16
  const backing=kit.mesh(body,new ExtrudeGeometry(base,{depth:.392,bevelEnabled:false}),felt,0,.258,0)
  backing.rotation.x=-Math.PI/2
}

export function openerView(kit,stage,camera,renderer,scene){
  const {blade}=opener(kit,stage)
  const contact=kit.texture((ctx,w,h)=>{
    ctx.translate(w/2,h/2)
    ctx.scale(w/2,-h/3)
    ctx.beginPath()
    for(const contour of [blade,...blade.holes]){
      for(const [i,p] of contour.getPoints(20).entries()){
        if(i)ctx.lineTo(p.x,p.y)
        else ctx.moveTo(p.x,p.y)
      }
      ctx.closePath()
    }
    ctx.shadowColor='#000'
    ctx.shadowBlur=23
    ctx.fill('evenodd')
    ctx.shadowBlur=7
    ctx.fill('evenodd')
  },512,768)
  contact.opacity=.76
  kit.plane(stage,contact,2,3,.035,-.002,.048,-Math.PI/2)
  return (az,offset)=>{
    const a=az-.42,el=Math.max(.15,Math.min(1.54,.87+offset))
    const distance=Math.max(2.66,2.73/camera.aspect)*2.7
    camera.position.set(Math.cos(el)*Math.sin(a),Math.sin(el),Math.cos(el)*Math.cos(a)).multiplyScalar(distance)
    camera.lookAt(0,.034,0)
    camera.rotateZ(.11)
    renderer.render(scene,camera)
  }
}
