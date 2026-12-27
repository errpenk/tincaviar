import {
  BufferAttribute,BufferGeometry,DataTexture,RedFormat,LinearFilter,DepthTexture,DoubleSide,Matrix4,MeshDepthMaterial,
  PerspectiveCamera,Raycaster,ShaderMaterial,TextureLoader,Vector3,WebGLRenderTarget
} from 'three'
import {pearls} from './tin.js'
import {proportions} from './formats.js'
import {cataloguePrint,printShader} from './catalogue-print.js'
import {covers} from './covers.js'
import {pullTab} from './pull-tab.js'
import {unzlibSync} from 'fflate'
import {constrained} from './display.js'

const base=document.currentScript.src
export async function loadStudy(view){
  const tone=view.dataset.model
  const name=view.dataset.mesh==='vacuum' && tone!=='gold'?'vacuum-'+tone:view.dataset.mesh
  const cache=view.studies??=new Map()
  if(!cache.has(name))cache.set(name,(async()=>{
    const script=document.createElement('script')
    script.viewer={}
    script.src=new URL('models/'+name+'.js',base)
    try{
      await new Promise((resolve,reject)=>{
        script.onload=resolve
        script.onerror=reject
        document.head.append(script)
      })
    }finally{script.remove()}
    const study=script.viewer.catalogue
    if(study?.key!==name)throw Error('Missing product mesh '+name)
    const loader=new TextureLoader()
    const texture=study.source||new URL('images/studio/'+name+'.webp',base).href
    const ink=name==='gift'?'products/tc-cofanetto.jpg':name==='printed'?'images/tincaviar-pdf26.png':null
    const [image,art]=await Promise.all([study.supports?null:loader.loadAsync(texture),ink&&loader.loadAsync(new URL(ink,base).href)])
    if(image)image.anisotropy=4
    return {...study,image,art}
  })().catch(error=>{cache.delete(name);throw error}))
  let asset
  try{asset=await cache.get(name)}
  catch(error){
    if(tone!==view.dataset.model)return loadStudy(view)
    throw error
  }
  if(tone!==view.dataset.model)return loadStudy(view)
  view.catalogue=asset
  return asset
}

// The same source meshes as the stills. The sweep and reflections move with
// the eye, while all pigment, highlights on rolled edges and shadows stay 3D.
const varyings=`
#ifdef TC_FOIL
// Sample subpixel bevels inside their triangles when masking the raised foil.
centroid varying vec3 P;
#else
varying vec3 P;
#endif
varying vec3 N,V;
varying vec4 lightSpace;
varying float sheetEdge;
`
const vertexShader=`
${varyings}
#ifdef SALMON_ROE
attribute vec4 oil;
varying vec3 oilRay;
varying vec2 tint;
#endif
uniform mat4 reference;
uniform vec3 sheetNormal;
#ifdef CLIP
uniform float opening;
#endif
void main(){
  P=position;
  #ifdef CLIP
    // Let the folded fasteners clear the seam before lifting the sleeve.
    P.xz+=normalize(P.xz)*.055*smoothstep(0.,.12,opening);
  #endif
  #ifdef SALMON_ROE
    // Measure the surface in radii of the oil droplet inside this egg.
    oilRay=(position-oil.xyz)/oil.w;
    tint=fract(oil.xz*vec2(91.73,67.17)+oil.y*23.15);
  #endif
  sheetEdge=1.-abs(dot(normal,sheetNormal));
  N=mat3(modelMatrix)*normal;
  V=cameraPosition-(modelMatrix*vec4(P,1.)).xyz;
  lightSpace=reference*vec4(position,1.);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
}`

