import {
  CanvasTexture, DoubleSide, Group, Mesh, MeshBasicMaterial, PlaneGeometry, ShaderMaterial,
  Vector3, SRGBColorSpace
} from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

// View-space fill lights and a wraparound studio for the metallic tin walls.
const vertex = `
varying vec3 N, P, V;
varying vec3 axisX, axisZ;
varying vec2 tex;
varying float seed;
varying vec3 local;
void main(){
  vec4 p = vec4(position,1.);
  vec3 n = normal;
  seed = 0.;
  local = normal;
  #ifdef USE_INSTANCING
    p = instanceMatrix * p;
    // Leaning shells have non-orthogonal axes. Transform their normals with
    // the whole instance matrix so the highlights follow the actual contour.
    n = transpose(inverse(mat3(instanceMatrix))) * normal;
    // Anchor pigment and glints to each grain, independent of creation order.
    vec3 id=fract(instanceMatrix[3].xzy*vec3(19.19,21.73,37.31));
    id+=dot(id,id.yzx+33.33);
    seed=fract((id.x+id.y)*id.z);
  #endif
  vec4 mv = modelViewMatrix*p;
  V = -mv.xyz;
  N = normalMatrix*n;
  axisX = normalize(modelViewMatrix[0].xyz);
  axisZ = normalize(modelViewMatrix[2].xyz);
  P = p.xyz;
  tex = uv;
  gl_Position = projectionMatrix*mv;
}`

