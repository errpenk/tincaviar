"""Basalt ledge and crushed ice for the custom tin campaign."""
from math import sin, cos, tau
import bpy
from mathutils import noise
from accessories import mesh
from studio import mat, rgb, box

def grain(material,scale,depth,stretch=(1,1,1)):
    tree=material.node_tree
    bs=tree.nodes['Principled BSDF']
    tex=tree.nodes.new('ShaderNodeTexCoord')
    axis=tree.nodes.new('ShaderNodeVectorMath')
    axis.operation='MULTIPLY'
    axis.inputs[1].default_value=stretch
    tree.links.new(tex.outputs['Object'],axis.inputs[0])
    field=tree.nodes.new('ShaderNodeTexNoise')
    field.inputs['Scale'].default_value=scale
    field.inputs['Detail'].default_value=5
    field.inputs['Roughness'].default_value=.65
    tree.links.new(axis.outputs[0],field.inputs['Vector'])
    bump=tree.nodes.new('ShaderNodeBump')
    bump.inputs['Strength'].default_value=.55
    bump.inputs['Distance'].default_value=depth
    tree.links.new(field.outputs['Fac'],bump.inputs['Height'])
    tree.links.new(bump.outputs['Normal'],bs.inputs['Normal'])
    return field

def shore(rng,clearance,span=1.,angle=0.):
    stone=mat('Wet basalt','#101114',.36,.34)
    stone.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=.31
    field=grain(stone,31,.068,(1,2.4,1))
    tree=stone.node_tree
    ramp=tree.nodes.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].position=.25
    ramp.color_ramp.elements[0].color=rgb('#050507')
    ramp.color_ramp.elements[1].position=.78
    ramp.color_ramp.elements[1].color=rgb('#232427')
    tree.links.new(field.outputs['Fac'],ramp.inputs['Fac'])
    tree.links.new(ramp.outputs[0],tree.nodes['Principled BSDF'].inputs['Base Color'])
    # Shallow natural ledge supporting both tins. Displace real vertices on
    # either side, with sharper ridges running diagonally behind the lid.
    def elevation(x,y):
        gap=clearance(x,y)
        x,y=(x*cos(angle)+y*sin(angle))/span,(y*cos(angle)-x*sin(angle))/span
        f=min(1,max(0,gap*1.65))
        p=(x*.85-y*.77,2.45*y+x*1.14,1.26)
        a=noise.fractal(p,.82,2.1,6)
        b=noise.noise((x*.55-y*.23,y*.9,2.91))
        return -.002+span*f*(.25*a+.35*b-.12)
    n,m=290,244
    verts,faces=[],[]
    for j in range(m):
        for i in range(n):
            x=-1.24+7.6*((i+.26*rng.random())/(n-1)*2-1)
            y=.38+7.4*((j+.26*rng.random())/(m-1)*2-1)
            x*=span
            y*=span
            verts.append((x,y,elevation(x,y)))
            t=len(verts)-1
            if i and j:faces.extend(((t-n-1,t-n,t),(t-n-1,t,t-1)))
    mesh('Fractured volcanic shelf',verts,faces,stone)
    box('Distant basalt',(0,0,-1.11),(90,90,.5),stone,0)
    return elevation

def frost(rng,elevation,clusters,clearance):
    ice=mat('Crushed ice','#ecf6ff',0,.064)
    bs=ice.node_tree.nodes['Principled BSDF'].inputs
    bs['Transmission Weight'].default_value=.951
    bs['IOR'].default_value=1.31
    grain(ice,3,.019)
    # A small scattering of irregular, transparent chips, anchored to the rock.
    for cx,cy,s,count in clusters:
        for i in range(count):
            x=cx+rng.uniform(-.255,.255)
            y=cy+rng.uniform(-.17,.17)
            r=s*rng.uniform(.28,1.05)
            if clearance(x,y)<r:continue
            bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2,radius=1)
            ob=bpy.context.object
            ob.name='Ice fragment'
            for v in ob.data.vertices:
                v.co*=rng.uniform(.85,1.2)
                v.co.z=max(-.48,min(.78,v.co.z))
            ob.data.materials.append(ice)
            ob.rotation_euler.z=rng.random()*tau
            ob.scale=(r,r*rng.uniform(.56,.91),r*rng.uniform(.59,1.08))
            ob.location=(x,y,elevation(x,y)+.41*ob.scale.z)

