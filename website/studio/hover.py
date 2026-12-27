"""Reversible catalogue motions, rendered in the same studio as the stills."""
from math import cos, sin, pi, radians
from pathlib import Path
import bpy
import numpy as np
from mathutils import Matrix, Vector
from imprints import render_frame
from studio import frame_product


def movement(key, part):
    if 'hinge_id' in part:
        pivot = Matrix.Translation(part['hinge_pivot'])
        angle, axis = radians(-part['hinge_angle']), part['hinge_axis']
        return lambda t: pivot @ Matrix.Rotation(angle*t, 4, axis) @ pivot.inverted()
    if key == 'gift' and part.name.split('.')[0] in ('Hard cover','Velvet lining','Upper rim','Gilt piping'):
        pivot = Matrix.Translation((0,1.26,.496))
        # Bring the two gilt rims into contact, allowing for the depth of the lid.
        return lambda t: (Matrix.Translation((0,0,.1275*t)) @ pivot
                          @ Matrix.Rotation(radians(105)*t,4,'X') @ pivot.inverted())
    if key == 'cooler' and part.name == 'Plug lid':
        # Lift the loose lid clear of the back wall before seating the plug.
        start = part.location.copy()
        def place(t):
            pos = start.lerp(Vector((0,0,1.295)),t*t*(3-2*t))
            pos.z += .94*sin(pi*t)
            return Matrix.Translation(pos) @ Matrix.Rotation(radians(103)*t,4,'X') @ Matrix.Translation(-start)
        return place


def render_motion(key, camera, parts, points, first, last, out):
    scene = bpy.context.scene
    scene.render.use_persistent_data = True
    scene.render.image_settings.file_format = 'PNG'
    scene.render.image_settings.compression = 1
    base = np.asarray(points)
    moving = []
    for obj, offset, count in parts:
        transform = movement(key,obj)
        if transform:
            moving.append((obj,obj.matrix_world.copy(),slice(offset,offset+count),transform))
    start, pad, span = first
    end, final_pad, final_span = last
    if key == 'opener':
        end = Vector((-8,-6,16))
    if key in ('gift','cooler','sterilizer','sealer','cold-table'):
        assert moving, key
    for i in range(24):
        t = .5-.5*cos(pi*i/23)
        pose = base.copy() if moving else base
        for obj, original, vertices, transform in moving:
            matrix = transform(t)
            obj.matrix_world = matrix @ original
            pose[vertices] = base[vertices] @ np.asarray(matrix.to_3x3()).T + np.asarray(matrix.translation)
        direction = start.normalized().slerp(end.normalized(),t)
        frame_product(camera,pose,direction,pad+(final_pad-pad)*t,lens=68 if key=='gift' else 76,
                      min_span=span+(final_span-span)*t)
        scene.render.filepath = str(Path(out).resolve()/f'{key}-{i:02}.png')
        render_frame()
