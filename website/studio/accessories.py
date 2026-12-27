"""Original illustrative TinCaviar accessory models for the product gallery."""
from math import cos, sin, tau, radians, pi
import bpy
from studio import box, cyl, ring, mat, bevel, steel, gold, black, rubber


def mesh(name, verts, faces, material, smooth=True):
    geo = bpy.data.meshes.new(name)
    geo.from_pydata(verts, [], faces)
    geo.update()
    obj = bpy.data.objects.new(name, geo)
    bpy.context.collection.objects.link(obj)
    geo.materials.append(material)
    if smooth:
        for poly in geo.polygons:
            poly.use_smooth = True
    return obj


def lathe(name, profile, material, n=160):
    """Revolve a closed radial cross section with a drawn or rolled edge."""
    verts = [(r*cos(i*tau/n), r*sin(i*tau/n), z)
             for r,z in profile for i in range(n)]
    faces = []
    for j in range(len(profile)):
        a, b = n*j, n*((j+1) % len(profile))
        for i in range(n):
            k = (i+1) % n
            faces.append((a+i,a+k,b+k,b+i))
    return mesh(name, verts, faces, material)


def sculpt(name, rows, material, exponent=.67):
    """Dished superelliptic cross-sections along a handle or blade."""
    verts, faces, n = [], [], 40
    def spow(a):
        return (1 if a > 0 else -1) * abs(a)**exponent
    for x, width, rim, dip, thickness in rows:
        for i in range(n):
            a = tau*i/n
            y = spow(cos(a))
            verts.append((x, width*y, rim - dip*(1-y*y) + thickness*spow(sin(a))))
    for j in range(len(rows)-1):
        for i in range(n):
            a, b = j*n+i, j*n+(i+1)%n
            faces.append((a,b,b+n,a+n))
    faces.append(tuple(reversed(range(n))))
    faces.append(tuple(range(len(verts)-n,len(verts))))
    obj = mesh(name,verts,faces,material)
    mod = obj.modifiers.new('Polished edge', 'SUBSURF')
    mod.levels = mod.render_levels = 2
    return obj


def subtract(obj, cutter):
    bpy.context.view_layer.objects.active = obj
    cut = obj.modifiers.new("Die cut", 'BOOLEAN')
    cut.operation = 'DIFFERENCE'
    cut.solver = 'EXACT'
    cut.object = cutter
    bpy.ops.object.modifier_apply(modifier=cut.name)
    bpy.data.objects.remove(cutter, do_unlink=True)


def nacre():
    shell = mat('Mother of pearl','#ebdfce',.23,.235)
    tree = shell.node_tree
    bs = tree.nodes.get('Principled BSDF')
    bs.inputs['Coat Weight'].default_value = .46
    bs.inputs['Coat Roughness'].default_value = .09
    bs.inputs['Thin Film Thickness'].default_value = 380
    bs.inputs['Thin Film IOR'].default_value = 1.36
    tex = tree.nodes.new('ShaderNodeTexCoord')
    stretch = tree.nodes.new('ShaderNodeVectorMath')
    stretch.operation = 'MULTIPLY'
    stretch.inputs[1].default_value = (4,3.8,2.1)
    tree.links.new(tex.outputs['Generated'],stretch.inputs[0])
    noise = tree.nodes.new('ShaderNodeTexNoise')
    noise.inputs['Scale'].default_value = 2.4
    noise.inputs['Distortion'].default_value = 2.3
    noise.inputs['Detail'].default_value = 7.2
    tree.links.new(stretch.outputs[0], noise.inputs['Vector'])
    spectrum = tree.nodes.new('ShaderNodeValToRGB')
    ramp = spectrum.color_ramp
    # Pale nacre with a faint blue and pink cast beneath the milky surface.
    ramp.elements[0].position, ramp.elements[0].color = .23, (.365,.411,.468,1)
    ramp.elements[1].position, ramp.elements[1].color = .79, (.422,.498,.469,1)
    for position, color in [(.37,(.465,.532,.565,1)), (.45,(.754,.63,.574,1)),
                            (.5,(.845,.82,.777,1)), (.565,(.63,.606,.54,1)),
                            (.63,(.619,.62,.676,1)), (.675,(.823,.814,.745,1))]:
        ramp.elements.new(position).color = color
    tree.links.new(noise.outputs['Fac'],spectrum.inputs[0])
    tree.links.new(spectrum.outputs[0],bs.inputs['Base Color'])
    bump = tree.nodes.new('ShaderNodeBump')
    bump.inputs['Strength'].default_value = .16
    bump.inputs['Distance'].default_value = .006
    tree.links.new(noise.outputs['Fac'], bump.inputs['Height'])
    tree.links.new(bump.outputs[0], bs.inputs['Normal'])
    return shell


