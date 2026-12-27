"""TinCaviar studio studies. Illustrative forms only, not supplier specifications.

All machines face -Y. Bring their subassemblies into a shared work station
with place(), without parenting, so the studio can measure the whole outline.
"""
from math import cos, sin, pi, radians
import bpy
from mathutils import Vector, Matrix
from studio import box,cyl,ring,mat,bevel,steel,chrome,gold,black,white,rubber,glass

FRONT = (pi/2,0,0)
SIDE = (0,pi/2,0)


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


def bolt(x,y,z,r=.026):
    cyl('Fastener',(x,y,z),r,.012,chrome,.004,FRONT,n=24)
    cyl('Hex socket',(x,y-.006,z),r*.48,.004,rubber,.0004,FRONT,n=6)


def vents(x,y,z,n,pitch,h):
    for i in range(n):
        pos=y+(i-(n-1)/2)*pitch
        box('Louver rim',(x,pos,z),(.011,pitch*.55,h),steel,.005)
        box('Air intake',(x+.003,pos,z),(.012,pitch*.42,h-.015),black,.005)


def key(x,y,z,glyph,r=.072):
    # Matching physical buttons across the panel family.
    cyl('Bezel',(x,y,z),r,.042,steel,.007,FRONT,n=48)
    cyl('Push button',(x,y-.011,z),r*.84,.046,black,.008,FRONT,n=48)
    y-=.035
    if glyph=='power':
        ring('Power symbol',(x,y,z),r*.435,r*.333,.005,gold,.001,FRONT,n=40)
        box('Break',(x,y-.004,z+r*.39),(r*.34,.006,r*.35),black,.001)
        box('Power symbol',(x,y-.008,z+r*.38),(r*.085,.004,r*.58),gold,.001)
    else:
        box('Minus',(x,y,z),(r*.82,.006,r*.108),white,.002)
        if glyph=='+':
            box('Plus',(x,y-.001,z),(r*.108,.006,r*.82),white,.002)


def bars(x,y,z,w,h):
    pad((x,y,z),w,h,.019,lens,h*.08,.004,FRONT)
    for i in range(10):
        box('Display bar',(x+(i-4.5)*w*.08,y-.01,z),(w*.051,.005,h*.49),lamp if i<6 else graphite,.002)


def tin(x,y,z,r=.36,cap=False):
    for name,height,diam,t,metal in [
        ('Tin body',.25,1,.48,gold),('Foot seam',.058,.995,.057,gold),
        ('Shoulder',.436,1.013,.044,gold),('Lid lip',.503,1.027,.073,gold),
        ('Lid',.589,1.01,.115,gold),('Top',.658,.962,.026,black if cap else gold)
    ]:
        cyl(name,(x,y,z+height*r),diam*r,t*r,metal,.014*r,n=80)
    if cap:
        ring('Lid trim',(x,y,z+.673*r),.915*r,.897*r,.009*r,gold,.002*r,n=80)


