"""Editorial stills for the five equipment and accessory directories.

From website/ run:
blender -b -t 4 -P studio/accessory_sets.py -- public/images/campaign 1060 9
Append one or more directory slugs to render a subset.
blender -b -P studio/accessory_sets.py -- public/images/campaign 1800 36 caviar-packaging-accessories caviar-gift-accessories
"""
import os
import sys
from math import asin, cos, sin, radians, degrees
from pathlib import Path

import bpy
from mathutils import Matrix, Vector

here = Path(__file__).resolve().parent
sys.path.insert(0, str(here))
sys.dont_write_bytecode = True
bpy.ops.wm.read_factory_settings(use_empty=True)
from imprints import render_frame
from studio import mat, box, cyl, ring, black, steel, gold, rgb, configure_device, save_scene
from accessories import lid, opener, spoons, labels, spatula
from tins import tin, champagne
from roe import caviar


scene = bpy.context.scene
scene.world = bpy.data.worlds.new('Night studio')
scene.world.use_nodes = True
scene.world.node_tree.nodes['Background'].inputs['Color'].default_value = (.046,.042,.04,1)
scene.render.engine = 'CYCLES'
configure_device(scene)
scene.cycles.use_denoising = True
scene.cycles.denoiser = 'OPENIMAGEDENOISE'
scene.cycles.denoising_use_gpu = False
scene.cycles.max_bounces = 5
scene.cycles.sample_clamp_indirect = 3
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = 'WEBP'
scene.render.image_settings.quality = 94
scene.render.image_settings.color_mode = 'RGB'
scene.view_settings.view_transform = 'AgX'
scene.view_settings.look = 'AgX - Medium High Contrast'


def position(make, x, y, angle=0, size=1, z=0, tilt=0):
    """Transform a multi-part product in a single frame, without joining its materials."""
    existing = set(scene.objects)
    make()
    bpy.context.view_layer.update()
    matrix = (Matrix.Translation((x,y,z)) @ Matrix.Rotation(radians(angle),4,'Z')
              @ Matrix.Rotation(radians(tilt),4,'X') @ Matrix.Scale(size,4))
    for obj in set(scene.objects)-existing:
        obj.matrix_world = matrix @ obj.matrix_world


def brand_cap():
    lid(0,0,0,1,black)
    for radius, thickness in [(.971,.008),(.833,.005),(.801,.003)]:
        ring('Foil rule',(0,0,.151),radius,radius-thickness,.002,gold,0,n=192)
    brand_foil(.1503)


def brand_foil(z,turn=0):
    # Mask the foil with the original vector artwork exported in the project.
    foil = mat('Printed foil','#eec584',.74,.34)
    tree = foil.node_tree
    mask = tree.nodes.new('ShaderNodeTexImage')
    mask.image = bpy.data.images.load(str(here.parent/'public/images/tincaviar-pdf26.png'),check_existing=True)
    mask.extension = 'CLIP'
    tree.links.new(mask.outputs['Alpha'],tree.nodes['Principled BSDF'].inputs['Alpha'])
    bpy.ops.mesh.primitive_plane_add(size=1,location=(0,0,z),rotation=(0,0,radians(turn)))
    stamp = bpy.context.object
    stamp.name = 'TinCaviar foil'
    stamp.scale = (1.21,1.21*341/900,1)
    stamp.data.materials.append(foil)


def stone(cool):
    surface = mat('Honed basalt','#18181a' if cool else '#211d19',.56,.375)
    tree = surface.node_tree
    shader = tree.nodes['Principled BSDF']
    coords = tree.nodes.new('ShaderNodeTexCoord')
    texture = tree.nodes.new('ShaderNodeTexNoise')
    texture.inputs['Scale'].default_value = 10
    texture.inputs['Detail'].default_value = 5
    texture.inputs['Roughness'].default_value = .69
    texture.inputs['Distortion'].default_value = .29
    tree.links.new(coords.outputs['Object'],texture.inputs['Vector'])
    bump = tree.nodes.new('ShaderNodeBump')
    bump.inputs['Strength'].default_value = .42
    bump.inputs['Distance'].default_value = .025
    tree.links.new(texture.outputs['Fac'],bump.inputs['Height'])
    tree.links.new(bump.outputs['Normal'],shader.inputs['Normal'])
    ramp = tree.nodes.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].position = .19
    ramp.color_ramp.elements[0].color = rgb('#070708')
    ramp.color_ramp.elements[1].position = .87
    ramp.color_ramp.elements[1].color = rgb('#222529' if cool else '#2c2118')
    tree.links.new(texture.outputs['Fac'],ramp.inputs['Fac'])
    tree.links.new(ramp.outputs[0],shader.inputs['Base Color'])
    return surface


def strip(name, pos, watts, w, h, tone=(1,1,1)):
    bpy.ops.object.light_add(type='AREA',location=pos)
    lamp = bpy.context.object
    lamp.name = name
    lamp.data.shape = 'RECTANGLE'
    lamp.data.energy = watts
    lamp.data.size, lamp.data.size_y, lamp.data.color = w,h,tone
    lamp.rotation_euler = (Vector((0,0,.46))-lamp.location).to_track_quat('-Z','Y').to_euler()


