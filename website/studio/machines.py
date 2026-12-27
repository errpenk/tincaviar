"""TinCaviar studio studies. Illustrative forms only, not supplier specifications.

All machines face -Y. Bring their subassemblies into a shared work station
with place(), without parenting, so the studio can measure the whole outline.
"""
from math import cos, sin, pi, radians
import bpy
from mathutils import Vector, Matrix
from studio import box,cyl,ring,mat,bevel,steel,chrome,gold,black,white,rubber

FRONT = (pi/2,0,0)
SIDE = (0,pi/2,0)


inox=mat('Cabinet steel','#c6c5c3',.78,.342)
graphite=mat('Gunmetal','#3d4043',.69,.29)
lens=mat('Display glass','#0d1417',.18,.103)
lamp=mat('Display warm white','#ffe9b0',.18,.21)
lamp.node_tree.nodes.get('Principled BSDF').inputs['Emission Color'].default_value=(1,.76,.35,1)
lamp.node_tree.nodes.get('Principled BSDF').inputs['Emission Strength'].default_value=.65


def place(make, xyz, factor=1, angle=0, tilt=0):
    before=set(bpy.data.objects)
    make()
    R = Matrix.Rotation(radians(angle),3,'Z') @ Matrix.Rotation(radians(tilt),3,'X')
    for o in set(bpy.data.objects)-before:
        o.location=Vector(xyz)+R @ (o.location * factor)
        o.rotation_euler=(R @ o.rotation_euler.to_matrix()).to_euler()
        o.scale*=factor


def hinged(make,pivot,axis,angle,part_id=1):
    before=set(bpy.data.objects)
    place(make,pivot,angle=angle if axis=='Z' else 0,tilt=angle if axis=='X' else 0)
    for part in set(bpy.data.objects)-before:
        part['hinge_id']=part_id
        part['hinge_axis']=axis
        part['hinge_angle']=angle
        part['hinge_pivot']=pivot


def contour(w,d,r,z,n=10):
    pts=[]
    for i,(u,v) in enumerate(((1,1),(-1,1),(-1,-1),(1,-1))):
        for j in range(n+1):
            a=pi*.5*(i+j/n)
            pts.append(((w*.5-r)*u+r*cos(a),(d*.5-r)*v+r*sin(a),z))
    return pts


def shell(name,loc,profiles,material,edge=.005,rot=(0,0,0)):
    # Rounded rectangular loft. A closed loop can include its own recess.
    levels = [contour(*p) for p in profiles]
    n=len(levels[0])
    faces=[tuple(reversed(range(n)))]
    for k in range(len(profiles)-1):
        for j in range(n):
            a,b=k*n+j,k*n+(j+1)%n
            faces.append((a,b,b+n,a+n))
    faces.append(tuple(range((len(levels)-1)*n,len(levels)*n)))
    data=bpy.data.meshes.new(name)
    data.from_pydata([pt for row in levels for pt in row],[],faces)
    data.update()
    o=bpy.data.objects.new(name,data)
    bpy.context.collection.objects.link(o)
    o.location=loc
    o.rotation_euler=rot
    data.materials.append(material)
    if edge: bevel(o,edge)
    return o


def pad(loc,w,d,h,material,r=.07,b=.009,rot=(0,0,0)):
    return shell("Radiused edge",loc,[(w,d,r,-h/2),(w,d,r,h/2)],material,b,rot)


def feet(x,y,h=.12,r=.112):
    for i in [-x,x]:
        for j in [-y,y]:
            cyl('Foot',(i,j,h*.28),r,h*.56,rubber,.014,n=48)
            cyl('Threaded stem',(i,j,h*.77),r*.82,h*.54,steel,.006,n=48)


def vents(x,y,z,n,pitch,h):
    for i in range(n):
        pos=y+(i-(n-1)/2)*pitch
        box('Louver rim',(x,pos,z),(.011,pitch*.55,h),steel,.005)
        box('Air intake',(x+.003,pos,z),(.012,pitch*.42,h-.015),black,.005)


def tin(x,y,z,r=.36,cap=False):
    for name,height,diam,t,metal in [
        ('Tin body',.25,1,.48,gold),('Foot seam',.058,.995,.057,gold),
        ('Shoulder',.436,1.013,.044,gold),('Lid lip',.503,1.027,.073,gold),
        ('Lid',.589,1.01,.115,gold),('Top',.658,.962,.026,black if cap else gold)
    ]:
        cyl(name,(x,y,z+height*r),diam*r,t*r,metal,.014*r,n=80)
    if cap:
        ring('Lid trim',(x,y,z+.673*r),.915*r,.897*r,.009*r,gold,.002*r,n=80)


