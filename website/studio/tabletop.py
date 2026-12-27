"""Gift and service carousel slides. Each set has wide and portrait camera backs.
blender -b -P studio/tabletop.py -- public/images/campaign 32 100 [gift,tools]
"""
import bpy, sys, os
from math import sin, cos
from mathutils import Vector
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from accessory_sets import scene, position, strip, caviar
from tins import tin, champagne
from accessories import gift, opener, spoons
from imprints import render_frame
from studio import frame_product, save_scene, gold, box, black
import woodland, tidepool
from habitat import assets
from basalt import grain
out,samples,scale,*selection=sys.argv[sys.argv.index('--')+1:]
os.makedirs(out,exist_ok=True)
scene.cycles.samples=int(samples)
scene.cycles.max_bounces=8
scene.cycles.transmission_bounces=6
scene.render.resolution_percentage=int(scale)
world=scene.world.node_tree
forest=world.nodes.new('ShaderNodeTexEnvironment')
forest.image=bpy.data.images.load(str(assets/'mossy_forest_1k.hdr'))
sky=world.nodes.new('ShaderNodeMapping')
world.links.new(world.nodes.new('ShaderNodeTexCoord').outputs['Generated'],sky.inputs['Vector'])
world.links.new(sky.outputs[0],forest.inputs['Vector'])
light=world.nodes.new('ShaderNodeHueSaturation')
light.inputs['Saturation'].default_value=.57
world.links.new(forest.outputs['Color'],light.inputs['Color'])
world.links.new(light.outputs[0],world.nodes['Background'].inputs['Color'])

def surroundings(name):
    is_gift=name=='gift'
    sky.inputs['Rotation'].default_value[2]=.34 if is_gift else .683
    world.nodes['Background'].inputs['Strength'].default_value=.19 if is_gift else .137
    surface=(woodland if is_gift else tidepool).set_scene()
    # Broad daylight from one side, with the same canopy in the polished
    # metal and the water. A dim bounce lifts the front faces in shadow.
    strip('Canopy opening',(-4.7,-1.7,6.1),178 if is_gift else 163,3.8,3.45,(1,.938,.833))
    strip('Sky bounce',(2.4,-5.7,3.35),86,4.7,3.1,(.76,.86,1))
    if is_gift:
        strip('Focus on the key',(2.4,4.6,4.1),54,2.05,1.3,(1,.85,.66))
        strip('Lining',(-1,-4,4.8),129,3.4,2.4)
        strip('Light through the canopy',(5.3,2.1,4.92),479,1.53,1.72,(1,.93,.84))
    else:
        # A soft shaft of light across the ledge casts the shadows. Leave
        # the specular sky to the forest panorama so the water stays clear.
        strip('Window between trees',(-5.81,4.48,7.46),2460,2.08,1.9,(1,.95,.89))
        bpy.context.object.visible_glossy=False
        strip('Bounce off water',(-2.39,-5.7,1.15),55,3.2,1.54,(.78,.91,1))
        strip('Bank reflection',(4.2,-1.7,2.24),78,1.97,2.64,(1,.90,.76))
        # A flag breaks up the uniform sky reflection along the opener.
        flag=box('Canopy flag',(.49,3.51,3.7),(2.85,1.8,.046),black,.01,(0,0,-.335))
        flag.visible_camera=False
        strip('Reflected ripples',(-.5,-3.85,.275),11,3.45,.53,(.81,.94,1))
        strip('Skylight through foliage',(-1.58,5.9,6.81),47,3.89,2.8,(.93,.98,1))
    return surface

def shoot(name):
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete(use_global=False)
    if name=='gift':
        gift()
        a,e=-.34,.599
    else:
        # Follow the lathe direction around the wall with a fine brushed finish.
        metal=champagne.copy()
        metal.name='Satin champagne'
        grain(metal,7,.009,(1,1,29))
        tidepool.base_shade(metal,.175)
        tin(-.55,.47,0,1.1,.55,metal,open=True)
        # Give just the bottom seam its own finish, leaving the mouth bright.
        rim=min((o for o in scene.objects if o.active_material==gold),key=lambda o:o.location.z)
        rim.active_material=gold.copy()
        tidepool.base_shade(rim.active_material,.119)
        caviar(-.55,.47,1.1,.55,67)
        position(lambda:opener(scale=1),1.13,.52,-7,1.06)
        position(lambda:spoons(True),.14,-1.18,-64.2,1.08)
        tidepool.base_shade(scene.objects['Hand polished shell'].active_material,.095)
        a,e=.24,.786
    # A softly brushed face keeps sky reflections legible on the key.
    finish=gold.copy()
    finish.name='Satin key'
    bs=finish.node_tree.nodes['Principled BSDF'].inputs
    bs['Roughness'].default_value=.238 if name=='tools' else .325
    bs['Anisotropic'].default_value=.38
    if name=='tools':
        grain(finish,68,.00145,(3.7,1,1))
        tidepool.base_shade(finish,.056)
        edge=scene.objects['Opening key'].modifiers['Edge highlights']
        edge.width=.012
        edge.use_clamp_overlap=False
    for part in ('Opening key','Rolled end'):
        scene.objects[part].data.materials[0]=finish
    # Fit only the products, after the spoon has settled on the ledge.
    products=[o for o in scene.objects if o.type=='MESH' and not o.get('roe')]
    surface=surroundings(name)
    bpy.context.view_layer.update()
    deps=bpy.context.evaluated_depsgraph_get()
    pts=[]
    for o in products:
        model=o.evaluated_get(deps)
        pts.extend(model.matrix_world @ v.co for v in model.data.vertices)
    # Retain the original framing points for both cameras before lowering the bowl.
    if name=='tools':tidepool.lower_bowl(surface)
    bpy.ops.object.camera_add()
    cam=scene.camera=bpy.context.object
    direction=Vector((sin(a)*cos(e),-cos(a)*cos(e),sin(e)))
    for tall in [False,True]:
        scene.render.resolution_x,scene.render.resolution_y=(1080,1920) if tall else (2048,1152)
        frame_product(cam,pts,direction,1.21 if tall else 1.31,lens=62,
                      center=(.5,.638) if tall else (.696,.49),width_fraction=.831 if tall else .56)
        cam.data.dof.use_dof=True
        cam.data.dof.focus_distance=(cam.location-Vector((0,0,.78 if name=='gift' else .28))).length
        cam.data.dof.aperture_fstop=.255 if name=='gift' else .352
        path=name+'-banner'+('-portrait' if tall else '')+'.webp'
        scene.render.filepath=os.path.abspath(os.path.join(out,path))
        save_scene(scene)
        render_frame()

for name in selection[0].split(',') if selection else ('gift','tools'):
    shoot(name)