def spoons(pearl):
    if pearl:
        rows = [(-1.5,.008,.214,0,.005),(-1.498,.061,.213,.004,.014),
                (-1.47,.159,.212,.031,.023),(-1.39,.253,.205,.086,.026),
                (-1.27,.334,.199,.146,.028),(-1.12,.363,.19,.177,.029),
                (-.94,.331,.174,.149,.032),(-.78,.254,.166,.081,.034),
                (-.66,.163,.167,.015,.037),(-.55,.107,.166,-.007,.04),
                (-.44,.097,.157,-.009,.041),(-.19,.105,.112,-.007,.043),
                (.31,.124,.069,-.01,.048),(.91,.16,.048,-.008,.052),
                (1.22,.182,.047,-.009,.055),(1.36,.181,.052,-.007,.056),
                (1.45,.14,.059,-.006,.052),(1.491,.073,.06,0,.033),
                (1.5,.018,.062,0,.012)]
        obj = sculpt('Hand polished shell',rows,nacre(),.75)
        obj.rotation_euler.z = radians(69)
        obj.location.z = .012
    else:
        rows = [(-1.5,.013,.239,0,.008),(-1.497,.22,.24,.003,.016),
                (-1.461,.31,.24,.025,.02),(-1.352,.364,.24,.118,.021),
                (-1.17,.392,.24,.212,.022),(-.91,.394,.24,.23,.023),
                (-.76,.385,.24,.222,.024),(-.6,.332,.24,.151,.025),
                (-.48,.21,.23,.04,.026),(-.37,.135,.205,.007,.031),
                (-.1,.135,.132,-.003,.036),(.73,.137,.051,-.002,.048),
                (1.28,.157,.045,-.001,.05),(1.455,.156,.046,0,.049),
                (1.5,.107,.05,0,.042),(1.5,.066,.052,0,.022)]
        obj = sculpt('Polymer scoop',rows, mat('Black polymer','#090909',0,.28),.54)
        obj.location.z = .004
        obj.rotation_euler.z = radians(76)


def spatula():
    blade = mat('Silicone','#d4c7b1',0,.425)
    parts = [
        sculpt('Flexible paddle',[
        (-1.5,.207,.022,0,.009),(-1.492,.256,.023,0,.014),
        (-1.44,.29,.025,-.002,.02),(-1.36,.294,.031,-.003,.027),
        (-.93,.268,.047,-.009,.034),(-.53,.252,.069,-.026,.041),
        (-.42,.228,.076,-.023,.045),(-.36,.167,.074,-.021,.053),
        (-.32,.081,.075,-.01,.054),(-.26,.077,.08,-.003,.054),
        (-.2,.077,.08,0,.054)],blade,.37),
        sculpt('Matte grip',[
        (-.22,.093,.083,0,.061),(-.212,.1,.085,0,.069),
        (-.15,.103,.085,0,.071),(.5,.126,.083,0,.081),
        (1.03,.155,.083,0,.083),(1.29,.156,.082,0,.082),
        (1.435,.149,.084,0,.079),(1.50,.084,.085,0,.055),
        (1.5,.012,.085,0,.014)],black,.63),
        cyl('Collar',(-.226,0,.084),.084,.062,gold,.006,(0,pi/2,0))]
    parts[2].scale.y = 1.16
    for obj in parts:
        obj.rotation_euler.z += radians(74)
        x,y,z = obj.location
        obj.location = (x*cos(radians(74)),x*sin(radians(74)),z)