def sealer():
    feet(1.13,1.08)
    pad((0,0,.165),2.71,2.52,.118,black,.116,.024)
    pad((0,0,.576),2.84,2.64,.745,steel,.103,.02)
    pad((0,0,.962),2.817,2.617,.034,graphite,.099)
    pad((0,0,.995),2.834,2.634,.049,chrome,.114)
    pad((0,0,1.032),2.816,2.616,.045,black,.115)
    # Chamber and fitting plate, visible beneath the formed canopy.
    pad((0,0,1.057),2.753,2.553,.021,steel,.138,.005)
    cyl('Seat',(0,-.08,1.092),.905,.06,chrome,.019)
    cyl('Inlay',(0,-.08,1.118),.857,.057,rubber,.012)
    ring('Tool guide',(0,-.08,1.15),.729,.706,.021,steel,.005)
    tin(0,-.08,1.141,.544,True)
    # A thin, double sided shell avoids an optically solid block.
    profiles=[(2.785,2.583,.11,1.055),(2.737,2.535,.163,1.501)]
    for j in range(1,11):
        a=j*pi/20
        inset=.51*(1-cos(a))
        profiles.append((2.737-inset,2.535-inset,.163-.069*(1-cos(a)),1.501+.252*sin(a)))
    profiles += [(w-.057,d-.057,r-.024,z-.027 if z>1.5 else z-.004)
                 for w,d,r,z in reversed(profiles)]
    # Build open underside with annular foot by removing loft's caps.
    hood=shell('Formed transparent lid',(0,0,0),profiles,glass,0)
    import bmesh
    bm=bmesh.new()
    bm.from_mesh(hood.data)
    bm.faces.ensure_lookup_table()
    bm.faces.remove(bm.faces[-1])
    bm.faces.ensure_lookup_table()
    bm.faces.remove(bm.faces[0])
    edges=[e for e in bm.edges if e.is_boundary]
    bmesh.ops.bridge_loops(bm,edges=edges)
    for f in bm.faces: f.smooth=len(f.verts)==4
    bm.to_mesh(hood.data)
    bm.free()
    for x in (-.96,.96):
        box('Lid hinge',(x,1.3,1.028),(.255,.18,.27),graphite,.035)
        cyl('Hinge pin',(x,1.33,1.14),.099,.296,chrome,.012,SIDE,n=48)
    pad((0,-1.301,1.061),.73,.177,.084,black,.041,.018)
    box('Grip inlay',(0,-1.39,1.06),(.56,.011,.018),gold,.004)
    vents(1.418,0,.574,21,.092,.441)
    # Inset tactile controls.
    pad((0,-1.322,.58),2.35,.483,.018,chrome,.047,.005,FRONT)
    pad((0,-1.334,.58),2.306,.443,.025,black,.038,.007,FRONT)
    bars(-.65,-1.351,.58,.723,.267)
    for i,g in enumerate(['-','+','power']):
        key(-.077+i*.239,-1.36,.58,g,.087)
    x=.824
    cyl('Control collar',(x,-1.364,.58),.158,.048,steel,.01,FRONT)
    cyl('Rotary dial',(x,-1.438,.58),.137,.142,gold,.009,FRONT)
    cyl('Dial face',(x,-1.51,.58),.119,.018,graphite,.006,FRONT)
    box('Dial marker',(x,-1.52,.674),(.011,.005,.046),white,.002)
    for j in range(17):
        a=(j-8)*.309
        box('Dial tick',(x+sin(a)*.188,-1.349,.58+cos(a)*.188),
            (.006,.004,.026 if j%4==0 else .015),steel,.001,(0,a,0))
    for x in (-1.239,1.239):
        for z in (.317,.835): bolt(x,-1.32,z)


def weight_display(x,y,z,factor=1):
    # Seven-segment readout shown at tare, no implied capacity.
    def display():
        pad((0,0,0),.91,.307,.037,lens,.029,.006,FRONT)
        for k in (-.257,-.062,.116):
            for dz in [-.094,.094]:
                box('Bar',(k,-.021,dz),(.094,.007,.015),lamp,.003)
            for dx in [-.054,.054]:
                for dz in [-.047,.047]:
                    box('Bar',(k+dx,-.021,dz),(.014,.007,.081),lamp,.003)
        box('Decimal',(-.155,-.021,-.088),(.02,.007,.02),lamp,.003)
        # Mode indicator.
        box('Unit icon',(.32,-.021,-.08),(.10,.007,.012),steel,.002)
        for i in range(3):
            box('Level',(.284+.036*i,-.021,.067),(.025,.007,.042),steel,.002)
    place(display,(x,y,z),factor)


