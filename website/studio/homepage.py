"""Reframe the three existing landscape scenes, keeping the models and sets intact.
From website/, run: blender -b -t 7 -P studio/homepage.py -- public/images/campaign/centered
"""
import sys
from pathlib import Path
import bpy

root = Path(__file__).resolve().parents[1]
output = Path(sys.argv[sys.argv.index('--') + 1]).resolve()
output.mkdir(parents=True, exist_ok=True)
# Reserve the top for the wordmark and the lower quarter for the campaign links.
for name, lens, shift in [
    ('prestige', .82, -.053),
    ('gift-banner', .82, -.046),
    ('tools-banner', .92, -.051)
]:
    bpy.ops.wm.open_mainfile(filepath=str(root.parent / 'TinCaviar-Scenes' / (name + '.blend')))
    scene = bpy.context.scene
    camera = scene.camera.data
    camera.shift_x = 0
    camera.shift_y = shift
    camera.lens *= lens
    scene.render.resolution_x = 2304
    scene.render.resolution_y = 1296
    scene.render.resolution_percentage = 100
    scene.cycles.samples = 32
    scene.render.image_settings.file_format = 'WEBP'
    scene.render.image_settings.quality = 89
    scene.render.filepath = str(output / (name + '.webp'))
    bpy.ops.render.render(write_still=True)