def ot_key():
    # Blunt stainless lip, narrowing towards the overmoulded grip.
    tip = sculpt('Curved lifting lip',[
        (-1.50,.112,.090,0,.006),(-1.493,.158,.087,0,.013),
        (-1.465,.186,.067,.002,.018),(-1.39,.195,.037,.005,.021),
        (-1.29,.194,.026,.004,.022),(-1.19,.188,.031,.003,.022),
        (-1.06,.170,.066,0,.024),(-.83,.148,.150,0,.026),
        (-.68,.145,.164,0,.027),(-.49,.145,.164,0,.028)],steel,.28)
    handle = sculpt('Overmoulded handle',[
        (-.62,.155,.164,0,.108),(-.615,.179,.164,0,.129),
        (-.57,.196,.164,0,.150),(-.44,.201,.164,0,.162),
        (.15,.218,.164,0,.164),(1.10,.237,.164,0,.164),
        (1.29,.231,.164,0,.162),(1.42,.192,.164,0,.133),
        (1.49,.093,.164,0,.071),(1.51,.007,.164,0,.006)],rubber,.76)
    for part in (tip,handle):
        part.rotation_euler.z = radians(64)


def bands():
    navy = mat('OT lacquer','#162956',.43,.255)
    seal = mat('Broad elastomer strap','#1a1d21',0,.46)
    x,y = -.64,.558
    r = .82
    cyl("Sealed drum",(x,y,.338),r,.63,navy,.015,n=160)
    cyl("Recessed top",(x,y,.657),r-.059,.018,navy,.009,n=160)
    for z in (.03,.648):
        ring('Crimped rim',(x,y,z),r+.019,r-.052,.059,gold,.013,n=160)
    for edge in (.67,.694):
        ring('Fine rule',(x,y,.6665),edge,edge-.005,.002,gold,0,n=160)
    for cx,cy,z in ((x,y,.34),(.65,-.565,.135)):
        ring('Overband',(cx,cy,z),r+.035,r-.002,.268,seal,.009,n=160)
        for side in (-1,1):
            ring('Raised edge',(cx,cy,z+side*.109),r+.039,r+.033,.012,seal,.002,n=160)


def lid(x, y, z, size, metal, invert=False):
    # Radial profile with returned lip, raised stacking bead and inset panel.
    section = [(.0001,.128),(.003,.128),(.735,.128),(.791,.128),(.84,.128),
               (.88,.127),(.903,.125),(.948,.126),(.957,.122),
               (.961,.109),(.961,.026),(.961,.012),(.968,.004),
               (.979,0),(.989,.003),(.997,.01),(1,.02),(.997,.03),
               (.99,.035),(.987,.038),(.986,.044),(.986,.118),
               (.985,.137),(.978,.149),(.97,.153),(.953,.156),
               (.945,.159),(.941,.168),(.934,.176),(.926,.179),
               (.915,.178),(.908,.172),(.901,.157),(.89,.15),
               (.86,.149),(.775,.149),(.772,.147),(.768,.145),
               (.756,.145),(.751,.147),(.748,.149),(.742,.149),
               (.731,.149),(.718,.149),(.003,.149),(.0001,.149)]
    if invert:
        section = [(r,.179-h) for r,h in reversed(section)]
    obj = lathe('Stamped metal lid',section,metal)
    obj.location = (x,y,z)
    obj.scale = (size,)*3
    if invert:
        gasket = mat('Silicone liner','#e5dbce',0,.49)
        ring('Inner compound',(x,y,z+.065*size),.945*size,.84*size,
             .029*size,gasket,.009*size,n=160)


