"""Run blender -b -t 4 --python forge.py from the project root."""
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

from mathutils import Vector
from math import atan2, exp, hypot

# Blender +Z is vertical, -Y faces the mage's gaze after glTF conversion.
# Stitch entire pieces as rings. Shared vertices give the felt a soft
# silhouette. The gems retain flat facets. All dimensions are in metres.
def loft(rows, slot=0, n=40):
    start = len(verts)
    for j, row in enumerate(rows):
        for i in range(n):
            verts.append(row(tau*i/n))
            if j:
                b = start+j*n+i
                c = start+j*n+(i+1)%n
                faces.append((b-n,c-n,c,b))
                slots.append(slot)

def ring(r,z,x=0,y=0,pleats=0):
    def point(a):
        q = r*(1+pleats*cos(8*a+.6*z))
        return x+q*sin(a), y-q*cos(a), z
    return point

def sweep(points, radii, slot=1, n=6):
    # Parallel-transport the cross section through steep hooked tips.
    pts = list(map(Vector,points))
    rows = []
    side = Vector((0,-1,0))
    for i,(p,w) in enumerate(zip(pts,radii)):
        tangent = (pts[min(i+1,len(pts)-1)] - pts[max(i-1,0)]).normalized()
        if abs(side.dot(tangent))>.999:
            side = Vector((1,0,0))
        up = tangent.cross(side).normalized()
        side = up.cross(tangent).normalized()
        rows.append(lambda a,p=p,s=side*w,u=up*w: p+s*cos(a)+u*sin(a))
    loft(rows,slot,n)

def jewel(a,r,z,size,slot=2):
    x,y=r*sin(a), -r*cos(a)
    loft([ring(size*j,z+size*h,x,y) for j,h in
          [(.01,-1.44),(.67,-.16),(.67,.17),(.01,1.44)]],slot,6)

def brim(t, dz):
    def point(a):
        if k==0:
            outer=.72+.05*cos(6*a)+.035*sin(3*a)
            curl=.095*sin(2*a+.5)+.049*cos(6*a)
        elif k==1:
            outer=.55+.11*cos(3*a)
            curl=.11-.137*cos(3*a)+.042*cos(a)
        else:
            outer=.72-.113*cos(2*a)
            curl=.106*sin(a-.27)-.079*cos(2*a)
        r=.315+(outer-.315)*t
        return r*sin(a), -r*cos(a), .25-.087*t+curl*t*t+dz
    return point