const fragment = `
varying vec3 N, P, V;
varying vec3 axisX, axisZ;
varying vec2 tex;
varying float seed;
varying vec3 local;
uniform vec3 tint;
uniform float kind, shade, part, alloy;
uniform sampler2D stamp;
float square(float x){return x*x;}
float beam(float x,float s){return exp(-square(x/s));}
// Squared chord distance keeps each strip continuous across a full turn.
float strip(vec2 ray,vec2 direction,float width){
  vec2 d=ray-direction;
  return exp(-dot(d,d)/(width*width));
}
float grain(vec2 p){
  vec3 t=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  t+=dot(t,t.yzx+33.33);
  return fract((t.x+t.y)*t.z)-.5;
}
float coating(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(grain(i),grain(i+vec2(1.,0.)),f.x),mix(grain(i+vec2(0.,1.)),grain(i+vec2(1.,1.)),f.x),f.y);
}
void main(){
  vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
  vec3 v=normalize(V);
  vec3 r=reflect(-v,n);
  float face=max(0.,dot(n,v));
  float rim=pow(1.-min(face,1.),3.);
  vec3 key=vec3(-.53,.81,.24);
  float light=dot(n,key);
  float diffuse=.57+.38*light+.24*n.z;
  vec3 rgb;
  float opacity=1.;
  float noise=grain(floor((P.xy+P.zz*vec2(.6,.81))*219.));
  if(kind==1.){
    // Horizontal brushing follows the draw direction of the sheet. Filter the
    // fine scratches with the screen footprint to avoid shimmer at a distance.
    float ring=length(P.xz);
    bool facePlate=part==2. && ring<1.38 && P.y<.239;
    float h=(part==3. && P.y<.13) || facePlate || (part==4. && P.y>.225) ? ring : P.y;
    float footprint=fwidth(h);
    float brush=grain(vec2(floor(h*114.),1.))*(1.-smoothstep(.004,.016,footprint))
      +.62*grain(vec2(floor(h*56.),3.))*(1.-smoothstep(.01,.035,footprint));
    // 0 is the original studio finish, 1 bright tinplate, 2 satin aluminium.
    bool tinplate=alloy==1.;
    float aluminium=step(1.5,alloy);
    float x=n.x-.16*v.x+.015*brush;
    // Broad softboxes broken by black flags. The narrower reflection only
    // catches the rolled edges and the satin finish on the cylindrical wall.
    // Side flags and elongated strip lights reflected across the circular draw.
    float fall=.04*(P.y-.42);
    float leftBox=1.-smoothstep(.108,.20,abs(x+.376+fall));
    float rightBox=1.-smoothstep(.052,.126,abs(x-.433-fall));
    float wall=.105+.17*beam(x+.16,.75)+.54*beam(x+.776,.17)
      +.62*beam(x+.35,.27)+.22*leftBox+.26*beam(x+.26,.045)
      +.39*beam(x-.485,.24)+.52*rightBox+.47*beam(x-.43,.052)
      +1.25*beam(x-.824,.055)+.51*beam(x-.886,.028);
    wall+=.32*beam(x+.87,.025)+.085*beam(x+.011,.16);
    // Sample the strip lights by the reflected eye ray in the tin's own
    // rotating frame. This also follows an orbiting camera and a tilted lid.
    // The local axes are unit length even when a format scales only in height.
    if(part!=0.){
      vec2 ray=vec2(dot(r,axisX),dot(r,axisZ));
      float span=length(ray);
      ray/=max(.001,span);
      ray+=vec2(ray.y,-ray.x)*(.024*brush+.048*P.y);
      float s=aluminium;
      float studio=.24
        +.79*strip(ray,vec2(-.906,-.423),.39+.32*s)
        +.73*strip(ray,vec2(-.669,.743),.48+.17*s)
        +.55*strip(ray,vec2(-.500,.866),.119+.21*s)
        +.59*strip(ray,vec2(.839,.545),.48+.13*s)
        +.94*strip(ray,vec2(.809,.588),.153+.22*s)
        +1.31*strip(ray,vec2(.788,-.616),.197+.23*s)
        +.47*strip(ray,vec2(-.174,-.985),.65+.21*s);
      float tube=smoothstep(.22,.62,span)*smoothstep(1.25,1.42,ring);
      wall=mix(wall,studio,.81*tube);
      wall=mix(wall,.38+.39*wall,s);
    }
    float edge=.19+.42*beam(r.y-.49,.29)+.48*beam(r.y+.53,.24)
      +1.09*beam(r.y-.829,.112)+.98*beam(r.y+.106,.065);
    float bevel=smoothstep(.03,.78,abs(local.y));
    float amount=mix(wall,edge*(.57+.65*wall),bevel)+.29*rim;
    if(part==1.){
      // Reflected foot, recess below the bead and the cast shadow of the rim.
      amount*=.68+.34*smoothstep(.04,.23,h)-.26*beam(h-.114,.022)
        -.23*beam(h-.496,.022)-.19*smoothstep(.51,.605,h);
      amount+=.12*beam(h-.147,.014);
    }else if(part==2.){
      amount*=.79+.49*bevel;
      if(facePlate){
        // Diffuse softbox streaks across the brushed, unprinted lid.
        float streak=P.x+.42*P.z+1.6*r.x;
        float satin=.61+.34*beam(streak+.62,.74)+.27*beam(streak-.92,.28);
        satin-=.13*beam(streak-.37,.32)+.16*beam(ring-1.34,.049);
        amount=mix(satin,amount,smoothstep(1.33,1.376,ring));
      }
    }else if(part==4.){
      float streak=.59*P.x-.48*P.z+2.6*r.x;
      float top=.72+.32*beam(streak+.48,.53)+.27*beam(streak-.93,.41)
        +.104*cos(5.3*P.x+2.3*r.y)-.28*beam(ring-1.304,.026);
      float roll=.44+.29*wall+.17*edge+.27*beam(ring-1.491,.019);
      float band=mix(roll,top,smoothstep(.70,.96,local.y));
      amount=mix(.12+.44*wall+.16*bevel,band,smoothstep(.20,.25,P.y));
      amount+=.25*beam(P.y-.226,.017)+.54*beam(P.y-.049,.021)
        +.44*beam(ring-1.333,.009)-.23*beam(P.y-.084,.019);
      if(ring<1.333)amount*=.55+.45*smoothstep(1.31,1.333,ring);
    }else if(part==5.){
      amount=.49+.47*bevel+.23*edge+.08*wall;
    }else if(part==3.){
      float plate=1.-smoothstep(1.295,1.396,ring);
      float satin=.67+.19*sin(4.1*r.x+2.7*r.z+P.x)+.16*beam(P.x+.52*P.z,.64);
      amount=mix(.73*amount+.14,satin,plate);
      amount*=1.-.59*beam(ring-1.355,.067)*(1.-smoothstep(.11,.35,P.y));
    }
    amount*=1.+mix(.109,.041,aluminium)*brush+.018*noise;
    if(part==1.){
      amount+=.052*beam(h-.172,.003)-.078*beam(h-.18,.005)+.061*beam(h-.436,.004)-.081*beam(h-.441,.003);
    }
    // Tinplate retains a bright mirror band. Aluminium diffuses that band
    // over a wider angle, including on the flat inner face and rolled edge.
    // A broad overhead diffuser and the white sweep reflected in the foot.
    // Keep the brightest rim facets separate from the soft wall reflection.
    if(tinplate){
      float ceiling=beam(r.y-.62,.36)*(.52+.48*beam(r.x+.28,.67));
      float bounce=beam(r.y+.65,.32)*smoothstep(.0,.13,P.y);
      amount=.94*amount+.13*ceiling+.12*bounce+.02;
      if(part==1.)amount+=.13*beam(1.7*x-.26,.18)*smoothstep(.15,.43,h);
    }
    if(aluminium>0.){
      amount=mix(amount,.76,.19)+.10*beam(r.y+.47,.39)-.09*beam(x-.26,.23);
    }
    vec3 metal=part==0.?tint*vec3(1.,.80,.46):tint;
    // Muted shadows retain a trace of metal colour. Bright sources roll off to white.
    float reflected=max(0.,amount);
    float gloss=.94*smoothstep(.74,1.71,reflected);
    rgb=mix(pow(metal,vec3(1.38-.4*min(reflected,1.)))*min(reflected,.986),
      mix(vec3(1.,.99,.926),vec3(.99,1.,1.),smoothstep(.6,.91,tint.b)),gloss);
    #ifdef GALLERY
      if(metal.r>.35){
        float panel=.59+.43*beam(.44*P.x+.57*P.z+1.1*r.x-.47,1.06);
        float plate=mix(.73+.18*amount,panel,float(facePlate));
        vec3 base=metal.b>.8?vec3(.56,.57,.59):vec3(.743,.62,.44);
        vec3 bright=metal.b>.8?vec3(.998,1.,1.):vec3(1.,.971,.909);
        float body=1.-smoothstep(.01,.18,abs(local.y));
        rgb=mix(rgb,mix(base,bright,smoothstep(.56,1.04,plate)),float(facePlate)*.95);
        rgb=mix(rgb,base*(.93+.26*amount)+.13,body*.72);
      }
    #endif
    if(metal.r<.35){
      float sheen=mix(.52*gloss,.22*smoothstep(.57,1.08,reflected),aluminium);
      rgb=mix(metal*(.27+.54*reflected),vec3(.77,.78,.8),sheen+.125*rim);
    }
  }else if(kind==2.){
    // Cool skylight and a warm bounce below the surface of each semi-transparent egg.
    vec3 u=normalize(local);
    float pigment=fract(seed*29.57), glint=fract(seed*9.39);
    float high=smoothstep(.47,.67,P.y);
    float ambient=(.28+.72*high)*(.42+.58*smoothstep(-.38,.58,u.y));
    ambient*=1.-.22*smoothstep(1.13,1.47,length(P.xz));
    float fillLight=.83+.17*P.x+.14*sin(P.x*5.-3.*P.z);
    ambient*=clamp(fillLight,.62,1.14);
    float scatter=pow(max(0.,dot(n,vec3(.32,-.41,.84))),4.);
    vec3 shell=mix(vec3(.027,.043,.053),vec3(.151,.109,.047),pigment*pigment);
    rgb=shell*(.48+1.88*scatter)+vec3(.14,.125,.098)*rim;
    float facing=dot(n,normalize(vec3(.64-.78*seed,-.72,.51)));
    rgb+=vec3(.159,.113,.063)*pow(max(0.,facing),19.)*pigment;
    // Water films slightly distort the reflected strips of light. Independent
    // pearl orientations prevent every glint from having the same footprint.
    vec2 shift=vec2(seed-.5,glint-.5)*.34;
    vec2 wet=n.xy+shift+.044*sin(u.zy*7.7+u.xy*4.1+seed*17.);
    float aa=min(.17,length(fwidth(n.xy))*.3);
    vec2 a=wet-vec2(-.292,.47);
    a+=vec2(a.y,-a.x)*(.68*(pigment-.5));
    vec2 b=wet-vec2(.615,.366);
    float soft=beam(a.x,.47)*beam(a.y,.39);
    float keybox=beam(a.x-.48*a.y,.173+aa)*beam(a.y+.14*a.x,.05+aa);
    float glimmer=beam(a.x-.09,.048+aa)*beam(a.y-.126,.039+aa);
    float kicker=beam(b.x+.5*b.y,.051+aa)*beam(b.y,.117+.085*glint+aa);
    float back=beam(wet.x+.73,.129+aa)*beam(wet.y-.364,.102+aa);
    float strip=beam(wet.x+.15,.23+aa)*beam(wet.y+.74,.06+aa);
    rgb+=vec3(.128,.131,.15)*soft;
    rgb+=((1.48+.85*glint)*vec3(.93,.97,1.)*keybox
      +vec3(1.,.992,.98)*glimmer
      +vec3(1.46,1.41,1.35)*kicker+vec3(.7,.74,.84)*back
      +vec3(.41,.309,.147)*strip)*(.55+1.18*seed)/(1.+5.*aa);
    rgb*=ambient;
  }else if(kind==6.){
    // Recessed lacquer and foiled rules on the lid, antialiased in local space.
    float d=length(P.xz);
    float pix=max(.001,fwidth(d));
    float line=1.-smoothstep(-.5*pix,.5*pix,min(abs(d-1.315)-.0065,abs(d-1.276)-.0037));
    float glow=beam(P.x-.52*P.z+.41+1.4*r.x,.79);
    float bevel=beam(d-1.35,.028);
    float diagonal=P.x-.5*P.z+1.24*r.x;
    float ribbon=beam(diagonal+.91,.65)*(.41+.59*smoothstep(-.56,1.24,-P.z));
    float softbox=1.-smoothstep(.15,.55,abs(diagonal+1.16));
    rgb=vec3(.028,.026,.031)+vec3(.044,.045,.055)*glow+.011*noise-.019*bevel;
    rgb+=vec3(.16,.164,.173)*ribbon+.051*softbox+vec3(.064,.046,.026)*beam(d-1.355,.019);
    rgb+=vec3(.06,.046,.03)*beam(diagonal-1.16,.41);
    if(part==1.){
      // Slight variation in the deposited lacquer, anchored to the lid.
      float layer=coating(P.xz*4.3)+.58*coating(P.xz*12.);
      float stipple=coating(P.xz*56.)+.56*coating(P.xz*112.);
      rgb+=(.049*layer+.023*stipple+.008*noise)*(.83+1.6*ribbon+.56*glow);
    }
    // A second, softer flag breaks up the lacquer on the right. The
    // foil border catches the moving strip independently from the ink.
    float soft=beam(P.x+.37*P.z-1.1+.77*r.x,.55);
    rgb+=vec3(.033,.035,.041)*soft+.014*coating(P.xz*94.);
    #ifdef GALLERY
      rgb+=vec3(.34,.34,.345)*smoothstep(-1.6,1.3,P.z)+.094;
    #endif
    rgb=mix(rgb,tint*(.73+.23*glow+.41*ribbon+.19*soft),line);
  }else if(kind==3.){
    // Stock and paper fibres
    vec2 q=vec2(P.x+P.z,P.y+.79*P.z);
    float fiber=grain(floor(q*vec2(34.,256.)))+.45*grain(floor(q*vec2(90.,24.)));
    float fleck=grain(floor(q*103.));
    float tooth=.084*noise+.051*fiber+.055*fleck-.082*step(.48,fleck);
    rgb=(tint+tooth)*(.67+.34*light+.22*n.z+.11*n.y)+.07*rim;
  }else if(kind>=4.){
    vec4 ink=texture2D(stamp,tex);
    opacity=ink.a;
    if(kind!=7. && part!=0.){
      float luminance=dot(ink.rgb,vec3(.2126,.7152,.0722));
      opacity*=part>0. ? 1.-smoothstep(.72,.975,luminance) : smoothstep(.08,.38,luminance);
    }
    if(opacity<.003)discard;
    rgb=kind==7.?ink.rgb:tint;
    if(kind==4.){
      float sweep=tex.x-.48+.21*tex.y+.46*n.x;
      float gleam=.73*beam(sweep,.18)+.36*beam(sweep-.45,.065);
      rgb=mix(tint,vec3(1.,.99,.84),gleam)*(.96+.07*n.y+.055*noise);
    }
  }else{
    // Fine-grain black paper with satin edges
    float edgeLight=beam(r.y-.43,.64)*beam(r.x+.75,.41);
    rgb=tint*(diffuse+.17)+vec3(.9,.94,1.)*(.04*edgeLight+.132*rim+.032*max(0.,light));
    float reflection=beam(P.x+.28*P.z+1.68+1.8*n.x,1.72);
    rgb+=(.07*reflection+.018)*(.66+.39*n.y);
    rgb+=.025*noise;
    if(part==6.){
      // The soft nap catches light on the bevels, just above the recesses.
      float lip=beam(P.z-.427,.008)*(1.-abs(local.z)*.65);
      rgb+=.033*noise+.164*lip+.048*lip*noise;
      rgb*=.14+.86*smoothstep(.401,.426,P.z);
    }
  }
  gl_FragColor=vec4(clamp(rgb*shade,0.,1.),opacity);
}`