def gasket(name,loc,w,d,r,thickness,height,material,rot=(0,0,0)):
    # A continuous rounded rectangular section, open in the middle.
    from accessories import mesh
    profiles=[(w,d,r,-height/2),(w,d,r,height/2)]
    profiles.extend((w-2*thickness,d-2*thickness,r-thickness,z)
                    for z in (height/2,-height/2))
    loops=[contour(*p) for p in profiles]
    n=len(loops[0])
    faces=[]
    for i in range(4):
        k,l=n*i,n*((i+1)%4)
        faces.extend((k+j,k+(j+1)%n,l+(j+1)%n,l+j) for j in range(n))
    ob=mesh(name,[v for loop in loops for v in loop],faces,material,False)
    ob.location=loc
    ob.rotation_euler=rot
    return bevel(ob,min(height,thickness)*.29)


SEALER_TOP=1.85
SEALER_BED=SEALER_TOP-.2645


# Button face centres and visible LCD area, shared by the model and viewer.
SEALER_PANEL={
    'power':(-1.05,-1.233,1.219), 'program':(-1.05,-1.233,.824),
    'minus':(-.68,-1.233,.824), 'plus':(-.34,-1.233,.824),
    'start':(0,-1.233,.824), 'stop':(.34,-1.233,.824),
}
SEALER_LCD=(-.17,-1.206,1.219,1.28,.388)
SEALER_GAUGE=(.91,1.098)


def sealer_panel():
    from accessories import mesh
    from studio import rgb

    def light(name,colour,strength):
        material=mat(name,colour,.08,.28)
        shader=material.node_tree.nodes['Principled BSDF'].inputs
        shader['Emission Color'].default_value=rgb(colour)
        shader['Emission Strength'].default_value=strength
        return material

    blue=light('Blue LCD','#0453e5',.64)
    green=light('Status green','#36dd94',.65)
    red=light('Stop red','#f23f37',.38)

    mid=1.027
    # Rolled chrome trim around a matte black, radiused instrument panel.
    pad((0,-1.156,mid),2.64,.998,.032,chrome,.147,.009,FRONT)
    pad((0,-1.174,mid),2.596,.954,.024,black,.128,.008,FRONT)
    x,y,z,w,h=SEALER_LCD
    pad((x,-1.188,z),w+.069,h+.069,.019,steel,.052,.006,FRONT)
    pad((x,-1.198,z),w+.043,h+.043,.012,lens,.043,.005,FRONT)
    pad((x,y+.004,z),w,h,.008,blue,.029,.003,FRONT)

    for name,(x,y,z) in SEALER_PANEL.items():
        cyl('Button socket',(x,-1.191,z),.148,.019,lens,.007,FRONT,n=48)
        ring('Button collar',(x,y+.022,z),.136,.116,.040,chrome,.004,FRONT,n=48)
        cyl('Key '+name,(x,y+.016,z),.119,.032,rubber,.007,FRONT,n=48)

        # Flat, flush legends and a nearly coplanar bezel keep the symbols
        # centred on the keys even at the steeper angles of the turn.
        def icon(points,ink=white):
            verts=[(x+u,y-.0006,z+v) for u,v in points]
            mesh(name+' symbol',verts,[tuple(range(len(verts)))],ink,False)

        def bar(half_width,half_height,level=0):
            a,b=half_width,half_height
            icon([(-a,level-b),(a,level-b),(a,level+b),(-a,level+b)])

        if name=='power':
            ring('Power lamp',(x,y+.002,z),.13,.122,.003,green,0,FRONT,n=48)
            angles=[radians(32+296*i/48) for i in range(49)]
            icon([(-r*sin(a),r*cos(a)) for r,arc in [(.071,angles),(.051,reversed(angles))] for a in arc])
            bar(.0105,.039,.032)
        elif name=='program':
            for level in (-.045,0,.045):bar(.064,.0095,level)
        elif name=='minus':
            bar(.068,.011)
        elif name=='plus':
            a,b=.068,.011
            icon([(-b,-a),(b,-a),(b,-b),(a,-b),(a,b),(b,b),
                  (b,a),(-b,a),(-b,b),(-a,b),(-a,-b),(-b,-b)])
        elif name=='start':
            # Balance the visual mass of the triangle against its pointed tip.
            icon([(-.049,-.067),(.072,0),(-.049,.067)],green)
        elif name=='stop':
            icon([(-.055,-.055),(.055,-.055),(.055,.055),(-.055,.055)],red)

    # A relative vacuum gauge reads zero at atmospheric pressure.
    x,z=SEALER_GAUGE
    cyl('Dial housing',(x,-1.208,z),.337,.068,steel,.016,FRONT)
    cyl('Enamel dial',(x,-1.24,z),.301,.023,white,.008,FRONT)
    ring('Polished bezel',(x,-1.247,z),.333,.295,.032,chrome,.009,FRONT)
    ring('Dial liner',(x,-1.253,z),.301,.289,.008,rubber,.002,FRONT)
    for j in range(41):
        a=radians(-135+270*j/40)
        size=.052 if j%8==0 else .039 if j%4==0 else .024
        d=.273-size/2
        box('Gauge tick',(x+sin(a)*d,-1.254,z+cos(a)*d),
            (.011 if j%8==0 else .006,.002,size),rubber,0,(0,a,0))
    a=radians(135)
    box('Needle',(x+.082*sin(a),-1.259,z+.082*cos(a)),(.013,.005,.300),red,.001,(0,a,0))
    cyl('Hub',(x,-1.266,z),.037,.014,graphite,.004,FRONT,n=32)
    cyl('Spindle',(x,-1.274,z),.016,.005,chrome,.002,FRONT,n=24)


