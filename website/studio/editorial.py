"""Campaign stills. Run from website/ with blender -b -P studio/editorial.py -- [name,...] [samples] [scale%]."""
import sys,os,math,bpy
from mathutils import Matrix,Vector
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
bpy.ops.wm.read_factory_settings(use_empty=True)
from imprints import render_frame
from studio import *
from tins import tin,champagne
from retail import royal
import accessories as acc

args=sys.argv[sys.argv.index('--')+1:]
out=os.path.abspath(os.getenv('TC_OUT','public/images/campaign'))
os.makedirs(out,exist_ok=True)
sc=bpy.context.scene
sc.world=bpy.data.worlds.new('Studio fill')
sc.world.use_nodes=True
sky=sc.world.node_tree.nodes.get('Background')
sc.render.engine='CYCLES'
configure_device(sc)
sc.cycles.use_denoising=True
sc.cycles.max_bounces=4
sc.cycles.diffuse_bounces=1
sc.cycles.use_adaptive_sampling=True
sc.cycles.sample_clamp_indirect=3
sc.render.image_settings.file_format='WEBP'
sc.render.image_settings.color_mode='RGB'
sc.render.image_settings.quality=93
sc.view_settings.view_transform='AgX'
sc.view_settings.look='AgX - Medium High Contrast'

def stone(name,tone,rough):
    m=mat(name,tone,.08,rough)
    nodes,links=m.node_tree.nodes,m.node_tree.links
    uv=nodes.new('ShaderNodeTexCoord')
    n=nodes.new('ShaderNodeTexNoise')
    n.inputs['Scale'].default_value=46
    n.inputs['Detail'].default_value=3
    links.new(uv.outputs['Object'],n.inputs['Vector'])
    bump=nodes.new('ShaderNodeBump')
    bump.inputs['Strength'].default_value=.21
    bump.inputs['Distance'].default_value=.009
    links.new(n.outputs['Fac'],bump.inputs['Height'])
    links.new(bump.outputs['Normal'],nodes.get('Principled BSDF').inputs['Normal'])
    return m

basalt=stone('Basalt','#1b1b1b',.43)
linen=stone('Limestone','#d2cfc4',.54)
slate=stone('Slate','#313238',.37)
onyx=stone('Obsidian','#161619',.37)
sand=stone('Sandstone','#a8997b',.56)
carton=stone('Kraft board','#ab824f',.73)
tape=mat('Seam tape','#bc9962',0,.34)
flag=mat('Studio flag','#010101',0,.92)
def place(fn,x,y,z=0,a=0,s=1):
    before=set(sc.objects)
    fn()
    bpy.context.view_layer.update()
    world=Matrix.Translation((x,y,z)) @ Matrix.Rotation(a,4,'Z') @ Matrix.Scale(s,4)
    for o in set(sc.objects)-before:o.matrix_world=world @ o.matrix_world

def key(x,y,s,a):place(lambda:acc.opener(scale=1),x,y,0,a,s)
def spoon(x,y,s,a):place(lambda:acc.spoons(True),x,y,0,a,s)
def monogram(x,y,z,r,h,a,body=black):
    place(lambda:tin(0,0,0,r,h,body,black),x,y,z,a-.465)
def parcel(x,y,w,d,h):
    # Actual folded flaps, a recessed seam, and tape turning down both sides.
    box('Carton',(x,y,(h-.025)/2),(w,d,h-.025),carton,.017)
    for s in (-1,1):
        box('Flap',(x,y+s*d*.25,h-.013),(w-.092,d*.5-.006,.026),carton,.006)
        box('Edge fold',(x+s*(w/2-.022),y,h-.013),(.044,d-.004,.026),carton,.005)
    box('Seal',(x,y,h+.001),(w+.004,.22,.006),tape,.002)
    box('Fold',(x,y,h+.004),(w-.01,.004,.002),black,0)
    for s in (-1,1):
        box('Tape',(x+s*(w/2),y,h-.127),(.004,.22,.26),tape,.002)
def stack(x,y,r,count,body=champagne,lid=gold,z=0):
    for i in range(count):tin(x,y,z+i*(r*.45+.1),r,r*.45,body,lid)
def dais(x,y,r,h,material):
    ped=cyl('Podium',(x,y,h/2),r,h,material,.018,n=176)
    ped['stage']=True
    if h>.25:
        band=ring('Inlay',(x,y,.073),r+.001,r-.01,.013,gold,.002,n=176)
        band['stage']=True

