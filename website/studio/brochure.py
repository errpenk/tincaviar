"""Prestige tin cutouts for the size guide and the black About banner.

From website/ run blender -b -t 4 -P studio/brochure.py -- public/images
Optional arguments after the destination are samples, scale in percent and view names.
"""
import math
from pathlib import Path
import sys

import bpy
from mathutils import Matrix, Vector

sys.path.insert(0, str(Path(__file__).resolve().parent))
bpy.ops.wm.read_factory_settings(use_empty=True)
from studio import configure_device, gold
from tins import tin, champagne
from accessories import lid, lathe

args = sys.argv[sys.argv.index('--')+1:]
out = Path(args[0]).resolve()
out.mkdir(parents=True, exist_ok=True)
scene = bpy.context.scene
scene['tin_closeup'] = True
scene.world = bpy.data.worlds.new('Reflection studio')
scene.world.use_nodes = True
background = scene.world.node_tree.nodes['Background']
scene.render.engine = 'CYCLES'
configure_device(scene)
scene.cycles.samples = int(args[1]) if len(args) > 1 else 24
scene.cycles.use_denoising = True
scene.cycles.adaptive_threshold = .012
scene.cycles.max_bounces = 6
scene.cycles.sample_clamp_indirect = 4
scene.render.image_settings.file_format = 'WEBP'
scene.render.image_settings.quality = 96
scene.render.resolution_percentage = int(args[2]) if len(args) > 2 else 100
scene.view_settings.view_transform = 'AgX'
scene.view_settings.look = 'AgX - Medium High Contrast'


def panel(position, power, width, height, aim):
    bpy.ops.object.light_add(type='AREA', location=position)
    lamp = bpy.context.object
    lamp.data.shape = 'RECTANGLE'
    lamp.data.energy = power
    lamp.data.size = width
    lamp.data.size_y = height
    lamp.rotation_euler = (Vector(aim)-lamp.location).to_track_quat('-Z', 'Y').to_euler()
    return lamp


def camera(aim, pitch, width, distance):
    bpy.ops.object.camera_add()
    cam = scene.camera = bpy.context.object
    angle = math.radians(pitch)
    cam.location = Vector(aim)+distance*Vector((0, -math.cos(angle), math.sin(angle)))
    cam.rotation_euler = (Vector(aim)-cam.location).to_track_quat('-Z', 'Y').to_euler()
    cam.data.sensor_fit = 'HORIZONTAL'
    cam.data.lens = cam.data.sensor_width*distance/width


def lean_lid(x, y, radius, angle, *, invert=True):
    # The outside of the stacking bead is the low contact with the ground.
    tilt = math.radians(angle)
    before = set(scene.objects)
    lid(0, 0, 0, radius, gold, invert=invert)
    bpy.context.view_layer.update()
    contact = .926 if invert else .979
    offset = Matrix.Translation((x, y, radius*contact*abs(math.sin(tilt))))
    for ob in set(scene.objects)-before:
        if ob.name.startswith('Stamped metal lid'):
            # Increase only azimuthal resolution, preserving the flat centre.
            profile = [(v.co.x, v.co.z) for v in ob.data.vertices if v.co.x > 0 and v.co.y == 0]
            shell = lathe('Stamped metal lid', profile, gold, n=512)
            shell.matrix_world = ob.matrix_world
            bpy.data.objects.remove(ob, do_unlink=True)
            ob = shell
        ob.matrix_world = offset @ Matrix.Rotation(tilt, 4, 'Y') @ ob.matrix_world


def liner():
    scene.render.resolution_x, scene.render.resolution_y = 1605, 951
    tin(-.83, .035, 0, 1, .47, champagne, gold, open=True)
    lean_lid(.84, -.045, 1.055, 15.31)
    camera((0, 0, .28), 56, 3.99, 14)
    aim = (0, 0, .24)
    panel((-3.9, -2, 5), 620, 2.8, 4.7, aim)
    panel((2.3, 3.5, 6), 365, 4.6, 2.0, aim)
    panel((4.8, -.3, 2.1), 235, 1.0, 3.6, aim)
    panel((-.6, -4.8, .9), 105, 2.5, 2.8, aim)
    panel((-2, 4, 2), 175, 3, .7, aim)


