"""Desktop and portrait from one Cycles set.
blender -b -P studio/prestige.py -- public/images 24 100
"""
import os,sys,random
from math import hypot, sin, cos, radians
from mathutils import Vector
import bpy
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from accessory_sets import scene, position, strip, brand_cap
from imprints import render_frame
from studio import mat, ring, gold, rgb, save_scene
from tins import tin, rim
from roe import caviar
from basalt import grain,shore,frost

out,samples,percent,*views=sys.argv[sys.argv.index('--')+1:]
scene.cycles.samples=int(samples)
scene.cycles.max_bounces=8
scene.cycles.transmission_bounces=6
scene.render.resolution_percentage=int(percent)
scene.world.node_tree.nodes['Background'].inputs['Color'].default_value=(.014,.016,.02,1)
rng=random.Random(301)

def signature():
    brand_cap()
    rim(0,0,.159,.932,gold,.021)
    rim(0,0,.151,.892,gold,.009)
    ring('Gilt shoulder',(0,0,.149),.982,.954,.009,gold,.003,n=192)
    bpy.ops.object.text_add(location=(0,-.58,.1503))
    mark=bpy.context.object
    mark.data.body='30 g'
    mark.data.align_x=mark.data.align_y='CENTER'
    mark.data.size=.103
    mark.data.materials.append(mat('Weight ink','#edcb8c',.41,.4))
    path='/System/Library/Fonts/Supplemental/Times New Roman.ttf'
    if os.path.exists(path):mark.data.font=bpy.data.fonts.load(path)

def compose():
    brushed=mat('Drawn satin champagne','#e4c185',.96,.21)
    grain(brushed,7,.009,(1,1,29))
    tin(-.57,-.34,0,1,.447,brushed,open=True)
    caviar(-.57,-.34,1,.447,301)
    # Lower the tilted lid until its rolled edge touches the ledge.
    before=set(scene.objects)
    position(signature,.86,1.02,-8,1.055,0,70)
    bpy.context.view_layer.update()
    lid=set(scene.objects)-before
    foot=min((o.matrix_world @ v.co).z for o in lid if o.type=='MESH' for v in o.data.vertices)
    for o in lid:o.location.z-=foot
    lacquer=bpy.data.materials['Graphite'].node_tree.nodes['Principled BSDF'].inputs
    lacquer['Base Color'].default_value=rgb('#0b0b0d')
    lacquer['Specular IOR Level'].default_value=.21
    def clearance(x,y):
        return min(hypot(x+.57,y+.34)-1.04,hypot(x-.96,y-.79)-.63)
    elevation=shore(rng,clearance)
    clusters=[(-1.87,-.4,.175,6),(-1.60,.55,.215,7),(.83,-.75,.18,7),
                          (1.45,.09,.21,6),(-1.19,-1.37,.095,4),(1.78,.44,.11,3)]
    frost(rng,elevation,clusters,lambda x,y:hypot(x+.57,y+.34)-1.07)
    strip('Side window',(-3.3,-1.3,4.8),245,.83,2.1,(1,.95,.89))
    strip('Silver edge',(3.7,-.6,3.8),166,.36,3.1,(.78,.89,1))
    strip('Rim',(-2.2,2.4,2.85),200,2.3,.35,(.91,.96,1))
    strip('Front card',(-1.56,-4.2,.88),54,.78,1.54,(1,.92,.81))
    strip('Right kicker',(2.54,-2.3,.88),27,.26,1.32,(1,.82,.59))
    strip('Gloss',(-2.2,2.4,1.55),112,1.2,.24,(.89,.94,1))
    strip('Ice facets',(3.08,.54,1.97),54,.41,1.8,(.78,.91,1))
    strip('Gold edge',(-3.2,.26,1.66),56,.31,2.4,(1,.8,.55))

compose()
bpy.ops.object.camera_add()
cam=scene.camera=bpy.context.object
cam.name='Prestige'
cam.data.type='PERSP'
cam.data.lens=72
direction=Vector((0,-cos(radians(28)),sin(radians(28))))
cam.rotation_euler=(-direction).to_track_quat('-Z','Y').to_euler()
for name in views or ['prestige','prestige-portrait']:
    tall=name.endswith('portrait')
    scene.render.resolution_x,scene.render.resolution_y=(1080,1920) if tall else (2048,1024)
    span=7.76 if tall else 7.42
    cam.location=Vector((.12,0,.94))+direction*(span*cam.data.lens/36)
    cam.data.shift_x=0 if tall else -.172
    cam.data.shift_y=-.144 if tall else 0
    cam.data.dof.use_dof=True
    cam.data.dof.focus_distance=span*cam.data.lens/36
    cam.data.dof.aperture_fstop=1.5
    scene.render.filepath=os.path.abspath(os.path.join(out,name+'.webp'))
    save_scene(scene)
    render_frame()
