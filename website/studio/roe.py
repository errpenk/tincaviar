"""Small, graded pearls. Positions and radii are fixed before the camera moves."""
from math import floor, sqrt, cos, sin, hypot, tau
import random

GRADE_LIMIT=.30
GRADE_SIGMA=.20
TROUT_RATIO=.051


def settle(wall, mean, seed, *, density=.768, iterations=500):
    """Pack a circular layer below the rolled lip. Every summit is at z=0."""
    rng=random.Random(seed)
    grains=[]
    count=round(density*(wall/mean)**2)
    for i in range(count):
        r=rng.gauss(mean,GRADE_SIGMA*mean)
        while abs(r-mean)>GRADE_LIMIT*mean:
            r=rng.gauss(mean,GRADE_SIGMA*mean)
        rho=sqrt((i+.5)/count)*(wall-mean)
        theta=2.39996323*i
        grains.append([rho*cos(theta)+rng.uniform(-mean,mean),
                       rho*sin(theta)+rng.uniform(-mean,mean),-r,r])
    # Resolve lateral contacts only. Larger spheres sit correspondingly
    # lower, so size variation cannot create a mound or protrude past the rim.
    cell=2*(1+GRADE_LIMIT)*mean*1.003
    for _ in range(iterations):
        grid={}
        overlap=0
        for g in grains:
            col,row=floor(g[0]/cell),floor(g[1]/cell)
            for i in range(col-1,col+2):
                for j in range(row-1,row+2):
                    for b in grid.get((i,j),()):
                        dx,dy=g[0]-b[0],g[1]-b[1]
                        distance=hypot(dx,dy)
                        reach=g[3]+b[3]
                        if distance>=reach*1.003:continue
                        overlap=max(overlap,reach-distance)
                        push=.57*(reach*1.003/distance-1)
                        g[0]+=dx*push
                        g[1]+=dy*push
                        b[0]-=dx*push
                        b[1]-=dy*push
            grid.setdefault((col,row),[]).append(g)
        for g in grains:
            d=hypot(g[0],g[1])
            limit=wall-g[3]
            if d>limit:
                overlap=max(overlap,d-limit)
                g[0]*=limit/d
                g[1]*=limit/d
        if overlap==0:break
    return grains


def soft_shell(unit,rng):
    """A gently compressed membrane with uneven shoulders and an off-axis crown."""
    import numpy as np
    u,v,w=unit.T
    # Uneven lateral pressure, one tapered side and a leaning crown. Change
    # the whole silhouette, including the outline visible from straight above.
    phase=rng.random()*tau
    lobes=cos(phase)*u*(u*u-3*v*v)+sin(phase)*v*(3*u*u-v*v)
    pressure=1+rng.uniform(.052,.085)*lobes+rng.uniform(-.14,.14)*u*v*w
    x=u*pressure*rng.uniform(.73,.89)*(1+rng.uniform(.075,.17)*v)
    x+=rng.uniform(-.16,.16)*w
    y=v*pressure+rng.uniform(-.14,.14)*w*w
    z=w*pressure+rng.uniform(-.22,.22)*u+rng.uniform(-.18,.18)*v
    # Bound the silhouette by the exact contact disk used by settle().
    a=rng.random()*tau
    c,s=cos(a),sin(a)
    outer=np.hypot(x,y).max()
    z=1-(z.max()-z)/np.ptp(z)*rng.uniform(1.55,1.94)
    return np.column_stack(((c*x-s*y)/outer,(s*x+c*y)/outer,z))


def imperial_layer(wall,mean,seed):
    """Fine roe with a shallow crown, settling back to the lip at the edge."""
    grains=settle(wall,mean,seed)
    rng=random.Random(seed+2)
    for g in grains:
        u,v=g[0]/wall,g[1]/wall
        dome=1-u*u-v*v
        g[2]+=wall*dome**.78*(.22+.014*sin(8*u-5*v)+.009*cos(16*v)) + mean*rng.uniform(-.26,.26)
    return grains


def trout_shell(unit,rng):
    """Nearly spherical, with a small off-axis taper at the shoulders."""
    import numpy as np
    u,v,w=unit.T
    a=rng.random()*tau
    c,s=cos(a),sin(a)
    x=u*rng.uniform(.976,.99)*(1+rng.uniform(.006,.019)*v)
    y=v*(1+rng.uniform(-.016,.016)*w)
    z=w+rng.uniform(-.034,.034)*u
    scale=np.hypot(x,y).max()
    z=1-(z.max()-z)/np.ptp(z)*rng.uniform(1.86,1.96)
    return np.column_stack(((c*x-s*y)/scale,(s*x+c*y)/scale,z))