def sealer():
    # Raise the chamber as a unit. The cans, insert and clear cover retain
    # their original clearances while the cabinet below them is taller.
    bottom,top=.204,SEALER_TOP
    height=top-bottom
    feet(1.23,.89,.16,.118)
    pad((0,0,.172),2.79,2.095,.079,rubber,.115,.019)
    shell('Vacuum chamber',(0,0,0),[
        (3.0,2.30,.084,bottom),(3.0,2.30,.084,top),
        (2.647,1.936,.121,top),(2.62,1.91,.132,top-.354)
    ],inox,.029)
    gasket('Vacuum seal',(0,0,top+.022),2.915,2.203,.163,.086,.055,rubber)
    pad((0,0,SEALER_BED-.0425),2.59,1.88,.085,white,.124,.012)
    for x in (-.812,0,.812):
        for y in (-.439,.439):
            tin(x,y,SEALER_BED+.0005,.362)
    # Flat clear pressure lid on twin pins. Tag the hinge in the asset so
    # the interactive viewer can use exactly this opening angle.
    acrylic=mat('Clear pressure plate','#f3f6fa',0,.055)
    bs=acrylic.node_tree.nodes.get('Principled BSDF').inputs
    bs['Transmission Weight'].default_value=1
    bs['IOR'].default_value=1.485
    pivot=(0,1.155,top+.108)
    for x in (-.985,.985):
        box('Hinge bracket',(x,1.166,top-.073),(.26,.108,.295),graphite,.027)
        cyl('Pivot',(x,pivot[1],pivot[2]),.072,.317,chrome,.009,SIDE,n=40)
    def lid():
        pad((0,-1.155,0),3.015,2.298,.115,acrylic,.104,.027)
        gasket('Milled return',(0,-1.155,.054),2.93,2.218,.128,.037,.026,acrylic)
        for x in (-.985,.985):
            box('Lid hinge plate',(x,-.099,-.064),(.23,.211,.045),steel,.011)
            for dx in (-.069,.069):
                cyl('Lid screw',(x+dx,-.138,.061),.024,.018,chrome,.004,n=24)
    hinged(lid,pivot,'X',-68)
    vents(1.498,.206,bottom+.31*height,14,.082,.37*height)
    for y in (-.874,.864):
        for z in (.353,top-.154):
            cyl('Rivet',(1.503,y,z),.026,.018,chrome,.004,SIDE,n=24)
    sealer_panel()


def scale():
    display=mat('LCD grey','#abb39e',.16,.27)
    ink=mat('LCD ink','#101519',.05,.34)
    brushed=mat('Brushed inox','#c7c6c3',.79,.335)
    bs=brushed.node_tree.nodes.get('Principled BSDF')
    tex=brushed.node_tree.nodes.new('ShaderNodeTexNoise')
    coord=brushed.node_tree.nodes.new('ShaderNodeTexCoord')
    stretch=brushed.node_tree.nodes.new('ShaderNodeVectorMath')
    stretch.operation='MULTIPLY'
    stretch.inputs[1].default_value=(2,290,280)
    tex.inputs['Scale'].default_value=2
    bump=brushed.node_tree.nodes.new('ShaderNodeBump')
    bump.inputs['Strength'].default_value=.21
    bump.inputs['Distance'].default_value=.0007
    link=brushed.node_tree.links.new
    link(coord.outputs['Object'],stretch.inputs[0])
    link(stretch.outputs[0],tex.inputs['Vector'])
    link(tex.outputs['Fac'],bump.inputs['Height'])
    link(bump.outputs[0],bs.inputs['Normal'])
    feet(.97,.98,.109,.13)
    pad((0,0,.136),2.34,2.52,.08,rubber,.132,.02)
    pad((0,0,.19),2.42,2.61,.086,brushed,.149,.019)
    # Incline the front face by 45 degrees while the rear wall stays vertical.
    body=pad((0,0,.42),2.42,2.61,.44,brushed,.148,.044)
    for vertex in body.data.vertices:
        if vertex.co.y<0 and vertex.co.z>0:vertex.co.y+=.44
    pad((0,.241,.655),2.1,1.93,.107,rubber,.135,.021)
    pad((0,.241,.714),2.24,2.033,.073,steel,.129,.014)
    pad((0,.241,.779),2.435,2.19,.137,brushed,.168,.038)
    def panel():
        pad((-.35,-.002,0),1.22,.375,.026,rubber,.051,.009,FRONT)
        pad((-.35,-.014,0),1.183,.345,.015,display,.042,.006,FRONT)
        for x in [-.44,-.201]:
            for z in [-.099,.099]:
                box('Segment',(x,-.023,z),(.102,.004,.018),ink,.002)
            for dx in [-.06,.06]:
                for z in [-.049,.049]:
                    box('Segment',(x+dx,-.023,z),(.018,.004,.084),ink,.002)
        cyl('Decimal',(-.327,-.023,-.092),.016,.005,ink,.001,FRONT,n=20)
        for x in [.495,.858]:
            pad((x,-.007,0),.296,.306,.029,rubber,.068,.011,FRONT)
            pad((x,-.019,0),.271,.281,.026,steel,.059,.011,FRONT)
        ring('Power',(.495,-.034,0),.081,.065,.005,ink,.001,FRONT,n=48)
        box('Break',(.495,-.038,.074),(.066,.005,.033),steel,.002)
        box('Switch',(.495,-.043,.061),(.018,.006,.097),ink,.002)
        box('Tare',(.858,-.034,.065),(.122,.005,.021),ink,.002)
        box('Tare',(.858,-.034,0),(.022,.005,.145),ink,.002)
        bpy.ops.object.text_add(location=(-.056,-.024,-.056),rotation=FRONT)
        g=bpy.context.object
        g.data.body='g'
        g.data.size=.195
        g.data.extrude=.002
        g.data.materials.append(ink)
        bpy.ops.object.convert(target='MESH')
    place(panel,(0,-1.085,.42),tilt=-45)


