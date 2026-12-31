"""Small Cycles tabletop studio. Units are relative, all geometry is illustrative."""
import bpy, math, os
from mathutils import Vector
from math import sin,cos,tau

def rgb(color):
    c=bytes.fromhex(color.lstrip('#'))
    return tuple(((v/255+.055)/1.055)**2.4 if v>10 else v/3294.6 for v in c)+(1,)
def mat(name,color,metal=0,rough=.35):
    m=bpy.data.materials.new(name)
    m.use_nodes=True
    p=m.node_tree.nodes.get('Principled BSDF').inputs
    p['Base Color'].default_value=rgb(color)
    p['Metallic'].default_value=metal
    p['Roughness'].default_value=rough
    return m

steel=mat('Satin steel','#c5c6c6',.88,.275)
chrome=mat('Bright silver','#dcddde',1,.128)
gold=mat('Champagne','#eac37c',.95,.208)
black=mat('Graphite','#222224',.36,.3)
white=mat('Porcelain','#f3f2ef',0,.26)
rubber=mat('Rubber','#151516',0,.49)
glass=mat('Clear smoked acrylic','#dde6ea',0,.075)
p=glass.node_tree.nodes.get('Principled BSDF').inputs
p['Transmission Weight'].default_value=1
p['IOR'].default_value=1.47

def closeup():
    return bpy.context.scene.get('tin_closeup',False)

def circular_segments(n):
    # Interactive meshes use fewer sides than the offline macro photographs.
    return max(n,bpy.context.scene.get('tin_segments',384)) if closeup() else n

def bevel(obj,r,*,rolled=False):
    if r>0:
        mod=obj.modifiers.new('Edge highlights','BEVEL')
        mod.width=r
        mod.segments=12 if rolled else 5
        mod.harden_normals=True
        if rolled:
            # Flat faces next to smooth ones split the reflection along the roll.
            for face in obj.data.polygons:face.use_smooth=True
        else:
            mod=obj.modifiers.new('Panel normals','WEIGHTED_NORMAL')
            mod.keep_sharp=True
    return obj

def finish(name,material,rot,r,*,rolled=False):
    obj=bpy.context.object
    obj.name=name
    if material:obj.data.materials.append(material)
    obj.rotation_euler=rot
    return bevel(obj,r,rolled=rolled)

def box(name,loc,size,material,r=.02,rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc)
    ob=bpy.context.object
    for v in ob.data.vertices:
        for i in range(3):v.co[i]*=size[i]
    return finish(name,material,rot,r)

def cyl(name,loc,radius,height,material,r=.01,rot=(0,0,0),n=96):
    rolled=closeup()
    n=circular_segments(n)
    bpy.ops.mesh.primitive_cylinder_add(vertices=n,radius=radius,depth=height,location=loc)
    for f in bpy.context.object.data.polygons:f.use_smooth=len(f.vertices)==4
    return finish(name,material,rot,r,rolled=rolled)

def ring(name,loc,outer,inner,height,material,r=.006,rot=(0,0,0),n=128):
    rolled=closeup()
    n=circular_segments(n)
    mesh=bpy.data.meshes.new(name)
    verts=[(d*cos(i*tau/n),d*sin(i*tau/n),z) for d,z in ((outer,-height/2),(outer,height/2),(inner,height/2),(inner,-height/2)) for i in range(n)]
    faces=[]
    for j in range(4):
        for i in range(n):
            faces.append((j*n+i,j*n+(i+1)%n,((j+1)%4)*n+(i+1)%n,((j+1)%4)*n+i))
    mesh.from_pydata(verts,[],faces)
    for f in mesh.polygons:f.use_smooth=(f.index//n)%2==0
    obj=bpy.data.objects.new(name,mesh)
    bpy.context.collection.objects.link(obj)
    obj.location=loc
    obj.rotation_euler=rot
    obj.data.materials.append(material)
    return bevel(obj,r,rolled=rolled)
def ball(name,loc,size,material):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=24,location=loc)
    obj=bpy.context.object
    obj.scale=Vector(size)/2
    for poly in obj.data.polygons:poly.use_smooth=True
    return finish(name,material,(0,0,0),0)

def frame_product(camera, points, direction, padding, *, lens=76, center=(.5,.5),
                  width_fraction=1, min_span=0):
    """Fit evaluated geometry to a perspective frame, including the nearest edges.

    Work in sensor units along the long edge. Shift the lens for the copy space
    on a banner instead of moving a product off-axis or editing its silhouette.
    """
    import numpy as np
    render=bpy.context.scene.render
    ratio=render.resolution_x/render.resolution_y
    frame=np.array([min(1,ratio),min(1,1/ratio)])
    camera.data.type='PERSP'
    camera.data.lens=lens
    camera.data.sensor_fit='AUTO'
    camera.data.sensor_width=36
    focal=lens/36
    rotation=(-direction).to_track_quat('-Z','Y')
    view=np.asarray(points) @ np.asarray(rotation.to_matrix())
    origin=(view.min(axis=0)+view.max(axis=0))*.5
    view-=origin
    limits=frame*np.array([width_fraction,1])/padding
    # The nearest distance for which every point fits inside a centred
    # viewing frustum. The small residual offset is corrected by lens shift.
    reach=np.abs(view[:,:2])*(2*focal/limits)+view[:,2:3]
    distance=max(reach.max(),min_span*focal)
    projected=view[:,:2]*focal/(distance-view[:,2:3])
    shift=(projected.min(axis=0)+projected.max(axis=0))*.5-(np.array(center)-.5)*frame
    camera.data.shift_x,camera.data.shift_y=shift
    camera.rotation_euler=rotation.to_euler()
    camera.location=rotation @ Vector(origin)+direction.normalized()*distance


def configure_device(scene):
    if not os.getenv('TC_METAL'):return
    prefs=bpy.context.preferences.addons['cycles'].preferences
    prefs.compute_device_type='METAL'
    prefs.refresh_devices()
    for device in prefs.devices:device.use=device.type=='METAL'
    scene.cycles.device='GPU'


def save_scene(scene):
    """Optionally keep a self-contained, editable copy of this exact exposure."""
    out=os.getenv('TC_BLEND')
    if not out:return
    os.makedirs(out,exist_ok=True)
    name=os.path.splitext(os.path.basename(scene.render.filepath))[0]
    for ob in list(scene.objects):
        if ob.type=='FONT':
            shape=bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get()))
            stamp=bpy.data.objects.new(ob.name+' imprint',shape)
            stamp.matrix_world=ob.matrix_world.copy()
            bpy.context.collection.objects.link(stamp)
            bpy.data.objects.remove(ob,do_unlink=True)
    for image in bpy.data.images:
        if image.source=='FILE' and not image.packed_file:image.pack()
    original=scene.render.filepath
    scene.render.filepath='//'+name+'.webp'
    for area in bpy.context.screen.areas:
        if area.type=='VIEW_3D':area.spaces.active.region_3d.view_perspective='CAMERA'
    bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(os.path.join(out,name+'.blend')),
                               copy=True,compress=True)
    scene.render.filepath=original
