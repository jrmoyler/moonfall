"""Run blender-5.3.1 -b -t 4 --python forge.py from the project root."""
import bpy
from math import sin,cos,tau,pi
from pathlib import Path

def material(name, rgb, metal=0, glow=0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bs = mat.node_tree.nodes.get("Principled BSDF").inputs
    bs["Base Color"].default_value = (*rgb,1)
    bs["Metallic"].default_value = metal
    bs["Roughness"].default_value = .31 if metal else .67
    if glow:
        bs["Emission Color"].default_value = (*rgb,1)
        bs["Emission Strength"].default_value = glow
    return mat

for k, name in enumerate(["Hoarfrost","Sunbird","Nocturne"]):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    mats = [material("Felt",[(.016,.08,.145),(.19,.015,.014),(.065,.016,.134)][k]),
            material("Orichalcum",(.91,.48,.12),.68),
            material("Opal",[(.07,.82,1),(1,.31,.02),(.58,.26,1)][k],.12,2.2)]
    verts,faces,slots=[],[],[]
    def loft(rows,slot,n=64):
        start=len(verts)
        for j,row in enumerate(rows):
            for i in range(n):
                a=tau*i/n
                verts.append(row(a))
                if j:
                    b=start+j*n+i
                    c=start+j*n+(i+1)%n
                    faces.append((b-n,c-n,c,b))
                    slots.append(slot)
    def ring(r,h,x=0,y=0,w=0):
        def point(a):
            radius=r*(1+w*.07*cos((3+k)*a))
            return x+radius*sin(a),y-radius*cos(a),h+w*(.07*sin(3*a+.4)+.09*sin(a)+.055*cos(a*2))
        return point
    width=[.69,.59,.78][k]
    loft([ring(.29,.16),ring(width-.03,.13,w=.94),ring(width,.158,w=1),ring(.35,.24),ring(.315,.35),
          ring(.27,.49,.025),ring(.21,.66,.08,.05),ring(.146,.79,.16,.09),
          ring(.096,.88,.27,.13),ring(.057,.91,.39,.15),ring(.025,.88,.50,.16),ring(.001,.81,.58,.17)],0)
    for r,h,w in [(width,.16,1),(.34,.267,0),(.31,.368,0),(.30,.394,0)]:
        loft([ring(r+.013*cos(j*pi/4),h+.013*sin(j*pi/4),w=w) for j in range(9)],1)
    for i in range(16):
        a=i*tau/16
        size=.068 if i%4==0 else .034
        def jewel(z,r):
            return lambda t: ((.338+r*cos(t))*sin(a)+r*sin(t)*cos(a),-(.338+r*cos(t))*cos(a)+r*sin(t)*sin(a),.32+z)
        loft([jewel(-size,.001),jewel(0,size*.62),jewel(size,.001)],2 if i%4==0 else 1,6)
    for i in range(8):
        def thread(j):
            a=tau*i/8+j*.032
            r=.345+j*(width-.369)/19
            x,y,z=ring(r,.246-j*.0043,w=j/19)(a)
            return lambda t:(x+.006*cos(a)*cos(t),y+.006*sin(a)*cos(t),z+.006*sin(t))
        loft([thread(j) for j in range(20)],1,5)
    mesh=bpy.data.meshes.new(name)
    mesh.from_pydata(verts,[],faces)
    for mat in mats: mesh.materials.append(mat)
    for p,slot in zip(mesh.polygons,slots):
        p.material_index=slot
        p.use_smooth=slot!=2
    obj=bpy.data.objects.new(name,mesh)
    bpy.context.collection.objects.link(obj)
    bpy.ops.export_scene.gltf(filepath=str(Path.cwd()/f"assets/cowl{k}.glb"),export_format="GLB",export_yup=True)