def lids():
    graphite = mat('Black lacquer','#1a1b1e',.52,.24)
    for i in range(3):
        lid(-.23,.65,.141*i,.875,gold)
    lid(-.86,-.73,0,.58,steel)
    lid(.77,-.63,0,.72,graphite)
    ring('Polished edge',(.77,-.63,.023),.721,.701,.015,gold,.003)
    ring('Hairline gilt',(.77,-.63,.108),.615,.609,.002,gold,.0005)


def aluminium_lid():
    satin = mat('Drawn aluminium','#bfc1c4',.92,.34)
    lid(0,0,0,1.47,satin,True)


def gaskets():
    silk = mat('Pale elastomer','#d1c6b8',0,.45)
    carbon = mat('Carbon grey','#393939',0,.45)
    # Three nested diameters with a shallow twin sealing rib.
    for r,x,y,surface in [(1.48,0,0,carbon),(1.054,.13,-.19,silk),(.667,.245,-.348,carbon)]:
        section = [(r-.119,.001),(r-.018,.001),(r-.006,.005),(r,.017),
                   (r,.062),(r-.007,.074),(r-.021,.079),(r-.033,.075),
                   (r-.039,.062),(r-.043,.054),(r-.091,.054),(r-.099,.06),
                   (r-.103,.075),(r-.114,.08),(r-.128,.077),(r-.133,.067),
                   (r-.133,.014),(r-.128,.005)]
        lathe('Compression seal',section,surface).location=(x,y,0)


def key_profile():
    side = [(.064,-.639),(.104,-.632),(.112,-.614),(.112,.044)]
    def arc(x1,y1,x2,y2,x3,y3):
        x0,y0 = side[-1]
        for i in range(1,17):
            t=i/16
            u=1-t
            side.append((u**3*x0+3*t*u*u*x1+3*t*t*u*x2+t**3*x3,
                         u**3*y0+3*t*u*u*y1+3*t*t*u*y2+t**3*y3))
    arc(.112,.307,.332,.292,.332,.473)
    arc(.332,.58,.276,.652,.169,.652)
    return side+[(-x,y) for x,y in reversed(side)]


def die(name, profile, z_min, z_max, material):
    n = len(profile)
    verts = [(x,y,z) for z in (z_min,z_max) for x,y in profile]
    faces = [tuple(reversed(range(n))),tuple(range(n,2*n))]
    for i in range(n):
        k = (i+1) % n
        faces.append((i,k,n+k,n+i))
    return mesh(name,verts,faces,material,False)


def inserts(backing=True):
    velvet = mat('Velvet','#111014',0,.86)
    nodes = velvet.node_tree
    bs = nodes.nodes.get('Principled BSDF')
    bs.inputs['Sheen Weight'].default_value = .10
    bs.inputs['Sheen Roughness'].default_value = .37
    grain = nodes.nodes.new('ShaderNodeTexNoise')
    grain.inputs['Scale'].default_value = 240
    grain.inputs['Detail'].default_value = 2
    bump = nodes.nodes.new('ShaderNodeBump')
    bump.inputs['Strength'].default_value = .3
    bump.inputs['Distance'].default_value = .006
    nodes.links.new(grain.outputs['Fac'],bump.inputs['Height'])
    nodes.links.new(bump.outputs['Normal'],bs.inputs['Normal'])
    if backing:
        box('Rigid backing',(0,0,.027),(3.10,2.38,.054),black,.017)
        box('Gilt line',(0,0,.058),(3.096,2.376,.012),gold,.004)
    tray = box('Flocked insert',(0,0,.222),(3.1,2.38,.322),velvet,0)
    subtract(tray,cyl('Can recess',(-.374,0,.447),.982,.61,velvet,0,n=128))
    profile = [(x+1.062,y) for x,y in key_profile()]
    subtract(tray,die('Key recess',profile,.313,.68,velvet))
    edge = bevel(tray,.021).modifiers[0]
    edge.use_clamp_overlap = False
    # Inset base gives the main recess a soft edge and hides radial triangulation.
    cyl('Cushioned bed',(-.374,0,.149),.967,.014,rubber,.006,n=128)


