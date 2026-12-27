"""Surface scans shared by the forest and stream campaign sets."""
from pathlib import Path
import bpy
import numpy as np

assets=Path(__file__).parent/'habitat'


def image_node(tree,name,data=False):
    tex=tree.nodes.new('ShaderNodeTexImage')
    tex.image=bpy.data.images.load(str(assets/name),check_existing=True)
    if data:tex.image.colorspace_settings.name='Non-Color'
    return tex


def uv_layer(geo,uvs):
    coords=geo.uv_layers.new(name='Surface survey')
    indices=np.empty(len(geo.loops),dtype=np.int32)
    geo.loops.foreach_get('vertex_index',indices)
    coords.data.foreach_set('uv',np.asarray(uvs,dtype=np.float32)[indices].ravel())
    return coords


def height_field(tex):
    w,h=tex.image.size
    pixels=np.empty(w*h*4,dtype=np.float32)
    tex.image.pixels.foreach_get(pixels)
    return pixels.reshape(h,w,4)[:,:,0].copy()


def scan(material,name,res,tone,strength):
    tree=material.node_tree
    bs=tree.nodes['Principled BSDF'].inputs
    def load(kind):
        return image_node(tree,f'{name}_{kind}_{res}.jpg',kind!='diff')
    normal=tree.nodes.new('ShaderNodeNormalMap')
    normal.inputs['Strength'].default_value=strength
    tree.links.new(load('nor_gl').outputs['Color'],normal.inputs['Color'])
    tree.links.new(normal.outputs['Normal'],bs['Normal'])
    tint=tree.nodes.new('ShaderNodeMixRGB')
    tint.blend_type='MULTIPLY'
    tint.inputs[0].default_value=1
    tint.inputs[2].default_value=(*tone,1)
    tree.links.new(load('diff').outputs['Color'],tint.inputs[1])
    tree.links.new(tint.outputs[0],bs['Base Color'])
    return height_field(load('disp'))
