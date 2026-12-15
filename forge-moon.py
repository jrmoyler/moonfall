"""blender -b -t 4 -P forge-moon.py • Crown seal and native launcher master."""
import bpy as b, math as m, os
b.ops.wm.read_factory_settings(use_empty=True)
scene=b.context.scene
def material(name,col,metal,glow=0):
    mat=b.data.materials.new(name)
    mat.use_nodes=True
    bs=mat.node_tree.nodes.get('Principled BSDF')
    bs.inputs['Base Color'].default_value=(*col,1)
    bs.inputs['Metallic'].default_value=metal
    bs.inputs['Roughness'].default_value=.31
    bs.inputs['Emission Color'].default_value=(*col,1)
    bs.inputs['Emission Strength'].default_value=glow
    return mat
gold=material('Sun gold',(1,.49,.077),.72,.34)
ice=material('Starlight',(.22,.87,1),.3,1.45)
night=material('Lapis',(.009,.035,.096),.45)
def finish(obj,mat,w):
    obj.data.materials.append(mat)
    bevel=obj.modifiers.new('Cut edge','BEVEL')
    bevel.width=w
    bevel.segments=2
def disc(r,z,d,n,mat):
    b.ops.mesh.primitive_cylinder_add(vertices=n,radius=r,depth=d,location=(0,0,z))
    finish(b.context.object,mat,.016)
disc(1,0,.08,48,gold)
disc(.964,.045,.07,48,night)
disc(.865,.082,.025,48,gold)
disc(.843,.095,.025,48,night)
def stone(points,z,h,mat):
    mesh=b.data.meshes.new('Inlay')
    count=len(points)
    verts=[(x,y,z) for x,y in points]+[(sum(x for x,y in points)/count,sum(y for x,y in points)/count,z+h)]
    mesh.from_pydata(verts,[],[(i,(i+1)%count,count) for i in range(count)])
    ob=b.data.objects.new('Inlay',mesh)
    scene.collection.objects.link(ob)
    mesh.materials.append(mat)
def polar(r,a): return (r*m.cos(a),r*m.sin(a))
for i in range(32):
    a=i*m.pi/16
    stone([polar(.913,a-.032),polar(.872,a),polar(.913,a+.032),polar(.949,a)],.083,.04,ice if i%4==0 else gold)
# The two arcs meet at the cusps. A raised central ridge catches the key light.
verts=[]
for i in range(49):
    u=i/48
    x,y=polar(.748,.95+u*(2*m.pi-1.9))
    X,Y=polar(.748*m.sin(.95),m.pi*(.5+u))
    X+=.748*m.cos(.95)
    verts.extend([(x,y,.12),((x+X)*.5,(y+Y)*.5,.12+.19*m.sin(u*m.pi)),(X,Y,.12)])
mesh=b.data.meshes.new('Luna')
mesh.from_pydata(verts,[],[(i,i+3,i+4,i+1) for i in range(144) if i%3!=2])
ob=b.data.objects.new('Crescent',mesh)
scene.collection.objects.link(ob)
mesh.materials.append(gold)
def star(x,y,r,mat):
    stone([(x+u,y+v*1.28) for u,v in [polar(r*(1 if i%2==0 else .28),i*m.pi/4) for i in range(8)]],.132,r*.36,mat)
star(.255,0,.365,ice)
star(.6,.28,.077,gold)
star(.55,-.34,.05,ice)
b.ops.export_scene.gltf(filepath=os.path.abspath('assets/luna.glb'),export_apply=True)
b.ops.object.camera_add(location=(0,0,4))
scene.camera=b.context.object
scene.camera.data.type='ORTHO'
scene.camera.data.ortho_scale=2.42
for x,y,power in [(-2,3,460),(2,-1,130)]:
    b.ops.object.light_add(type='AREA',location=(x,y,3))
    light=b.context.object
    light.data.energy=power
    light.data.size=2
    light.rotation_euler=(-light.location).to_track_quat('-Z','Y').to_euler()
scene.render.engine='CYCLES'
scene.cycles.samples=5
scene.cycles.use_denoising=False
scene.render.film_transparent=True
scene.render.resolution_x=scene.render.resolution_y=1024
scene.render.filepath=os.path.abspath('mobile/luna.png')
b.ops.render.render(write_still=True)