export function studio(logo,gallery=false){
  const geom = new Map()
  function material(kind,color,stamp=null,part=0){
    return new ShaderMaterial({
      vertexShader:vertex,fragmentShader:fragment,defines:gallery?{GALLERY:1}:{},
      uniforms:{kind:{value:kind},part:{value:part},alloy:{value:0},tint:{value:new Vector3(...color)},stamp:{value:stamp},shade:{value:1}},
      side:DoubleSide,transparent:!!stamp,depthWrite:!stamp,forceSinglePass:true
    })
  }
  function place(parent,o,x=0,y=0,z=0){
    o.position.set(x,y,z)
    parent?.add(o)
    return o
  }
  const group=(parent,...at)=>place(parent,new Group(),...at)
  const mesh=(parent,geometry,mat,...at)=>place(parent,new Mesh(geometry,mat),...at)
  const unit=new PlaneGeometry(1,1)
  function plane(parent,mat,w,h,x,y,z,rx=0,ry=0,rz=0){
    const p=mesh(parent,unit,mat,x,y,z)
    p.scale.set(w,h,1)
    p.rotation.set(rx,ry,rz)
    return p
  }
  function box(parent,mat,w,h,d,x,y,z,r=.014){
    const k=[w,h,d,r].join()
    if(!geom.has(k)) geom.set(k,new RoundedBoxGeometry(w,h,d,2,Math.min(w/2,h/2,d/2,r)))
    return mesh(parent,geom.get(k),mat,x,y,z)
  }
  function texture(draw,w,h){
    const canvas=document.createElement('canvas')
    canvas.width=w;canvas.height=h
    draw(canvas.getContext('2d'),w,h)
    const map=new CanvasTexture(canvas)
    map.colorSpace=SRGBColorSpace
    map.anisotropy=4
    return new MeshBasicMaterial({map,transparent:true,depthWrite:false,side:DoubleSide,forceSinglePass:true})
  }
  function shadow(parent,w,d,x,y,z,density=.86,rect=false) {
    const mat=texture((c,s)=>{
      const spots=c.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2)
      if(rect){
        c.shadowColor='#000'
        c.shadowBlur=22
        c.shadowOffsetX=256
        c.fillRect(33-256,33,s-66,s-66)
      }else{
        for(const [t,a] of [[0,1],[.5,.9],[.75,.52],[1,0]]) spots.addColorStop(t,'rgba(0,0,0,'+a+')')
        c.fillStyle=spots
        c.fillRect(0,0,s,s)
      }
    },256,256)
    mat.opacity=density
    const s=plane(parent,mat,w,d,x,y,z,-Math.PI/2)
    s.renderOrder=-2
    return s
  }
  const black=material(0,[.052,.051,.056])
  const gold=material(1,[1,1,1])
  const ink=material(0,[.025,.023,.02])
  const paper=material(3,[.77,.57,.37])
  const edge=material(3,[.6,.41,.235])
  const inside=material(3,[.49,.327,.19])
  const tape=material(0,[.074,.070,.062])
  const foil=material(4,[.91,.72,.41],logo)
  const print=material(5,[.125,.094,.069],logo)
  return {mesh,group,plane,box,material,texture,shadow,black,gold,ink,paper,edge,inside,tape,foil,print}
}