def labels():
    # Build the loose end and printed face on one continuous curved surface.
    card = mat('Cardboard core','#967b60',0,.82)
    paper = mat('Release liner','#ece6d8',0,.57)
    edge = mat('Wound stock','#dcd0b7',0,.55)
    ink = mat('Label print','#18171c',.06,.47)
    type_foil = mat('Foil ink','#deb97d',.5,.4)
    pitch = 1.15
    radius, height, x0, y0 = 4*pitch/tau,1.22,-.72,.24
    ring('Hollow core',(x0,y0,height/2),.368,.319,height,card,.004)
    ring('Stock',(x0,y0,height/2),radius-.002,.367,height,paper,.001,n=200)
    for i in range(13):
        r0=.379+i*.028
        ring('Layer',(x0,y0,height),r0+.006,r0,.001,edge,0)
    def surface(u, v, d):
        r = radius if u<0 else 4.42
        return (x0+(r+d)*sin(u/r), y0-radius+r-(r+d)*cos(u/r), v+height/2)
    def strip(name, material, points):
        verts=[p for pair in points for p in pair]
        faces=[(i,i+2,i+3,i+1) for i in range(0,len(verts)-2,2)]
        return mesh(name,verts,faces,material)
    u = [-4*pitch+.002 + (6*pitch+.013)*i/360 for i in range(361)]
    sheet = strip('Strip',paper,[(surface(s,-height/2,0),surface(s,height/2,0)) for s in u])
    sheet.modifiers.new('Sheet thickness','SOLIDIFY').thickness=.004
    try:
        font = bpy.data.fonts.load('/System/Library/Fonts/Supplemental/Times New Roman.ttf')
    except RuntimeError:
        font = None
    for i in range(-4,2):
        center = (i+.5)*pitch
        def arc(r1,r2):
            return [(surface(center+r1*cos(a),r1*sin(a),.007),
                     surface(center+r2*cos(a),r2*sin(a),.007)) for a in
                    [k*tau/144 for k in range(145)]]
        a = [-pi/2+k*pi/110 for k in range(111)]
        strip('Label',ink,[(surface(center+.524*sin(t),-.524*cos(t),.004),
                            surface(center+.524*sin(t),.524*cos(t),.004)) for t in a])
        strip('Foil edge',type_foil,arc(.486,.473))
        strip('Framing rule',type_foil,arc(.445,.442))
        for y in (-.075,-.176,-.275):
            rule = .336 if y==-.075 else .181
            strip('Blank field',type_foil,[(surface(center+rule*t/40,y,.008),
                                           surface(center+rule*t/40,y+.004,.008))
                                          for t in range(-40,41)])
        for body, size, offset in [('TinCaviar',.228,.065),('L O T',.066,-.141)]:
            bpy.ops.object.text_add()
            label = bpy.context.object
            if font:
                label.data.font = font
            label.data.body = body
            label.data.size = size
            label.data.align_x = 'CENTER'
            label.data.align_y = 'CENTER'
            label.data.materials.append(type_foil)
            bpy.ops.object.convert(target='MESH')
            for v in label.data.vertices:
                v.co = surface(v.co.x+center,v.co.y+offset,.01)