def mould():
    def die(r,h,holes):
        ring('Die base',(0,0,h*.115),r,r*.61,h*.23,steel,.016)
        ring('Parting line',(0,0,h*.236),r*.979,r*.61,h*.024,graphite,.003)
        ring('Die flange',(0,0,h*.46),r,r*.61,h*.43,steel,.014)
        ring('Polished seam',(0,0,h*.64),r*1.004,r*.982,h*.041,chrome,.004)
        ring('Jaw',(0,0,h*.81),r*.864,r*.668,h*.38,chrome,.009)
        ring('Sealing pad',(0,0,h),r*.828,r*.728,h*.042,rubber,.006)
        ring('Reference line',(0,0,h),r*.704,r*.69,h*.017,gold,.002)
        for i in range(holes):
            a=i*pi*2/holes
            x,y=r*.931*sin(a),r*.931*cos(a)
            cyl('Fastener seat',(x,y,h*.678),r*.044,.006,chrome,.001,n=36)
            cyl('Fastener',(x,y,h*.68),r*.036,.008,graphite,.002,n=36)
            cyl('Hex socket',(x,y,h*.69),r*.024,.004,rubber,.001,n=6)
    place(lambda:die(.856,.453,12),(-.594,.362,0))
    place(lambda:die(.65,.39,10),(.97,.172,0))
    place(lambda:die(.531,.34,8),(.018,-.956,0))


def empty_tin(x,y,z,r):
    # Drawn gold cup with a fine rolled rim.
    cyl('Cup base',(x,y,z+.042*r),.995*r,.084*r,gold,.021*r,n=64)
    ring('Cup wall',(x,y,z+.31*r),r,.964*r,.56*r,gold,.012*r,n=64)
    ring('Rolled rim',(x,y,z+.58*r),1.019*r,.957*r,.053*r,gold,.021*r,n=64)
    ring('Foot seam',(x,y,z+.081*r),1.005*r,.96*r,.036*r,gold,.014*r,n=64)


def paddle(material):
    from accessories import sculpt
    sculpt('Portion spatula',[
        (-.65,.018,.024,0,.009),(-.63,.085,.023,0,.016),
        (-.58,.116,.022,0,.021),(-.46,.125,.022,0,.022),
        (-.28,.101,.022,0,.021),(-.11,.062,.025,0,.019),
        (.13,.062,.023,0,.022),(.51,.083,.024,0,.023),
        (.61,.077,.024,0,.021),(.65,.038,.024,0,.018),
        (.65,.005,.024,0,.004)],material,.59)