def trout_layer(wall,mean,seed):
    # A shallow uneven bed. The independent random sequence keeps the
    # position, tilt and pigment of each membrane repeatable across views.
    grains=settle(wall,mean,seed,density=.795,iterations=1200)
    rng=random.Random(seed+3)
    for g in grains:
        x,y,_,r=g
        # Close loose pockets without crossing a neighbour or the rolled rim.
        gap=min(hypot(x-b[0],y-b[1])-b[3] for b in grains if b is not g)
        g[3]=min(gap,wall-hypot(x,y),r*1.08,mean*(1+GRADE_LIMIT))
        crown=1-(x*x+y*y)/(wall*wall)
        g[2]=-g[3]+mean*(.19*crown+rng.uniform(-.049,.049))
    return grains


def salmon_membrane(colour,rough):
    from studio import mat,rgb
    shell=mat('Roe membrane',colour,0,rough)
    bs=shell.node_tree.nodes['Principled BSDF'].inputs
    bs['IOR'].default_value=1.35
    bs['Specular IOR Level'].default_value=.28
    bs['Transmission Weight'].default_value=.935
    bs['Emission Color'].default_value=rgb('#ff8100')
    bs['Emission Strength'].default_value=.016
    # Slightly uneven wet film breaks up the reflected softboxes.
    tree=shell.node_tree
    noise=tree.nodes.new('ShaderNodeTexNoise')
    noise.inputs['Scale'].default_value=18
    noise.inputs['Detail'].default_value=1.5
    bump=tree.nodes.new('ShaderNodeBump')
    bump.inputs['Strength'].default_value=.28
    bump.inputs['Distance'].default_value=.023
    tree.links.new(tree.nodes.new('ShaderNodeNewGeometry').outputs['Position'],noise.inputs['Vector'])
    tree.links.new(noise.outputs['Fac'],bump.inputs['Height'])
    tree.links.new(bump.outputs['Normal'],bs['Normal'])
    return shell


def oil_drops(grains,seed):
    # One off-axis oil globule per egg, fixed in its local coordinate frame.
    rng=random.Random(seed+91)
    for x,y,z,r in grains:
        angle=rng.random()*tau
        h=rng.uniform(-.72,1)
        d=rng.uniform(.36,.54)*r
        lateral=sqrt(1-h*h)*d
        yield (x+lateral*cos(angle),y+lateral*sin(angle),z+.04*r+h*d,r*rng.uniform(.28,.42))


def salmon_oil(grains,seed,origin,unit,triangles):
    import bpy
    import numpy as np
    from studio import mat,rgb
    drops=np.asarray(list(oil_drops(grains,seed)))
    vertices=drops[:,None,:3]+unit*drops[:,None,3:]
    mesh=bpy.data.meshes.new('Salmon oil')
    mesh.from_pydata(vertices.reshape(-1,3).tolist(),[],triangles.reshape(-1,3).tolist())
    mesh.polygons.foreach_set('use_smooth',np.ones(len(mesh.polygons),dtype=bool))
    oil=mat('Salmon oil','#610902',0,.33)
    bs=oil.node_tree.nodes['Principled BSDF'].inputs
    bs['IOR'].default_value=1.05
    bs['Emission Color'].default_value=rgb('#fc1500')
    bs['Emission Strength'].default_value=.24
    mesh.materials.append(oil)
    ob=bpy.data.objects.new('Salmon oil globules',mesh)
    ob['roe']=True
    ob.location=origin
    bpy.context.collection.objects.link(ob)
    drops[:,:3]+=origin[:]
    return drops