// Output is calibrated directly to the sRGB gallery images.
const fragmentShader=`
${varyings}
#ifdef SALMON_ROE
varying vec3 oilRay;
varying vec2 tint;
#endif
uniform int finish;
uniform sampler2D studioLight,referenceDepth,ink;
uniform vec3 eye;
uniform float fidelity;
uniform float opening;
#ifdef WORK_SURFACE
uniform sampler2D lowerShade,upperShade;
uniform vec3 levels;
#endif
uniform vec3 origin;
${printShader}
#ifdef SALMON_ROE
// Intersect the reflected ray with the same rectangular lights as the still.
float softbox(vec3 ray,vec3 source,vec2 size){
  vec3 axis=normalize(source-vec3(0.,.4,0.));
  vec3 across=normalize(cross(vec3(0.,1.,0.),axis));
  vec3 toLight=source-(P-origin);
  vec3 hit=ray*(dot(toLight,axis)/max(.1,dot(ray,axis)))-toLight;
  vec2 uv=abs(vec2(dot(hit,across),dot(hit,cross(axis,across))));
  float blur=.66+1.12*tint.y;
  vec2 panel=1.-smoothstep(.44*size-blur,.44*size+blur,uv);
  return panel.x*panel.y;
}
#endif
float beam(float x,float w){return exp(-x*x/(w*w));}
float noise2(vec2 uv){
  vec3 p=fract(vec3(uv.xyx)*vec3(.1031,.103,.0973));
  p+=dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z);
}
float cloud(vec2 xy){
  vec2 p=floor(xy),u=fract(xy);
  u=u*u*(3.-2.*u);
  return mix(mix(noise2(p),noise2(p+vec2(1.,0.)),u.x),
             mix(noise2(p+vec2(0.,1.)),noise2(p+vec2(1.)),u.x),u.y);
}
void main(){
  vec3 v=normalize(V),n=normalize(N);
  if(dot(n,v)<0.)n=-n;
  vec3 r=reflect(-v,n);
  float facing=clamp(dot(n,v),0.,1.);
  float rim=pow(1.-facing,3.);
  float top=smoothstep(.86,.999,n.y);
  float soft=dot(n,normalize(vec3(-.5,1.,.5)))*.5+.5;
  float key=beam(r.x+.46,.43)*beam(r.y-.65,.4);
  float strip=beam(r.x-.76,.12)+.75*beam(r.x+.91,.12)+.7*beam(r.y-.31,.16);
  float ribbon=beam(r.y-.61,.19)+.62*beam(r.y+.14,.12)+.32*beam(r.y+.85,.16);
  float section=.43+.19*soft+.32*strip+.34*ribbon+.23*rim
                     -.21*beam(r.x+.19,.21)-.17*beam(r.x-.5,.14);
  float highlight=beam(.54*P.x-.25*P.z+1.65*r.x+.32,.53);
  float window=beam(.38*P.x+.69*P.z+1.3*(r.x+.34)-.47,.99);
  float metal=mix(section,.49+.51*window+.07*key-.07*beam(r.z+.92,.22),top);
  vec3 col;
  float alpha=1.;
  if(finish==0){
    // Soft champagne sheet. The broad window follows the viewer without
    // introducing a brushed texture or a black band along the die cut.
    float lengthwise=dot(P.xz,vec2(.225,-.97436));
    float crosswise=dot(P.xz,vec2(.97436,.225));
    float glint=beam(lengthwise-.42*crosswise+1.18*r.x-.37*r.z+.54,.89);
    glint*=beam(crosswise-.145,.54);
    float face=.25+.765*glint-.19*smoothstep(.32,1.52,lengthwise);
    vec3 sheet=mix(vec3(.683,.555,.352),vec3(1.,.971,.925),clamp(face,0.,1.));
    vec3 edge=mix(vec3(.79,.65,.453),vec3(1.,.93,.84),clamp(.31+.51*soft+.15*ribbon+.11*strip+.09*rim,0.,1.));
    col=mix(edge,sheet,top)+.06*beam(n.y-.65,.23);
  }else if(finish==1){
    float shine=.31+.11*soft+.75*beam(r.y-.61,.36)+.18*beam(r.y+.9,.28)+.39*beam(n.y,.058);
    col=mix(vec3(.43,.29,.12),vec3(1.,.906,.757),smoothstep(.15,.83,shine));
    col=mix(col,vec3(1.,.982,.95),smoothstep(.8,1.1,shine));
    if(length(vec2(dot(P.xz,vec2(.225,-.97436))+1.4283,P.y-.1288))<.055)col*=.3;
  }else if(finish==2){
    float wall=(1.-top)*(1.-smoothstep(.06,.32,abs(n.y)));
    float panel=mix(metal,.735+.14*soft+.045*strip+.053*ribbon-.085*beam(r.x-.51,.41),wall);
    panel-=.155*(1.-top)*(1.-wall)*beam(r.y+.46,.39);
    col=mix(vec3(.29,.181,.045),vec3(.749,.632,.459),smoothstep(.17,.61,panel));
    col=mix(col,vec3(1.,.975,.916),smoothstep(.56,1.031,panel));
    #ifdef PULL_TAB
      // Match the pressed tab in tins.easy_open, including the open finger hole.
      if(P.y>.60 && P.y<.696){
        vec2 uv=P.xz+vec2(.014,-.26);
        float head=length(uv*vec2(1.,1.10))-.424;
        float nose=length((uv-vec2(0.,.653))*vec2(1.,1.20))-.275;
        float taper=max(abs(uv.y-.375)-.31,abs(uv.x)-(.438-.224*uv.y));
        float hole=length(uv*vec2(1.,1.12))-.288;
        float contact=max(min(min(head,nose),taper),-hole);
        col*=1.-.48*(1.-smoothstep(-.032,.085,contact))*(1.-smoothstep(0.,.18,opening));
      }else if(P.y>=.696)col*=.9+.107*soft-.23*beam(soft-.63,.154);
    #endif
    #ifdef AJAR
      // The offset cover shades the inside of the 125 g tin.
      float radius=length(P.xz);
      if(P.y<.46 && radius<1.002){
        float occlusion=1.-smoothstep(.63,1.54,length(P.xz+vec2(0.,.66)));
        col*=mix(vec3(1.,.934,.81)*(1.-.59*occlusion),vec3(1.),smoothstep(.5,.8,opening));
      }
    #endif
  }else if(finish==3){
    col=vec3(.978,.99,1.)*clamp(metal+.035,.21,1.);
  }else if(finish==4){
    col=vec3(.025,.229,.518)*(.69+.56*soft)+vec3(.37,.35,.36)*(.096*key+.31*strip+.13*ribbon+.69*rim);
    col+=.024*highlight*top;
  }else if(finish==5){
    col=vec3(.965,.808,.53)*(.85+.13*soft+.16*strip);
  }else if(finish==6){
    float flake=cloud(P.xz*vec2(36.,11.)+5.*cloud(P.xz*5.));
    float luster=cloud(P.xz*17.+3.*flake);
    float hue=sin(9.*flake+5.*luster+3.*r.x);
    col=vec3(.792,.789,.781)+.054*soft+.055*luster+.016*hue*vec3(.5,-.22,.72)
        +.046*key+.049*strip+.064*rim+.042*ribbon-.145*(1.-soft);
  }else if(finish==7){
    col=vec3(.023,.023,.026)+.055*soft+.38*pow(key,2.)+.226*strip+.173*rim+.146*ribbon+.025*highlight+.12*beam(r.x-.14,.22)*beam(r.y-.8,.27);
  }else if(finish==8){
    col=vec3(.922,.89,.837)*(.79+.23*soft)+.041*rim;
  }else if(finish==9){
    col=vec3(.16,.109,.081)+.41*soft;
  }else if(finish==10){
    col=vec3(.955,.944,.912)*(.79+.23*soft);
  }else if(finish==11){
    col=vec3(.801,.73,.604)*(.91+.11*soft);
  }else if(finish==12){
    col=vec3(.099,.094,.112)+.112*soft+.059*strip;
  }else if(finish==13){
    col=vec3(.97,.986,1.);
    alpha=.047+.12*strip+.23*rim+.04*key;
  }else if(finish==15){
    col=vec3(.11,.106,.12)+.118*soft+.047*strip+.17*rim+.11*window*top;
  }else if(finish==16){
    col=vec3(.087,.084,.093)+.063*soft+.019*noise2(floor(P.xy*300.))+.06*rim;
  }else if(finish==17){
    vec2 d=((P-origin).xz-vec2(-.374,0.))/.938;
    d=mat2(.9992,.03999,-.03999,.9992)*d;
    vec2 xy=d/.826;
    float w=1.+.00731*xy.x-.054*xy.y;
    vec2 pixel=vec2(367.552,593.579)+mat2(153.236,-14.509,32.259,124.19)*xy/w;
    if(abs(d.x)>.80 && abs(d.y)<.105)pixel=vec2(d.x>0.?536.:198.,595.+148.*d.y);
    col=texture2D(ink,vec2(pixel.x/840.,1.-pixel.y/1050.)).rgb;
  }else if(finish==18){
    vec2 uv=mat2(.99595,.08988,-.08988,.99595)*P.xz;
    float mask=texture2D(ink,uv/vec2(1.7688,-.67018)+.5).a;
    if(mask<.45)discard;
    col=vec3(.976,.86,.648)*(.85+.17*soft);
  }else if(finish==19){
    #ifdef SALMON_ROE
    // Follow the refracted sight line to the off-centre oil droplet. The
    // membrane stays depth-writing so tightly packed eggs need no alpha sort.
    vec2 ripple=vec2(cloud(56.*P.xz+37.*P.y),cloud(59.*P.zx-41.*P.y))-.5;
    vec3 film=normalize(n+vec3(ripple.x,ripple.y,-ripple.x)*(.19+.15*tint.x));
    vec3 ray=refract(-v,film,1./1.35);
    float travel=-dot(oilRay,ray);
    float distance=length(oilRay+travel*ray);
    float haze=smoothstep(1.4,4.7,travel);
    float core=(1.-smoothstep(.35-.25*haze,1.26+.54*haze,distance))*(.75-.58*haze);
    // Light through a short path at the edge is honey-coloured. The recessed
    // layer and the contact areas absorb more light than the exposed crowns.
    float edge=1.-facing;
    float crown=smoothstep(.54,.687,P.y);
    float bounced=cloud(29.*(P.xz+.09*ray.xz));
    float glow=.11*soft+.26*tint.x+.19*edge+.57*bounced+.22*ripple.x;
    float caustic=beam(facing-.51,.21)*(1.-soft)*bounced;
    col=mix(vec3(.676,.122,.001),vec3(.883,.469,.032),glow);
    col+=vec3(.16,.29,.066)*caustic;
    col=mix(col,vec3(.768,.128,.014),core);
    col*=.81+.14*crown+.07*ripple.y+.06*n.y;
    col*=1.-.17*rim;
    r=reflect(-v,film);
    float wet=.44*softbox(r,vec3(-3.7,6.6,3.3),vec2(4.2,5.5))
             +.52*softbox(r,vec3(3.6,3.8,-.6),vec2(1.4,5.4))
             +.63*softbox(r,vec3(-.2,5.8,-4.),vec2(5.,2.));
    col=mix(col,vec3(1.,.965,.931),crown*(wet*(.94+.34*tint.y)+.039*key+.11*rim));
    #else
    // A translucent amber core under a wet membrane. Keep the pigment fixed
    // in the tin as the softbox highlight travels across each uneven grain.
    float tone=cloud(9.*P.xz);
    float glow=.34+.41*soft+.18*facing+.07*tone;
    col=mix(vec3(.63,.09,.009),vec3(1.,.437,.065),glow*glow);
    col*=.70+.30*smoothstep(.57,.694,P.y);
    col+=.40*pow(key,3.)+.085*strip*strip+.09*rim+.045*ribbon;
    #endif
  }else if(finish==33){
    col=vec3(.67,.163,.012);
  }else if(finish==20){
    float grain=noise2(floor(vec2(P.x*27.,(P.z+P.y)*630.)));
    col=vec3(.991,.982,.966)*(.35+.29*metal+.21*soft+.085*window+.036*grain);
    col*=1.-.25*beam(P.y-.669,.046);
  }else if(finish==21){
    col=vec3(.73,.766,.698)*(.79+.20*soft)+.052*strip;
  }else if(finish==22){
    col=vec3(.047,.065,.078)+.05*soft;
  }else if(finish==23){
    // EPS beads and a soft falloff towards the recessed floor of the box.
    vec2 uv=P.xz+P.y*vec2(.73,.83);
    float bead=cloud(uv*111.);
    float inside=1.-smoothstep(.97,1.02,max(abs(P.x+.06)/1.21,abs(P.z-.349)/.805));
    col=vec3(.984,.985,1.)*(.711+.21*soft+.071*bead+.029*rim);
    col*=1.-inside*.18*(1.-smoothstep(.16,1.16,P.y));
  }else if(finish==24){
    // White laminate with fine irregular frost anchored in object space.
    vec2 frostUV=P.xz+P.y*vec2(.64,.83);
    float frostAmount=cloud(frostUV*6.)*.65+cloud(frostUV*17.)*.35;
    float speckle=cloud(frostUV*151.);
    col=mix(vec3(.82,.855,.88),vec3(.992,.991,.989),frostAmount);
    col*=.754+.205*soft+.073*top+.055*(speckle-.5);
    col+=.023*rim+.021*key+.011*ribbon;
  }else if(finish==25){
    col=vec3(.977,.982,.985)*(.82+.168*soft)+.032*strip;
  }else if(finish==27){
    float brush=noise2(floor(vec2(P.x+P.z,P.y)*vec2(23.,420.)));
    col=vec3(.997,.99,.982)*(.26+.32*metal+.21*soft+.095*window+.024*brush);
  }else if(finish==28){
    col=vec3(.032,.067,.135)*(.78+.46*soft)+.115*strip+.084*ribbon+.16*rim;
  }else if(finish==29){
    float tone=cloud(19.*P.xz);
    float sheen=pow(key,3.)+.32*pow(.7*strip,3.)+.09*ribbon;
    col=mix(vec3(.032,.030,.029),vec3(.103,.091,.065),tone)*(.29+soft)
      +(.36+.24*tone)*sheen+.072*rim;
    col*=.52+.48*smoothstep(.475,.521,P.y);
  }else if(finish==30){
    // A thick acrylic edge absorbs more light than the broad faces.
    float edge=smoothstep(.04,.79,sheetEdge);
    col=mix(vec3(.58,.65,.71),vec3(.145,.186,.21),edge)+.24*strip+.16*key;
    alpha=.079+.22*rim+.073*strip+.035*key+.52*edge;
  }else if(finish==31){
    col=vec3(.034,.042,.044)+.025*soft+.036*ribbon+.044*strip;
  }else if(finish==32){
    col=vec3(.96,.883,.71);
  }else if(finish==34){
    col=vec3(.082,.25,.68)+vec3(.083,.16,.265)*soft+.056*strip+.061*window;
  }else if(finish==36){
    col=vec3(.16,.88,.57)+.08*soft;
  }else if(finish==37){
    col=vec3(.94,.21,.15)+.09*soft;
  }else if(finish==26){
    col=vec3(.652,.71,.752)*(.8+.24*soft)+.05*strip;
  }else{
    col=vec3(.955,.955,.94)*(.83+.17*soft);
  }
  if(finish>=24 && finish<=26){
    // Occlusion on the lower pack follows the rigid upper pack's footprint.
    vec2 uv=mat2(.99619,.08716,-.08716,.99619)*(vec2(P.x,-P.z)+vec2(.22978,.32748));
    float edge=max(abs(uv.x)-1.22,abs(uv.y)-.765);
    col*=1.-.26*(1.-smoothstep(-.04,.18,edge))*(1.-smoothstep(.243,.28,P.y));
  }
  float occlusion=finish<2?.031:.125;
  col*=1.-occlusion*exp(-max(0.,P.y)*18.);
  #ifdef COLD_BAYS
    // Light falls off towards the rear, between the insulated side walls.
    vec3 local=P-origin;
    vec2 bay=abs(vec2(abs(local.x+.4)-.5845,local.y-.95));
    if(bay.x<.556 && bay.y<.545 && local.z>-.61 && local.z<.602){
      float depth=smoothstep(-.6,.68,local.z);
      col*=.39+.492*depth-.085*smoothstep(.43,.54,max(bay.x,bay.y));
    }
  #endif
  #ifdef WORK_SURFACE
    // These are actual footprint shadows, evaluated on the tray, weighing
    // plate or vacuum bed, even where the initial camera could not see.
    if(finish==2){
      // Warm, rolled metal with soft side reflections and a satin face.
      float sheen=clamp(.24+.27*soft+.45*strip+.23*ribbon+.13*rim-.24*beam(r.x-.31,.29),0.,1.);
      vec3 goldWall=mix(vec3(.49,.291,.086),vec3(1.,.916,.752),sheen);
      vec3 goldFace=mix(vec3(.672,.481,.229),vec3(1.,.929,.797),
        clamp(.11+.60*window+.29*soft+.063*strip+.11*key,0.,1.));
      col=mix(goldWall,goldFace,top)+.12*beam(n.y-.68,.19);
    }
    vec2 uv=P.xz/levels.z+.5;
    if(abs(P.y-levels.x)<.001 && (finish==27 || finish==14)){
      float shade=texture2D(lowerShade,uv).r;
      if(finish==27)col=mix(col,vec3(.856,.847,.835),.41);
      col*=1.-1.36*shade;
      if(finish==14)col*=.91;
    }
    if(abs(P.y-levels.y)<.001 && finish==20)col*=1.-1.25*texture2D(upperShade,uv).r;
  #else
  // Use only the radiance of the matching visible surface, in the original
  // camera coordinates. Depth rejection prevents labels crossing onto backs,
  // the interior, through holes, or from one stacked can onto the next.
  vec3 q=lightSpace.xyz/lightSpace.w*.5+.5;
  float depth=texture2D(referenceDepth,q.xy).x;
  float aligned=dot(normalize(eye-P),v);
  float visible=1.-smoothstep(.00004,.00023,abs(depth-q.z));
  float matchView=smoothstep(.72,1.,aligned)*fidelity;
  #ifdef SALMON_ROE
  // Keep the studio hand-off short so baked glints don't cling to moving eggs.
  matchView=smoothstep(.95,1.,aligned)*fidelity;
  #endif
  float weight=finish==30?0.:visible*matchView;
  #ifdef TC_ROLL
  if(hasArtwork && finish==12)weight=0.;
  #endif
  // The reference already includes reflections transmitted by the sleeve.
  // Fade in the live acrylic highlights as the viewing angle changes.
  if(finish==13)alpha*=1.-matchView;
  vec3 lit=texture2D(studioLight,q.xy).rgb;
  col=mix(col,lit,weight);
  #endif
  #ifdef TC_IMPRINT
    col=imprint(col,(P-origin).xzy*vec3(1.,-1.,1.),soft);
  #endif
  #ifdef WRAPPER
    alpha*=1.-smoothstep(0.,.18,opening);
  #endif
  gl_FragColor=vec4(clamp(col,0.,1.),alpha);
}`

