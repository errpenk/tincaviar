"""Export the product photography meshes for the interactive viewer.
Run blender -b --python-exit-code 1 -P studio/catalogue.py [-- opener spoon ...]
No image input. Bake only contact occlusion and keep all surfaces relightable.
"""
import base64, json, math, sys, zlib
from pathlib import Path
import bpy
import numpy as np
from mathutils.bvhtree import BVHTree

root = Path(__file__).resolve().parent
sys.path.insert(0,str(root))
bpy.ops.wm.read_factory_settings(use_empty=True)
import accessories, machines, tins

destination = root.parent/'public'/'models'
destination.mkdir(exist_ok=True)
equipment = ['station','sealer','sterilizer','cold-table','scale','cooler','ice-packs']
tools = ['ot-key','opener','pearl-spoon','spoon','spatula','labels','aluminium-lid','gift']
cans = ['roe','ot','ot-1000','ot-1700','stapled','traditional','aluminium','tinplate',
        'sterile','125g','200g','easy-open','custom','printed','empty','vacuum','vacuum-silver','vacuum-black']
# Camera vectors match the main photographs in render.py.
directions = {'printed':(.8,-9,8.5),'ot':(2.8,-9,6.7),'ot-1000':(2.4,-8,4.7),'ot-1700':(2.4,-8,4.7),
              'stapled':(3.2,-8,5.8),'125g':(-3,-8,7.7),'200g':(4.5,-8,3.8)}

def contact(points,indices,span):
    # Ray distance above the sweep controls the penumbra, including inside the key slot.
    tree = BVHTree.FromPolygons(points.tolist(),indices.tolist(),all_triangles=True)
    n = 256
    axis = ((np.arange(n)+.5)/n-.5)*span
    hits = (tree.ray_cast((x,y,-.002),(0,0,1))[3] for y in axis[::-1] for x in axis)
    height = np.fromiter((h if h is not None else 100 for h in hits),float).reshape(n,n)
    f = np.fft.fftfreq(n)
    freq = 2*math.pi**2*(f[:,None]**2+f**2)
    shade = np.zeros_like(height)
    for radius,strength,reach in [(1.8,.14,.017),(5.2,.11,.08),(10,.085,.29)]:
        blur = np.fft.fft2(np.exp(-height/(span*reach))) * np.exp(-freq*radius**2)
        shade += strength * np.fft.ifft2(blur).real
    assert shade.max() < .34
    return np.rint(shade*255).astype('u1').tobytes()

def moving_part(key,source):
    # Split the evaluated geometry on the actual lid/case hinge, before batching.
    if 'peel_id' in source: return source['peel_id']
    if 'lid_id' in source: return source['lid_id']
    if 'hinge_id' in source: return source['hinge_id']
    name=source.name.split('.')[0]
    if key=='empty': return name in ('Lid','Lid skirt','Gasket')
    if key=='printed': return name in ('Stamped metal lid','Foil rule','TinCaviar lid imprint')
    if key.startswith('vacuum'):
        return name in ('Cover','Recessed panel','Gilt border','Fine border','Text','Hairline') or (name=='Torus' and source.location.z>.47+(.14 if key!='vacuum-black' else 0))
    return False

def index_batches(rows,tri):
    if len(rows)<65536:
        yield rows,tri
        return
    for part in np.array_split(tri,2):
        used,local=np.unique(part,return_inverse=True)
        yield from index_batches(rows[used],local.reshape(part.shape))