def station():
    from roe import caviar
    blue=mat('Midnight enamel','#102345',.4,.29)
    shell('Repacking tray',(0,0,0),[
        (3.51,2.77,.172,0),(3.59,2.85,.19,.023),
        (3.68,2.94,.207,.135),(3.68,2.94,.207,.154),
        (3.611,2.871,.192,.154),(3.514,2.774,.166,.057),
        (3.466,2.726,.151,.044)
    ],inox,.008)
    floor=.044
    x,y,r=-.799,.435,.774
    cyl('Original tin base',(x,y,floor+.022),r,.044,gold,.009,n=96)
    ring('Original tin wall',(x,y,floor+.251),r,r-.017,.461,blue,.006,n=128)
    ring('Lacquered interior',(x,y,floor+.245),r-.016,r-.023,.45,gold,.002,n=128)
    for z in (.034,.478):
        ring('Gold seam',(x,y,floor+z),r+.007,r-.025,.025,gold,.009,n=128)
    caviar(x,y,r,floor+.488,371,subdivisions=2,packed=True)
    place(scale,(.84,.438,floor),.515)
    empty_tin(.84,.563,floor+.8475*.515,.293)
    for xx in (-1.176,-.431):
        empty_tin(xx,-.81,floor,.300)
    cyl('Loose lid',(.326,-.688,floor+.034),.308,.068,gold,.014,n=80)
    ring('Lid bead',(.326,-.688,floor+.069),.301,.279,.014,gold,.006,n=80)
    place(lambda:paddle(white),(.969,-1.154,floor),.915,4)


def standby(x,y,z,w,h):
    """Inactive controller, without implied process settings."""
    pad((x,y,z),w,h,.035,lens,h*.14,.005,FRONT)
    for i in [-1,0,1]:
        box('Standby segment',(x+w*i*.143,y-.019,z),(w*.093,.005,h*.054),lamp,0)


def sterilizer(closed=False):
    feet(.88,.636,.122,.098)
    # The profile is swept from the back wall towards the opening.
    shell('Insulated cabinet',(0,0,1.103),[
        (2.12,1.974,.043,-.817),(2.12,1.974,.043,.818),
        (1.862,1.74,.048,.818),(1.862,1.74,.048,-.654)
    ],inox,.019,FRONT)
    gasket('Door seal',(0,-.83,1.103),1.967,1.85,.092,.032,.036,rubber,FRONT)
    box('Top fascia',(0,0,2.26),(2.119,1.633,.338),inox,.022)
    box('Fascia gap',(0,-.802,2.088),(2.044,.021,.013),graphite,.004)
    standby(-.094,-.823,2.26,.972,.178)
    cyl('Selector rim',(.718,-.839,2.26),.125,.065,graphite,.012,FRONT)
    cyl('Selector',(.718,-.889,2.26),.114,.095,steel,.013,FRONT)
    box('Index',(.718,-.939,2.344),(.009,.005,.038),black,.001)
    # Concentric fan guard and side runners visible through the open door.
    cyl('Fan inlet',(0,.646,1.526),.33,.039,rubber,.01,FRONT,n=72)
    for radius in (.10,.153,.207,.261,.315):
        ring('Fan guard',(0,.608,1.526),radius,radius-.015,.014,steel,.004,FRONT,n=64)
    for a in range(4):
        box('Radial guard',(0,.598,1.526),(.014,.012,.645),steel,.003,(0,a*pi/4,0))
    cyl('Fan hub',(0,.59,1.526),.063,.025,graphite,.005,FRONT,n=32)
    for side in (-1,1):
        for i in range(6):
            box('Tray slide',(side*.897,-.084,.433+i*.236),(.066,1.273,.039),steel,.009)
        for y in (-.583,.41):
            box('Shelf support',(side*.912,y,1.073),(.041,.032,1.52),chrome,.009)
    for z in (.47,1.178):
        for y in [-.703,.495]:
            cyl('Shelf crossbar',(0,y,z),.018,1.787,chrome,0,SIDE,n=12)
        for i in range(32):
            cyl('Rack wire',(-.861+.0555*i,-.104,z+.013),.008,1.203,steel,0,FRONT,n=10)
        for i in range(13):
            cyl('Shelf wire',(0,-.648+i*.091,z-.002),.007,1.76,steel,0,SIDE,n=10)
    for x in (-.558,0,.558):
        empty_tin(x,-.29,1.199,.236)
    place(lambda:paddle(steel),(.064,-.427,.491),.922,8)
    # Curved pair of metal tweezers on the lower shelf.
    for sign in (-1,1):
        box('Forceps',(-.053,-.006+sign*.043,.515),(1.13,.027,.048),steel,.009,(0,0,sign*.066))
    for z in (.44,1.77):
        box('Hinge mount',(1.062,-.818,z),(.075,.134,.198),steel,.013)
        cyl('Hinge pin',(1.068,-.901,z),.052,.243,chrome,.008,n=32)
    def door():
        box('Insulated door',(-1.064,0,0),(2.106,.155,1.958),inox,.03)
        pad((-1.064,.078,0),1.857,1.717,.035,steel,.066,.013,FRONT)
        gasket('Inner return',(-1.064,.098,0),1.789,1.651,.064,.043,.017,chrome,FRONT)
        pad((-1.064,.099,0),1.687,1.554,.027,inox,.053,.011,FRONT)
        for z in (-.43,.43):
            cyl('Pull boss',(-1.887,-.146,z),.051,.15,steel,.008,FRONT,n=32)
        cyl('Door pull',(-1.887,-.223,0),.044,.954,steel,.013,n=32)
    pivot=(1.068,-.901,1.103)
    if closed: place(door,pivot)
    else: hinged(door,pivot,'Z',124)
    vents(1.055,.069,2.25,14,.061,.17)


