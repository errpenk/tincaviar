"""Reproject the actual product scenes without invoking Cycles.
From website/ run blender -b --python-exit-code 1 -P studio/imprints.py

imprints.json stores each WebP's frames in playback order. Each surface is
[kind, x0, y0, ..., x3, y3], clockwise from the artwork's upper left corner,
normalised to one frame. A mask removes already drawn ink behind the lid.
surfaces.json uses [kind, x, y, z, width, rotation] in Blender coordinates,
before recentering for the interactive viewer. Rotation is in radians about Z.
"""
from pathlib import Path
import math
import bpy
from mathutils import Matrix, Vector

# Exporting runs the normal scene builders with a frame callback instead of Cycles.
def render_frame():
    bpy.ops.render.render(write_still=True)


def square(width, height=None):
    a,b=width/2,(height or width)/2
    return [(-a,b,0),(a,b,0),(a,-b,0),(-a,-b,0)]


def labels(obj,eye,project):
    # The first visible sticker wraps around the roll. Fit a projected
    # rectangle to its visible letters, accounting for the curved baseline.
    pitch=1.15
    radius=4*pitch/math.tau
    transform=obj.matrix_world
    for i in (-1,0,1):
        r=radius if i<0 else 4.42
        center=(i+.5)*pitch
        def at(u,v):
            angle=(center+u)/r
            return transform @ Vector((-.72+(r+.01)*math.sin(angle),.24-radius+r-(r+.01)*math.cos(angle),.675+v))
        def facing(u):
            angle=(center+u)/r
            return (eye-at(u,0)).dot(transform.to_3x3()@Vector((math.sin(angle),-math.cos(angle),0)))>0
        arc=[u for u in (.376*(k/20-1) for k in range(41)) if facing(u)]
        if len(arc)<3:continue
        lo,hi=arc[0],arc[-1]
        left,right=project(at(lo,0)),project(at(hi,0))
        diff=right-left
        # The bow of the printed arc affects its apparent height in elevated views.
        line=(project(at(u,0)) for u in arc)
        bend=max(p.y-left.y-diff.y*(p.x-left.x)/diff.x for p in line)
        yield 'label',[project(at(lo,.099)),project(at(hi,.099)),
                       project(at(hi,-.097))+Vector((0,bend)),project(at(lo,-.097))+Vector((0,bend))]


def gift(obj,eye,project,printed_rim,frame,asset):
    # Object space is centred on the hard shell. Only print its exterior
    # as it comes into view during the catalogue turn.
    M=obj.matrix_world
    eye=M.inverted() @ eye
    def quad(kind,*corners):
        return kind,[project(M @ Vector(p)) for p in corners]
    w,h=1.62,1.26
    outer,lip=-.072,.204
    if eye.z<outer:
        # A single mask ending at the leading edge avoids an antialiasing
        # seam between the front lip and the outer face of the cover.
        mask=quad('mask',(-w,-h,outer),(w,-h,outer),(w,h,lip),(-w,h,lip))
        left,right=mask[1][3],mask[1][2]
        side=[(right-left).cross(p-left) for p in printed_rim]
        if max(side)<0:
            frame[:]=[surface for surface in frame if surface[0]!='royal']
        elif min(side)<0:
            yield mask
        yield quad('case',*[(x,-y,outer) for x,y,_ in square(2.18)])
    elif asset=='campaign/card-gift':
        # Preserve the original third promotional card in the homepage row.
        yield quad('case',*[(x,y,.088) for x,y,_ in square(2.18)])


def capture():
    scene=bpy.context.scene
    path=Path(scene.render.filepath)
    key=path.stem
    if path.suffix=='.png':key=key[:-3]+'-hover'
    export(prefix+key)
    if key in ('gift-banner','prestige'):
        # Project the alternate desktop camera from homepage.py before
        # the same set is reframed for the portrait photograph.
        cam=scene.camera.data
        r=scene.render
        saved=cam.lens,cam.shift_x,cam.shift_y,r.resolution_x,r.resolution_y
        cam.lens*=.82
        cam.shift_x=0
        cam.shift_y=-.046 if key=='gift-banner' else -.053
        r.resolution_x,r.resolution_y=2304,1296
        export('campaign/centered/'+key)
        cam.lens,cam.shift_x,cam.shift_y,r.resolution_x,r.resolution_y=saved


