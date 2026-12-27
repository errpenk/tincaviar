"""A weathered stump and its undergrowth, photographed with the gift box."""
import bpy
import numpy as np
from math import sin,cos,tau
from mathutils import noise,Vector
from accessories import mesh
from studio import mat
from habitat import assets,image_node,scan,uv_layer,height_field


def end_grain():
    wood=mat('Weathered end grain','#514239',0,.67)
    tree=wood.node_tree
    bs=tree.nodes['Principled BSDF'].inputs
    bs['Specular IOR Level'].default_value=.18
    photo=image_node(tree,'cross-section-498657.jpg')
    tone=tree.nodes.new('ShaderNodeMixRGB')
    tone.blend_type='MULTIPLY'
    tone.inputs[0].default_value=1
    tone.inputs[2].default_value=(.24,.165,.116,1)
    tree.links.new(photo.outputs[0],tone.inputs[1])
    tree.links.new(tone.outputs[0],bs['Base Color'])
    fibres=tree.nodes.new('ShaderNodeBump')
    fibres.inputs['Strength'].default_value=.65
    fibres.inputs['Distance'].default_value=.029
    tree.links.new(photo.outputs[0],fibres.inputs['Height'])
    tree.links.new(fibres.outputs[0],bs['Normal'])
    return wood,height_field(photo)


