"""blender -b -t 6 -P studio/render.py -- module name[,name...] /tmp/output 1200 16 [detail]"""
import bpy,sys,os,importlib,math
from mathutils import Vector
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
bpy.ops.wm.read_factory_settings(use_empty=True)
from imprints import render_frame
from studio import *
module,keys,out,width,samples,*views=sys.argv[sys.argv.index('--')+1:]
models=importlib.import_module(module)
scene=bpy.context.scene
scene.world=bpy.data.worlds.new('Reflection studio')
scene.world.use_nodes=True
bg=scene.world.node_tree.nodes.get('Background')
bg.inputs['Color'].default_value=(.42,.42,.42,1)
bg.inputs['Strength'].default_value=.62
scene.render.engine='CYCLES'
configure_device(scene)
scene.cycles.samples=int(samples)
scene.cycles.use_denoising=True
if scene.cycles.device=='GPU':
    scene.cycles.denoising_use_gpu=True
scene.cycles.max_bounces=6
scene.cycles.transmission_bounces=5
scene.cycles.sample_clamp_indirect=3
scene.render.resolution_percentage=100
scene.render.resolution_x=scene.render.resolution_y=int(width)
scene.render.image_settings.file_format='WEBP'
scene.render.image_settings.quality=93
scene.render.image_settings.color_mode='RGB'
scene.view_settings.view_transform='AgX'
scene.view_settings.look='AgX - Medium High Contrast'
flag=mat('Flag','#070707',0,.85)
def light(name,position,energy,w,h):
    bpy.ops.object.light_add(type='AREA',location=position)
    o=bpy.context.object
    o.name=name
    o.data.shape='RECTANGLE'
    o.data.energy=energy
    o.data.size=w
    o.data.size_y=h
    o.rotation_euler=(Vector((0,0,.4))-o.location).to_track_quat('-Z','Y').to_euler()
def sweep(colour):
    # Keep physical reflections and contact shadows. Direct camera rays
    # blend to the catalogue grey before the frame edge or distant horizon.
    material=mat('Seamless floor',colour,0,.8)
    tree=material.node_tree
    node=tree.nodes.new
    link=tree.links.new
    def fade(value,start,end):
        ramp=node('ShaderNodeMapRange')
        ramp.interpolation_type='SMOOTHERSTEP'
        link(value,ramp.inputs[0])
        ramp.inputs[1].default_value=start
        ramp.inputs[2].default_value=end
        return ramp.outputs[0]
    def combine(op,a,b):
        calc=node('ShaderNodeMath')
        calc.operation=op
        link(a,calc.inputs[0])
        link(b,calc.inputs[1])
        return calc.outputs[0]
    radius=node('ShaderNodeVectorMath')
    radius.operation='LENGTH'
    link(node('ShaderNodeNewGeometry').outputs['Position'],radius.inputs[0])
    offset=node('ShaderNodeVectorMath')
    offset.operation='SUBTRACT'
    link(node('ShaderNodeTexCoord').outputs['Window'],offset.inputs[0])
    offset.inputs[1].default_value=(.5,.5,0)
    flat=node('ShaderNodeVectorMath')
    flat.operation='MULTIPLY'
    link(offset.outputs[0],flat.inputs[0])
    flat.inputs[1].default_value=(1,1,0)
    radial=node('ShaderNodeVectorMath')
    radial.operation='DOT_PRODUCT'
    link(flat.outputs[0],radial.inputs[0])
    link(flat.outputs[0],radial.inputs[1])
    factor=combine('MAXIMUM',fade(radial.outputs['Value'],.195**2,.479**2),fade(radius.outputs['Value'],1.55,3.8))
    camera=combine('MULTIPLY',node('ShaderNodeLightPath').outputs['Is Camera Ray'],factor)
    mix=node('ShaderNodeMixShader')
    emission=node('ShaderNodeEmission')
    emission.inputs['Strength'].default_value=1.98
    link(camera,mix.inputs[0])
    link(tree.nodes['Principled BSDF'].outputs[0],mix.inputs[1])
    link(emission.outputs[0],mix.inputs[2])
    link(mix.outputs[0],tree.nodes['Material Output'].inputs[0])
    return material