def opened(x,y,r,h,z=0):
    tin(x,y,z,r,h,champagne,gold,True)
    from roe import caviar
    caviar(x,y,r,z+h,67,soft_gloss=True)

def light(loc,power,w,h):
    bpy.ops.object.light_add(type='AREA',location=loc)
    ob=bpy.context.object
    ob.data.shape='RECTANGLE'
    ob.data.energy=power
    ob.data.size=w
    ob.data.size_y=h
    ob.rotation_euler=(Vector((0,0,.51))-ob.location).to_track_quat('-Z','Y').to_euler()
    return ob

def soften_roe_lighting(strips):
    # Keep narrow rim lights on the packaging. A single broad bounce on
    # the eggs replaces the repeated reflections of all three strips.
    packaging=bpy.data.collections.new('Packaging and stone')
    roe=bpy.data.collections.new('Caviar')
    for ob in sc.objects:
        if ob.type=='MESH':
            (roe if ob.get('roe') else packaging).objects.link(ob)
    for lamp in strips:lamp.light_linking.receiver_collection=packaging
    fill=light((3.9,.45,4.2),315,6.4,6.4)
    fill.data.shape='DISK'
    fill.light_linking.receiver_collection=roe

def shoot(name,ground,azi,elev,padding,wide=False):
    bright=ground in (linen,sand)
    sky.inputs['Color'].default_value=(.24,.24,.24,1)
    sky.inputs['Strength'].default_value=.86 if bright else .28
    sc.render.resolution_x,sc.render.resolution_y=(1664,896) if wide else ((850,970) if name.startswith('card-') else (1056,1056))
    direction=Vector((sin(azi)*cos(elev),-cos(azi)*cos(elev),sin(elev)))
    bpy.context.view_layer.update()
    deps=bpy.context.evaluated_depsgraph_get()
    pts=[]
    for o in sc.objects:
        if o.type!='MESH' or o.hide_render or o.get('stage') or o.get('roe'):continue
        model=o.evaluated_get(deps)
        pts.extend(model.matrix_world @ v.co for v in model.data.vertices)
    bpy.ops.mesh.primitive_plane_add(size=160,location=(0,0,-.001))
    bpy.context.object.data.materials.append(ground)
    # Large lateral scrims define the brushed curves. The rear strip traces the lip.
    light((-4,1,6.3),740,3.8,4.2)
    side=light((4.25,.25,3.9),430,1.1,5.3)
    back=light((.2,4,4.7),280,4,.85)
    light((-1,-4,3.4),112 if bright else 76,2.4,4)
    edge=light((-4,-3,1.8),80,.7,2.7)
    if name in ('open-brand','private'):soften_roe_lighting((side,back,edge))
    for x,y,a in () if wide else ((-3.4,-1.7,-.8),(2,-4.8,.51),(4,2,-.8)):
        ob=box('Flag',(x,y,1.9),(1.05,.03,4),flag,0,(0,0,a))
        ob.visible_camera=ob.visible_shadow=ob.visible_diffuse=False
    bpy.ops.object.camera_add()
    cam=sc.camera=bpy.context.object
    frame_product(cam,pts,direction,padding,lens=45 if wide else 66,
                  center=(.696 if wide else .5,.5),width_fraction=.56 if wide else 1)
    sc.render.filepath=os.path.join(out,name+'.webp')
    save_scene(sc)
    render_frame()

