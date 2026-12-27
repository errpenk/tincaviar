"""Illustrative packaging studies, without production dimensions."""
from studio import *
from math import pi,radians

lacquer=mat('Cobalt tin enamel','#0c3589',.23,.29)
lacquer.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=.32
ot_foil=mat('OT gold ink','#efd18d',.56,.34)
champagne=mat('Gilt tin plate','#e0c47e',.84,.255)
liner=mat('Lid seal','#f4e9d8',.07,.38)
def rim(x,y,z,rad,m=gold,s=.024):
    bpy.ops.mesh.primitive_torus_add(major_radius=rad,minor_radius=s,major_segments=144,minor_segments=16,location=(x,y,z))
    ob=bpy.context.object
    ob.data.materials.append(m)
    for face in ob.data.polygons:face.use_smooth=True
    return ob

def tin(x,y,z,d=1.1,h=.46,m=champagne,cap=gold,open=False):
    lip=chrome if m==steel else gold
    cyl('Base',(x,y,z+.035),d-.022,.07,m,.026)
    ring('Drawn wall',(x,y,z+h*.5+.013),d,d-.029,h-.025,m,.014)
    rim(x,y,z+.065,d-.014,lip,.022)
    rim(x,y,z+h-.026,d,lip,.029)
    if open:
        ring('Inner base radius',(x,y,z+.074),d-.029,d-.072,.022,m,.009)
        return
    cyl('Cover',(x,y,z+h+.023),d+.01,.095,cap,.034)
    rim(x,y,z+h+.075,d-.02,lip,.023)
    ring('Recessed panel',(x,y,z+h+.073),d-.051,d-.128,.018,cap,.008)
    rim(x,y,z+h+.072,d-.134,cap,.008)
    if cap==black:
        ring('Gilt border',(x,y,z+h+.073),d-.19,d-.202,.003,gold,.001)
        ring('Fine border',(x,y,z+h+.073),d-.228,d-.233,.003,gold,.001)
        bpy.ops.object.text_add(location=(x,y,z+h+.074),rotation=(0,0,.465))
        t=bpy.context.object
        t.data.body='TinCaviar'
        t.data.align_x='CENTER'
        t.data.align_y='CENTER'
        t.data.size=d*.33
        t.data.extrude=.002
        t.data.materials.append(gold)
        for font in ['/System/Library/Fonts/Supplemental/Times New Roman.ttf','/System/Library/Fonts/Supplemental/Baskerville.ttc']:
            try:
                t.data.font=bpy.data.fonts.load(font)
                break
            except RuntimeError: pass
        for sign in (-1,1):
            box('Hairline',(x-.45*.21*d*sign,y+.894*.21*d*sign,z+h+.076),(d*1.35,.008,.004),gold,.001,(0,0,.465))

def original_tin(key,x=0,y=0):
    # The workshop photograph shows a deep blue sleeve sliding over a
    # stepped gold liner. Heights illustrate relative capacities, not a die spec.
    h={'ot-1000':.87,'ot-1700':1.42,'stapled':1.08}[key]
    r=1.39
    join=h*.45
    cyl('Recessed bottom',(x,y,.042),r-.012,.028,champagne,.009,n=192)
    ring('Bottom double seam',(x,y,.031),r+.021,r-.032,.062,gold,.013,n=192)
    ring('Gold inner sleeve',(x,y,h*.5),r-.023,r-.041,h-.105,champagne,.006,n=192)
    ring('Stepped shoulder',(x,y,join),r+.009,r-.031,.081,champagne,.012,n=192)
    rim(x,y,join-.027,r+.006,gold,.009)
    for name,lo,hi in [('Lower wrap',.054,join-.036),('Slip cover',join+.032,h-.051)]:
        ring(name,(x,y,(lo+hi)/2),r,r-.019,hi-lo,lacquer,.006,n=192)
        a=-.48
        box('Folded side seam',(x+r*sin(a),y-r*cos(a),(lo+hi)/2),
            (.023,.009,hi-lo),lacquer,.003,(0,0,a))
    ring('Rolled lid edge',(x,y,h-.031),r+.021,r-.035,.062,gold,.013,n=192)
    cyl('Pressed lid panel',(x,y,h-.044),r-.019,.032,lacquer,.012,n=192)
    ring('Embossed shoulder',(x,y,h-.027),r-.036,r-.126,.022,lacquer,.009,n=192)
    rim(x,y,h-.027,r-.135,lacquer,.007)
    for d,w in ((1.205,.014),(1.163,.006),(.91,.009)):
        ring('Foil rule',(x,y,h-.027),d,d-w,.002,ot_foil,0,n=192)
    if key=='stapled':
        # Form a thin strip around the shoulder rather than floating a tab
        # in front of the side wall. The returns touch both sleeve edges.
        from accessories import mesh
        path=[(.001,-.123),(.001,-.055),(.018,-.033),(.018,.033),
              (.001,.055),(.001,.123)]
        profile=path+[(dr+.017,z) for dr,z in reversed(path)]
        n=len(profile)
        faces=[tuple(reversed(range(n))),tuple(range(n,2*n))]
        faces.extend((k,(k+1)%n,n+(k+1)%n,n+k) for k in range(n))
        for j in range(8):
            verts=[(u,-r-dr,z) for u in (-.066,.066) for dr,z in profile]
            clip=mesh('Folded seam clip',verts,faces,steel,False)
            clip.location=(x,y,join)
            clip.rotation_euler.z=tau*j/8
            bevel(clip,.005)
    else:
        bpy.ops.object.text_add(location=(x,y,h-.0275),rotation=(0,0,.175))
        ob=bpy.context.object
        ob.name='Capacity marking'
        try:
            ob.data.font=bpy.data.fonts.load('/System/Library/Fonts/Supplemental/Times New Roman.ttf',check_existing=True)
        except RuntimeError:
            pass
        ob.data.body='1 kg' if key=='ot-1000' else '1.7 kg'
        ob.data.size=.48
        ob.data.extrude=.0004
        ob.data.align_x=ob.data.align_y='CENTER'
        ob.data.materials.append(ot_foil)