floor=sweep('#dddddb')
pearl_floor=sweep('#aaaaa8')
for key in keys.split(','):
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete(use_global=False)
    # Keep the foil and the rolled edges identical in gallery, tile and turn.
    scene['tin_closeup']=key in ('custom','vacuum-black')
    models.build(key)
    bpy.context.view_layer.update()
    deps=bpy.context.evaluated_depsgraph_get()
    pts=[]
    parts=[]
    for ob in scene.objects:
        if ob.type=='MESH' and not ob.hide_render:
            obj=ob.evaluated_get(deps)
            parts.append((ob,len(pts),len(obj.data.vertices)))
            pts.extend(obj.matrix_world @ v.co for v in obj.data.vertices)
    bottom=min(p.z for p in pts)
    bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,bottom-.001))
    bpy.context.object.data.materials.append(pearl_floor if key in ('pearl-spoon','ice-packs') else floor)
    # Keep the reflected strip clear of the OT capacity lettering.
    equipment=key in ('station','sealer','cold-table','sterilizer','sterilizer-closed')
    bg.inputs['Strength'].default_value=.44 if equipment else .62
    # Cover the horizon above the floor at low camera angles.
    bpy.ops.mesh.primitive_plane_add(size=60,location=(0,8,1),rotation=(math.pi/2,0,0))
    plane=bpy.context.object
    plane.data.materials.append(floor)
    plane.visible_shadow=plane.visible_diffuse=plane.visible_glossy=False
    plane.visible_transmission=plane.visible_volume_scatter=False
    original=key in ('ot','ot-1000','ot-1700','stapled')
    if views in (['tile'],['hover']):
        # A lower key, a reflected black card and a raking edge light for the catalogue.
        light('North window',(-4,-2,6.2),820,3.1,4.7)
        light('Edge strip',(4,1.4,4.2),350,.73,5)
        light('Top sheet',(3.6 if original else -1,4.8,5.6),380,5,1.6)
        light('Front',(0,-4,2.1),62,4,1.8)
    else:
        light('Window',(-3.7,-3.3,6.6),820,4.2,5.5)
        if key=='aluminium':
            # Keep the new front lid's silver face visible between the two highlights.
            light('Knife',(4.1,.6,3.8),130,1.1,5.4)
            light('Sweep',(-.2,6.1,5.8),245,5,1.6)
        else:
            light('Knife',(3.6,.6,3.8),290,1.4,5.4)
            if original:
                light('Sweep',(3.6,4,5.8),520,3.8,1.8)
            else:
                light('Sweep',(-.2,4,5.8),660,5,2)
        light('Bounce',(-4.3,.6,1.95),110,1,2.7)
    for x,y,a in ((-3.7,-1,.3),(2.6,-4.2,.3),(4,2,-.6)):
        o=box('Band',(x,y,1.9),(1.2,.03,4),flag,0,(0,0,a))
        o.visible_camera=False
        o.visible_shadow=False
        o.visible_diffuse=False
    if equipment:
        for obj in scene.objects:
            if obj.type=='LIGHT':
                obj.data.energy*=.36 if obj.name in ('Sweep','Top sheet') else .78
    bpy.ops.object.camera_add()
    cam=scene.camera=bpy.context.object
    def framing(view):
        low=key in ('sealer','cold-table','station','cooler','sterilizer')
        direction=Vector((4,-8,4 if low else 7.5))
        if view=='detail':direction=Vector((-3,-7,7 if low else 16))
        if hasattr(models,'angle'):direction=Vector(models.angle(key,view,direction))
        if view=='tile':
            direction=Vector({
                'station':(1.7,-8,12),'sealer':(1.4,-8,6.1),
                'sterilizer':(-2.1,-8,2.2),'cold-table':(1.3,-8,2.8),
                'spoon':(2,-7,14),'spatula':(2.4,-7,15),'pearl-spoon':(1.7,-7,13),
                'opener':(-2.2,-7,13),'labels':(1,-8,6.2),'aluminium-lid':(-2,-8,9),
                'gift':(-2.4,-8,6.9),'empty':(3,-8,9),'roe':(0,-8,9),'aluminium':(5,-9,5.4),
                'traditional':(2.7,-8,5.4),'easy-open':(-4,-8,9.3),
                'tinplate':(6,-8,6.3),'custom':(1.8,-8,6.3)
            }.get(key,(2,-9,5.4)))
        # Compare related tins at consistent scale. Keep a separate side
        # view for the OT seam and an overhead view for the printed artwork.
        pair=((1.4,-8,5.9),(2.4,-8,4.7),(-.67,-7,11.5))
        angles={
            'ot':((1.5,-9,7.2),(2.8,-9,6.7),(-1,-6,14)),
            'ot-1000':pair,'ot-1700':pair,
            'stapled':((.82,-8,3.8),(3.2,-8,5.8),(1.67,-9,2.5)),
            'printed':((1,-7,11),(.8,-9,8.5),(-1,-4,23)),
            '125g':((-1,-8,5.4),(-3,-8,7.7),(1.8,-7,10)),
            '200g':((3.8,-9,4.25),(4.5,-8,3.8),(-4,-7,9.7))
        }
        if key in angles:
            direction=Vector(angles[key][('tile','main','detail').index(view)])
        pad={'main':1.26,'tile':1.22,'detail':1.13}[view]
        span={'main':3.38,'tile':3.22,'detail':3.04}[view] if key in ('125g','200g') else 0
        return direction,pad,span

    if views==['hover']:
        from hover import render_motion
        render_motion(key,cam,parts,pts,framing('tile'),framing('detail'),out)
        continue
    for view in views or ['main']:
        direction,pad,span=framing(view)
        frame_product(cam,pts,direction,pad,lens=68 if key=='gift' else 76,min_span=span)
        scene.render.filepath=os.path.join(os.path.abspath(out),key+('' if view=='main' else '-'+view)+'.webp')
        save_scene(scene)
        render_frame()