def arrange(name):
    if name=='card-empty':
        tin(-.44,.58,0,1.12,.52,open=True)
        acc.lid(.59,-1.14,0,.74,gold,True)
    elif name=='card-custom':
        dais(-.63,.37,1.17,.44,basalt)
        monogram(-.63,.37,.44,1,.43,.23)
        royal(1.05,-.89,0,.84,.42,.09)
    elif name=='card-gift':acc.gift()
    elif name=='card-station':
        from machines import station
        station()
    elif name=='series':
        dais(-.9,.45,1.22,.63,slate)
        tin(-.9,.45,.63,1.06,.58)
        monogram(1.23,.05,0,.84,.38,.44)
        royal(-.17,-1.48,0,.58,.29,.26)
    elif name=='shell':
        dais(0,0,2.55,.18,onyx)
        tin(.59,.62,.18,1.13,.66,open=True)
        acc.lid(-.78,-1.06,.18,1.03,gold,True)
    elif name=='seal':
        acc.lid(-.54,.56,0,1.1,gold,True)
        tin(.77,-.98,0,.84,.5,open=True)
    elif name=='coffret':
        dais(0,0,2.4,.36,slate)
        place(acc.gift,0,0,.36)
    elif name=='process':
        tin(-.98,.24,0,.8,.44,open=True)
        place(acc.spatula,.55,.09,0,.12,.87)
        spoon(1.36,.09,.87,.12+math.radians(5))
    elif name=='origin':
        dais(-.74,.23,1.32,.56,linen)
        stack(-.74,.23,.95,2,steel,chrome,.56)
        tin(1.09,-1.1,0,.84,.42)
    elif name=='atelier':
        place(acc.labels,-.16,.41,0,-.32,1.1)
        monogram(.59,-1.12,0,.66,.3,.28,champagne)
    elif name=='dispatch':
        parcel(-.63,.68,2.93,2.01,1.48)
        stack(.62,-1.26,.69,2)
        tin(-.78,-1.1,0,.56,.27)
    elif name=='export-hero':
        dais(-.72,.34,1.2,.57,slate)
        stack(-.72,.34,.92,2,z=.57)
        stack(1.21,.04,.68,2,steel,chrome)
        tin(.1,-1.34,0,.61,.32,open=True)
    elif name=='wholesale-hero':
        for x,y,n in ((-1.42,.18,2),(0,.32,4),(1.42,.3,3),(.72,-1.15,1),(-.78,-1.15,2)):stack(x,y,.67,n)
    elif name=='brand-hero':
        royal(.69,-.55,0,1.08,.54,.39)
        monogram(-1.11,.65,0,.87,.41,.26)
    elif name=='metals':
        tin(-.75,.71,0,1,.53,steel,chrome,True)
        acc.lid(.72,-.63,0,.94,gold,True)
    elif name=='reserve':
        for i in range(3):
            for j in range(3):stack((i-1)*1.31,(j-1)*1.31,.61,j+1)
    elif name=='gifting':acc.gift()
    elif name=='specs':
        for i in range(4):tin(0,0,i*.47,1.41-.245*i,.37)
    elif name=='identity':
        royal(0,0,0,1.2,.52,.06)
    elif name=='export':
        parcel(-.82,.77,2.16,1.74,1.74)
        parcel(.07,-1.11,2.06,1.39,.82)
        stack(1.31,.27,.54,3)
    elif name=='order':
        for j in (-1,0,1):
            for i in (-1,0,1):tin(1.63*i,j*1.63,0,.78,.46,open=(i==j==0))
    elif name=='batch':
        for i in range(3):
            stack((i-1)*1.64,.18*(-1)**i,.77,i+1,steel,chrome)
    elif name=='logistics':
        parcel(-.49,.78,3,1.72,.84)
        stack(-.69,.67,.64,2,z=.844)
        tin(.67,-1.17,0,.81,.39)
    elif name=='forms':
        tin(.68,.47,0,1.12,.69,steel,chrome,True)
        tin(-.56,-.92,0,.65,.42,open=True)
    elif name=='artwork':
        place(acc.labels,.2,.08,0,.39)
    elif name=='print':
        monogram(0,0,0,1.12,.42,.49)
    elif name=='dispatch-carton':
        for x in (-1,1):
            box('Sides',(x*1.764,0,.32),(.055,3.52,.64),carton,.004)
            box('Ends',(0,x*1.735,.32),(3.48,.055,.64),carton,.004)
            for y in (-1,1):tin(x*.846,y*.846,.02,.805,.54)
        box('Base',(0,0,.01),(3.48,3.46,.02),carton,.003)
    elif name=='partners':
        stack(-.8,.47,.92,2)
        monogram(.66,-.59,0,.77,.31,-.06)
        key(1.55,.24,.95,-.1)
    elif name=='private':
        royal(-.84,.39,0,.95,.66,-.24)
        opened(.63,-.83,.87,.49)
    elif name=='portion':
        for x,y,r in ((-.79,.27,1.12),(.92,-.64,.62),(1.03,.8,.44)):tin(x,y,0,r,.5*r,open=True)
    elif name=='retail':
        royal(-.58,.65,0,1,.42,.3)
        key(.96,.41,1.17,.04)
        spoon(.06,-.98,.91,-1.18)
    elif name=='case':acc.gift()
    elif name=='open-brand':
        opened(.66,.27,1.02,.52)
        acc.lid(-.9,-.85,0,.86,gold,True)
    elif name=='label':
        royal(-.42,.13,0,1.1,.51,-.22)
        key(1.24,.03,1.16,.1)
    elif name=='selector-gift':acc.gift()
    elif name=='selector-custom':monogram(0,0,0,1,.48,.12,champagne)
    elif name=='selector-empty':tin(0,0,0,1,.48,open=True)
    elif name=='guide-key':key(0,0,1.74,-.3)
    elif name=='guide-comparison':
        for x,y,r in ((-.72,.39,1.08),(.81,-.92,.74),(1.2,.56,.45)):
            tin(x,y,0,r,.5*r)
    else:raise ValueError(name)

