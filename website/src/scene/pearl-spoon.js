import {BufferAttribute,BufferGeometry,Float32BufferAttribute,ShaderMaterial,Vector2} from 'three'
import {unzlibSync} from 'fflate'

// Browser builds embed the gallery model. Node geometry tests read the same
// export, including the artist's evaluated subdivision and vertex normals.
function galleryModel(){
  if(typeof TC_PEARL_SPOON!=='undefined')return JSON.parse(TC_PEARL_SPOON)
  const fs=process.getBuiltinModule('fs')
  const path='public/models/pearl-spoon.js'
  const source=fs.readFileSync(fs.existsSync(path)?path:'website/'+path,'utf8')
  return JSON.parse(source.trim().slice('document.currentScript.viewer.catalogue='.length,-1))
}

function spoonGeometry(){
  const {center,groups,data,units=10000}=galleryModel()
  const [[,count,length]]=groups
  const bytes=unzlibSync(Uint8Array.from(atob(data),s=>s.charCodeAt(0)))
  const rows=new Int16Array(bytes.buffer,bytes.byteOffset,count*6)
  const index=new Uint16Array(bytes.buffer,bytes.byteOffset+rows.byteLength,length)
  for(let i=6;i<rows.length;i++)rows[i]+=rows[i-6]
  for(let i=1;i<length;i++)index[i]+=index[i-1]
  const shell=new BufferGeometry()
  shell.setIndex(new BufferAttribute(index.slice(),1))
  // Undo the 69° catalogue pose from studio/accessories.py. Place the base
  // at zero, with the spoon's handle running towards the hinge.
  const angle=21*Math.PI/180,c=Math.cos(angle),s=Math.sin(angle)
  for(const [name,start,scale] of [['position',0,units],['normal',3,127]]){
    const values=[]
    for(let i=start;i<rows.length;i+=6){
      const x=rows[i]/scale+(start?0:center[0]),y=rows[i+1]/scale+(start?0:center[1])
      values.push(c*x-s*y,rows[i+2]/scale,-s*x-c*y)
    }
    shell.setAttribute(name,new Float32BufferAttribute(values,3))
  }
  return shell
}

// The shell is made of transverse rings. Follow their widest points,
// merging small differences from the export's integer position grid.
function spoonOutline({attributes:{position}}){
  const sections=Array.from({length:position.count},(_,i)=>new Vector2(Math.abs(position.getX(i)),-position.getZ(i)))
  sections.sort((a,b)=>b.y-a.y)
  const edge=[]
  for(const point of sections){
    const prev=edge[edge.length-1]
    if(prev && prev.y-point.y<.001)prev.x=Math.max(prev.x,point.x)
    else edge.push(point)
  }
  edge[0].x=edge[edge.length-1].x=0
  return [...edge,...edge.slice(1,-1).reverse().map(p=>new Vector2(-p.x,p.y))]
}

let shell
export function pearlSpoon(kit,parent){
  shell??=spoonGeometry()
  const nacre=new ShaderMaterial({
    vertexShader:`
      varying vec3 P,N,V;
      void main(){
        vec4 mv=modelViewMatrix*vec4(position,1.);
        P=position;N=normalMatrix*normal;V=-mv.xyz;
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      varying vec3 P,N,V;
      float grain(vec2 p){
        vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float cloud(vec2 p){
        vec2 i=floor(p),t=fract(p);
        t=t*t*(3.-2.*t);
        return mix(mix(grain(i),grain(i+vec2(1.,0.)),t.x),
          mix(grain(i+vec2(0.,1.)),grain(i+1.),t.x),t.y);
      }
      void main(){
        vec3 n=normalize(N),v=normalize(V),r=reflect(-v,n);
        float soft=.5+.5*dot(n,normalize(vec3(-.5,1.,.5)));
        float strip=exp(-pow(abs(r.x+.47)*5.,2.))+.6*exp(-pow(abs(r.y-.6)*8.,2.));
        float flake=cloud(P.xz*vec2(36.,11.)+5.*cloud(P.xz*5.));
        float luster=cloud(P.xz*17.+3.*flake);
        float hue=sin(9.*flake+5.*luster+3.*r.x);
        vec3 pearl=vec3(.92,.9,.863)+vec3(.010,-.006,.015)*hue+.057*luster;
        gl_FragColor=vec4(pearl*(.49+.408*soft)+.16*strip+.09*(1.-dot(n,v)),1.);
      }`
  })
  const tool=kit.mesh(parent,shell,nacre)
  tool.name='pearl-spoon'
  // Keep the shadow out of the recessed bowl where it crosses the tray face.
  const shadow=kit.texture((ctx,w)=>{
    const falloff=ctx.createRadialGradient(w/2,w/2,w*.265,w/2,w/2,w/2)
    falloff.addColorStop(0,'transparent')
    falloff.addColorStop(.24,'rgba(0,0,0,.2)')
    falloff.addColorStop(1,'transparent')
    ctx.fillStyle=falloff
    ctx.fillRect(0,0,w,w)
  },128,128)
  kit.plane(parent,shadow,1.02,1.15,0,.705,1.11,-Math.PI/2)
  const contour=spoonOutline(shell)
  // Only the underside of the dished bowl enters the fitted tray. Leave
  // the raised rim above the velvet instead of cutting out the whole lip.
  const seat=contour.map(({x,y})=>{
    const bowl=Math.max(0,Math.min(1,(-y-.27)/.6))
    return new Vector2(x*(1-.23*bowl),y+.36*Math.max(0,-y-1.11))
  })
  return {tool,contour,seat,bevel:0}
}
