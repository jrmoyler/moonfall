"""blender -b -t 4 --python forge-armor.py. Author in spine-local metres."""
import bpy, bmesh
from math import cos, sin, pi, tau
from pathlib import Path

bpy.ops.wm.read_factory_settings(use_empty=True)

def surface(name, rgb, metal, roughness, light=0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bs = mat.node_tree.nodes.get("Principled BSDF").inputs
    bs["Base Color"].default_value = (*rgb,1)
    bs["Metallic"].default_value = metal
    bs["Roughness"].default_value = roughness
    if light:
        bs["Emission Color"].default_value = (*rgb,1)
        bs["Emission Strength"].default_value = light
    return mat

def stack(rows, slot, sides=24, facet=False):
    start=len(vertices)
    for j,row in enumerate(rows):
        for i in range(sides):
            x,y,z=row(i*tau/sides)
            vertices.append((x,-z,y))
            if j:
                a=start+j*sides+i
                b=start+j*sides+(i+1)%sides
                faces.append((a-sides,b-sides,b,a))
                slots.append((slot,not facet))

def oval(x,y,z,w,h,dip=0):
    return lambda a:(x+w*sin(a),y-dip*max(0,cos(a))**5,z+h*cos(a))

def ball(x,y,z,w,h,d,slot):
    stack([oval(x,y-h,z,.0001,.0001),oval(x,y-h*.25,z,w,d),
        oval(x,y+h*.3,z,w*.85,d*.85),oval(x,y+h,z,.0001,.0001)],slot,8,True)

def plumage(side,x,y,z,h,rake,bend,w,slot):
    def section(t,r):
        return lambda a:(side*(x+rake*t+w*r*cos(a)),y+h*t,z+bend*t*t+w*r*.6*sin(a))
    stack([section(0,.42),section(.29,1),section(.68,.71),section(1,.001)],slot,5,True)

for school in range(3):
    vertices,faces,slots=[],[],[]
    steel=[(.025,.10,.18),(.18,.024,.018),(.07,.028,.17)][school]
    trim=[(.65,.83,.9),(.93,.45,.12),(.85,.59,.24)][school]
    gem=[(.04,.68,1.),(1.,.18,.018),(.57,.18,1.)][school]
    mats=[surface("Tempered enamel",steel,.52,.32),surface("Inlaid metal",trim,.74,.26),
          surface("Obsidian",(.014,.021,.045),.38,.54),surface("Fireglass",gem,.19,.21,.7)]
    # Dark foundation and overlapping chevron lames form the cuirass.
    stack([oval(0,-.177,0,.169,.158),oval(0,.072,0,.21,.178),oval(0,.124,0,.12,.119)],2)
    for j in range(4):
        y=-.155+.061*j
        w=.173+.012*j
        z=.171+.009*j
        stack([oval(0,y,0,w,z,.029),oval(0,y+.01,0,w+.002,z+.003,.029),
               oval(0,y+.085,0,w-.012,z-.013,.016)],0)
        stack([oval(0,y-.003,0,w-.009,z-.008,.029),oval(0,y,0,w+.003,z+.004,.029),
               oval(0,y+.008,0,w+.005,z+.006,.029),oval(0,y+.01,0,w+.001,z,.029)],1)
    # Raised throat with polished rim and beveled sunstone.
    stack([oval(0,.065,0,.222,.2,.078),oval(0,.093,0,.2,.17,.055),
           oval(0,.134,0,.126,.131,.042),oval(0,.165,0,.14,.133,.04)],2)
    stack([oval(0,.159,0,.141,.134,.04),oval(0,.169,0,.145,.136,.04),
           oval(0,.168,0,.119,.117,.04)],1)
    for face in [1,-1]:
        ball(0,.028,.205*face,.063,.084,.031,1)
        ball(0,.028,.222*face,.041,.061,.026,3)
    for side in [-1,1]:
        # Floating pauldron lames with scalloped geometry and metal bands.
        for j in range(3):
            x=side*(.251-j*.018)
            h=-.035+.066*j
            w=.137+j*.006
            d=.146+j*.006
            def edge(offset, radius):
                return lambda a:(x+w*radius*sin(a),h+offset+.02*side*sin(a)-.013*cos((3+school)*a),d*radius*cos(a))
            stack([edge(-.006,.94),edge(0,1.02),edge(.013,1.02),edge(.016,1)],1,32)
            stack([edge(.013,1),edge(.045,.95),edge(.073,.76),edge(.094,.46),edge(.103,.001)],0,32)
            for k in [-1,1]:
                ball(x+side*.045,h+.034,k*d*.926,.017,.019,.014,1)
        # Side boss and inset.
        ball(side*.371,.073,0,.03,.072,.054,1)
        ball(side*.39,.073,0,.022,.048,.032,3)
        # Frost has straight facets, fire curved feathers, storm swept fins.
        count=[3,5,2][school]
        for j in range(count):
            u=j/(count-1)
            x=.234+.073*u
            z=.08-.16*u
            height=[.121+.065*u,.09+.13*u,.098+.099*u][school]
            rake=[.087+.052*u,.137-.035*u,.17+.036*u][school]
            sweep=[-.066,-.126,-.238][school]
            plumage(side,x,.131,z,height,rake,sweep,.041,1)
            plumage(side,x+.008,.136,z+.006,height*.91,rake*.97,sweep*.92,.033,3 if school==0 else 0)
        for j in range(4):
            ball(side*(.059+j*.033),.014+j*.014,.198-j*.018,.011,.011,.012,1)
    mesh=bpy.data.meshes.new("Order"+str(school))
    mesh.from_pydata(vertices,[],faces)
    for mat in mats: mesh.materials.append(mat)
    for p,(slot,smooth) in zip(mesh.polygons,slots):
        p.material_index=slot
        p.use_smooth=smooth
    bm=bmesh.new()
    bm.from_mesh(mesh)
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:])
    bm.to_mesh(mesh)
    bm.free()
    obj=bpy.data.objects.new(mesh.name,mesh)
    bpy.context.collection.objects.link(obj)

bpy.ops.export_scene.gltf(filepath=str(Path.cwd()/"assets/raiment.glb"),export_format="GLB",export_yup=True)