def caster():
    cyl('Swivel plate',(0,0,.246),.105,.046,steel,.006,n=32)
    cyl('Swivel collar',(0,0,.212),.072,.048,chrome,.008,n=32)
    cyl('Tyre',(0,-.031,.106),.106,.087,rubber,.018,SIDE,n=44)
    for side in (-1,1):
        cyl('Wheel hub',(side*.046,-.031,.106),.073,.022,steel,.006,SIDE,n=40)
        box('Wheel fork',(side*.066,-.017,.152),(.022,.082,.141),inox,.009,(.36,0,0))
        cyl('Axle',(side*.081,-.031,.106),.031,.015,graphite,.004,SIDE,n=24)
    box('Brake pedal',(0,-.135,.179),(.117,.089,.02),graphite,.005,(.29,0,0))


def cold_table():
    for x in (-1.384,1.384):
        for y in (-.501,.501):
            place(caster,(x,y,0),angle=(-17 if x<0 else 21)+(180 if y>0 else 0))
    box('Ventilated base',(0,0,.286),(3.085,1.294,.067),graphite,.012)
    # Two insulated bays with separate hinges at their outer edges.
    box('Compressor housing',(1.192,.047,.954),(.813,1.309,1.254),inox,.018)
    box('Back',(-.4,.65,.954),(2.395,.102,1.254),inox,.012)
    for z in (.37,1.533):
        box('Insulated deck',(-.4,.003,z),(2.396,1.213,.093),inox,.01)
    for x in (-1.555,-.4,.755):
        box('Cold room upright',(x,.004,.95),(.084,1.213,1.163),inox,.01)
    for side,x in [(-1,-.985),(1,.184)]:
        gasket('Magnetic seal',(x,-.608,.95),1.144,1.162,.045,.028,.025,rubber,FRONT)
        for z in (.754,1.106):
            for sign in (-1,1):
                box('Rack runner',(x+.494*sign,.025,z-.027),(.046,1.079,.034),steel,.005)
            for y in (-.497,.55):
                cyl('Stainless shelf rail',(x,y,z),.015,1.012,chrome,.002,SIDE,n=16)
            for i in range(22):
                cyl('Shelf rod',(x+(i-10.5)*.046,.026,z+.012),.0075,1.058,steel,0,FRONT,n=10)
            for y in (-.244,.026,.296):
                cyl('Rack brace',(x,y,z),.008,1.012,chrome,0,SIDE,n=10)
        pivot=(x+side*.573,-.713,.95)
        for z in (.409,1.366):
            box('Hinge tab',(pivot[0],-.656,z),(.041,.114,.079),steel,.006)
            cyl('Door pin',(pivot[0],pivot[1],z),.022,.106,chrome,.004,n=24)
        def door():
            dx=-side*.573
            box('Cold door',(dx,.041,0),(1.136,.107,1.196),inox,.017)
            pad((dx,.1,0),1.025,1.036,.044,steel,.045,.009,FRONT)
            gasket('Door liner',(dx,.124,0),.99,.991,.05,.024,.016,chrome,FRONT)
            pad((dx,.122,0),.939,.942,.012,inox,.044,.005,FRONT)
            box('Grip channel',(dx,-.012,.51),(1.088,.02,.111),graphite,.009)
            box('Grip rail',(dx,-.046,.554),(1.131,.067,.056),steel,.011)
            box('Returned hem',(dx,-.07,.527),(1.115,.019,.011),chrome,.004)
        hinged(door,pivot,'Z',side*113,1 if side<0 else 2)
    box('Condenser cover',(1.186,-.663,.95),(.794,.106,1.201),inox,.016)
    pad((1.186,-.721,1.365),.573,.181,.028,rubber,.028,.005,FRONT)
    standby(1.135,-.737,1.365,.401,.143)
    for sign in [-1,1]:
        cyl('Control arrow',(1.399,-.74,1.365+sign*.037),.024,.012,white,.001,
            (pi/2,0 if sign==1 else pi,0),n=3)
    for i in range(11):
        z=.446+i*.069
        box('Grille',(1.186,-.716,z),(.637,.015,.04),rubber,.005)
        box('Louver',(1.186,-.726,z+.019),(.633,.021,.019),steel,.005,(.32,0,0))
    vents(1.592,.011,.787,20,.047,.55)
    box('Seal',(0,0,1.578),(3.195,1.369,.037),black,.009)
    box('Worktop',(0,0,1.644),(3.315,1.515,.102),inox,.015)
    box('Rear plenum',(0,.684,1.824),(3.31,.14,.269),inox,.013)
    for side in (-1,1):
        box('Raised side',(side*1.615,-.064,1.824),(.074,1.369,.269),inox,.011)
    for i in range(27):
        for z in (1.833,1.885):
            box('Air slot',((i-13)*.11,.612,z),(.086,.009,.025),rubber,.004)