def opener(x=0,z=0,scale=2.3):
    from mathutils import Matrix
    key = die('Opening key',key_profile(),0,.054,gold)
    # The slot is a pill with semicircular ends.
    slot = []
    for side in (1,-1):
        for i in range(25):
            a = pi*(i/24-.5)
            slot.append((side*(.139+.09*cos(a)),.493+side*.09*sin(a)))
    subtract(key,die('Slot',slot,-.05,.11,gold))
    bevel(key,.009)
    fold = ring('Rolled end',(0,-.621,.056),.056,.022,.222,gold,.004,(0,pi/2,0),n=72)
    xform = Matrix.Translation((x,0,z)) @ Matrix.Rotation(.0 if x else radians(-13),4,'Z') @ Matrix.Scale(scale,4)
    bpy.context.view_layer.update()
    for part in (fold,key):
        part.matrix_world = xform @ part.matrix_world


def gift_trim(name,w,d,z):
    # One U-shaped inlay. The ends disappear into the wrapped spine.
    from machines import contour
    verts,faces=[],[]
    for inset,height in ((.015,-.007),(.015,0),(.033,0),(.033,-.007)):
        x=w/2-inset
        arc=contour(2*x,d-2*inset,.046-inset,z+height)
        verts.extend([(-x,d/2-.014,z+height),*arc[len(arc)//2:],(x,d/2-.014,z+height)])
    n=len(verts)//4
    for i in range(4):
        a,b=i*n,(i+1)%4*n
        faces.extend((a+j,a+j+1,b+j+1,b+j) for j in range(n-1))
    faces.extend([(0,n,2*n,3*n),(4*n-1,3*n-1,2*n-1,n-1)])
    return bevel(mesh(name,verts,faces,gold,False),.0018)


def gift():
    from retail import royal
    from machines import hinged, shell
    inserts(backing=False)
    opener(1.062,.313,.91)
    royal(-.374,0,.156,.938,.429,.04)
    w,d,h=3.24,2.52,.5015
    pivot=(0,d/2,h)
    # Loft each exterior in one pass so there are no joints along the side
    # walls or between the lid panel and its lip.
    shell('Base shell',(0,0,0),[(w,d,.023,0),(w,d,.023,h-.0055),
          (w-.124,d-.124,.016,h-.0055),(w-.124,d-.124,.016,.061)],black,.01)
    gift_trim('Base piping',w,d,h)
    cyl('Wrapped spine',pivot,.022,w-.006,black,.002,(0,pi/2,0),n=48)
    lining=mat('Charcoal lining','#18171b',0,.79)
    lining.node_tree.nodes['Principled BSDF'].inputs['Sheen Weight'].default_value=.07
    def lid():
        # Keep the print origin at the centre of the rigid top panel.
        shell('Hard cover',(0,-d/2,.21),[(w,d,.023,-.072),(w,d,.023,.204),
              (w-.136,d-.136,.016,.204),(w-.136,d-.136,.016,.072)],black,.01,(pi,0,0))
        box('Velvet lining',(0,-d/2,.13),(w-.16,d-.16,.016),lining,.006)
        piping=gift_trim('Gilt piping',w,d,0)
        piping.location.y=-d/2
        piping.rotation_euler.y=pi
    hinged(lid,pivot,'X',-105)


def angle(key,view,direction):
    if key=='gift':
        return (3.3,-8,6.2) if view=='main' else (-2.2,-8,12.6)
    if key=='labels':
        return (3,-8,3.8) if view=='main' else (-3,-7,4.4)
    if view == 'detail' and key in ('spatula','spoon','pearl-spoon','ot-key'):
        return (-4,-4.8,11)
    return direction


def build(key):
    models = {
        'ot-key': ot_key,
        'pearl-spoon': lambda: spoons(True),
        'spoon': lambda: spoons(False),
        'spatula': spatula,
        'bands': bands,
        'lids': lids,
        'gaskets': gaskets,
        'aluminium-lid': aluminium_lid,
        'inserts': inserts,
        'labels': labels,
        'opener': opener,
        'gift': gift,
    }
    models[key]()
