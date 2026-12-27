"""Service pieces on a dry stone ledge overlooking a mountain stream."""
import random
import numpy as np
from mathutils.bvhtree import BVHTree
from math import sin,hypot,exp
import bpy
from mathutils import noise
from habitat import scan,uv_layer
from accessories import mesh
from studio import mat


def shade_surface(tree,light):
    """Attenuate diffuse and glossy light together, preserving the surface grain."""
    shade=tree.nodes.new('ShaderNodeMixShader')
    tree.links.new(light,shade.inputs[0])
    tree.links.new(tree.nodes['Principled BSDF'].outputs[0],shade.inputs[2])
    tree.links.new(shade.outputs[0],tree.nodes['Material Output'].inputs['Surface'])


def base_shade(material,height):
    """Pick up the dark reflection of the stone at the base of each object."""
    tree=material.node_tree
    position=tree.nodes.new('ShaderNodeSeparateXYZ')
    tree.links.new(tree.nodes.new('ShaderNodeNewGeometry').outputs['Position'],position.inputs[0])
    fade=tree.nodes.new('ShaderNodeMapRange')
    fade.interpolation_type='SMOOTHERSTEP'
    fade.inputs['From Max'].default_value=height
    fade.inputs['To Min'].default_value=.29
    tree.links.new(position.outputs['Z'],fade.inputs['Value'])
    shade_surface(tree,fade.outputs[0])


def contact_shade(tree):
    # Short occlusion rays keep the dark core close to the actual mesh.
    # The canopy lights still determine the direction and length of the cast shadows.
    occlusion=tree.nodes.new('ShaderNodeAmbientOcclusion')
    occlusion.samples=12
    occlusion.inputs['Distance'].default_value=.101
    falloff=tree.nodes.new('ShaderNodeMath')
    falloff.operation='POWER'
    # Strengthen only the occlusion under the bowl. Return smoothly to the
    # original response before the handle, tin or key.
    coord=tree.nodes.new('ShaderNodeTexCoord')
    coord.object=bpy.data.objects['Hand polished shell']
    radial=tree.nodes.new('ShaderNodeVectorMath')
    radial.operation='DISTANCE'
    radial.inputs[1].default_value=(-1.08,0,0)
    tree.links.new(coord.outputs['Object'],radial.inputs[0])
    strength=tree.nodes.new('ShaderNodeMapRange')
    strength.interpolation_type='SMOOTHERSTEP'
    strength.inputs['From Min'].default_value=.21
    strength.inputs['From Max'].default_value=.53
    strength.inputs['To Min'].default_value=5.7
    strength.inputs['To Max'].default_value=3.55
    tree.links.new(radial.outputs['Value'],strength.inputs['Value'])
    tree.links.new(strength.outputs[0],falloff.inputs[1])
    tree.links.new(occlusion.outputs['AO'],falloff.inputs[0])
    shade_surface(tree,falloff.outputs[0])


def ledge():
    stone=mat('Weathered stream bank','#162022',.055,.565)
    tree=stone.node_tree
    bs=tree.nodes['Principled BSDF'].inputs
    bs['Specular IOR Level'].default_value=.333
    heights=scan(stone,'dark_rock','2k',(1.39,1.89,2.11),.77)
    h,w=heights.shape
    # Wet stone is glossier near the waterline. The transition follows the
    # actual elevation of the crevices instead of tracing a uniform border.
    xyz=tree.nodes.new('ShaderNodeSeparateXYZ')
    tree.links.new(tree.nodes.new('ShaderNodeNewGeometry').outputs['Position'],xyz.inputs[0])
    damp=tree.nodes.new('ShaderNodeMapRange')
    damp.inputs['From Min'].default_value=-.14
    damp.inputs['From Max'].default_value=-.006
    damp.inputs['To Min'].default_value=.22
    damp.inputs['To Max'].default_value=.405
    tree.links.new(xyz.outputs['Z'],damp.inputs['Value'])
    tree.links.new(damp.outputs[0],bs['Roughness'])
    contact_shade(tree)
    # Retain channels from the scan under the products. The tops of the
    # ridges share a bearing plane so the tin and opener cannot rock.
    def smooth(t):
        t=min(1,max(0,t))
        return t*t*(3-2*t)
    verts,faces,uvs=[],[],[]
    n,m=292,352
    for j in range(m):
        y=-8+13*j/(m-1)
        for i in range(n):
            x=-4.5+10.5*i/(n-1)
            u=.53+.145*x+.047*y
            v=.58-.057*x+.174*y
            detail=heights[int((v%1)*h),int((u%1)*w)]-.69
            s=noise.fractal((x*.92+y*.25,y*1.35-x*.45,3.8),.9,2,5)
            t=noise.fractal((x*1.4-y*.28,y*5.2+x*2.35,1.35),.86,2,4)
            headland=2.2*((abs(x/2.29)**3.1+abs(y/2.25)**3.1)**(1/3.1)-1)
            bank=max(.24-x-.36*y,y-.79*x+.4)
            edge=min(headland,bank)+.33*s+.074*t+.14*sin(x*2.3+y*2.06)
            clearance=min(hypot(x+.55,y-.47)-1.13,
                hypot(max(0,abs(x-1.21)-.45),max(0,abs(y-.525)-.73)),
                hypot(max(0,abs(x-.14)-1.62),max(0,abs(y+1.26)-.41)))
            exposed=smooth((clearance-.068)/.45)
            shelf=.15*detail+.13*s+.084*t-.043
            shelf-=.062*smooth((edge+.38)*8)+.20*smooth((edge+.18)*6)
            shelf-=1.55*smooth((edge-.04)*1.5)
            z=exposed*shelf+(1-exposed)*.095*min(0,detail)
            verts.append((x,y,z))
            uvs.append((u,v))
            k=len(verts)-1
            if i and j:faces.extend(((k-n-1,k-n,k),(k-n-1,k,k-1)))
    slab=mesh('Schist serving ledge',verts,faces,stone)
    uv_layer(slab.data,uvs)
    return BVHTree.FromPolygons(verts,faces,all_triangles=True)