const finishes={
  'Polished fold':1,Champagne:2,'Gilt tin plate':2,'Satin steel':3,'Bright silver':3,'Drawn aluminium':3,
  'Cobalt tin enamel':4,'OT gold ink':5,'Foil ink':5,'Mother of pearl':6,'Black polymer':7,Graphite:7,
  Silicone:8,'Silicone liner':8,'Cardboard core':9,'Release liner':10,'Wound stock':11,'Label print':12,
  'Clear smoked acrylic':13,Porcelain:14,'Lid seal':8,'Key satin':2,
  'Velvet':16,'Charcoal lining':16,'Rubber':16,'Royal Oscietra paper':17,'Printed foil':18,
  'Roe membrane':19,'Salmon bed':33,'Brushed inox':20,'LCD grey':21,'LCD ink':22,'Expanded polystyrene':23,
  'Frozen pouch':24,'Welded film':25,'Frost emboss':26,
  'Cabinet steel':27,'Midnight enamel':28,'Sturgeon roe':29,'Clear pressure plate':30,
  'Display glass':31,'Display warm white':32,Gunmetal:15,
  'Blue LCD':34,'Status green':36,'Stop red':37,'Gauge needle':37
}

// Calibrate the lens with the studio sensor width and principal point.
function studioCamera({photo,direction}){
  const [x,y,z]=photo.position
  const [dx,dy,dz]=direction
  const camera=new PerspectiveCamera(Math.atan(18/photo.lens)*360/Math.PI,1,.25,100)
  camera.position.set(x,z,-y)
  camera.lookAt(new Vector3(x-dx,z-dz,-y+dy))
  camera.updateMatrixWorld()
  camera.projectionMatrix.elements[8]=2*photo.shift[0]
  camera.projectionMatrix.elements[9]=2*photo.shift[1]
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
  return camera
}

