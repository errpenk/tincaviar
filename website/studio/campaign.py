"""Dark full-width campaign photograph of the illustrative vacuum sealer."""
import os,sys,bpy
from mathutils import Vector
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
bpy.ops.wm.read_factory_settings(use_empty=True)
from machines import sealer, place
from studio import mat,black
from tins import tin,champagne
filename,w,samples=sys.argv[sys.argv.index('--')+1:]
scene=bpy.context.scene
scene.world=bpy.data.worlds.new('Studio')
scene.world.use_nodes=True
scene.world.node_tree.nodes.get('Background').inputs['Color'].default_value=(.028,.028,.03,1)
scene.render.engine='CYCLES'
scene.cycles.samples=int(samples)
scene.cycles.use_denoising=True
scene.cycles.max_bounces=7
scene.cycles.sample_clamp_indirect=3
scene.render.resolution_percentage=100
scene.render.resolution_x=int(w)
scene.render.resolution_y=int(w)//2
scene.render.image_settings.file_format='WEBP'
scene.render.image_settings.quality=93
scene.view_settings.view_transform='AgX'
scene.view_settings.look='AgX - Medium High Contrast'
sealer()
for i in range(3):
    tin(-1.78,-1.62,i*.291,.492,.19,champagne,black)
tin(-.92,-2.16,0,.446,.21,champagne,black)
bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-.0005))
bpy.context.object.data.materials.append(mat('Polished black stone','#111114',.5,.465))
def strip(pos,power,x,y,colour=(1,1,1)):
    bpy.ops.object.light_add(type='AREA',location=pos)
    o=bpy.context.object
    o.data.shape='RECTANGLE'
    o.data.energy=power
    o.data.size=x
    o.data.size_y=y
    o.data.color=colour
    o.rotation_euler=(Vector((0,0,.67))-o.location).to_track_quat('-Z','Y').to_euler()
strip((-3.2,-2.5,4.6),280,2.4,4.2,(1,.91,.77))
strip((3.7,1.3,3.8),460,.75,4.2,(.86,.91,1))
strip((-.2,4,4.8),420,4,.9)
strip((2,-4.3,1.8),60,3.4,2.3)
strip((-4,-.8,2.4),70,.6,3,(1,.81,.61))
bpy.ops.object.camera_add()
cam=scene.camera=bpy.context.object
direction=Vector((4,-9,3.6))
rot=(-direction).to_track_quat('-Z','Y')
cam.rotation_euler=rot.to_euler()
cam.data.type='PERSP'
cam.data.lens=48
cam.data.shift_x=-2.03/9.9
cam.location=Vector((0,0,.8))+direction.normalized()*(9.9*cam.data.lens/36)
scene.render.filepath=os.path.abspath(filename)
bpy.ops.render.render(write_still=True)
