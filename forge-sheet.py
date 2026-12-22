"""nice blender -b -t 2 --python forge-sheet.py
Author the shared Moonloom trim sheet. A one-million-vertex relief is built
from the height function, then Cycles bakes its tangent normals and occlusion
onto a flat card. Colour, roughness, metal and glow come from the same masks.
Everything tiles in U. Strip rows are listed in sheet.json (512 texels/metre).
Output: frames/forge/{base,normal,orm,glow}.png, consumed by dress.mjs."""
import bpy, json
import numpy as np
from pathlib import Path

root = Path.cwd()
layout = json.loads((root / "sheet.json").read_text())
N = layout["size"]
out = root / "frames/forge"
out.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(72)
Y, X = np.mgrid[0:N, 0:N].astype(np.float32)
Y += .5
X += .5
tau = 2 * np.pi
height = np.zeros((N, N), np.float32)  # texels of relief
shade = np.full((N, N, 3), .8, np.float32)  # linear reflectance
rough = np.full((N, N), .8, np.float32)
metal = np.zeros((N, N), np.float32)
glow = np.zeros((N, N, 3), np.float32)


def smooth(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def noise(px, py, octaves=3):
    """Periodic value noise built in the frequency domain of a wrapped lattice."""
    total = np.zeros((N, N), np.float32)
    amp = 1.
    for o in range(octaves):
        nx, ny = px * 2**o, py * 2**o
        g = rng.random((ny, nx)).astype(np.float32)
        u, v = X / N * nx, Y / N * ny
        i, j = u.astype(int), v.astype(int)
        fu, fv = smooth(0, 1, u - i), smooth(0, 1, v - j)
        a = g[j % ny, i % nx] * (1 - fu) + g[j % ny, (i + 1) % nx] * fu
        b = g[(j + 1) % ny, i % nx] * (1 - fu) + g[(j + 1) % ny, (i + 1) % nx] * fu
        total += amp * (a * (1 - fv) + b * fv - .5)
        amp *= .5
    return total


def strip(name):
    a, b = layout["strips"][name]
    return slice(a, b), X[a:b], Y[a:b] - a, b - a


def line(d, w):
    return 1 - smooth(w - .8, w + .8, np.abs(d))


grain = noise(128, 128, 2)
broad = noise(8, 8, 3)

# Moon-and-thorn damask. Satin figure stands proud of a twill ground.
s, x, y, h = strip("brocade")
figure = np.zeros_like(x)
for row in range(-1, 6):
    for shift in (0, 1):
        # Separate crescents and stars: no lattice to shear on a tapered cut.
        dx = (x + 32 * shift) % 64 - 32
        dy = y - (row * 64 + 32 * shift + 16)
        moon = line(np.maximum(0, np.hypot(dx, dy) - 12), 1) * smooth(9.4, 10.6, np.hypot(dx - 5.2, dy + 2.4))
        figure = np.maximum(figure, moon)
        ex = (x + 32 * shift + 32) % 64 - 32
        star = smooth(0, .35, 2.6 - np.sqrt(np.abs(ex)) - np.sqrt(np.abs(dy)))
        figure = np.maximum(figure, star)
figure = np.clip(sum(np.roll(np.roll(figure, i, 0), j, 1) for i in (-1, 0, 1) for j in (-1, 0, 1)) / 9, 0, 1)
twill = .5 + .5 * np.sin((x + y) * tau / 4)
satin = .5 + .5 * np.sin(y * tau / 4)
height[s] = 1.2 * figure + .45 * (twill * (1 - figure) + satin * figure) + 1.4 * broad[s]
tone = .60 + .06 * twill + .30 * figure + .07 * grain[s] + .08 * broad[s]
shade[s] = tone[..., None]
rough[s] = .88 - .36 * figure + .06 * grain[s]

# Heavy robe wool: diagonal twill with soft rumples.
s, x, y, h = strip("twill")
rib = .5 + .5 * np.sin((x + 2 * y) * tau / 8)
fold = noise(10, 14, 3)[s]
height[s] = .75 * rib + 3.4 * broad[s] + 3.2 * fold
shade[s] = (.76 + .07 * rib + .10 * broad[s] + .07 * fold + .06 * grain[s])[..., None]
rough[s] = .91 - .05 * rib + .05 * grain[s]

# Chased plate: raised borders, engraved scrollwork, a beaded lower edge.
s, x, y, h = strip("plate")
edge = np.minimum(y, h - y)
border = smooth(9, 11, edge) * (1 - smooth(16, 18, edge))
groove = np.zeros_like(x)
for flip in (0, 1):
    cx = (x + 64 * flip) % 128 - 64
    cy = y - h / 2 - (14 if flip else -14)
    cx = cx if flip else -cx
    r = np.hypot(cx, cy)
    a = np.arctan2(cy, cx)
    spiral = (r - 5.2 * ((a + np.pi) / tau) * 2.2 - 6) % 11.4
    groove = np.maximum(groove, line(spiral - 5.7, 1.25) * (r < 33))
wave = y - h / 2 - 30 * np.sin(x * tau / 128)
groove = np.maximum(groove, line(wave, 1.5))
groove *= smooth(20, 24, edge)
bead = np.hypot(x % 16 - 8, edge - 5)
height[s] = 2.6 * border - 2.1 * groove + 2.4 * np.sqrt(np.clip(1 - (bead / 4.4) ** 2, 0, 1)) + .5 * broad[s]
shade[s] = (.93 - .14 * groove + .03 * grain[s])[..., None]
rough[s] = .30 + .28 * groove + .10 * grain[s] + .10 * broad[s]
metal[s] = 1

# Fired enamel over metal: a glossy dielectric with pooled colour.
s, x, y, h = strip("enamel")
edge = np.minimum(y, h - y)
pool = broad[s] + .4 * noise(48, 48, 2)[s]
height[s] = 1.3 * smooth(0, 9, edge) + .9 * pool
shade[s] = (.82 + .13 * pool - .10 * line(edge - 6, 2) + .04 * grain[s])[..., None]
rough[s] = .27 + .16 * np.clip(pool + .3, 0, 1) + .18 * line(edge - 6, 2)

# Planished metal: irregular shallow hammer marks.
s, x, y, h = strip("hammer")
pts = np.stack([rng.random(420) * N, rng.random(420) * (h + 24) - 12], 1)
near = np.full(x.shape, 1e9, np.float32)
second = near.copy()
for px, py in pts:
    dx = np.abs(x - px)
    d = np.hypot(np.minimum(dx, N - dx), y - py)
    second = np.where(d < near, near, np.minimum(second, d))
    near = np.minimum(near, d)
height[s] = 1.5 * np.clip(near / 15, 0, 1) ** 2 + .6 * broad[s]
shade[s] = (.92 + .04 * grain[s])[..., None]
rough[s] = .33 + .12 * np.clip(near / 15, 0, 1) + .12 * grain[s]
metal[s] = 1

# Twisted cord between rolled edges.
s, x, y, h = strip("rope")
v = (y - h / 2) / (h / 2)
cord = np.abs(np.cos(x * tau / 48 + 1.9 * v)) ** .55 * np.sqrt(np.clip(1 - (v / .62) ** 2, 0, 1))
rail = np.exp(-(((np.abs(v) - .82) / .1) ** 2))
height[s] = 5.2 * cord + 3.6 * rail
shade[s] = (.86 + .08 * np.maximum(cord, rail))[..., None]
rough[s] = .46 - .16 * np.maximum(cord, rail)
metal[s] = 1

# Saddle leather with a stitched seam along both edges.
s, x, y, h = strip("leather")
edge = np.minimum(y, h - y)
pebble = np.abs(noise(96, 96, 2)[s])
stitch = ((x % 16) < 10) * line(edge - 9, 1.5)
height[s] = 1.1 * np.clip(pebble / .25, 0, 1) - 1.6 * line(edge - 9, 3) + 2.4 * stitch + 1.2 * broad[s]
shade[s] = (.74 + .09 * broad[s] - .12 * line(edge - 9, 3) + .18 * stitch)[..., None]
rough[s] = .66 - .10 * np.clip(pebble / .25, 0, 1) + .08 * grain[s]

# Cut gems. Colour carries the school, so all actors can share one material.
for name, rgb in dict(frost=(.16, .74, .92), ember=(.95, .31, .06), storm=(.52, .27, .95)).items():
    s, x, y, h = strip(name)
    lit = .72 + .22 * np.cos(x * tau / 64) + .5 * broad[s] + .25 * grain[s]
    height[s] = .8 * broad[s]
    shade[s] = np.clip(np.array(rgb)[None, None] * lit[..., None] + .02, 0, .86)
    glow[s] = np.array(rgb)[None, None] ** 1.5 * (lit[..., None] ** 2)
    rough[s] = .16

np.clip(rough, .08, 1, out=rough)

# --- Cycles bake ----------------------------------------------------------
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"
scene.cycles.samples = 24
scene.render.threads_mode = "FIXED"
scene.render.threads = 2
pad = 16
W, H = N + 2 * pad, N
wrapped = np.concatenate([height[:, -pad:], height, height[:, :pad]], 1)
gx, gy = np.meshgrid((np.arange(W) + .5 - pad) / N, 1 - (np.arange(H) + .5) / N)
verts = np.stack([gx, gy, wrapped / N], -1).reshape(-1, 3).astype(np.float32)
idx = np.arange(W * H).reshape(H, W)
quads = np.stack([idx[1:, :-1], idx[1:, 1:], idx[:-1, 1:], idx[:-1, :-1]], -1).reshape(-1, 4)
high = bpy.data.meshes.new("Relief")
high.vertices.add(len(verts))
high.vertices.foreach_set("co", verts.ravel())
high.loops.add(quads.size)
high.loops.foreach_set("vertex_index", quads.ravel().astype(np.int32))
high.polygons.add(len(quads))
high.polygons.foreach_set("loop_start", np.arange(0, quads.size, 4, dtype=np.int32))
high.polygons.foreach_set("use_smooth", np.ones(len(quads), bool))
high.update(calc_edges=True)
relief = bpy.data.objects.new("Relief", high)
scene.collection.objects.link(relief)
low = bpy.data.meshes.new("Card")
low.from_pydata([(0, 0, 0), (1, 0, 0), (1, 1, 0), (0, 1, 0)], [], [(0, 1, 2, 3)])
layer = low.uv_layers.new()
for i, uv in enumerate([(0, 0), (1, 0), (1, 1), (0, 1)]):
    layer.data[i].uv = uv
card = bpy.data.objects.new("Card", low)
scene.collection.objects.link(card)
mat = bpy.data.materials.new("Bake")
mat.use_nodes = True
low.materials.append(mat)
high.materials.append(bpy.data.materials.new("Clay"))
node = mat.node_tree.nodes.new("ShaderNodeTexImage")
mat.node_tree.nodes.active = node
relief.select_set(True)
card.select_set(True)
bpy.context.view_layer.objects.active = card


def bake(kind, **options):
    image = bpy.data.images.new(kind, N, N, float_buffer=True, is_data=True)
    node.image = image
    bpy.ops.object.bake(type=kind, use_selected_to_active=True, cage_extrusion=.03,
                        max_ray_distance=.08, margin=0, **options)
    px = np.empty(N * N * 4, np.float32)
    image.pixels.foreach_get(px)
    return px.reshape(N, N, 4)[::-1, :, :3]


scene.world = bpy.data.worlds.new("Sky")
scene.world.light_settings.distance = .02
normal = bake("NORMAL", normal_space="TANGENT")
occlusion = bake("AO")[..., 0]
occlusion = np.clip(occlusion / np.percentile(occlusion, 97), .25, 1)
# Cavity tint keeps reads at a distance, where the normal map mips away.
cavity = .82 + .18 * occlusion
shade *= np.where(metal > .5, 1, cavity)[..., None]


def save(name, data, srgb=False):
    data = np.clip(data, 0, 1)
    if srgb:
        data = np.where(data <= .0031308, data * 12.92, 1.055 * data ** (1 / 2.4) - .055)
    image = bpy.data.images.new(name, N, N, alpha=False)
    rgba = np.concatenate([data, np.ones((N, N, 1))], -1).astype(np.float32)[::-1]
    image.pixels.foreach_set(rgba.ravel())
    image.filepath_raw = str(out / (name + ".png"))
    image.file_format = "PNG"
    image.save()


save("base", shade, True)
save("normal", normal)
save("orm", np.stack([occlusion, rough, metal], -1))
save("glow", glow, True)
print("Moonloom sheet baked", normal.mean((0, 1)), occlusion.min(), occlusion.mean())
