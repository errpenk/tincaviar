"""TinCaviar packaging guide studies, illustrative only. Units are relative.
Blender -b -t 4 -P studio/journal.py -- all public/images/campaign 912 7
Blender -b -t 4 -P studio/journal.py -- tools public/images/campaign 1792 32
"""
import bpy, os, sys
from math import cos, sin, radians
from mathutils import Matrix, Vector
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
bpy.ops.wm.read_factory_settings(use_empty=True)
from imprints import render_frame
from studio import mat,box,cyl,ring,gold,configure_device,save_scene
from retail import royal
from tins import tin,champagne
from accessories import lid,spatula,spoons,labels,opener

keys,destination,size,samples=sys.argv[sys.argv.index('--')+1:]
scene=bpy.context.scene
scene.world=bpy.data.worlds.new('Editorial studio')
scene.world.use_nodes=True
ambient=scene.world.node_tree.nodes.get('Background').inputs
ambient['Color'].default_value=(.48,.46,.44,1)
scene.render.engine='CYCLES'
configure_device(scene)
scene.cycles.samples=int(samples)
scene.cycles.use_denoising=True
scene.cycles.max_bounces=5
scene.cycles.sample_clamp_indirect=3
scene.render.resolution_percentage=100
scene.render.resolution_x=scene.render.resolution_y=int(size)
scene.render.image_settings.file_format='WEBP'
scene.render.image_settings.quality=93
scene.render.image_settings.color_mode='RGB'
scene.view_settings.view_transform='AgX'
scene.view_settings.look='AgX - Medium High Contrast'

def stone(name,tone):
    m=mat(name,tone,.08,.53)
    tree=m.node_tree
    bs=tree.nodes.get('Principled BSDF')
    tex=tree.nodes.new('ShaderNodeTexCoord')
    grain=tree.nodes.new('ShaderNodeTexNoise')
    grain.inputs['Scale'].default_value=97
    grain.inputs['Detail'].default_value=2
    tree.links.new(tex.outputs['Object'],grain.inputs['Vector'])
    bump=tree.nodes.new('ShaderNodeBump')
    bump.inputs['Strength'].default_value=.22
    bump.inputs['Distance'].default_value=.009
    tree.links.new(grain.outputs['Fac'],bump.inputs['Height'])
    tree.links.new(bump.outputs[0],bs.inputs['Normal'])
    return m

charcoal=stone('Charcoal slate','#28292b')
slate=stone('Blue slate','#243243')
bone=stone('Ivory limestone','#d4cfc5')
cool=stone('White stone','#d3d5d3')
sand=stone('Sandstone','#bda78a')
paper=mat('Archival paper','#f2ebdd',0,.76)
ink=mat('Charcoal ink','#19191c',.06,.5)
printgold=mat('Foil ink','#deb675',.62,.35)
shield=mat('Black card','#090807',0,.96)
satin=mat('Brushed aluminium','#bfc1c4',.93,.31)
warm=mat('Satin gold','#e0c47e',.86,.31)

def place(fn,x,y,z=0,a=0,scale=1):
    old=set(scene.objects)
    fn()
    bpy.context.view_layer.update()
    world=Matrix.Translation((x,y,z)) @ Matrix.Rotation(radians(a),4,'Z') @ Matrix.Scale(scale,4)
    for o in set(scene.objects)-old:o.matrix_world=world @ o.matrix_world

def sharpbox(x,y,z,w,d,t,material,angle=0):
    return box('Panel',(x,y,z+t/2),(w,d,t),material,min(.012,t*.3),(0,0,radians(angle)))

def light(name,position,energy,w,h,aim,color=(1,1,1)):
    bpy.ops.object.light_add(type='AREA',location=position)
    o=bpy.context.object
    o.name=name
    o.data.shape='RECTANGLE'
    o.data.energy=energy
    o.data.color=color
    o.data.size=w
    o.data.size_y=h
    o.rotation_euler=(Vector(aim)-o.location).to_track_quat('-Z','Y').to_euler()

def stage(floor,azimuth,elevation,span,aim=(0,0,.2),dark=False):
    ambient['Strength'].default_value=.28 if dark else .51
    box('Ground',(0,0,-.08),(200,200,.16),floor,.001)
    light('Softbox',(-4.3,-1.7,6.1),650 if dark else 740,2.4,4.1,aim,(1,.986,.934))
    light('Vertical strip',(3.7,1.3,3.8),440,.81,4.2,aim,(.91,.944,1))
    light('Rim',(-1,4.9,3.9),360,4.5,.9,aim)
    light('Face',(1,-4,2.5),105,3.8,1.35,aim)
    for x,y,a in ((-3.1,-.72,.35),(2.6,-4.2,.3),(4,2,-.6)):
        card=box('Reflection card',(x,y,1.84),(.97,.03,3.6),shield,0,(0,0,a))
        card.visible_camera=card.visible_shadow=card.visible_diffuse=False
    a,e=radians(azimuth),radians(elevation)
    direction=Vector((sin(a)*cos(e),-cos(a)*cos(e),sin(e)))
    lens=78
    bpy.ops.object.camera_add(location=Vector(aim)+direction*(span*lens/36))
    cam=scene.camera=bpy.context.object
    cam.data.type='PERSP'
    cam.data.lens=lens
    cam.rotation_euler=(-direction).to_track_quat('-Z','Y').to_euler()

