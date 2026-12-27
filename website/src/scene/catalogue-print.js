import {CanvasTexture,Matrix4,Vector3} from 'three'
import surfaces from './surfaces.json' with {type:'json'}

// Keep the artwork in the exported mesh's coordinates, before its hinge or
// the viewer transform. The same projection follows a lid through a full turn.
function panel(x,y,z,width,angle=0,parent=new Matrix4(),flipX=1,flipY=1){
  const pose=new Matrix4().makeRotationZ(angle).setPosition(x,y,z)
  pose.scale(new Vector3(width*flipX,width*flipY,1))
  return pose.premultiply(parent).invert()
}
function layout(key,hinge){
  if(key==='labels')return {type:'label'}
  if(key==='empty')return {type:'metal',panels:[panel(1.01,-.88,0,1.41474,0,undefined,1,-1)]}
  if(key==='roe'){
    const cover=new Matrix4().makeRotationX(76*Math.PI/180).setPosition(.24,1.58,1.133)
    return {type:'metal',panels:[panel(0,0,-.022,1.6863,0,cover,-1)]}
  }
  const planes=surfaces[key]
  if(!planes)return
  const print={type:planes[0][0],panels:planes.map(([,x,y,z,width,angle])=>panel(x,y,z,width,angle))}
  if(key==='gift'){
    // Measure the outer face from the same rear edge used for articulation.
    const lid=new Matrix4().makeRotationX(hinge.angle*Math.PI/180).setPosition(...hinge.pivot)
    print.cover={type:'case',panels:[panel(0,-hinge.pivot[1],.282,2.18,0,lid)]}
  }
  return print
}

// A single viewer may cache all three vacuum finishes. Share each map and
// request only one repaint when an upload is changed or removed.
function printMaps(view){
  const maps=new Map()
  function update(type,{artwork,hasArtwork}){
    const canvas=window.TinPrint?.stamp(type)
    artwork.value?.dispose()
    artwork.value=canvas?new CanvasTexture(canvas):null
    hasArtwork.value=!!canvas
    if(canvas)artwork.value.anisotropy=4
  }
  window.addEventListener('tc-print',()=>{
    for(const [type,uniforms] of maps)update(type,uniforms)
    view.dispatchEvent(new CustomEvent('design',{detail:'imprint'}))
  })
  return type=>{
    if(!maps.has(type)){
      const uniforms={artwork:{value:null},hasArtwork:{value:false}}
      maps.set(type,uniforms)
      update(type,uniforms)
    }
    return maps.get(type)
  }
}

export function cataloguePrint(key,view,hinge){
  const layoutForKey=layout(key,hinge)
  if(!layoutForKey)return
  const texture=view.cataloguePrintMaps??=printMaps(view)
  return (material,finish,moving)=>{
    const {type,panels}=moving && layoutForKey.cover || layoutForKey
    if(type==='metal' && finish!==2 && finish!==3)return
    if(type==='tin' && ![2,15,18].includes(finish))return
    if(type==='case' && finish!==15)return
    if(type==='royal' && finish!==17)return
    if(type==='label' && finish!==5 && finish!==12)return
    Object.assign(material.uniforms,texture(type))
    material.defines.TC_IMPRINT=1
    if(type==='label')material.defines.TC_ROLL=1
    else{
      material.defines.TC_PANELS=panels.length
      material.uniforms.printPanels={value:panels}
      if(type==='tin')material.defines.TC_FOIL=1
      if(type==='case')material.defines.TC_COVER=1
    }
  }
}

// Composite after the photographic lighting pass so the old lettering is
// replaced at the initial camera position as well as in the live material.
export const printShader=`
#ifdef TC_IMPRINT
uniform sampler2D artwork;
uniform bool hasArtwork;
#ifdef TC_PANELS
uniform mat4 printPanels[TC_PANELS];
#endif
vec3 imprint(vec3 col,vec3 p,float soft){
  if(!hasArtwork)return col;
  vec2 uv=vec2(2.);
  #ifdef TC_ROLL
    // Invert the two radii of the continuous paper strip in accessories.labels.
    float radius=4.6/6.28318530718;
    vec2 d=p.xy-vec2(-.72,.24);
    float r=abs(length(d)-radius)<.017?radius:4.42;
    float u=atan(d.x,r-radius-d.y)*r;
    uv=vec2((fract(u/1.15)-.5)*1.15/.752,(p.z-.675)/.196);
  #else
    for(int i=0;i<TC_PANELS;i++){
      vec3 local=(printPanels[i]*vec4(p,1.)).xyz;
      if(abs(local.z)<.01)uv=local.xy;
    }
    if(uv.x>1.)return col;
  #endif
  // Sample before clipping so texture derivatives stay valid at every edge.
  vec4 mark=texture2D(artwork,uv+.5);
  #if defined(TC_COVER) || defined(TC_ROLL)
    if(any(greaterThan(abs(uv),vec2(.5))))return col;
  #else
    if(length(uv)>.5)return col;
  #endif
  #ifdef TC_FOIL
    // The widest hairline ends at .455 of the transfer's diameter.
    if(finish==2 || finish==18){
      if(length(uv)<.46)discard;
      return col;
    }
  #endif
  #ifdef TC_ROLL
    if(finish==5)discard;
    // Let the black label stock continue through the transfer's blank margin.
    vec3 stock=texture2D(artwork,vec2(.01)).rgb;
    mark.a*=smoothstep(0.,.03,distance(mark.rgb,stock));
  #endif
  return mix(col,mark.rgb*(.91+.09*soft),mark.a);
}
#endif
`