def cooler():
    foam=mat('Expanded polystyrene','#f3f3f5',0,.76)
    nodes=foam.node_tree.nodes
    link=foam.node_tree.links.new
    coord=nodes.new('ShaderNodeTexCoord')
    cells=nodes.new('ShaderNodeTexVoronoi')
    cells.feature='DISTANCE_TO_EDGE'
    cells.inputs['Scale'].default_value=47
    bump=nodes.new('ShaderNodeBump')
    bump.inputs['Strength'].default_value=.7
    bump.inputs['Distance'].default_value=.009
    link(coord.outputs['Object'],cells.inputs['Vector'])
    ramp=nodes.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].color=(.58,.59,.62,1)
    ramp.color_ramp.elements[1].position=.118
    ramp.color_ramp.elements[1].color=(.98,.98,1,1)
    link(cells.outputs['Distance'],ramp.inputs[0])
    link(ramp.outputs[0],nodes.get('Principled BSDF').inputs['Base Color'])
    link(cells.outputs['Distance'],bump.inputs['Height'])
    link(bump.outputs[0],nodes.get('Principled BSDF').inputs['Normal'])
    # Hollow moulding with a rebate for the removable lid.
    shell('Insulated walls',(0,0,0),[
        (2.79,1.98,.082,0),(2.8,1.99,.084,1.21),
        (2.627,1.817,.063,1.21),(2.627,1.817,.063,1.146),
        (2.42,1.61,.062,1.146),(2.401,1.591,.068,.173)
    ],foam,.019)
    lid=shell('Plug lid',(.12,1.39,.989),[
        (2.8,1.99,.084,-.085),(2.8,1.99,.084,.085),
        (2.614,1.804,.06,.085),(2.614,1.804,.06,.145),
        (2.40,1.59,.05,.145),(2.40,1.59,.05,.179)
    ],foam,.016,(radians(77),0,0))
    # Share the loose cover's travel between the catalogue turn and live 3D.
    lid['lid_id']=1
    lid['lid_pivot']=tuple(lid.location)
    lid['lid_seat']=1.21+.085
    lid['lid_turn']=180-77
    lid['lid_lift']=.94