def light(cool):
    warm = (1,.81,.62)
    strip('Key',(-3.3,-2.9,5.1),410,2.4,4.2,(1,.96,.93) if cool else (1,.9,.77))
    strip('Silver line',(3.7,.6,3.8),306,1.03,4.6,(.73,.85,1))
    back = (-1.6,4.1,4.86) if cool else (-.7,4.1,3.4)
    strip('Back edge',back,265,4,.65,(.78,.9,1) if cool else warm)
    strip('Front card',(1.4,-5.7,1.4),78,2.3,1.3)
    strip('Gilt line',(-4.3,.44,1.4),117,.47,3.5,warm)
    flag = mat('Studio flag','#040405',0,.86)
    for x,y,a in [(-3,-1.2,.25),(2.9,-3.65,.4),(3.8,2,-.55)]:
        panel = box('Dark reflection',(x,y,1.96),(1.2,.02,4),flag,0,(0,0,a))
        panel.visible_camera = panel.visible_shadow = panel.visible_diffuse = False


def camera(width, pitch, target):
    bpy.ops.object.camera_add()
    cam = scene.camera = bpy.context.object
    cam.data.lens = 75
    direction = Vector((0,-cos(radians(pitch)),sin(radians(pitch))))
    cam.rotation_euler = (-direction).to_track_quat('-Z','Y').to_euler()
    cam.location = Vector(target) + direction*(width*cam.data.lens/36)


def overview():
    from imperial import open_tin,imperial_lid
    tx,ty,r,h=-1.115,.965,1.075,.45
    open_tin(tx,ty,r,h)
    def cover():
        imperial_lid()
        brand_foil(.154,-10)
    # Rest the front of the rolled lip on the stone and the back on the tin.
    radius,angle=1.093,25
    lip=.979*radius
    rise=(h+.002)/2
    tilt=asin(rise/lip)
    distance=.989*r+lip*cos(tilt)
    position(cover,tx+distance*sin(radians(angle)),ty-distance*cos(radians(angle)),
             angle,radius,rise,degrees(tilt))
    position(lambda: opener(scale=1),1.56,-.79,-17,1.36)
    strip('Window',(-3.2,-2.8,5.6),430,1.8,3.8,(1,.985,.96))
    strip('Silver line',(3.7,.6,3.8),178,.53,3.2,(.82,.9,1))
    strip('Rear glint',(-1.5,4.1,3.46),142,2.3,.46,(.82,.91,1))
    strip('Gold reflection',(2.8,2.46,2.32),96,.81,2.8,(1,.88,.71))
    strip('Gilt line',(-4.3,.44,1.4),93,.46,3.1,(1,.83,.62))
    strip('Soft fill',(.3,-4.1,2.4),58,2.4,.85)
    camera(5.26,27,(.07,0,.28))
    scene.camera.data.dof.use_dof=True
    scene.camera.data.dof.focus_distance=(scene.camera.location-Vector((0,-.35,.47))).length
    scene.camera.data.dof.aperture_fstop=1.1


def fit():
    from machines import scale
    position(scale,-.60,.16,-14,1.08)
    tin(1.31,-.62,0,.526,.25,champagne,gold,True)
    tin(1.26,.57,0,.51,.245)
    camera(5.3,36,(0,0,.385))


def marking():
    position(labels,-.04,.74,2,1.15)
    tin(.52,-.72,0,.861,.396,champagne,gold,True)
    position(brand_cap,.52,-.72,-9,.907,.338)
    camera(4.86,29,(0,0,.606))


def tasting():
    position(lambda: spoons(True),-.57,.63,-37,1.07)
    position(lambda: opener(scale=1),.01,.003,-45,1.47)
    position(lambda: spoons(True),.55,-.61,143,1.07)
    strip('Silk reflection',(.46,3.37,5.17),105,.94,5,(1,.93,.8))
    camera(4.99,51,(0,0,.075))


def portions():
    from machines import cooler, ice_packs
    position(cooler,-.64,.27,-12,.94)
    position(ice_packs,1.06,-1.23,7,.475)
    tin(1.48,.29,0,.471,.205)
    camera(5.72,38,(0,.14,.53))


sets = {'machines-accessories':overview, 'caviar-packaging-machines':fit,
        'caviar-packaging-accessories':marking, 'caviar-gift-accessories':tasting,
        'cold-chain-packaging':portions}
if __name__=='__main__':
    destination, width, samples, *selection = sys.argv[sys.argv.index('--')+1:]
    scene.cycles.samples = int(samples)
    scene.render.resolution_x = int(width)
    scene.render.resolution_y = round(int(width)*.8)
    for slug in selection or sets:
        scene['tin_closeup']=sets[slug] is marking
        bpy.ops.object.select_all(action='SELECT')
        bpy.ops.object.delete(use_global=False)
        cool = sets[slug] in (fit,portions)
        bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-.0002))
        bpy.context.object.data.materials.append(stone(cool))
        sets[slug]()
        if sets[slug] is not overview:light(cool)
        scene.render.filepath = os.path.abspath(os.path.join(destination,slug+'.webp'))
        save_scene(scene)
        render_frame()