def export(asset):
    from bpy_extras.object_utils import world_to_camera_view
    scene=bpy.context.scene
    bpy.context.view_layer.update()
    camera=scene.camera
    eye=camera.matrix_world.translation
    def project(p):
        point=world_to_camera_view(scene,camera,p)
        return Vector((point.x,1-point.y))
    frame=[]
    spatial=[]
    printed_rim=[]
    def add(kind,corners):
        frame.append([kind,*[round(v,5) for pt in corners for v in pt]])
    def surface(kind,pose,width,height=None):
        add(kind,[project(pose @ Vector(p)) for p in square(width,height)])
        if kind=='royal' and asset=='studio/gift-hover':
            for i in range(64):
                a=i*math.tau/64
                printed_rim.append(project(pose @ (Vector((math.cos(a),math.sin(a),0))*(width/2))))
        if asset.removeprefix('studio/') in studio_keys and kind!='label':
            spatial.append([kind,*[round(v,6) for v in (*pose.translation,width*pose.to_scale().x,pose.to_euler().z)]])
    def name(o):return o.name.split('.')[0]
    objects=list(scene.objects)
    covers=[o for o in objects if name(o)=='Cover']
    for obj in objects:
        tag=name(obj)
        M=obj.matrix_world
        if tag=='Cover':
            if any(other.location.z>obj.location.z and (other.location.xy-obj.location.xy).length<.01 for other in covers):continue
            radius=obj.data.vertices[0].co.xy.length-.01
            dark=obj.active_material.name.split('.')[0]=='Graphite'
            face=M @ Matrix.Translation((0,0,obj.get('print_height',.051)))
            if dark:face=face @ Matrix.Rotation(.465,4,'Z')
            surface('tin' if dark else 'metal',face,(1.56 if dark else 1.46)*radius)
        elif tag=='Circular paper label':
            r=max(v.co.xy.length for v in obj.data.vertices)
            surface('royal',M @ Matrix.Translation((0,0,obj.data.vertices[0].co.z)),2*r)
        elif tag in ('TinCaviar lid imprint','TinCaviar foil'):
            width=1.56*M.to_scale().x/(1.34 if tag=='TinCaviar lid imprint' else 1.21)
            surface('tin',Matrix.LocRotScale(M.translation,M.to_quaternion(),None),width)
        elif tag=='Stamped metal lid' and obj.data.vertices[0].co.z>.1 and obj.active_material.name.split('.')[0]!='Graphite':
            if not any(name(o)=='TinCaviar foil' for o in objects):
                surface('metal',M @ Matrix.Translation((0,0,.149)),1.46)
        elif tag=='Strip':
            for kind,quad in labels(obj,eye,project):add(kind,quad)
        elif tag=='Unfilled label':
            surface('label',M @ Matrix.Translation((0,.202,.003)),.747,.196)
    for obj in objects:
        if name(obj)=='Hard cover':
            for kind,quad in gift(obj,eye,project,printed_rim,frame,asset):add(kind,quad)
    frames.setdefault(asset,[]).append(frame)
    key=asset.removeprefix('studio/')
    if spatial:planes[key]=spatial


def validate(key,views):
    assert (root.parent/'public'/'images'/(key+'.webp')).is_file(),key
    assert len(views)==(24 if key.endswith('-hover') else 1),key
    for frame in views:
        assert frame,key
        for kind,*q in frame:
            assert len(q)==8 and all(0<=v<=1 for v in q),key
            # The homography must not collapse or mirror a stamp.
            area=sum(q[j]*q[(j+3)%8]-q[j+1]*q[(j+2)%8] for j in range(0,8,2))
            assert area>0,(key,kind)
    if not key.endswith('-hover'):return
    # Rotation starts on the tile and ends on the detail camera. A gift
    # differs at the end because the still detail retains its open lid.
    for index,suffix in [(0,'-tile'),(-1,'-detail')]:
        if index==-1 and key=='studio/gift-hover':continue
        still=frames[key.removesuffix('-hover')+suffix][0]
        assert len(views[index])==len(still),key
        for a,b in zip(views[index],still):
            assert a[0]==b[0] and max(abs(x-y) for x,y in zip(a[1:],b[1:]))<.00002,key


if __name__=='__main__':
    import json,os,runpy,sys,tempfile
    root=Path(__file__).resolve().parent
    sys.path.insert(0,str(root))
    import imprints
    imprints.render_frame=capture
    frames={}
    planes={}
    tins='custom,printed,vacuum,tinplate,aluminium,125g,200g,traditional,sterile'
    variants='vacuum-black,vacuum-silver'
    accessories='gift,labels'
    studio_keys=set((tins+','+variants+','+accessories).split(','))
    def run(script,*args):
        # Each builder creates a new Blender scene with its own material library.
        for module in ('studio','accessories','machines','accessory_sets','tins','retail','hover','imperial','basalt'):
            sys.modules.pop(module,None)
        path=str(root/(script+'.py'))
        sys.argv=[path,'--',*args]
        runpy.run_path(path,run_name='__main__')
    os.environ.pop('TC_BLEND',None)
    with tempfile.TemporaryDirectory() as out:
        os.environ['TC_OUT']=out
        prefix='studio/'
        for module,keys in [('accessories',accessories),('tins',tins),('tins',variants)]:
            run('render',module,keys,out,'1160','1','main','detail')
            if keys!=variants:
                for view in ('tile','hover'):run('render',module,keys,out,'1024','1',view)
        prefix='campaign/'
        run('editorial','card-custom,card-gift,coffret,gifting,case,selector-custom,selector-gift,series,'
            'atelier,brand-hero,identity,artwork,print,partners,private,retail,label,origin,dispatch,'
            'export-hero,wholesale-hero,reserve,specs,export,order,batch,logistics,guide-comparison')
        run('journal','opening,branding,labels,brand-detail,stock,formats,materials',out,'1024','1')
        run('accessory_sets',out,'1200','1','machines-accessories','caviar-packaging-accessories',
            'caviar-packaging-machines','cold-chain-packaging')
        run('tabletop',out,'1','100','gift')
        prefix=''
        run('prestige',out,'1','100')
    for key,views in frames.items():validate(key,views)
    destination=root.parent/'src'/'scene'
    for name,payload in [('imprints',frames),('surfaces',planes)]:
        target=destination/(name+'.json')
        data=json.dumps(payload,separators=(',',':'),sort_keys=True)+'\n'
        if not target.exists() or target.read_text()!=data:target.write_text(data)
        print(name,len(payload))