def opening():
    # Keep the key and its matching retail tin readable from directly above.
    stage(charcoal,-12,64,4.67,(.06,0,.31),True)
    sharpbox(-.61,.12,0,2.77,3.34,.075,slate,-11)
    royal(-.61,.1,.075,1.16,.49,-.13)
    place(lambda:opener(scale=1),1.35,-.26,0,-12,1.29)

def formats():
    stage(bone,15,34,5.57,(.05,.05,.97))
    # A progression of sizes arranged on offset stone steps.
    sharpbox(-.9,1.54,0,2.94,1.98,.49,bone)
    sharpbox(.72,-.245,0,2.56,1.51,.236,bone)
    tin(-1.04,1.56,.49,.935,.54,champagne,gold)
    tin(-1.04,1.56,1.128,.935,.54,champagne,gold)
    tin(.52,-.245,.236,.708,.43,champagne,gold)
    tin(1.40,-1.63,0,.54,.35,champagne,gold)
    tin(-.09,-1.71,0,.375,.235,champagne,gold,True)

def branding():
    stage(sand,22,55,5.20,(0,0,.43))
    cyl('High stage',(-.76,.73,.265),1.28,.53,charcoal,.012)
    cyl('Low stage',(.86,-.98,.119),1.02,.238,slate,.012)
    royal(-.76,.73,.53,1.07,.47,.36)
    royal(.86,-.98,.238,.80,.36,.61)

def labelling():
    stage(cool,-16,33,4.65,(0,0,.53))
    place(labels,-.04,.64,0,2,.99)
    tin(.23,-.96,0,.681,.335,champagne,gold,True)
    lid(-1.20,-.94,0,.626,gold)

def materials():
    stage(slate,27,19,4.05,(0,0,1.18),True)
    tin(0,0,0,1.23,.59,champagne,gold,True)
    # Diagram of the contact surfaces, separated along the lid axis.
    ring('Liner',(0,0,1.24),1.153,1.008,.061,paper,.022,n=196)
    lid(0,0,2.02,1.244,warm)

def tools():
    stage(cool,2,75,5.18,(0,0,.15))
    sharpbox(.94,0,0,1.90,4.05,.069,charcoal,-7)
    place(spatula,.62,.03,.069,8,.99)
    place(lambda:spoons(True),1.31,.06,.073,14,.91)
    tin(-1.31,.80,0,.77,.391,champagne,gold,True)
    lid(-1.28,-.95,0,.77,gold,True)

def brand_detail():
    stage(charcoal,19,67,4.72,(0,0,.25),True)
    # Show a branding example alongside an unprinted lid, without order markings.
    sharpbox(.74,-.99,0,5.36,2.84,.045,paper,43)
    royal(.67,-.59,.045,1.04,.52,.52)
    lid(-.88,.97,0,.835,gold)

def stock():
    stage(sand,-25,67,5.85,(0,0,.05))
    sharpbox(-.04,.04,0,3.29,4.46,.08,ink,-3)
    def sheet():
        sharpbox(0,0,0,2.8,4.16,.009,paper)
        for x in (-.68,.68):
            for y in (-1.35,0,1.35):
                cyl('Unfilled label',(x,y,.011),.61,.004,ink,.0005,n=192)
                for d,t in ((.568,.01),(.532,.003)):
                    ring('Foil rule',(x,y,.014),d,d-t,.002,printgold,0)
                for v in (-.21,-.105,0):
                    sharpbox(x,y+v,.014,.593,.006,.001,printgold)
                bpy.ops.object.text_add(location=(x,y+.213,.014))
                name=bpy.context.object
                name.data.body='TinCaviar'
                name.data.size=.226
                name.data.extrude=.0007
                name.data.align_x=name.data.align_y='CENTER'
                name.data.font=bpy.data.fonts.load('/System/Library/Fonts/Supplemental/Times New Roman.ttf',check_existing=True)
                name.data.materials.append(printgold)
    place(sheet,.04,-.01,.08,-7)

def coating():
    stage(cool,30,49,4.85,(0,0,.14))
    sharpbox(-.81,.83,0,2.15,2.14,.28,bone,10)
    lid(-.83,.815,.28,.929,satin,True)
    lid(.94,-.92,0,.97,warm,True)

studies={'opening':opening,'formats':formats,'branding':branding,'labels':labelling,
         'materials':materials,'tools':tools,'brand-detail':brand_detail,
         'stock':stock,'coating':coating}
for key in list(studies) if keys=='all' else keys.split(','):
    scene['tin_closeup']=key=='tools'
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete(use_global=False)
    studies[key]()
    scene.render.filepath=os.path.abspath(os.path.join(destination,'guide-'+key+'.webp'))
    save_scene(scene)
    render_frame()