def scale():
    feet(.923,1.091,.118,.123)
    pad((0,0,.163),2.293,2.733,.103,rubber,.136,.024)
    pad((0,0,.206),2.352,2.796,.075,chrome,.162,.007)
    pad((0,.138,.416),2.34,2.503,.376,steel,.134,.042)
    pad((0,.24,.601),2.276,2.24,.099,black,.113,.016)
    pad((0,.24,.667),2.158,2.135,.121,graphite,.132,.029)
    pad((0,.24,.757),2.42,2.338,.137,steel,.149,.032)
    # Returned edge of the removable weigh pan.
    pad((0,.24,.716),2.431,2.347,.045,chrome,.151,.009)
    pad((0,.24,.79),2.388,2.306,.092,steel,.129,.033)
    def controls():
        pad((0,.063,0),2.338,.511,.285,steel,.107,.041,FRONT)
        pad((0,-.078,0),2.293,.462,.056,chrome,.102,.018,FRONT)
        pad((0,-.103,0),2.238,.409,.037,black,.073,.011,FRONT)
        weight_display(-.085,-.124,0)
        key(-.851,-.131,0,'power',.138)
        key(.618,-.131,0,'-',.114)
        key(.918,-.131,0,'+',.114)
    place(controls,(0,-1.167,.389),tilt=-37)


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


def station():
    place(sealer,(-.784,.194,0),.55,6)
    place(scale,(.746,.252,0),.434,-10)
    tin(.759,.358,.434*.836,.259)
    # Output group at the front of the bench.
    for i,(x,y) in enumerate([(-.095,-.832),(.541,-.881),(1.166,-.806)]):
        for j in range((2,1,1)[i]):
            tin(x,y,j*.179,.267,True)


def handle(x,y,z,w,material,depth=.152,r=.037):
    for i in [-1,1]:
        a=x+i*(w/2-r*1.35)
        cyl('Pull mount',(a,y-.007,z),r*1.12,.025,graphite,.006,FRONT,n=40)
        cyl('Pull arm',(a,y-depth/2,z),r*.76,depth,material,.008,FRONT,n=40)
    cyl('Pull',(x,y-depth,z),r,w,material,r*.29,SIDE,n=48)


def sterilizer():
    feet(1.118,.829,.127,.104)
    pad((0,0,.172),2.608,1.971,.122,graphite,.106,.017)
    shell('Sterilizer housing',(0,0,0),[
        (2.736,2.127,.075,.216),(2.736,2.127,.075,1.056),
        (2.433,1.812,.066,1.056),(2.433,1.812,.066,.646)
    ],white,.015)
    shell('Basket',(0,0,0),[
        (2.408,1.789,.066,.654),(2.408,1.789,.066,1.058),
        (2.356,1.737,.06,1.058),(2.356,1.737,.06,.696)
    ],steel,.01)
    pad((0,0,.715),2.32,1.692,.036,graphite,.061,.01)
    for i in range(-14,15):
        cyl('Rack wire',(i*.077,0,.74),.011,1.666,chrome,.002,FRONT,n=12)
    for i in range(-2,3):
        cyl('Rack divider',(0,i*.37,.735),.015,2.281,steel,.003,SIDE,n=16)
    for x in [-.747,0,.747]:
        for y in [-.393,.393]:
            tin(x,y,.75,.344)
    # Ribbed, hinged lid with a polished liner.
    def lid():
        pad((0,-1.03,.024),2.735,2.083,.116,white,.082,.026)
        pad((0,-1.03,-.034),2.513,1.904,.049,graphite,.072,.012)
        pad((0,-1.03,-.06),2.388,1.766,.054,steel,.057,.015)
        for x in [-1.052,1.052]:
            pad((x,-1.032,-.087),.105,1.622,.017,graphite,.041,.002)
            pad((x,-1.032,-.097),.073,1.541,.027,white,.029,.006)
        handle(0,-2.066,.022,.971,steel,.157,.041)
        for x in (-.923,.923):
            for y in (-1.771,-.272):
                cyl('Liner fastener',(x,y,-.089),.035,.014,chrome,.004,n=24)
                cyl('Hex socket',(x,y,-.097),.016,.005,graphite,.001,n=6)
    place(lid,(0,1.004,1.119),tilt=-81)
    for x in [-.84,.84]:
        cyl('Lid hinge',(x,1.014,1.087),.073,.434,chrome,.013,SIDE,n=40)
        box('Support',(x,.982,1.045),(.382,.14,.088),graphite,.016)
    vents(1.368,.29,.573,12,.075,.406)
    pad((0,-1.063,.622),2.504,.602,.015,steel,.039,.004,FRONT)
    pad((0,-1.075,.622),2.468,.566,.02,white,.027,.005,FRONT)
    pad((-.526,-1.088,.614),1.136,.334,.036,black,.064,.008,FRONT)
    key(-.916,-1.112,.614,'power',.099)
    bars(-.41,-1.112,.614,.632,.215)
    handle(.536,-1.091,.63,.916,gold,.136,.049)


