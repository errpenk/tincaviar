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

def build(key):
    if key=='easy-open':
        tin(0,0,0,1.35,.59)
        rim(0,0,.661,1.128,champagne,.009)
        # A pressed ring pull with a riveted nose.
        o=ring('Pull ring',(0,.17,.707),.39,.246,.046,gold,.016)
        o.scale.x=.75
        box('Nose',(0,-.246,.7),(.498,.39,.04),gold,.019)
        box('Thumb',(0,-.421,.699),(.372,.184,.042),gold,.018)
        cyl('Rivet',(0,-.27,.724),.098,.041,champagne,.018)
        cyl('Rivet cap',(0,-.27,.744),.065,.017,gold,.008)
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
        tin(0,0,0,1.25,.61,champagne,gold,True)
        from roe import caviar
        caviar(0,0,1.25,.61,582,orange=True)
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
