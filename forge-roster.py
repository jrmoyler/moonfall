"""blender -b -t 4 -P forge-roster.py -- DIRECTORY
Create an editable component animation study for every sheet. Bake a paint ramp
and per-face light bands for the real-time models without flattening the rigs.
"""
import bpy as b, mathutils as mu, sys, json,base64
import numpy as np
from pathlib import Path
folder=Path(sys.argv[-1])
b.ops.wm.read_factory_settings(use_empty=True)
scene=b.context.scene
scene.frame_end=16
scene.render.fps=10
mat=b.data.materials.new('Plate pigments')
mat.use_nodes=True
nodes=mat.node_tree.nodes
paint=nodes.new('ShaderNodeVertexColor')
paint.layer_name='Pigment'
mat.node_tree.links.new(paint.outputs[0],nodes.get('Principled BSDF').inputs['Base Color'])
bake={}
for entry in json.loads(Path('sheets.json').read_text()):
    name=entry['id']
    data=json.loads((folder/(name+'.json')).read_text())
    raw=np.fromfile(folder/(name+'.bin'),dtype='<f4').reshape(-1,3)
    ramp=np.array(json.loads((folder/(name+'.dye')).read_text()))
    collection=b.data.collections.new(name+' '+entry['title'])
    scene.collection.children.link(collection)
    collection.hide_viewport=name!='B14_01'
    collection.hide_render=collection.hide_viewport
    start=0
    masks=[]
    for part in data['parts']:
        n=part['n']
        verts=raw[start:start+n]
        rgb=raw[start+n:start+2*n]
        start+=2*n
        if not n: continue
        geo=b.data.meshes.new(part['name'])
        geo.from_pydata(verts.tolist(),[],np.arange(n).reshape(-1,3).tolist())
        geo.update()
        obj=b.data.objects.new(part['name'],geo)
        collection.objects.link(obj)
        geo.materials.append(mat)
        obj.rotation_mode='QUATERNION'
        last=None
        for f,key in enumerate(part['keys'],1):
            if key:
                matrix=mu.Matrix(np.reshape(key,(4,4)).T.tolist())
                loc,rot,scale=matrix.decompose()
                if last and rot.dot(last)<0: rot.negate()
                last=rot.copy()
                obj.location=(loc.x,-loc.z,loc.y)
                obj.rotation_quaternion=mu.Quaternion((1,0,0),np.pi/2)@rot
                obj.scale=scale
            else: obj.scale=(0,0,0)
            for prop in ('location','rotation_quaternion','scale'):
                obj.keyframe_insert(data_path=prop,frame=f)
        if part['paint']:
            normals=np.empty(n,dtype=np.float32)
            geo.polygons.foreach_get("normal",normals)
            # The authored facet color and the component-local facing drive
            # three pigment bands. Preserve the luminous effects separately.
            y=normals.reshape(-1,3)[:,1]
            intensity=np.sqrt(np.clip(rgb.reshape(-1,3,3).mean(axis=(1,2)),0,1))
            band=np.digitize(intensity,[.32,.61])
            shade=np.clip(np.rint((y+1)*15.5),0,31).astype(np.uint8)
            masks.append((band*32+shade).astype(np.uint8).tobytes())
            rgb=rgb*np.repeat(ramp[band]*(.91+shade[:,None]*.006),3,axis=0)
        layer=geo.color_attributes.new(name='Pigment',type='FLOAT_COLOR',domain='POINT')
        layer.data.foreach_set('color',np.column_stack((rgb,np.ones(n))).astype('f').ravel())
    assert start==len(raw)
    bake[name]=[ramp.round(4).tolist(),base64.b64encode(b''.join(masks)).decode()]
    print('Baked',name,flush=True)
Path('forge-paint.json').write_text(json.dumps(bake,separators=(',',':')))
scene.frame_set(1)
b.ops.wm.save_as_mainfile(filepath=str(folder/'Moonfall-Studies.blend'),compress=True)