def cold_table():
    feet(1.271,.471,.231,.077)
    box('Ventilated base',(0,0,.264),(2.87,1.234,.09),graphite,.013)
    box('Cabinet',(0,.043,.907),(2.96,1.224,1.23),steel,.019)
    box('Door reveals',(0,-.578,.89),(2.926,.07,1.164),rubber,.01)
    for x in [-.913,.164]:
        box('Cold door',(x,-.625,.898),(1.057,.115,1.176),steel,.019)
        box('Grip channel',(x,-.688,1.344),(.951,.039,.145),graphite,.014)
        box('Grip rail',(x,-.718,1.393),(.957,.055,.063),steel,.01)
        box('Hem',(x,-.724,1.361),(.936,.048,.009),chrome,.004)
        for z in (.37,1.43):
            box('Hinge tab',(x-.5,-.692,z),(.054,.031,.083),chrome,.006)
    box('Condenser cover',(1.081,-.623,.891),(.731,.106,1.183),steel,.016)
    pad((1.081,-.681,1.292),.599,.256,.024,black,.031,.004,FRONT)
    bars(.999,-.699,1.292,.298,.112)
    key(1.251,-.693,1.292,'power',.075)
    for i in range(13):
        z=.431+i*.053
        box('Grille',(1.081,-.681,z),(.567,.024,.029),rubber,.005)
        box('Louver',(1.081,-.69,z+.014),(.556,.019,.016),chrome,.005,(.32,0,0))
    vents(1.479,-.007,.706,20,.046,.576)
    # Continuous work surface and upstand.
    box('Seal',(0,0,1.532),(2.963,1.328,.04),black,.01)
    box('Bench',(0,0,1.592),(3.066,1.427,.108),steel,.019)
    box('Rear trim',(0,.671,1.703),(3.061,.072,.182),steel,.014)
    for x,y,n in [(-1.06,.139,3),(-.637,.081,2),(-.917,-.255,1)]:
        for i in range(n):
            tin(x,y,1.646+i*.117,.174)


