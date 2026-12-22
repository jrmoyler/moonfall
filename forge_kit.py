"""Shared modelling kit for forge.py and forge-armor.py (Blender 5.3.1).
Every helper writes positions, trim-sheet UVs and a linear dye colour, so a
finished piece is one mesh with one material: the baked Moonloom sheet."""
import bpy, bmesh, json
from math import cos, sin, pi, tau, floor
from pathlib import Path
from mathutils import Vector

SHEET = json.loads((Path.cwd() / "sheet.json").read_text())


def srgb(code):
    rgb = [int(code[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4 for c in rgb)


class Piece:
    def __init__(self, metre=1.):
        """metre: authored units to character metres, for texel density."""
        self.metre = metre
        self.v, self.f, self.uv, self.col, self.sharp = [], [], [], [], []

    def grid(self, rows, strip, dye, closed=True, along="ring", flat=False, fit=False, shade=None, twist=0, flip=False):
        """Stitch rows of points. along='ring' runs the sheet around each row;
        along='sweep' runs it from the first row to the last."""
        a, b = SHEET["strips"][strip]
        size = SHEET["size"]
        rows = [[Vector(p) for p in r] for r in rows]
        if closed:
            rows = [r + [r[0]] for r in rows]
        n, m = len(rows), len(rows[0])
        tall = (b - a - 4) / size * SHEET["metres"]
        # Mean arc lengths keep the seam and texel density stable.
        ring = [0.] * m
        for i in range(1, m):
            ring[i] = ring[i - 1] + sum((r[i] - r[i - 1]).length for r in rows) / n * self.metre
        length = [0.] * n
        for j in range(1, n):
            length[j] = length[j - 1] + sum((rows[j][i] - rows[j - 1][i]).length for i in range(m)) / m * self.metre
        U, V = (ring, length) if along == "ring" else (length, ring)
        turns = U[-1] / SHEET["metres"]
        # A narrow trim shrinks the whole strip, so its length shrinks to match.
        if fit or along == "sweep" and closed:
            turns *= min(4, max(1, tall / max(V[-1] * (.5 if along == "sweep" else 1), 1e-6)))
        if closed and along == "ring":
            turns = max(1, round(turns)) if turns > .5 else turns
        span = max(V[-1], 1e-6)
        cover = 1 if fit or along == "sweep" and closed or span > tall else span / tall
        base = len(self.v)
        for j, r in enumerate(rows):
            for i, p in enumerate(r):
                u = (U[i] if along == "ring" else U[j]) / max(U[-1], 1e-6) * turns + twist
                w = (V[j] if along == "ring" else V[i]) / span
                if along == "sweep" and closed:
                    w = 1 - abs(2 * w - 1)
                w = (1 - cover) / 2 + w * cover
                self.v.append(p)
                self.uv.append((u, 1 - (a + 2 + (b - a - 4) * w) / size))
                k = shade(j / max(n - 1, 1), i / max(m - 1, 1)) if shade else 1
                self.col.append(tuple(min(1, c * k) for c in dye))
        for j in range(1, n):
            for i in range(1, m):
                q = base + j * m + i
                face = (q - m - 1, q - m, q, q - 1)
                self.f.append(face[::-1] if flip else face)
                self.sharp.append(flat)

    def sweep(self, points, radii, strip, dye, n=6, squash=1., flat=False, up=(0, -1, 0), shade=None):
        """Parallel-transported tube or, with squash, a ridged blade."""
        n += n % 2  # the strip folds over at the halfway edge
        pts = [Vector(p) for p in points]
        rows, side = [], Vector(up)
        for i, (p, w) in enumerate(zip(pts, radii)):
            t = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized()
            if abs(side.dot(t)) > .999:
                side = Vector((1, 0, 0))
            other = t.cross(side).normalized()
            side = other.cross(t).normalized()
            rows.append([p + side * w * cos(tau * k / n) + other * w * squash * sin(tau * k / n) for k in range(n)])
        self.grid(rows, strip, dye, along="sweep", flat=flat, shade=shade)

    def gem(self, centre, normal, w, h, d, strip, metal, sides=6, spin=0.):
        """Bevelled bezel with a table-cut stone, facing `normal`."""
        c, z = Vector(centre), Vector(normal).normalized()
        y = Vector((0, 0, 1))
        y = (y - z * y.dot(z)).normalized() if abs(z.z) < .95 else Vector((0, 1, 0))
        x = y.cross(z).normalized()

        def ring(s, depth, count=sides):
            return [c + x * (w * s * sin(tau * k / count + spin)) + y * (h * s * cos(tau * k / count + spin)) + z * depth
                    for k in range(count)]
        self.grid([ring(1.3, -d * .4), ring(1.32, d * .15), ring(1.18, d * .42), ring(1.02, d * .3)], "hammer", metal, flat=True)
        self.grid([ring(1.03, d * .22), ring(.98, d * .5), ring(.6, d), ring(.001, d)], strip, (1, 1, 1), flat=True)

    def object(self, name):
        mesh = bpy.data.meshes.new(name)
        mesh.from_pydata([tuple(p) for p in self.v], [], self.f)
        layer = mesh.uv_layers.new(name="UVMap")
        for loop in mesh.loops:
            layer.data[loop.index].uv = self.uv[loop.vertex_index]
        color = mesh.color_attributes.new(name="Dye", type="FLOAT_COLOR", domain="POINT")
        for i, c in enumerate(self.col):
            color.data[i].color = (*c, 1)
        mat = bpy.data.materials.get("Moonloom") or bpy.data.materials.new("Moonloom")
        mesh.materials.append(mat)
        for p, flat in zip(mesh.polygons, self.sharp):
            p.use_smooth = not flat
        # Smooth across the UV seam while keeping it split in the UV layer.
        bm = bmesh.new()
        bm.from_mesh(mesh)
        bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=2e-5)
        bmesh.ops.dissolve_degenerate(bm, edges=bm.edges[:], dist=2e-5)
        bmesh.ops.triangulate(bm, faces=bm.faces[:])
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
        bm.to_mesh(mesh)
        bm.free()
        obj = bpy.data.objects.new(name, mesh)
        bpy.context.scene.collection.objects.link(obj)
        print(name, len(mesh.polygons), "triangles")
        return obj


def smooth_path(points, steps):
    """Catmull-Rom through tuples of any width."""
    out = []
    for i in range(steps + 1):
        t = i / steps * (len(points) - 1)
        k = min(int(t), len(points) - 2)
        t -= k
        p = [points[max(0, min(len(points) - 1, k + d))] for d in (-1, 0, 1, 2)]
        out.append(tuple(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t**3)
                         for a, b, c, d in zip(*p)))
    return out


def export(path):
    bpy.ops.export_scene.gltf(filepath=str(path), export_format="GLB", export_yup=True,
                              export_vertex_color="ACTIVE", export_all_vertex_colors=False)