def ice_packs():
    from accessories import mesh
    from math import exp
    # White opaque laminate around a frozen core. Patchy rime catches
    # the light at two scales without tinting the whole pack blue.
    ice=mat('Frozen pouch','#edf0f1',0,.44)
    film=mat('Welded film','#f4f6f7',0,.33)
    mark=mat('Frost emboss','#9daeb7',.23,.37)
    tree=ice.node_tree
    bs=tree.nodes.get('Principled BSDF')
    bs.inputs['Coat Weight'].default_value=.15
    bs.inputs['Coat Roughness'].default_value=.33
    coords=tree.nodes.new('ShaderNodeTexCoord')
    def crystals(scale,detail):
        node=tree.nodes.new('ShaderNodeTexNoise')
        node.inputs['Scale'].default_value=scale
        node.inputs['Detail'].default_value=detail
        tree.links.new(coords.outputs['Object'],node.inputs['Vector'])
        return node.outputs['Fac']
    frost=crystals(5,5)
    frost_ramp=tree.nodes.new('ShaderNodeValToRGB')
    frost_ramp.color_ramp.elements[0].position=.32
    frost_ramp.color_ramp.elements[0].color=(.56,.62,.65,1)
    frost_ramp.color_ramp.elements[1].position=.69
    frost_ramp.color_ramp.elements[1].color=(1,1,1,1)
    tree.links.new(frost,frost_ramp.inputs[0])
    fine=crystals(130,2)
    flecks=tree.nodes.new('ShaderNodeMixRGB')
    flecks.blend_type='MULTIPLY'
    flecks.inputs[0].default_value=.31
    tree.links.new(frost_ramp.outputs[0],flecks.inputs[1])
    tree.links.new(fine,flecks.inputs[2])
    tree.links.new(flecks.outputs[0],bs.inputs['Base Color'])
    tree.links.new(frost,bs.inputs['Roughness'])
    grit=tree.nodes.new('ShaderNodeBump')
    grit.inputs['Strength'].default_value=.44
    grit.inputs['Distance'].default_value=.006
    tree.links.new(fine,grit.inputs['Height'])
    tree.links.new(grit.outputs[0],bs.inputs['Normal'])

    def pouch(upper):
        # The frozen centres stack flat. Only the film puckers at the weld.
        a=radians(-5 if upper else 9)
        dx,dy=(-.21,-.29) if upper else (.21,.29)
        base=.244 if upper else 0
        def surface(x,y,z):
            u=x*cos(a)-y*sin(a)+dx
            v=x*sin(a)+y*cos(a)+dy
            margin=max(abs(x)/1.22,abs(y)/.765)
            edge=exp(-((margin-.962)/.065)**2)
            along=x if abs(y)/.765>abs(x)/1.22 else y
            crease=sin(42*along+7*margin)+.52*cos(67*along-9*margin)
            corner=min(abs(x)/1.22,abs(y)/.765)**4
            z+=edge*(.004+.008*corner)*crease
            z+=.007*exp(-((margin-.79)/.13)**2)*sin(7*x+y)*cos(10*y-3*x)
            return u,v,base+z

        # Loft rounded rectangular sections from the flat base to a firm
        # crown. Include the straight sides in the sampling of each loop.
        def loft(name,profile,m,closed=False):
            verts,faces=[],[]
            for w,h,r,z in profile:
                ring=[]
                for k in range(4):
                    sx,sy=((1,1),(-1,1),(-1,-1),(1,-1))[k]
                    for i in range(9):
                        t=pi*.5*(k+i/8)
                        ring.append((sx*(w-r)+r*cos(t),sy*(h-r)+r*sin(t)))
                    n=36 if k%2==0 else 24
                    for i in range(1,n):
                        q=1-2*i/n
                        ring.append((sx*(w-r)*q,sy*h) if k%2==0 else (sx*w,sy*(h-r)*q))
                verts.extend(surface(x,y,z) for x,y in ring)
            n=len(ring)
            for k in range(len(profile) if closed else len(profile)-1):
                a=k*n
                b=(a+n)%len(verts)
                for i in range(n):
                    j=(i+1)%n
                    faces.append((a+i,a+j,b+j,b+i))
            if not closed:
                faces.append(tuple(reversed(range(n))))
                faces.append(tuple(range(len(verts)-n,len(verts))))
            mesh(name,verts,faces,m)

        loft('Frozen core',[
            (.25,.16,.07,.002),(.70,.40,.12,.002),(.98,.56,.14,.006),
            (1.105,.651,.105,.015),(1.149,.692,.090,.034),
            (1.187,.731,.075,.082),(1.207,.752,.061,.105),
            (1.22,.765,.055,.113),(1.22,.765,.055,.123),
            (1.199,.743,.069,.136),(1.173,.719,.086,.173),
            (1.146,.692,.092,.203),(1.11,.659,.10,.220),
            (1.043,.605,.112,.228),(.91,.522,.129,.232),
            (.78,.46,.14,.235),(.56,.34,.12,.239),(.31,.20,.09,.241),
            (.09,.06,.04,.241)],ice)
        loft('Thermal weld',[(1.215+t,.760+t,.052+t,z) for t,z in [
            (0,.112),(.079,.111),(.083,.114),(.083,.121),(.078,.124),
            (.066,.124),(.061,.127),(.057,.124),(.034,.124),(.030,.127),
            (.026,.124),(.012,.124),(0,.121)]],film,True)
        # A single shallow embossed snowflake with continuous branches.
        outline=[]
        for i in range(6):
            t=i*pi/3+pi/2
            for x,y in [(.01559,-.009),(.094,-.009),(.157,-.072),
                        (.170,-.059),(.120,-.009),(.203,-.009),(.203,.009),
                        (.120,.009),(.170,.059),(.157,.072),(.094,.009)]:
                outline.append((x*cos(t)-y*sin(t),x*sin(t)+y*cos(t)))
        n=len(outline)
        points=[surface(x,y,z) for z in (.239,.245) for x,y in outline]
        faces=[tuple(reversed(range(n))),tuple(range(n,2*n))]
        faces.extend((i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n))
        bevel(mesh('Frost motif',points,faces,mark,False),.0015)
    pouch(False)
    pouch(True)


def angle(key,view,default):
    if key=="ice-packs": return (2.4,-8,6.65) if view=="main" else (-2,-6,16)
    if key=='cooler': return (3.5,-8,5.6) if view=='main' else (-4,-7,11)
    if key=='scale': return (3.3,-8,4.35) if view=='main' else (-2,-7,8)
    views={
        'station':((.8,-8,9.7),(-1,-3,19)),
        'sealer':((2.9,-8,5.18),(-2.2,-6,9)),
        'sterilizer-closed':((-2.5,-9,2.46),(4.5,-9,3.8)),
        'sterilizer':((-2.5,-9,2.46),(-4.3,-9,4.2)),
        'cold-table':((.82,-9,2.58),(-2.2,-9,3.8))
    }
    if key in views:return views[key][int(view=='detail')]
    return default


def build(key):
    products = {
        'sealer': sealer, 'station': station, 'scale': scale, 'mould': mould,
        'sterilizer': sterilizer, 'sterilizer-closed': lambda:sterilizer(True), 'cold-table': cold_table,
        'cooler': cooler, 'ice-packs': ice_packs,
    }
    products[key]()