def caviar(x,y,radius,height,seed,*,orange=False,imperial=False,subdivisions=3,packed=False,soft_gloss=False):
    import bpy
    import numpy as np
    from studio import mat,cyl
    rng=random.Random(seed+1)
    colours=('#ff9911','#ffa113','#ffaf1c','#ff8d07') if orange else (
        '#0e0e0d','#0e1010','#161411','#211c11','#14140f','#272215','#0c0c0a')
    if imperial:
        colours=('#0b0a0c','#0c0e0e','#131214','#191515','#121111','#241d18','#0e0d0e')
    elif soft_gloss and not orange:
        # Retain olive and charcoal midtones under the broad studio fill.
        colours=('#1e1e1c','#1e1f1e','#23211f','#2b271f','#21211d','#2f2b21','#1d1d1b')
    # Keep the same three random draws per shell material so that changing
    # the finish preserves the individual shapes and colour distribution.
    rough,coat,film=((.245,.36),(.04,.085),(.20,.29)) if soft_gloss else (
        (.145,.26),(.32,.54),(.095,.185))
    shells=[]
    for c in colours:
        if orange:
            shells.append(salmon_membrane(c,rng.uniform(.038,.096)))
            continue
        m=mat('Roe membrane',c,0,rng.uniform(*rough))
        bs=m.node_tree.nodes['Principled BSDF'].inputs
        bs['IOR'].default_value=1.38
        if soft_gloss:bs['Specular IOR Level'].default_value=.33
        bs['Coat Weight'].default_value=rng.uniform(*coat)
        bs['Coat Roughness'].default_value=rng.uniform(*film)
        bs['Transmission Weight'].default_value=.06
        shells.append(m)
    mean=radius*(TROUT_RATIO if orange else .028 if imperial else .039)
    wall=radius-(.025 if packed else .032)
    height-=.006
    step=2*(1+GRADE_LIMIT)*mean
    layer=trout_layer if orange or packed else imperial_layer if imperial else settle
    grains=layer(wall,mean,seed)
    if orange:
        step+=mean*.24
        for g in grains:
            u,v=g[0]/wall,g[1]/wall
            g[2]+=mean*(.10*sin(10*u+4*v)*cos(8*v-3*u)+rng.uniform(-.14,.14))
    if imperial:
        # Clear the local slope when the recessed layer turns under the crown.
        step+=mean*1.5
    depth=step+mean*1.35 if orange else 2*step
    if packed:
        # Keep the second course against the first and fill the entire tin
        # up to the underside of the top layer, including at the rolled rim.
        step=1.6*mean
        depth=1.65*mean
    fill=mat('Salmon bed','#cf3802',0,.42) if orange else shells[0]
    bed=cyl('Packed interior',(x,y,height-depth-.025),wall+(.004 if packed else 0),.05,fill,.002 if packed else .004,n=160)
    bed['roe']=True
    # A recessed second course is visible only in the gaps. Rotate its layout
    # independently of the top, keeping it inside the same circular wall.
    grains += [(-v,u,z-step,r) for u,v,z,r in grains]
    # Keep one pigment per physical shell, across every triangle.
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=subdivisions,radius=1)
    template=bpy.context.object
    unit=np.array([v.co[:] for v in template.data.vertices])
    faces=np.array([p.vertices[:] for p in template.data.polygons])
    bpy.data.objects.remove(template,do_unlink=True)
    offsets=np.array([g[:3] for g in grains])
    # Keep each deformed shell within its
    # collision radius and the upper pole at exactly the selected fill height.
    shape=trout_shell if orange or packed else soft_shell
    vertices=np.array([shape(unit,rng)*r for *_,r in grains])
    vertices+=offsets[:,None,:]
    triangles=faces+len(unit)*np.arange(len(grains))[:,None,None]
    geo=bpy.data.meshes.new('Individual roe')
    geo.from_pydata(vertices.reshape(-1,3).tolist(),[],triangles.reshape(-1,3).tolist())
    for m in shells:geo.materials.append(m)
    tones=np.array([rng.randrange(len(shells)) for _ in grains],dtype=np.int32)
    geo.polygons.foreach_set('use_smooth',np.ones(len(geo.polygons),dtype=bool))
    geo.polygons.foreach_set('material_index',np.repeat(tones,len(faces)))
    ob=bpy.data.objects.new('Graded roe',geo)
    ob['layer_size']=len(grains)//2
    ob['shell_vertices']=len(unit)
    ob['roe']=True
    ob.location=(x,y,height)
    bpy.context.collection.objects.link(ob)
    if orange:
        ob['roe_faces']=len(faces)
        drops=salmon_oil(grains,seed,ob.location,unit,triangles)
        ob['roe_oil']=drops.ravel().tolist()
    return ob