def bed():
    """Displace the riverbed, exposing gravel and cobbles at different depths."""
    material=mat('Water-worn gravel','#524945',0,.67)
    relief=scan(material,'ganges_river_pebbles','2k',(.39,.42,.394),.79)
    h,w=relief.shape
    # A shallow bar fading into a deeper channel away from the bank.
    n,m=412,368
    X,Y=np.meshgrid(np.linspace(-10,6,n),np.linspace(-8,9,m))
    u,v=.6+X*.112+Y*.023,.21+Y*.112-X*.023
    detail=relief[((v%1)*h).astype(int),((u%1)*w).astype(int)]
    depth=.41+np.maximum(0,-X-2.2)*.128+.13*np.sin(1.34*Y-.64*X)
    Z=-.22-depth+.4*(detail-.55)
    geo=mesh('Riverbed',np.stack((X,Y,Z),axis=-1).reshape(-1,3),
             [(t-n-1,t-n,t,t-1) for t in range(n,n*m) if t%n],material).data
    uv_layer(geo,np.stack((u,v),axis=-1).reshape(-1,2))


def stream():
    # A closed body of nearly clear water. Shadows, refraction and optical
    # depth all depend on the actual shape of the bed and rock shelf.
    water=mat('Stream water','#fcffff',0,.021)
    tree=water.node_tree
    shader=tree.nodes['Principled BSDF'].inputs
    shader['Transmission Weight'].default_value=1
    shader['IOR'].default_value=1.333
    dye=tree.nodes.new('ShaderNodeVolumeAbsorption')
    dye.inputs['Color'].default_value=(.19,.62,.68,1)
    dye.inputs['Density'].default_value=1.21
    tree.links.new(dye.outputs[0],tree.nodes['Material Output'].inputs['Volume'])

    # Long changes in flow direction break into finer wavelets against the
    # upstream edge. The lee behind the ledge is almost still.
    n,m=454,436
    verts,faces=[],[]
    for j in range(m):
        y=-8+17*j/(m-1)
        for i in range(n):
            x=-10+16*i/(n-1)
            u=x+.44*y
            v=y-.44*x
            turn=noise.noise((u*.53,v*.61,1.3))
            eddy=noise.fractal((1.44*u+turn,v*2.7+turn,4.3),.78,2.1,3)
            wake=hypot(x+2.06,y-.93)
            wind=.64+.49*turn+.35*sin(u-.58*v)
            z=-.221+.035*turn+.026*wind*eddy
            z+=.011*sin(21*wake+3.45*eddy)*exp(-1.35*wake)
            z+=.005*sin(11*v+6*turn+.8*eddy)*wind
            verts.append((x,y,z))
            t=len(verts)-1
            if i and j:faces.append((t-n-1,t-n,t,t-1))
    border=[*range(n),*range(2*n-1,m*n,n),*range(n*m-2,n*(m-1)-1,-1),*range(n*(m-2),0,-n)]
    bottom=len(verts)
    for k,i in enumerate(border):
        verts.append((*verts[i][:2],-3))
        q=(k+1)%len(border)
        faces.append((i,bottom+k,bottom+q,border[q]))
    faces.append(tuple(reversed(range(bottom,len(verts)))))
    mesh('Shallows',verts,faces,water)