for k,name in enumerate(['Rimeglass','Vermilion Phoenix','Gloaming Tide']):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    mats = [
        material('Plissé velvet',[(.018,.104,.19),(.26,.018,.009),(.083,.017,.17)][k]),
        material('Filigree',[(.57,.79,.98),(.98,.45,.065),(.98,.68,.31)][k],.64),
        material('Cut spinel',[(.025,.78,1),(1,.155,.012),(.49,.08,1)][k],.09,.61),
    ]
    verts,faces,slots=[],[],[]
    # Rounded welt with contrasting piping and a recessed second stitch.
    loft([brim(t,z) for t,z in [(0,-.056),(.68,-.048),(.994,-.031),
          (1,-.013),(.99,0),(.7,0),(.4,0),(0,0)]],0,72)
    loft([brim(t,z) for t,z in [(.942,-.041),(1.012,-.031),
          (1.02,-.006),(.989,.009),(.934,.009)]],1,72)
    loft([brim(.83,.009),brim(.804,.009)],1,72)
    # Crown profile arranged from the brow to the very tip.
    forms=[
        [(.318,.214,0,0),(.33,.28,0,0),(.306,.38,0,0),(.276,.51,-.02,.008),
         (.197,.69,-.027,.035),(.151,.82,.012,.064),(.104,.942,.14,.094),
         (.069,.99,.27,.13),(.042,.975,.397,.151),(.001,.90,.56,.164)],
        [(.32,.214,0,0),(.344,.3,0,0),(.33,.425,0,.015),(.251,.56,0,.061),
         (.234,.623,0,.07),(.181,.68,0,.085),(.118,.766,0,.124),
         (.056,.928,0,.213),(.001,1.15,0,.39)],
        [(.343,.205,0,0),(.35,.30,0,0),(.305,.403,0,.014),(.28,.5,0,.034),
         (.15,.648,0,.082),(.108,.735,0,.146),(.076,.803,-.028,.234),
         (.047,.807,-.108,.335),(.001,.739,-.255,.41)]
    ][k]
    loft([ring(r,z,x,y,.04 if i>=3 else 0) for i,(r,z,x,y) in enumerate(forms)],0,48)
    for z,r,h in [(.257,.355,.027),(.364,.334,.017),(.4,.325,.008)]:
        loft([ring(r+.011*cos(a*pi/3),z+h*sin(a*pi/3)) for a in range(7)],1,48)
    # Eight raised scallops dotted with alternating cabochons.
    for i in range(8):
        a=i*tau/8
        jewel(a,.35,.31,.078 if i%4==0 else .034,2 if i%2==0 else 1)
        pts=[]
        for j in range(9):
            u=j/8
            b=a+u*tau/8
            pts.append((.349*sin(b),-.349*cos(b),.353-.062*sin(pi*u)))
        sweep(pts,[.007]*9,1,4)
    if k==0:
        # Bind the bend with a double row of silver cord.
        for i in range(2):
            loft([ring(.185+.009*cos(j*pi/3)-i*.015,
                       .741+.008*sin(j*pi/3)+i*.046,
                       -.013+i*.016,.047+i*.013,.043) for j in range(7)],1)
        # Six crystalline ribs, each with a pair of inset ice needles.
        for i in range(6):
            a=i*tau/6
            for sign in (-1,1):
                pts=[Vector(brim(t,.016)(a+sign*.114*sin(t*pi))) for t in (.06,.2,.42,.64,.8)]
                sweep(pts,[.003,.009,.012,.008,.002],1,4)
            jewel(a,.542,brim(.5,0)(a)[2],.054)
        for sign in (-1,1):
            for i in range(3):
                p=Vector((sign*(.23+i*.022),.14-i*.08,.331))
                v=Vector((sign*(.18+.058*i),.21-i*.05,.486-.117*i))
                sweep([p,p+.32*v,p+.48*v,p+v],[.017,.072,.056,.001],1,5)
                sweep([p+.34*v,p+.55*v,p+1.04*v],[.04,.053,.001],2,5)
        sweep([(.49,.154,.929),(.55,.164,.896),(.555,.166,.768)],[.014,.042,.001],2,6)
    elif k==1:
        # Flame-shaped gold vanes sweep backwards in a staggered fan.
        for sign in (-1,1):
            for i in range(4):
                t=i/3
                p=Vector((sign*(.189+.10*t),-.246+.28*t,.29))
                v=Vector((sign*(.24+.19*t),.39+.15*t,.69-.43*t))
                def flame(u):
                    return p+v*u+Vector((sign*.05*sin(6*u),-.08*sin(pi*u),-.045*sin(5*u)))
                sweep([flame(j/8) for j in range(9)],[.028,.055,.069,.063,.055,.047,.039,.022,.001],1,7)
                sweep([flame(j/8)+Vector((0,-.037,.023)) for j in range(2,9)],
                      [.014,.035,.029,.027,.018,.009,.001],2,5)
        for i in range(8):
            a=i*tau/8
            sweep([ring(r*1.04,z,x,y)(a+.24*j) for j,(r,z,x,y) in enumerate(forms[2:])],
                  [.008,.017,.018,.015,.012,.01,.001],1,4)
    else:
        for i in range(8):
            a=i*tau/8
            sweep([ring(r*1.04,z,x,y)(a+.28*j) for j,(r,z,x,y) in enumerate(forms[2:])],
                  [.008,.015,.014,.013,.008,.005,.001],1,4)
        # Twin crescents recurve toward a floating keystone.
        for sign in (-1,1):
            pts=[]
            for j in range(19):
                a=j/18*2.08
                pts.append((sign*(.286+.35*sin(a)),.106+.128*sin(a),.33+.456*(1-cos(a))))
            sweep(pts,[.104*(1-(j/18)**1.7)+.001 for j in range(19)],1,10)
            sweep([(x,y-.071*(1-(j/18)**1.7),z+.036) for j,(x,y,z) in enumerate(pts)],
                  [.037*(1-j/18)+.001 for j in range(19)],2,6)
            for i in range(3):
                x,y,z=brim(.94,0)(sign*(1.44+.28*i))
                sweep([(x,y,z),(x,y,z-.14),(x,y,z-.23)],[.009,.009,.001],1,4)
                sweep([(x,y,z-.17),(x,y,z-.224),(x,y,z-.34)],[.002,.037,.001],2,5)
        jewel(pi,.17,.979,.112)
        for i in range(12):
            a=tau*i/12
            sweep([brim(t,.016)(a+t*.43) for t in (.05,.26,.47,.64,.81)],[.003,.011,.015,.009,.001],1,4)
    mesh=bpy.data.meshes.new(name)
    mesh.from_pydata(verts,[],faces)
    for mat in mats: mesh.materials.append(mat)
    for p,slot in zip(mesh.polygons,slots):
        p.material_index=slot
        p.use_smooth=slot!=2
    # Bake contact darkening, shaded pleat recesses and the nap at
    # the rolled brim into the color attribute, shared by all three slots.
    colors = mesh.color_attributes.new(name="Nap",type='BYTE_COLOR',domain='POINT')
    for i,vertex in enumerate(mesh.vertices):
        x,y,z = vertex.co
        radius = hypot(x,y)
        azimuth = atan2(x,-y)
        shade = 1.-.48*exp(-((radius-.332)/.12)**2-((z-.307)/.17)**2)
        if z>.39:
            shade *= .77+.22*cos(8*azimuth+.6*z)
        if radius>.38 and z<.32:
            shade *= .72+.18*cos(12*azimuth+6*radius)
        colors.data[i].color = (shade,shade,shade,1.)
    obj=bpy.data.objects.new(name,mesh)
    bpy.context.collection.objects.link(obj)
    bpy.ops.export_scene.gltf(filepath=str(Path.cwd()/f"assets/cowl{k}.glb"),export_format="GLB",export_yup=True,export_vertex_color="ACTIVE",export_all_vertex_colors=False)