def export(key):
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete(use_global=False)
    scene=bpy.context.scene
    scene['tin_closeup']=key in ('custom','vacuum-black')
    scene['tin_segments']=208
    models = machines if key in equipment else accessories if key in tools else tins
    models.build(key)
    for obj in bpy.context.scene.objects:
        for mod in obj.modifiers:
            if mod.type=='BEVEL' and key!='opener': mod.segments=5 if scene['tin_closeup'] else 3
            if mod.type=='SUBSURF': mod.levels=1
    bpy.context.view_layer.update()
    deps=bpy.context.evaluated_depsgraph_get()
    parts={}
    hinges={}
    lids={}
    oil=None
    for source in bpy.context.scene.objects:
        if source.hide_render or source.type not in ('MESH','FONT'): continue
        # The viewer refracts through the same globules analytically. Avoid
        # downloading a second complete mesh inside each translucent egg.
        if key=='roe' and source.name.startswith('Salmon oil globules'): continue
        if 'roe_oil' in source:
            oil=np.array(source['roe_oil']).reshape(-1,4)
            roe_faces=source['roe_faces']
        if 'hinge_id' in source:
            hinges[source['hinge_id']]=dict(pivot=list(source['hinge_pivot']),axis=source['hinge_axis'],angle=source['hinge_angle'])
        if 'lid_id' in source:
            fields=('seat','turn','lift') if 'lid_seat' in source else ('radius','depth')
            lids[source['lid_id']]=dict(pivot=list(source['lid_pivot']),**{k:source['lid_'+k] for k in fields})
        obj=source.evaluated_get(deps)
        mesh=obj.to_mesh()
        mesh.calc_loop_triangles()
        xyz=np.empty((len(mesh.vertices),3),dtype='f')
        mesh.vertices.foreach_get('co',xyz.ravel())
        normals=np.empty((len(mesh.corner_normals),3),dtype='f')
        mesh.corner_normals.foreach_get('vector',normals.ravel())
        matrix=np.array(obj.matrix_world)
        xyz=xyz@matrix[:3,:3].T+matrix[:3,3]
        normals=normals@np.linalg.inv(matrix[:3,:3])
        normals/=np.maximum(1e-8,np.linalg.norm(normals,axis=1,keepdims=True))
        loops=np.empty(len(normals),dtype='i')
        mesh.loops.foreach_get('vertex_index',loops)
        triangles=np.empty((len(mesh.loop_triangles),3),dtype='i')
        mesh.loop_triangles.foreach_get('loops',triangles.ravel())
        name=source.active_material.name.split('.')[0]
        if key=='station' and name=='Roe membrane': name='Sturgeon roe'
        if source.name.startswith('Rolled end'): name='Polished fold'
        if key=='sealer' and source.name=='Needle': name='Gauge needle'
        if key=='gift' and source.name.startswith('Opening key'): name='Key satin'
        parts.setdefault((name,moving_part(key,source)),[]).append((xyz[loops],normals,triangles))
        obj.to_mesh_clear()
    points=np.concatenate([p for group in parts.values() for p,_,_ in group])
    lo,hi=points.min(axis=0),points.max(axis=0)
    center=(lo+hi)/2
    center[2]=lo[2]
    # One common scale and frame per asset. Preserve relative sizes and Z heights.
    span=float(max(hi-lo))*1.36
    # Open equipment lids can exceed the signed 16-bit range at the normal scale.
    units=min(10000,int(32767/np.max(np.abs(points-center))))
    groups=[]
    data=bytearray()
    verts,faces=[],[]
    offset=0
    for (name,moving),pieces in parts.items():
        local=0
        packed=[]
        indices=[]
        for xyz,normals,triangles in pieces:
            positions=np.rint((xyz-center)*units)
            assert np.abs(positions).max()<=32767, key
            packed.append(np.column_stack((positions,np.rint(normals*127))).astype('<i2'))
            indices.append(triangles+local)
            local+=len(xyz)
        rows,inverse=np.unique(np.concatenate(packed),axis=0,return_inverse=True)
        tri=inverse.ravel()[np.concatenate(indices)]
        # Restore topology order after deduplication so neighbouring triangles share runs.
        order=np.argsort(np.unique(tri,return_index=True)[1])
        rows=rows[order]
        tri=np.argsort(order)[tri]
        # Keep 16-bit indices even when both layers of roe share a material.
        # Each batch references a compact subset of the original vertices.
        for vertices,triangles in index_batches(rows,tri):
            if oil is not None and name=='Roe membrane':
                assert len(triangles)%roe_faces==0, 'Cannot split a salmon egg across batches'
            groups.append([name,len(vertices),triangles.size,int(moving)])
            data.extend(np.diff(vertices,axis=0,prepend=np.zeros((1,6),dtype='<i2')).astype('<i2').tobytes())
            data.extend(np.diff(triangles.ravel(),prepend=0).astype('<u2').tobytes())
            verts.append(vertices[:,:3]/units)
            faces.append(triangles+offset)
            offset+=len(vertices)
    points=np.concatenate(verts)
    shadow_faces=np.concatenate([f for f,g in zip(faces,groups) if not ((hinges or lids) and g[3])])
    data.extend(contact(points,shadow_faces,span))
    # Bake shadows onto each support surface in object space. Faces belonging
    # to the support itself must not cast a shadow across the entire plane.
    supports=[machines.SEALER_BED] if key=='sealer' else [.044,.044+.8475*.515] if key=='station' else []
    for level in supports:
        upper=shadow_faces[points[shadow_faces,2].min(axis=1)>=level-.00015]
        upper=upper[points[upper,2].max(axis=1)>level+.00015]
        data.extend(contact(points-[0,0,level],upper,span))
    direction=models.angle(key,'main',directions.get(key,(4,-8,7.5)))
    # Exact camera used by the main still. The calibrated pose is independent of viewport.
    from studio import frame_product
    from mathutils import Vector
    scene.render.resolution_x=scene.render.resolution_y=1160
    bpy.ops.object.camera_add()
    camera=bpy.context.object
    frame_product(camera,points,Vector(direction),1.26,lens=68 if key=='gift' else 76,
                  min_span=3.38 if key in ('125g','200g') else 0)
    photo=dict(position=list(camera.location),lens=camera.data.lens,
               shift=[camera.data.shift_x,camera.data.shift_y])
    # Extremal points across the viewing sphere let the camera fit every orientation
    # without scanning the full-resolution geometry on every touch event.
    normals=np.array([(math.sin(a)*math.cos(b),math.cos(a)*math.cos(b),math.sin(b))
                      for a in np.arange(32)*math.pi/16 for b in np.linspace(-1.56,1.56,13)])
    def bounds(pts):
        hull=np.unique([np.argmax(pts[:,0]*x+pts[:,1]*y+pts[:,2]*z) for x,y,z in normals])
        return pts[hull].round(4).ravel().tolist()
    payload=dict(key=key,photo=photo,center=center.round(5).tolist(),direction=direction,span=round(span,5),groups=groups,
                 bounds=bounds(points),
                 data=base64.b64encode(zlib.compress(data,9)).decode('ascii'))
    if units!=10000: payload['units']=units
    if oil is not None:
        assert sum(g[2] for g in groups if g[0]=='Roe membrane')==3*roe_faces*len(oil)
        oil[:,:3]-=center
        payload.update(roeFaces=roe_faces,roeOil=oil.round(4).ravel().tolist())
    if supports: payload['supports']=supports
    if key=='sealer':
        payload['panel']=dict(buttons=machines.SEALER_PANEL,screen=machines.SEALER_LCD,gauge=machines.SEALER_GAUGE)
    if hinges or lids:
        def part_bounds(i):
            return bounds(np.concatenate([v for v,g in zip(verts,groups) if g[3]==i]))
        payload['fixed']=part_bounds(0)
        for label,components in [('hinges',hinges),('lids',lids)]:
            if components:
                payload[label]=[dict(components[i],moving=part_bounds(i)) for i in range(1,len(components)+1)]
    # A classic script can also deliver the binary payload from an offline file:// preview.
    target=destination/(key+'.js')
    target.write_text('document.currentScript.viewer.catalogue='+json.dumps(payload,separators=(',',':'))+';\n')
    print(key,offset,target.stat().st_size,list(parts),flush=True)

for name in (sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else tools+cans+equipment):
    export(name)