export function catalogueView(asset,kit,stage,camera,renderer,scene,view){
  const root=kit.group(stage)
  const fixed=kit.group(root),moving=kit.group(root)
  const ref=studioCamera(asset)
  const reference=new Matrix4().multiplyMatrices(ref.projectionMatrix,ref.matrixWorldInverse)
  const resolution=constrained?512:768
  const target=asset.supports?null:new WebGLRenderTarget(resolution,resolution,{depthTexture:new DepthTexture(resolution,resolution)})
  const {key,hinges=[],lids,supports}=asset
  const [hinge]=hinges
  const imprint=cataloguePrint(key,view,hinge)
  const joints=(lids||hinges).map((h,i)=>({...h,group:i?kit.group(root):moving,points:toPoints(h.moving)}))
  const sheetNormal=new Vector3(0,1,0)
  if(hinge?.axis==='X')sheetNormal.applyAxisAngle(new Vector3(1,0,0),hinge.angle*Math.PI/180)
  const common={
    opening:{value:0},
    sheetNormal:{value:sheetNormal},
    reference:{value:reference},eye:{value:ref.position},studioLight:{value:asset.image},
    referenceDepth:{value:target?.depthTexture},ink:{value:asset.art}
  }
  const baseLight={value:1},lidLight={value:1}
  const box=key==='gift',empty=key==='empty',printed=key==='printed',vacuum=key.startsWith('vacuum')
  const upright=key==='roe'||key==='cooler'
  const origin=new Vector3(-asset.center[0],-asset.center[2],asset.center[1])
  common.origin={value:origin}
  if(supports){
    common.levels={value:new Vector3(supports[0],supports[1]??-1,asset.span)}
    common.lowerShade={value:null}
    common.upperShade={value:null}
  }
  const bytes=unzlibSync(Uint8Array.from(atob(asset.data),s=>s.charCodeAt(0)))
  const overlays=[]
  const display={}
  let cursor=0,oilOffset=0
  for(const [name,count,length,moves] of asset.groups){
    const rows=new Int16Array(bytes.buffer,bytes.byteOffset+cursor,count*6)
    cursor+=rows.byteLength
    const index=new Uint16Array(bytes.buffer,bytes.byteOffset+cursor,length)
    cursor+=index.byteLength
    const geometry=new BufferGeometry()
    for(let i=6;i<rows.length;i++)rows[i]+=rows[i-6]
    for(let i=1;i<length;i++)index[i]+=index[i-1]
    // Blender Z up to Three.js Y up. One scale for all materials and parts.
    for(const [key,start,unit] of [['position',0,asset.units||10000],['normal',3,127]]){
      const array=new Float32Array(count*3)
      for(let j=start,i=0;i<array.length;j+=6,i+=3){
        array[i]=rows[j]/unit
        array[i+1]=rows[j+2]/unit
        array[i+2]=-rows[j+1]/unit
      }
      geometry.setAttribute(key,new BufferAttribute(array,3))
    }
    geometry.setIndex(new BufferAttribute(index.slice(),1))
    const finish=key==='opener' && name==='Champagne'?0:
      name==='Graphite' && key!=='spatula'?15:finishes[name]
    if(finish===undefined)throw Error('Missing finish '+name)
    const salmon=key==='roe' && finish===19 && asset.roeFaces && asset.roeOil
    if(salmon){
      // The exporter keeps whole eggs together in each 16-bit index batch.
      const oil=new BufferAttribute(new Float32Array(count*4),4)
      const stride=asset.roeFaces*3
      for(let start=0;start<length;start+=stride){
        const [x,y,z,r]=asset.roeOil.slice(oilOffset,oilOffset+4)
        oilOffset+=4
        for(let i=start;i<start+stride;i++)oil.setXYZW(index[i],x,z,-y,r)
      }
      geometry.setAttribute('oil',oil)
    }
    const wrapper=key==='sterile' && (finish===13 || finish===14)
    const transparent=finish===13 || finish===30 || wrapper
    const material=new ShaderMaterial({vertexShader,fragmentShader,uniforms:{...common,finish:{value:finish},fidelity:moves?lidLight:baseLight},
      defines:salmon?{SALMON_ROE:1}:supports?{WORK_SURFACE:1}:key==='cold-table'?{COLD_BAYS:1}:asset.key==='125g'?{AJAR:1}:asset.key==='easy-open'?{PULL_TAB:1}:{},
      side:DoubleSide,transparent,depthWrite:!transparent,forceSinglePass:true})
    if(wrapper)material.defines.WRAPPER=1
    if(key==='stapled' && finish===3)material.defines.CLIP=1
    imprint?.(material,finish,moves)
    const mesh=kit.mesh(moves?(joints[moves-1]?.group??moving):fixed,geometry,material)
    if(asset.panel)display[name]=mesh
    if(key==='easy-open')mesh.userData.peel=moves
    // Transparent acrylic and the cutout foil decal have no opaque depth.
    if(finish===13 || finish===30 || finish===18)overlays.push(mesh)
  }
  // Rasterise the actual mesh once for occlusion in the original studio pose.
  // Never reuse a stale depth map after a WebGL context restore.
  if(supports){
    function shadowMap(i){
      const start=cursor+65536*(i+1)
      const map=new DataTexture(bytes.slice(start,start+65536),256,256,RedFormat)
      map.minFilter=map.magFilter=LinearFilter
      map.needsUpdate=true
      return map
    }
    common.lowerShade.value=shadowMap(0)
    common.upperShade.value=supports.length>1?shadowMap(1):common.lowerShade.value
  }
  function depthPass(){
    if(supports)return
    const saved=renderer.getRenderTarget()
    const pass=new MeshDepthMaterial({side:DoubleSide})
    scene.overrideMaterial=pass
    renderer.setRenderTarget(target)
    try{
      for(const mesh of overlays)mesh.visible=false
      renderer.render(scene,ref)
    }finally{
      for(const mesh of overlays)mesh.visible=true
      renderer.setRenderTarget(saved)
      scene.overrideMaterial=null
      pass.dispose()
    }
  }
  depthPass()
  const shadowRoot=kit.group(root)
  const shade=kit.texture(ctx=>{
    const pixels=ctx.createImageData(256,256)
    for(let i=0;i<65536;i++)pixels.data[i*4+3]=bytes[cursor+i]
    ctx.putImageData(pixels,0,0)
  },256,256)
  shade.opacity=key==='opener'?.55:.88
  kit.plane(shadowRoot,shade,asset.span,asset.span,.007,-.001,.008,-Math.PI/2).renderOrder=-2
  const contact=empty && kit.shadow(shadowRoot,2.77,2.77,origin.x-.7,-.002,origin.z-.38,.35)
  const bed=kit.group(root)
  for(const joint of joints){
    const [x,y,z]=joint.pivot
    joint.pivot=origin.clone().add(new Vector3(x,z,-y))
    joint.group.position.copy(joint.pivot)
    for(const mesh of joint.group.children)mesh.position.copy(joint.pivot).negate()
  }
  const pivot=joints.length?joints[0].pivot:
    empty?origin.clone().add(new Vector3(1.01,0,.88)):new Vector3(0,printed?.48:.61,0)
  if(!joints.length){
    for(const mesh of moving.children)mesh.position.copy(pivot).negate()
    moving.position.copy(pivot)
  }
  const peel=key==='easy-open'?pullTab(moving,bed,kit,view):null
  const liftCovers=lids && covers(key,joints,bed,kit,view,origin)
  function articulate(open,right){
    common.opening.value=open
    if(peel){
      peel.draw(open)
    }else if(liftCovers){
      liftCovers(open)
    }else if(hinge){
      for(const [i,joint] of joints.entries()){
        const amount=i?right:open
        joint.group.rotation[joint.axis==='X'?'x':'y']=(amount-1)*joint.angle*Math.PI/180
      }
    }else if(empty){
      const t=1-open
      const {aspect}=proportions(view.dataset.size)
      // Preserve the Prestige height/diameter ratio when the lid is seated.
      const height=2.138*.815/3.11*aspect
      fixed.scale.y=(height-.029)/.503
      moving.rotation.x=t*Math.PI
      moving.position.set(pivot.x-1.71*t,height*t+1.47*Math.sin(t*Math.PI),pivot.z-1.26*t)
      shade.opacity=.88*open
      contact.visible=t>0
      contact.material.opacity=.21*t
    }else if(printed || vacuum){
      moving.rotation.set(.79*open,-.12*open,-.1*open)
      moving.position.copy(pivot).addScaledVector(travel,open)
      if(open>.01 && !bed.children.length){
        const radius=printed?1.204:1.168
        const height=key==='vacuum-black'?.47:printed?.613:.61
        const scale=radius/1.422
        bed.scale.setScalar(scale)
        bed.position.y=height-.648*scale
        pearls(bed,kit,view.clientWidth<760,1)
      }
      bed.visible=open>.01
    }
    if(!hinge && !peel && !lids)lidLight.value=baseLight.value*(empty?open:1-open)
  }
  const travel=new Vector3(.84,1.47,-1.32)
  function restore(){
    const visible=root.visible
    root.visible=true
    for(const child of stage.children)if(child!==root)child.visible=false
    shadowRoot.visible=bed.visible=false
    fixed.scale.setScalar(1)
    moving.position.copy(pivot)
    moving.rotation.set(0,0,0)
    common.opening.value=0
    peel?.draw(0)
    for(const joint of joints){
      joint.group.position.copy(joint.pivot)
      joint.group.rotation.set(0,0,0)
    }
    moving.scale.setScalar(1)
    depthPass()
    shadowRoot.visible=true
    root.visible=visible
  }
  function toPoints(bounds){
    const points=[]
    for(let i=0;i<bounds.length;i+=3)points.push(new Vector3(bounds[i],bounds[i+2],-bounds[i+1]))
    return points
  }
  const points=toPoints(asset.bounds)
  const fixedPoints=asset.fixed?toPoints(asset.fixed):points
  const [x,y,z]=asset.direction
  const yaw=Math.atan2(x,-y),pitch=Math.atan2(z,Math.hypot(x,y))
  const center=new Vector3(0,Math.max(...points.map(p=>p.y))/2,0)
  const normal=new Vector3(x,z,-y).normalize()
  const distance=ref.position.clone().sub(center).dot(normal)
  const targetCenter=ref.position.clone().addScaledVector(normal,-distance)
  const projected=new Vector3(),look=new Vector3()
  const detailCenter=origin.clone().add(new Vector3(0,.45,0))
  function draw(angle,tilt,open,detail,rightOpen=open){
    articulate(open,rightOpen)
    const a=angle+yaw,el=Math.max(.12,Math.min(1.55,pitch+tilt))
    const offset=1-Math.cos(angle)*Math.cos(tilt)
    const motion=upright?1-open:key==='125g'?Math.abs(2*open-1):lids||peel?open:0
    const change=Math.max(hinge?1-Math.min(open,rightOpen):0,Math.min(1,offset*7),Math.min(1,motion*4))
    if(hinge){
      // Drop the reference lighting before the moving doors expose new surfaces.
      baseLight.value=Math.max(0,1-change*4)**2
      lidLight.value=baseLight.value
    }
    if(lids||peel){
      // Remove the reference shadows as the hidden surfaces become visible.
      baseLight.value=upright?Math.max(0,1-change*6)**2:Math.max(0,1-motion*5)
      lidLight.value=baseLight.value
    }
    const unfold=box||empty?1-open:printed||vacuum?open:0
    const settle=Math.max(change,unfold)
    look.copy(targetCenter).lerp(center,settle)
    if(empty){
      look.x-=unfold*.855
      look.z-=unfold*.63
      look.y+=Math.sin(unfold*Math.PI)*.77
    }
    if(box)look.y-=unfold*.93
    if(printed||vacuum)look.addScaledVector(travel,open*.59)
    if(detail)look.lerp(detailCenter,.94)
    camera.position.set(Math.cos(el)*Math.sin(a),Math.sin(el),Math.cos(el)*Math.cos(a)).multiplyScalar(distance).add(look)
    camera.lookAt(look)
    camera.updateMatrixWorld()
    let left=Infinity,right=-Infinity,bottom=Infinity,top=-Infinity
    function measure(p,joint){
      projected.copy(p)
      if(joint)projected.sub(joint.pivot).applyMatrix4(joint.group.matrix)
      projected.applyMatrix4(camera.matrixWorldInverse)
      const u=-projected.x/projected.z,v=-projected.y/projected.z
      left=Math.min(left,u);right=Math.max(right,u)
      bottom=Math.min(bottom,v);top=Math.max(top,v)
    }
    for(const p of fixedPoints)measure(p)
    for(const joint of joints){
      joint.group.updateMatrix()
      for(const p of joint.points)measure(p,joint)
    }
    if(peel)for(const p of peel.points)measure(p)
    const original=36/asset.photo.lens
    const minSide=Math.min(camera.aspect,1)
    const free=Math.max((right-left)/camera.aspect,top-bottom,original*.64/minSide)/.8
    let field=original/minSide
    if(!box && !empty && !printed && !vacuum)field+=(free-field)*change
    if(box)field*=detail?.65:1-.23*unfold
    if(empty)field*=1-.28*unfold**4
    if(printed||vacuum)field*=1+.76*open
    camera.fov=Math.atan(field/2)*360/Math.PI
    camera.updateProjectionMatrix()
    const m=camera.projectionMatrix.elements
    const recenter=(box||empty||printed||vacuum)?0:change
    m[8]=2*asset.photo.shift[0]*(1-settle)*original/(field*camera.aspect)+(right+left)*recenter/(field*camera.aspect)
    m[9]=2*asset.photo.shift[1]*(1-settle)*original/field+(top+bottom)*recenter/field
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
    renderer.render(scene,camera)
  }
  // The body and contents occlude the lid when viewed from behind.
  function pick(x,y){
    const ray=new Raycaster()
    ray.setFromCamera({x,y},camera)
    const groups=joints.length?joints.map(j=>j.group):[moving]
    // The bent sheet may extend outside its closed bounding sphere.
    if(peel)for(const mesh of moving.children)mesh.geometry.computeBoundingSphere()
    const [hit]=ray.intersectObjects([fixed,...groups,...(bed.visible?[bed]:[])],true)
      .filter(({object})=>!object.material.defines?.WRAPPER)
    if(!hit)return
    if(groups.includes(hit.object.parent))return 'lid'
    if(asset.panel){
      const p=hit.point.sub(origin)
      for(const [id,[x,y,z]] of Object.entries(asset.panel.buttons)){
        if(Math.hypot(p.x-x,p.y-z,p.z+y)<.154)return id
      }
    }
  }
  return {draw,root,restore,pick,display,origin}
}
