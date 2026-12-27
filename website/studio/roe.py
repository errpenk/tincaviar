"""Small, graded pearls. Positions and radii are fixed before the camera moves."""
from math import floor, sqrt, cos, sin, hypot, tau
import random

GRADE_LIMIT=.30
GRADE_SIGMA=.20


def settle(wall, mean, seed):
    """Pack a circular layer below the rolled lip. Every summit is at z=0."""
    rng=random.Random(seed)
    grains=[]
    count=round(.768*(wall/mean)**2)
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
    for _ in range(500):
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


def caviar(x,y,radius,height,seed,*,orange=False,imperial=False):
    import bpy
    import numpy as np
    from studio import mat,cyl
    rng=random.Random(seed+1)
    colours=('#c24011','#d05515','#e47018','#d94d0a') if orange else (
        '#0e0e0d','#0e1010','#161411','#211c11','#14140f','#272215','#0c0c0a')
    if imperial:
        colours=('#0b0a0c','#0c0e0e','#131214','#191515','#121111','#241d18','#0e0d0e')
    shells=[]
    for c in colours:
        m=mat('Roe membrane',c,0,rng.uniform(.145,.26))
        bs=m.node_tree.nodes['Principled BSDF'].inputs
        bs['IOR'].default_value=1.38
        bs['Coat Weight'].default_value=rng.uniform(.32,.54)
        bs['Coat Roughness'].default_value=rng.uniform(.095,.185)
        bs['Transmission Weight'].default_value=.19 if orange else .06
        shells.append(m)
    mean=radius*(.054 if orange else .028 if imperial else .039)
    wall=radius-.032
    height-=.006
    step=2*(1+GRADE_LIMIT)*mean
    grains=imperial_layer(wall,mean,seed) if imperial else settle(wall,mean,seed)
    if imperial:
        # Clear the local slope when the recessed layer turns under the crown.
        step+=mean*1.5
    bed=cyl('Packed interior',(x,y,height-2*step-.025),wall,.05,shells[0],.004,n=160)
    bed['roe']=True
    # A recessed second course is visible only in the gaps. Rotate its layout
    # independently of the top, keeping it inside the same circular wall.
    grains += [(-v,u,z-step,r) for u,v,z,r in grains]
    # Keep one pigment per physical shell, across every triangle.
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3,radius=1)
    template=bpy.context.object
    unit=np.array([v.co[:] for v in template.data.vertices])
    faces=np.array([p.vertices[:] for p in template.data.polygons])
    bpy.data.objects.remove(template,do_unlink=True)
    offsets=np.array([g[:3] for g in grains])
    # Keep each deformed shell within its
    # collision radius and the upper pole at exactly the selected fill height.
    vertices=np.array([soft_shell(unit,rng)*r for *_,r in grains])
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
    return ob