def reflection():
    # A virtual image under the glass fades to alpha, so no floor or backdrop
    # is baked into the transparent portrait. Keep it out of all lighting rays.
    # Apply the fade after sampling to avoid speckles on polished metal.
    mask = scene.view_layers[0].aovs.add()
    mask.name = 'Reflection fade'
    mask.type = 'VALUE'
    materials = {}
    for ob in list(scene.objects):
        mirrored = ob.copy()
        scene.collection.objects.link(mirrored)
        mirrored.matrix_world = Matrix.Diagonal((1, 1, -1, 1)) @ ob.matrix_world
        mirrored.visible_shadow = mirrored.visible_diffuse = mirrored.visible_glossy = False
        source = ob.active_material
        if source not in materials:
            material = materials[source] = source.copy()
            graph = material.node_tree
            nodes = graph.nodes
            fade = nodes.new('ShaderNodeMapRange')
            fade.interpolation_type = 'SMOOTHERSTEP'
            fade.inputs['From Min'].default_value = -.01
            fade.inputs['From Max'].default_value = -2.58
            fade.inputs['To Min'].default_value = .25
            split = nodes.new('ShaderNodeSeparateXYZ')
            graph.links.new(nodes.new('ShaderNodeNewGeometry').outputs['Position'], split.inputs[0])
            graph.links.new(split.outputs['Z'], fade.inputs['Value'])
            sink = nodes.new('ShaderNodeOutputAOV')
            sink.aov_name = mask.name
            graph.links.new(fade.outputs[0], sink.inputs['Value'])
        mirrored.material_slots[0].link = 'OBJECT'
        mirrored.active_material = materials[source]

    tree = bpy.data.node_groups.new('Glass reflection', 'CompositorNodeTree')
    scene.compositing_node_group = tree
    tree.interface.new_socket(name='Image', in_out='OUTPUT', socket_type='NodeSocketColor')
    result = tree.nodes.new('NodeGroupOutput')
    layers = tree.nodes.new('CompositorNodeRLayers')
    # AOV masks carry coverage. Undo premultiplication before applying to
    # antialiased edges so the fade cannot leave an outline on dark pages.
    straight = tree.nodes.new('ShaderNodeMath')
    straight.operation = 'DIVIDE'
    tree.links.new(layers.outputs[mask.name], straight.inputs[0])
    tree.links.new(layers.outputs['Alpha'], straight.inputs[1])
    invert = tree.nodes.new('ShaderNodeMath')
    invert.operation = 'SUBTRACT'
    invert.inputs[0].default_value = 1
    tree.links.new(straight.outputs[0], invert.inputs[1])
    blend = tree.nodes.new('CompositorNodeSetAlpha')
    tree.links.new(layers.outputs['Image'], blend.inputs['Image'])
    tree.links.new(invert.outputs[0], blend.inputs['Alpha'])
    tree.links.new(blend.outputs[0], result.inputs[0])


def stack():
    scene.render.resolution_x, scene.render.resolution_y = 1224, 1778
    # Diameters and overall heights from src/content/dimensions.js, in mm.
    # Position each closed tin on its neighbour's lid, following the original
    # diagonal arrangement, with an open 30 g example in the foreground.
    z = 0
    for x, diameter, height in [(-.98, 183.1, 41.3), (-.46, 141.7, 35.6),
                                (.02, 102.4, 37.2), (.50, 87.7, 21.8)]:
        tin(x, 0, z, diameter/125-.029, height/62.5-.098)
        z += height/62.5
    tin(-1.12, -2, 0, .485, .235, champagne, gold, open=True)
    lean_lid(-1.75, -2.35, .513, -22)
    bpy.context.view_layer.update()
    reflection()
    camera((-.31, 0, .002), 14, 3.25, 20)
    aim = (0, 0, 1)
    panel((-4, -2.1, 4), 660, 1.75, 4.7, aim)
    panel((4, -.4, 2.5), 315, .9, 4.8, aim)
    panel((2.3, 4.1, 4), 240, 4, 1.7, aim)
    panel((-.3, -5, .15), 88, 2.4, 3.5, aim)
    panel((-.35, .1, 6), 265, 3.4, 3.25, aim)


def about():
    # Keep the original text-safe black field and off-axis photograph framing.
    scene.render.resolution_x, scene.render.resolution_y = 3388, 1236
    scene.render.film_transparent = False
    scene.render.image_settings.color_mode = 'RGB'
    background.inputs['Strength'].default_value = .071
    background.inputs['Color'].default_value = (.31, .31, .31, 1)
    tin(0, 0, 0, 1, .365, champagne, gold, open=True)
    lean_lid(-.84, -.27, 1.035, -18.4, invert=False)
    camera((0, 0, .082), 19, 9.68, 34)
    scene.camera.data.shift_x = -.275
    bpy.ops.mesh.primitive_plane_add(size=200, location=(0, 0, -.0005))
    mirror = bpy.data.materials.new('Black mirror')
    mirror.use_nodes = True
    graph = mirror.node_tree
    glossy = graph.nodes.new('ShaderNodeBsdfAnisotropic')
    glossy.inputs['Color'].default_value = (.42, .42, .42, 1)
    glossy.inputs['Roughness'].default_value = .035
    graph.links.new(glossy.outputs[0], graph.nodes['Material Output'].inputs['Surface'])
    bpy.context.object.data.materials.append(mirror)
    aim = (-.4, 0, .3)
    panel((-4.2, 2.1, 5.9), 815, 3, 2.9, aim)
    panel((4, -.4, 3.5), 365, 1.6, 3.6, aim)
    panel((1.85, -4.4, 1.95), 315, 1.7, 2.4, aim)
    panel((-4, -1.85, 2.95), 120, 2.4, 1.8, aim)
    panel((.2, 1.4, 4.7), 155, 4, .75, aim)
    # Light the face of the propped lid without reflecting the card in the floor.
    foil = bpy.data.collections.new('Lid highlight')
    for obj in scene.objects:
        if obj.name.startswith('Stamped metal lid'):
            foil.objects.link(obj)
    panel((-1.94, 4.6, 2.73), 175, 3, 1.05, aim).light_linking.receiver_collection = foil


views = {'liner': liner, 'stack': stack, 'reflection': about}
for name in args[3:] or views:
    scene.render.film_transparent = True
    scene.render.image_settings.color_mode = 'RGBA'
    background.inputs['Strength'].default_value = .62
    background.inputs['Color'].default_value = (.31, .315, .34, 1)
    scene.compositing_node_group = None
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete(use_global=False)
    views[name]()
    scene.render.filepath = str(out / ('brochure-'+name+'.webp'))
    bpy.ops.render.render(write_still=True)