# Configuration per placement: sweep, azimuth, elevation, framing and copy space.
scenes={
    'card-empty':(basalt,.11,.86,1.22),
    'card-custom':(basalt,.24,.8,1.19),
    'card-gift':(basalt,-.16,.81,1.21),
    # Match the adjacent gift card's perspective independently of the catalogue.
    'card-station':(basalt,-.16,.81,1.21),
    'series':(basalt,.41,.62,1.24),
    'shell':(basalt,-.34,.9,1.29),
    'seal':(slate,.34,1.32,1.23),
    'coffret':(onyx,.38,.84,1.28),
    'process':(slate,-.26,1.26,1.22),
    'origin':(linen,-.38,.49,1.23),
    'atelier':(linen,.42,.71,1.29),
    'dispatch':(sand,-.45,.54,1.29),
    'export-hero':(basalt,.24,.48,1.24,True),
    'wholesale-hero':(slate,-.41,.63,1.23,True),
    'brand-hero':(onyx,.19,.80,1.29,True),
    'metals':(linen,-.51,1.12,1.26),
    'reserve':(slate,.60,.8,1.19),
    'gifting':(basalt,-.53,.81,1.28),
    'specs':(basalt,.1,.79,1.26),
    'identity':(onyx,-.21,1.12,1.14),
    'export':(linen,.48,.56,1.21),
    'order':(sand,.21,1.28,1.19),
    'batch':(slate,-.36,.62,1.21),
    'logistics':(linen,-.15,.85,1.26),
    'forms':(linen,.21,1,1.23),
    'artwork':(sand,.57,.49,1.21),
    'print':(slate,.55,.69,1.21),
    'dispatch-carton':(sand,-.16,1.18,1.18),
    'partners':(basalt,-.24,.78,1.26),
    'private':(basalt,-.22,.96,1.22),
    'portion':(slate,.51,1.08,1.23),
    'retail':(basalt,.16,.99,1.24),
    'case':(onyx,.13,1.27,1.24),
    'open-brand':(slate,-.13,1.02,1.23),
    'label':(onyx,-.11,1.09,1.2),
    'selector-empty':(onyx,-.25,.84,1.19),
    'selector-custom':(onyx,.12,.87,1.2),
    'selector-gift':(onyx,-.37,.91,1.21),
    'guide-key':(basalt,.21,1.28,1.19),
    'guide-comparison':(linen,-.38,1.37,1.18)
}
# The foil and rolled seams need a smooth profile even on the small selectors.
# Only the larger placements need the full high-density banner resolution.
closeups={
    'brand-hero':(96,200),'export-hero':(40,175),'wholesale-hero':(40,175),
    'series':(48,175),'atelier':(48,175),'print':(48,175),'partners':(48,175),
    'card-custom':(48,150),'selector-custom':(40,100)
}
default_threshold=sc.cycles.adaptive_threshold
for name in args[0].split(',') if args and args[0]!='all' else scenes:
    sc['tin_closeup']=name in closeups
    samples,scale=closeups.get(name,(56,200) if name in ('open-brand','private') else (9,100))
    # Stop early on the smooth backdrop but retain the full budget for reflections.
    sc.cycles.adaptive_threshold=.025 if name in closeups and scale==175 else default_threshold
    sc.cycles.samples=int(args[1]) if len(args)>1 else samples
    sc.render.resolution_percentage=int(args[2]) if len(args)>2 else scale
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete(use_global=False)
    # Release the light-linking collections between shots, including their
    # references to the previous tin and its two layers of roe.
    for collection in list(bpy.data.collections):
        if not collection.users:bpy.data.collections.remove(collection)
    for meshes in (bpy.data.meshes,bpy.data.curves,bpy.data.cameras,bpy.data.lights):
        for data in list(meshes):
            if not data.users:meshes.remove(data)
    arrange(name)
    shoot(name,*scenes[name])