def printed_tin():
    from accessories import lid
    from pathlib import Path
    tin(0,0,0,1.24,.62,champagne,open=True)
    r=1.32
    z=.48
    lid(0,0,z,r,black)
    for radius,width in [(.845,.006),(.806,.003)]:
        ring('Foil rule',(0,0,z+r*.151),radius*r,(radius-width)*r,.002,gold,0,n=192)
    foil=mat('Printed foil','#e0c47e',.69,.29)
    graph=foil.node_tree
    mask=graph.nodes.new('ShaderNodeTexImage')
    mask.image=bpy.data.images.load(str(Path(__file__).resolve().parents[1]/'public/images/tincaviar-pdf26.png'),check_existing=True)
    mask.extension='CLIP'
    graph.links.new(mask.outputs['Alpha'],graph.nodes['Principled BSDF'].inputs['Alpha'])
    bpy.ops.mesh.primitive_plane_add(size=1,location=(0,0,z+r*.15),rotation=(0,0,.09))
    mark=bpy.context.object
    mark.name='TinCaviar lid imprint'
    mark.scale=(1.34*r,1.34*r*341/900,1)
    mark.data.materials.append(foil)

# Prestige Line reference dimensions in mm, matching src/content/dimensions.js.
special_sizes={'125g':(87.7,26.0),'200g':(102.4,37.2)}
def special_tin(key):
    from accessories import lid
    diameter,height=special_sizes[key]
    r=diameter/80
    # The small cover rests off-centre on the rim. The deeper tin is closed.
    ajar=key=='125g'
    z=height/40-.179*r
    tin(0,0,0,.95*r-.029,z-.003 if ajar else z+.105*r,champagne,open=True)
    lid(0,.61*r if ajar else 0,z,r,gold)

def angle(key,view,default):
    if key=='roe': return (3.15,-8,5.55) if view=='main' else (-2,-6,16)
    return default


