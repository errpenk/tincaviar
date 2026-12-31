"""Model the presentation tin, with paper stock mapped from the storefront example."""
import bpy, math, os
from math import sin,cos,tau
from studio import mat,gold,cyl,ring,closeup
from tins import rim,champagne

def royal(x,y,z,r,h,heading=0):
    # Lathed gold shoulders and a shallow label recess.
    cyl('Base',(x,y,z+h*.5),.964*r,h,champagne,.042*r)
    rim(x,y,z+.04*r,.949*r,gold,.021*r)
    rim(x,y,z+h-.145*r,.983*r,gold,.026*r)
    cyl('Sleeve',(x,y,z+h-.072*r),.987*r,.15*r,champagne,.028*r)
    ring('Raised shoulder',(x,y,z+h),.982*r,.821*r,.065*r,gold,.021*r,n=192)
    rim(x,y,z+h+.023*r,.844*r,gold,.008*r)
    # Use the same registration as the WebGL sample, including the blank
    # lower margin between the large legend and the foil keyline.
    printed=mat('Royal Oscietra paper','#171719',0,.52)
    printed.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=.21
    graph=printed.node_tree
    tex=graph.nodes.new('ShaderNodeTexImage')
    tex.image=bpy.data.images.load(os.path.abspath(os.path.join(os.path.dirname(__file__),'../public/products/tc-cofanetto.jpg')),check_existing=True)
    graph.links.new(tex.outputs['Color'],graph.nodes.get('Principled BSDF').inputs['Base Color'])
    def grid(name,rows,cols,fn,wrap=False,reverse=True):
        points,faces,coords=[],[],[]
        for i in range(rows):
            for j in range(cols):
                a,b,c,u,v=fn(i,j)
                points.append((r*a,r*b,r*c))
                coords.append((u/840,1-v/1050))
                k=i*cols+j
                if i and (j or wrap):
                    prev=k-1 if j else k+cols-1
                    face=(prev-cols,prev,k,k-cols)
                    faces.append(face[::-1] if reverse else face)
        geo=bpy.data.meshes.new(name)
        geo.from_pydata(points,[],faces)
        geo.update()
        uv=geo.uv_layers.new()
        for poly in geo.polygons:
            row,segment=divmod(poly.index,cols)
            # The facing edge is -Y in Blender. Sample the neighbouring
            # unprinted paper per face, leaving a UV seam at each edge so
            # that the next strip never interpolates through the fine print.
            unprinted=wrap and .792<=radial[row]<.868 and cos((segment-.5)*tau/cols)<-.74
            for idx in poly.loop_indices:
                vertex=geo.loops[idx].vertex_index
                if unprinted:vertex=radial.index(.792)*cols+vertex%cols
                uv.data[idx].uv=coords[vertex]
        ob=bpy.data.objects.new(name,geo)
        ob.location=(x,y,z+h)
        ob.rotation_euler.z=heading
        bpy.context.collection.objects.link(ob)
        geo.materials.append(printed)
    radial=[.00001,.15,.30,.48,.62,.76,.792,.808,.848,.868,.88,.96,1]
    def face(i,j):
        d=radial[i]
        a,b=sin(j*tau/192),cos(j*tau/192)
        # Undo the source camera projection once, before the studio camera
        # views the print. Fit both foil circles, matching src/scene/label.js.
        px,py=a*d,-b*d
        w=1+.00731*px-.054*py
        u=367.552+(153.236*px+32.259*py)/w
        v=593.579+(-14.509*px+124.19*py)/w
        return (.826*px,-.826*py,.005,u,v)
    grid('Circular paper label',len(radial),192,face,True)
    for side in (-1,1):
        # Wrap over the inner shoulder without disappearing into the bevel.
        fold=[(.814,.007),(.818,.011),(.820,.019),(.824,.026),(.830,.031)] if closeup() else [(.826,.013)]
        steps=[(.80,.006),*fold,(.84,.035),(.927,.036),(.971,.034),(.984,.024),(.992,.006),(.994,-.115),(1.012,-.141),(1.012,-.154),(.973,-.191),(.97,-.23)]
        def tab(i,j):
            a,c=steps[i]
            f=j/16-.5
            b=.201*f
            t=min(1,(a-.8)/.19)
            u,v=(519+31*t,578-1.2*t) if side==1 else (216-41*t,610+6*t)
            return (side*math.sqrt(a*a-b*b),-b,c,u+6.6*f,v+30*f)
        grid('Label seal',len(steps),17,tab,reverse=side==1)
