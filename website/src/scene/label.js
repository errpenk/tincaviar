import {BufferGeometry, DoubleSide, Float32BufferAttribute, RingGeometry, ShaderMaterial, TextureLoader} from 'three'

const url=new URL('products/tc-cofanetto.jpg',document.currentScript.src)
const radius=1.253
let reference
// Read the circular print directly in the coordinate system of the supplied
// photograph. Nothing outside the paper label and its two seals is projected.
function paper(photo,seal=false){
  return new ShaderMaterial({
    uniforms:{photo:{value:photo},seal:{value:seal}},side:DoubleSide,
    vertexShader:`
      varying vec2 at,face;
      varying vec3 N,V;
      void main(){
        at=uv;
        face=position.xz/${radius};
        vec4 mv=modelViewMatrix*vec4(position,1.);
        N=normalMatrix*normal;
        V=-mv.xyz;
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      uniform sampler2D photo;
      uniform bool seal;
      varying vec2 at,face;
      varying vec3 N,V;
      // Fit both foil circles in the source photograph. Undo its perspective
      // before the 3D camera projects the lid from a new viewing angle.
      vec2 paperUV(vec2 p){
        float w=1.+.00731*p.x-.054*p.y;
        vec2 xy=vec2(367.552,593.579)+mat2(153.236,-14.509,32.259,124.19)*p/w;
        return vec2(xy.x/840.,1.-xy.y/1050.);
      }
      void main(){
        vec3 r=reflect(-normalize(V),normalize(N));
        vec2 uv=seal ? vec2(at.x,1.-at.y) : paperUV(face);
        vec3 print=texture2D(photo,uv).rgb;
        // Leave the narrow lower arc of the grey stock unprinted. Keep the
        // large curved lettering and the foil keyline on either side of it.
        float d=length(face);
        vec2 dir=face/max(d,.001);
        float margin=smoothstep(.781,.803,d)*(1.-smoothstep(.864,.875,d))
          *smoothstep(.754,.804,dir.y);
        if(!seal)print=mix(print,texture2D(photo,paperUV(dir*.792)).rgb,margin);
        float gloss=exp(-pow(abs(4.5*(uv.x-.4)+.67*r.x+.36*r.y),2.));
        gl_FragColor=vec4(print*(.944+.061*gloss)+.018*gloss,1.);
      }`
  })
}
function addArtwork(kit,pack,photo){
  const root=kit.group(pack.lid)
  root.rotation.y=-.107
  const ink=paper(photo,true)
  const disk=new RingGeometry(0,radius,192)
  disk.rotateX(-Math.PI/2)
  kit.mesh(root,disk,paper(photo),0,.24,0)
  // Follow the shoulder, rolled edge and vertical drop with a continuous
  // strip, leaving a little clearance for both styles of lid.
  const path=[[1.222,.241],[1.28,.247],[1.32,.27],[1.35,.275],[1.454,.276],
    [1.476,.273],[1.509,.259],[1.535,.239],[1.55,.222],[1.557,.196],
    [1.557,.088],[1.565,.045],[1.564,.016],[1.544,-.005],[1.50,-.031],[1.49,-.13]]
  for(const s of [-1,1]){
    const vertices=[],uvs=[],index=[],n=16
    for(const [i,[r,y]] of path.entries()){
      for(let j=0;j<=n;j++){
        const f=j/n-.5,z=f*(.327+.068*Math.exp(-i))
        vertices.push(s*Math.sqrt(r*r-z*z),y,z)
        const t=Math.min(1,(r-1.222)/.335)
        const px=s===1?519+31*t:216-41*t
        const py=s===1?578-1.2*t:610+6*t
        uvs.push((px+6.6*f)/840,(py+30*f)/1050)
        const a=i*(n+1)+j
        if(i && j)index.push(a-n-2,a-1,a,a-n-2,a,a-n-1)
      }
    }
    const strip=new BufferGeometry()
    strip.setIndex(index)
    strip.setAttribute('position',new Float32BufferAttribute(vertices,3))
    strip.setAttribute('uv',new Float32BufferAttribute(uvs,2))
    strip.computeVertexNormals()
    kit.mesh(root,strip,ink)
  }
  return root
}

// A customer's uploaded artwork always takes priority. An unavailable or
// still loading texture leaves the normal TinCaviar artwork in place.
export function giftPrint(kit,pack,enabled,redraw){
  pack.example=enabled
  if(pack.paper){
    pack.paper.visible=enabled
    pack.print.visible=!enabled
  }else if(enabled && !pack.labelReady){
    reference??=new TextureLoader().loadAsync(url.href)
    pack.labelReady=reference.then(photo=>{
      photo.anisotropy=4
      pack.paper=addArtwork(kit,pack,photo)
      pack.paper.visible=pack.example
      pack.print.visible=!pack.example
      redraw()
    }).catch(()=>{pack.print.visible=true})
  }
}