def easy_open():
    from accessories import mesh, die, subtract
    tin(0,0,0,1.35,.59,open=True)
    # Keep the original rolled edge and stamp three concentric steps into
    # the gold sheet. Each bead is continuous with the flat panel beside it.
    cyl('Cover',(0,0,.598),1.36,.066,gold,.031,n=192)
    rim(0,0,.665,1.33,gold,.023)
    profile=[(1.34,.619),(1.34,.644),(1.327,.663),(1.315,.666),
             (1.304,.663),(1.296,.651),(1.285,.64),(1.265,.639),
             (1.249,.644),(1.224,.663),(1.212,.666),(1.194,.666),
             (1.185,.662),(1.18,.653),(1.174,.653),(1.169,.661),(1.157,.664)]
    for r in (.985,.704,.395):
        profile.extend([(r+.075,.664),(r+.047,.664),(r+.032,.661),
                        (r+.015,.649),(r,.64),(r-.018,.639),(r-.036,.645),
                        (r-.057,.66),(r-.078,.664),(r-.099,.664)])
    segments=192
    sheet=[(r*cos(tau*i/segments),r*sin(tau*i/segments),z)
           for r,z in profile for i in range(segments)]
    faces=[]
    for k in range(len(sheet)-segments):
        j=k+1 if (k+1)%segments else k+1-segments
        faces.append((k,j,j+segments,k+segments))
    faces.append(tuple(range(len(sheet)-segments,len(sheet))))
    faces.append(tuple(reversed(range(segments))))
    mesh('Stamped lid',sheet,faces,gold)
    for s in (-1,1):
        ball('Locating dimple',(s*.525,-.078,.658),(.127,.113,.064),gold)

    # The upper and lower arcs share tangent shoulders. The finger opening
    # and the slit around the rivet tongue are punched through one sheet.
    def arc(x,y,rx,ry,a,b,n):
        return [(x+rx*cos(a+(b-a)*i/n),y+ry*sin(a+(b-a)*i/n)) for i in range(n+1)]
    outline=arc(0,-.245,.406,.368,-.212,pi+.212,64)
    outline+=arc(0,-.898,.257,.214,pi+.186,tau-.186,48)
    finger=arc(0,-.245,.31,.277,0,tau,96)[:-1]
    tab=die('Pull tab',outline,.697,.717,gold)
    subtract(tab,die('Finger aperture',finger,.68,.74,gold))
    slit=arc(0,-.85,.161,.161,-.635,pi+.635,68)
    slit+=arc(0,-.85,.147,.147,pi+.635,-.635,68)
    subtract(tab,die('Tongue relief',slit,.68,.74,gold))
    for s in (-1,1):
        subtract(tab,cyl('Relief hole',(s*.124,-.942,.71),.022,.08,gold,0,n=32))
    bevel(tab,.004)

    # Fold the outside and inside edges of the tab back on themselves.
    def rolled_edge(path,width):
        verts,faces=[],[]
        steps=12
        for i,p in enumerate(path):
            x,y=Vector(path[(i+1)%len(path)])-Vector(path[i-1])
            normal=Vector((y,-x)).normalized()
            for j in range(steps):
                a=tau*j/steps
                u,v=Vector(p)+normal*width*cos(a)
                verts.append((u,v,.716+.019*sin(a)))
                k=i*steps+j
                next_j=i*steps+(j+1)%steps
                faces.append((k,(k+steps)%(len(path)*steps),(next_j+steps)%(len(path)*steps),next_j))
        mesh('Folded tab edge',verts,faces,gold)
    rolled_edge(outline,.018)
    rolled_edge(finger,.022)
    cyl('Rivet stem',(0,-.85,.68),.077,.08,champagne,.008)
    cyl('Rivet flange',(0,-.85,.724),.119,.022,gold,.01)
    rim(0,-.85,.735,.097,champagne,.008)
    ball('Rivet crown',(0,-.85,.732),(.175,.175,.041),gold)


def build(key):
    if key=='easy-open':
        easy_open()
    elif key=='ot':
        original_tin('ot-1700',-1.06,1.09)
        original_tin('ot-1000',1.06,-1.09)
    elif key in ('ot-1000','ot-1700','stapled'):
        original_tin(key)
    elif key=='aluminium':
        tin(-.66,.49,0,1.03,.582,steel,chrome)
        tin(.92,-.75,0,.83,.393,steel,chrome,True)
    elif key=='tinplate':
        tin(-.63,.15,0,.96,.53)
        tin(-.63,.15,.633,.96,.53,steel,chrome)
        tin(.88,-.85,0,.755,.44)
    elif key=='custom':
        tin(-.68,.4,0,1.08,.47,black,black)
        tin(1.05,-.76,0,.86,.372,champagne,black)
    elif key=='printed':
        printed_tin()
    elif key in ('vacuum','vacuum-silver','vacuum-black'):
        body,lid={'vacuum':(champagne,gold),'vacuum-silver':(steel,chrome),'vacuum-black':(black,black)}[key]
        tin(0,0,0,1.2,.47 if key=='vacuum-black' else .61,body,lid)
    elif key=='sterile':
        for i in range(3): tin(0,0,i*.526,1.27,.42)
        cyl('Shrink wrap',(0,0,.8),1.33,1.61,glass,.066)
        ring('Seal strip',(0,0,1.34),1.336,1.33,.142,white,.002)
    elif key=='roe':
        from roe import caviar
        from machines import place
        tin(0,0,0,1.15,.69,champagne,gold,True)
        caviar(0,0,1.15,.69,582,orange=True)
        def lid():
            cyl('Pressed lid',(0,0,0),1.155,.044,champagne,.018,n=160)
            ring('Skirt',(0,0,.058),1.166,1.139,.131,gold,.009)
            rim(0,0,.117,1.153,gold,.018)
            ring('Inner lip',(0,0,.027),1.14,1.074,.022,champagne,.008)
        place(lid,(.24,1.58,1.133),tilt=76)
    elif key=='empty':
        tin(-.7,.38,0,1.04,.5,open=True)
        cyl('Lid',(1.01,-.88,.028),.969,.056,gold,.023)
        ring('Lid skirt',(1.01,-.88,.076),.97,.94,.13,gold,.015)
        ring('Gasket',(1.01,-.88,.079),.92,.817,.044,liner,.016)
    elif key=='traditional':
        tin(-.81,.23,0,.89,.515)
        tin(-.81,.23,.624,.89,.515)
        tin(.938,-.26,0,.815,.57)
    elif key in special_sizes:
        special_tin(key)
    else: raise ValueError(key)