def beads(surface):
    # Small beads of spray settle on the actual exposed rock, out of the
    # contact zone. Orient each drop along the local face normal.
    rng=random.Random(631)
    mist=mat('Water droplets','#ffffff',0,.045)
    bs=mist.node_tree.nodes['Principled BSDF'].inputs
    bs['IOR'].default_value=1.333
    bs['Transmission Weight'].default_value=1
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3,radius=1)
    template=bpy.context.object
    template.data.materials.append(mist)
    for poly in template.data.polygons:poly.use_smooth=True
    for cx,cy,radius,count in [(-1.85,.56,.035,6),(-1.54,-.58,.026,7),
                               (-1.24,-1.99,.032,5),(1.85,-.56,.024,4),
                               (1.25,-1.87,.022,6),(.6,1.62,.026,4)]:
        for i in range(count):
            x,y=cx+rng.uniform(-.135,.135),cy+rng.uniform(-.125,.125)
            p,normal,_,_=surface.ray_cast((x,y,1),(0,0,-1))
            if p is None or p.z<-.132 or normal.z<.84:continue
            r=radius*(rng.uniform(.21,.61) if i else 1)
            drop=template.copy()
            drop.name='Stream spray'
            # Tiny clear drops transmit light through to the stone.
            drop.visible_shadow=False
            drop.scale=(r,r*rng.uniform(.82,1.15),r*.62)
            drop.rotation_euler=normal.to_track_quat('Z','Y').to_euler()
            drop.location=p-normal*(.134*r)
            bpy.context.collection.objects.link(drop)
    bpy.data.objects.remove(template,do_unlink=True)


def rest_spoon(surface):
    """Pitch the rigid spoon until the bowl and the handle both touch stone."""
    spoon=bpy.data.objects['Hand polished shell']
    model=spoon.evaluated_get(bpy.context.evaluated_depsgraph_get())
    underside=[v.co.copy() for v in model.data.vertices if v.co.z<.035]
    def gap(v):
        p=spoon.matrix_world@v
        hit=surface.ray_cast((p.x,p.y,1),(0,0,-1))[0]
        return p.z-hit.z,v.x*spoon.scale.x

    # Re-evaluate the lowest point on each end after each small rotation.
    # Both feet must be supported, even when the bowl spans a fissure.
    for _ in range(6):
        bpy.context.view_layer.update()
        bowl,x=min(gap(v) for v in underside if v.x<0)
        handle,y=min(gap(v) for v in underside if v.x>0)
        if max(abs(bowl),abs(handle))<1e-6:return
        tilt=(handle-bowl)/(y-x)
        spoon.rotation_euler.y+=tilt
        spoon.location.z+=tilt*x-bowl
    raise ValueError('Spoon does not rest on both ends')


def lower_bowl(surface):
    """Make this bowl shallower while preserving shell thickness and the handle."""
    spoon=bpy.data.objects['Hand polished shell']
    geo=spoon.data
    geo.use_auto_texspace=False  # Keep the nacre pattern fixed.
    def weight(x):
        t=min(1.,max(0.,(-x-.45)/.34))
        return t*t*(3-2*t)

    # Move the inside and outside of the shell together, easing into the neck.
    sections={}
    for v in geo.vertices:
        x,y,z=v.co
        if x<-.45:sections.setdefault((x,round(y,6)),[]).append(v)
    for (x,y),pair in sections.items():
        mid=sum(v.co.z for v in pair)/len(pair)
        for v in pair:v.co.z-=.51*weight(x)*(mid-.02)

    # Fit the subdivided underside to the ledge without tilting the handle.
    for _ in range(4):
        geo.update()
        model=spoon.evaluated_get(bpy.context.evaluated_depsgraph_get())
        pts=(spoon.matrix_world@v.co for v in model.data.vertices if v.co.x<-.78)
        gap=min(p.z-surface.ray_cast((p.x,p.y,1),(0,0,-1))[0].z for p in pts)
        if abs(gap)<1e-6:return
        for (x,y),pair in sections.items():
            for v in pair:v.co.z-=gap*weight(x)/spoon.scale.z
    raise ValueError('Bowl does not meet the ledge')


def set_scene():
    surface=ledge()
    rest_spoon(surface)
    beads(surface)
    bed()
    stream()
    return surface