def cooler():
    ivory=mat('Warm grey polyethylene','#e6e4dc',0,.47)
    charcoal=mat('Marine charcoal','#252d31',0,.37)
    feet(1.059,.589,.1,.132)
    shell('Casing',(0,0,0),[
        (2.505,1.56,.158,.073),(2.575,1.63,.176,.162),
        (2.659,1.714,.205,1.3),(2.728,1.783,.188,1.358),
        (2.728,1.783,.188,1.524)
    ],ivory,.027)
    pad((0,0,1.531),2.651,1.706,.062,charcoal,.168,.017)
    pad((0,0,1.68),2.758,1.816,.255,white,.193,.041)
    pad((0,0,1.799),2.581,1.646,.065,white,.134,.021)
    # Integrated side pull handles and elastomer latches.
    for sign in (-1,1):
        for y in [-.478,.478]:
            box('Handle rest',(sign*1.396,y,1.388),(.36,.188,.273),ivory,.049)
            cyl('Through pin',(sign*1.578,y,1.362),.05,.011,graphite,.004,SIDE,n=40)
        box('Carry rail',(sign*1.516,0,1.379),(.144,1.089,.154),charcoal,.058)
        box('Grip',(sign*1.526,0,1.391),(.156,.642,.17),rubber,.048)
        x=sign*.841
        pad((x,-.903,1.425),.236,.636,.089,charcoal,.079,.014,FRONT)
        pad((x,-.945,1.414),.144,.44,.066,rubber,.038,.019,FRONT)
        cyl('Catch',(x,-.971,1.657),.067,.268,graphite,.023,SIDE,n=48)
        cyl('Latch paddle',(x,-.958,1.151),.069,.323,black,.023,SIDE,n=48)
        for y in [-1,1]:
            cyl('Latch pin',(x+.135*y,-.971,1.658),.036,.008,steel,.003,SIDE,n=32)
        box('Latch marker',(x,-.98,1.361),(.082,.012,.019),gold,.004)
        box('Grip stop',(x,.91,1.538),(.386,.117,.23),charcoal,.028)
    pad((0,-.897,1.631),.81,.108,.073,charcoal,.053,.006,FRONT)
    # Drain plug.
    cyl('Drain flange',(1.31,-.383,.312),.129,.08,ivory,.013,SIDE)
    cyl('Drain cap',(1.375,-.383,.312),.109,.089,charcoal,.016,SIDE)
    box('Thumb grip',(1.43,-.383,.312),(.052,.155,.037),graphite,.014)


def ice_packs():
    ice=mat('Chilled polymer','#9cbccc',0,.31)
    blue=mat('Cooling insert','#718fa0',0,.29)
    mark=mat('Embossed symbol','#d8e6e8',0,.32)
    def pack():
        pad((0,0,.922),1.136,1.844,.231,ice,.118,.043,FRONT)
        pad((0,0,.922),1.149,1.844,.042,blue,.116,.016,FRONT)
        pad((0,-.121,.922),1.026,1.728,.044,ice,.093,.017,FRONT)
        # Molded gripping ribs.
        for x in (-.371,-.246,-.121,.004,.129,.254,.379):
            for z in (.488,1.356):
                pad((x,-.145,z),.075,.604,.044,ice,.037,.019,FRONT)
        # Raised snowflake.
        for i in range(6):
            a=i*pi/3
            def arm(length,r,t,g):
                box('Frost',(r*sin(a)+t*cos(a),-.154,.922+r*cos(a)-t*sin(a)),
                    (.015,.022,length),mark,.005,(0,a+g,0))
            arm(.214,.107,0,0)
            for s in (-1,1): arm(.099,.146,.032*s,s*.78)
        # Sealed fill neck.
        cyl('Neck',(.343,0,1.845),.084,.057,blue,.008,n=48)
        cyl('Closure',(.343,0,1.89),.103,.076,white,.014,n=48)
        cyl('Cap',(.343,0,1.934),.085,.019,white,.005,n=48)
        ring('Closure band',(.343,0,1.865),.105,.099,.009,steel,.002,n=48)
    place(pack,(-.729,.437,0),angle=6)
    place(pack,(.452,-1.035,.119),angle=-13,tilt=-90)
    place(pack,(.547,-.916,.403),angle=2,tilt=-90)


def angle(key,view,default):
    if key=="ice-packs": return (4,-8,5.4) if view=="main" else (-3,-7,7.8)
    if key=='scale': return (3.3,-8,4.35) if view=='main' else (-2,-7,8)
    if key=='sterilizer' and view=='main': return (4,-8,5.75)
    return default


def build(key):
    products = {
        'sealer': sealer, 'station': station, 'scale': scale, 'mould': mould,
        'sterilizer': sterilizer, 'cold-table': cold_table,
        'cooler': cooler, 'ice-packs': ice_packs,
    }
    products[key]()