def stump():
    wood,grain=end_grain()
    bark=mat('Fissured bark','#362c25',0,.77)
    relief=scan(bark,'jolcham_oak_bark_01','1k',(.72,.74,.72),.87)
    # Trace the sapwood perimeter in a 600 x 800 reference frame. Reproject
    # the foreshortened cut along its short axis before the camera sees it.
    contour=np.array([(554,342),(542,258),(512,162),(459,97),(385,47),
                      (316,52),(245,80),(193,111),(146,151),(103,209),
                      (65,276),(46,342),(62,431),(86,499),(122,552),
                      (203,607),(284,632),(383,604),(453,569),(513,503),
                      (544,422)])
    x,y=(contour[:,0]-298)/85,(341-contour[:,1])/96
    phase=np.arctan2(y,x)%tau
    n,m=688,135
    theta=np.arange(n)*tau/n
    radius=np.interp(theta,phase,np.hypot(x,y),period=tau)
    radius+=np.array([.032*noise.fractal((9*cos(t),9*sin(t),4.3),.82,2.1,5) for t in theta])
    angle=theta+.63
    r=np.linspace(.01,1,m)[:,None]*radius
    X,Y=r*np.cos(angle),r*np.sin(angle)
    U,V=(298+85*r*np.cos(theta))/600,(459+96*r*np.sin(theta))/800
    # Recess checks and the broken rim but leave the footprint truly level.
    h,w=grain.shape
    sample=grain[(V*h).astype(int),(U*w).astype(int)]
    outer=np.clip((r/radius-.964)/.036,0,1)
    clear=np.clip(np.maximum(np.abs(X)-1.67,np.abs(Y)-1.31)*8,0,1)
    Z=clear*(.016*(sample-.46)-.048*np.exp(-sample*31)-.035*outer**2)
    verts=np.stack((X,Y,Z),axis=-1).reshape(-1,3)
    faces=[tuple(range(n))]
    faces.extend((j*n+i,j*n+i+n,j*n+(i+1)%n+n,j*n+(i+1)%n) for j in range(m-1) for i in range(n))
    cap=mesh('Oak cross section',verts,faces,wood)
    uv_layer(cap.data,np.stack((U,V),axis=-1).reshape(-1,2))
    # Continue the fluted side down into the soil with a seam behind the box.
    verts,faces,uvs=[],[],[]
    h,w=relief.shape
    for j in range(50):
        t=j/49
        for i in range(n+1):
            k=(i+n//5)%n
            a=angle[k]
            u,v=i/n*6,.83-t*.51
            ridge=relief[int(h*v),int(w*(u%1))]-.5
            edge=min(1,t*17)
            rad=radius[k]+edge*(.089+.31*ridge)+.16*t*t
            z=Z[-1,k]*(1-edge)-1.52*t+edge*(ridge*.069-.051)
            verts.append((rad*cos(a),rad*sin(a),z))
            uvs.append((u,v))
            q=len(verts)-1
            if i and j:faces.append((q-n-2,q-1,q,q-n-1))
    side=mesh('Lichen and bark',verts,faces,bark)
    uv_layer(side.data,uvs)


def moss():
    ground=mat('Forest floor','#182117',0,.86)
    tree=ground.node_tree
    shader=tree.nodes['Principled BSDF']
    shader.inputs['Specular IOR Level'].default_value=.12
    shade=tree.nodes.new('ShaderNodeMixRGB')
    shade.blend_type='MULTIPLY'
    shade.inputs[0].default_value=1
    shade.inputs[2].default_value=(.055,.105,.093,1)
    color=image_node(tree,'forest_leaves_02_diffuse_2k.jpg')
    depth=image_node(tree,'forest_leaves_02_disp_2k.jpg',True)
    bump=tree.nodes.new('ShaderNodeBump')
    bump.inputs['Distance'].default_value=.22
    tree.links.new(color.outputs[0],shade.inputs[1])
    tree.links.new(shade.outputs[0],shader.inputs['Base Color'])
    tree.links.new(depth.outputs[0],bump.inputs['Height'])
    tree.links.new(bump.outputs[0],shader.inputs['Normal'])
    verts,faces=[],[]
    n=218
    for j in range(n):
        for i in range(n):
            x=-15+i*29/(n-1)
            y=-11+j*36/(n-1)
            h=noise.fractal((x*.92,y*.93,2.6),.86,2.1,6)
            verts.append((x,y,-.55+.45*h))
            u=len(verts)-1
            if i and j:faces.append((u-n-1,u-n,u,u-1))
    geo=mesh('Mossy ground',verts,faces,ground).data
    uv_layer(geo,[(x/13,y/13) for x,y,z in verts])


def ferns():
    # Keep every arched frond in 3D, including its shadows and reflections.
    bpy.ops.import_scene.gltf(filepath=str(assets/'fern_02_2k.gltf'))
    plants=sorted(bpy.context.selected_objects,key=lambda obj:obj.name)
    tree=plants[0].active_material.node_tree
    shader=tree.nodes['Principled BSDF']
    alpha=image_node(tree,'fern_02_alpha_2k.png',True)
    tree.links.new(alpha.outputs[0],shader.inputs['Alpha'])
    shader.inputs['Specular IOR Level'].default_value=.18
    color=shader.inputs['Base Color']
    tone=tree.nodes.new('ShaderNodeHueSaturation')
    tone.inputs['Saturation'].default_value=.65
    tone.inputs['Value'].default_value=.55
    tree.links.new(color.links[0].from_socket,tone.inputs['Color'])
    tree.links.new(tone.outputs[0],color)
    for index,x,y,size,angle in [
        (1,-4.45,1.51,5.85,1.8),(2,3.98,2.24,4.21,.13),
        (1,-4.24,-3.37,5.24,1.29),(2,2.94,-4.1,4.14,.91),
        (3,-2.16,4.38,4.75,.39),(2,-6.62,3.12,5.68,1.1),
        (1,-2.14,-5.81,5.28,-.85),(1,.19,7.65,7.65,-1.1),
        (0,2.9,5.35,5.19,.28),(2,-5.65,-2.16,6.12,2.4),(1,4.8,-1.8,4.1,1.8)]:
        obj=plants[index].copy()
        obj.location=(x,y,-.58)
        obj.scale=(size,)*3
        obj.rotation_euler.z=angle
        bpy.context.collection.objects.link(obj)
    for obj in plants:bpy.data.objects.remove(obj,do_unlink=True)


def canopy():
    # A branch canopy out of frame breaks up direct sunlight over the wood.
    bpy.ops.object.light_add(type='SUN',location=(6,1,7))
    sun=bpy.context.object
    sun.name='Late afternoon sun'
    sun.rotation_euler=Vector((-6,-1,-7)).to_track_quat('-Z','Y').to_euler()
    sun.data.energy=6.9
    sun.data.angle=.041
    sun.data.color=(1,.76,.49)
    shade=mat('Canopy shadows','#070905',0,1)
    tree=shade.node_tree
    tex=tree.nodes.new('ShaderNodeTexCoord')
    field=tree.nodes.new('ShaderNodeTexNoise')
    field.inputs['Scale'].default_value=1.44
    field.inputs['Detail'].default_value=4.5
    field.inputs['Distortion'].default_value=.32
    tree.links.new(tex.outputs['Object'],field.inputs['Vector'])
    mask=tree.nodes.new('ShaderNodeMath')
    mask.operation='LESS_THAN'
    mask.inputs[1].default_value=.581
    tree.links.new(field.outputs[0],mask.inputs[0])
    tree.links.new(mask.outputs[0],tree.nodes['Principled BSDF'].inputs['Alpha'])
    bpy.ops.mesh.primitive_plane_add(size=32,location=(3,.2,6.6))
    leaves=bpy.context.object
    leaves.name='Overhead canopy'
    leaves.data.materials.append(shade)
    leaves.visible_camera=leaves.visible_glossy=leaves.visible_diffuse=False


def set_scene():
    stump()
    moss()
    ferns()
    canopy()
