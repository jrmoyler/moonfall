"""nice blender -b -t 2 --python forge.py, then node dress.mjs cowls
Three order hats in local units. +Z is up and -Y faces the mage's gaze."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path.cwd()))
from forge_kit import *
from math import exp, hypot, atan2

METRE = .55  # hat unit to character metres
out = Path.cwd() / "frames/forge"
out.mkdir(parents=True, exist_ok=True)


def ring(r, z, x=0, y=0, n=36, wobble=None):
    rows = []
    for i in range(n):
        a = tau * i / n
        q = r * (1 + (wobble(a) if wobble else 0))
        rows.append((x + q * sin(a), y - q * cos(a), z))
    return rows


def brim(k, t, dz, a):
    if k == 0:
        outer = .70 + .045 * cos(3 * a + .4) + .028 * sin(5 * a)
        curl = .085 * sin(2 * a + .5) + .034 * cos(5 * a + 1)
    elif k == 1:
        outer = .57 + .11 * cos(3 * a)
        curl = .10 - .125 * cos(3 * a) + .042 * cos(a)
    else:
        outer = .71 - .10 * cos(2 * a) + .02 * sin(5 * a)
        curl = .10 * sin(a - .27) - .075 * cos(2 * a) + .02 * sin(7 * a)
    # Soft radial flutes make the felt read as cloth, strongest mid-brim.
    flute = .013 * sin(pi * min(1, t)) * cos((9 + 2 * k) * a + 5 * t)
    r = .315 + (outer - .315) * t
    return (r * sin(a), -r * cos(a), .25 - .087 * t + curl * t * t + flute + dz)


FELT = [srgb("4f7c9e"), srgb("9c3a2c"), srgb("6a4a92")]
LINING = [srgb("7f9fb8"), srgb("7a3a30"), srgb("5a4a78")]
METAL = [srgb("e2ebf4"), srgb("f6cf98"), srgb("f0d49c")]
BAND = [srgb("5a6a80"), srgb("6b4636"), srgb("5b4a6b")]
STONE = ["frost", "ember", "storm"]
NAMES = ["Rimeglass", "Vermilion Phoenix", "Gloaming Tide"]

for k, name in enumerate(NAMES):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    hat = Piece(METRE)
    felt, metal, gem = FELT[k], METAL[k], STONE[k]
    n = 48
    angles = [tau * i / n for i in range(n)]
    edge = lambda t, dz: [brim(k, t, dz, a) for a in angles]
    # Underside lining, then the felt top with shading toward the crown.
    hat.grid([edge(t, z) for t, z in [(-.05, -.05), (.45, -.047), (.97, -.032)]], "twill", LINING[k],
             shade=lambda v, u: .55 + .3 * v)
    hat.grid([edge(t, z) for t, z in [(.97, -.032), (1, -.012), (.94, .002), (.66, 0), (.34, 0), (0, .004)]], "twill", felt,
             shade=lambda v, u: 1.05 - .5 * v)
    hat.grid([edge(t, z) for t, z in [(.965, -.038), (1.008, -.032), (1.02, -.014), (1.004, .006), (.962, .008)]], "rope", metal, fit=True)
    forms = [
        [(.318, .214, 0, 0), (.33, .28, 0, 0), (.306, .38, 0, 0), (.276, .51, -.02, .008), (.197, .69, -.027, .035),
         (.151, .82, .012, .064), (.104, .942, .14, .094), (.069, .99, .27, .13), (.042, .975, .397, .151), (.004, .90, .54, .164)],
        [(.32, .214, 0, 0), (.344, .3, 0, 0), (.33, .425, 0, .015), (.251, .56, 0, .061), (.234, .623, 0, .07),
         (.181, .68, 0, .085), (.118, .766, 0, .124), (.056, .928, 0, .213), (.004, 1.13, 0, .38)],
        [(.343, .205, 0, 0), (.35, .30, 0, 0), (.305, .403, 0, .014), (.28, .5, 0, .034), (.15, .648, 0, .082),
         (.108, .735, 0, .146), (.076, .803, -.028, .234), (.047, .807, -.108, .335), (.004, .739, -.25, .41)]][k]
    body = smooth_path(forms, 17)
    turns = [5, 6, 7][k]

    def slump(j):
        # Gathered wrinkles spiral up the crown and bunch at its bends.
        grow = min(1, max(0, (j - 3) / 4))
        return lambda a: grow * (.034 * cos(turns * a + .62 * j) + .03 * cos(2 * a - 1.3 * j) + .02 * sin(3 * a + 2.1 * j))
    hat.grid([ring(max(.004, r), z, x, y, 30, slump(j)) for j, (r, z, x, y) in enumerate(body)], "brocade", felt,
             shade=lambda v, u: .62 + .55 * min(1, v * 1.7))
    # Leather band, corded edges and a buckled centre stone.
    hat.grid([ring(r, z, n=30) for r, z in [(.332, .245), (.352, .262), (.349, .35), (.33, .372)]], "leather", BAND[k], fit=True)
    for z, r in [(.262, .35), (.362, .34)]:
        hat.grid([ring(r + .013 * cos(q * pi / 2 - pi / 2 + pi / 2), z + .013 * sin(q * pi / 2), n=30) for q in (-1.4, 0, 1.4)],
                 "rope", metal, fit=True)
    hat.gem((0, -.372, .315), (0, -1, .12), .058, .082, .045, gem, metal, 6)
    for i in range(1, 6):
        a = i * tau / 6
        hat.gem((.352 * sin(a), -.352 * cos(a), .312), (sin(a), -cos(a), .1), .02, .024, .02, gem, metal, 4)

    if k == 0:
        # Asymmetric rime: a tall cluster on one side, a low one opposite.
        for sign, count, scale in ((1, 5, 1.05), (-1, 3, .74)):
            for i in range(count):
                p = Vector((sign * (.25 + i * .018), .17 - i * .085, .32))
                v = Vector((sign * (.16 + .055 * i), .19 - i * .07, .50 - .075 * abs(i - 1))) * scale
                hat.sweep([p, p + .16 * v, p + .72 * v, p + v], [.034, .043, .03, .002], gem, (1, 1, 1), 5, .8, flat=True)
                hat.sweep([p - .05 * v, p + .1 * v, p + .26 * v], [.052, .057, .046], "hammer", metal, 5, .8, flat=True)
        x, y, z = .54, .164, .90
        hat.sweep([(x, y, z + .02), (x + .012, y, z - .02), (x + .012, y, z - .07)], [.022, .02, .012], "hammer", metal, 6)
        hat.sweep([(x + .012, y, z - .07), (x + .012, y, z - .12), (x + .012, y, z - .22)], [.012, .036, .002], gem, (1, 1, 1), 5, flat=True)
    elif k == 1:
        # Phoenix crest: ridged pinions, longest at the back of each wing.
        for sign in (-1, 1):
            for i in range(5):
                t = i / 4
                p = Vector((sign * (.25 + .07 * sin(pi * t)), -.20 + .34 * t, .30))
                v = Vector((sign * (.22 + .16 * t), .34 + .16 * t, .66 - .40 * t)) * (1.04 - .1 * (sign > 0) * (1 - t))
                flame = lambda u: p + v * u + Vector((sign * .05 * sin(5 * u), -.07 * sin(pi * u), -.05 * sin(4.4 * u)))
                hat.sweep([flame(j / 7) for j in range(8)], [.022, .052, .066, .064, .055, .042, .024, .002],
                          "hammer", srgb("f2b98a") if i % 2 else metal, 6, .3, up=(0, 1, 0))
                hat.sweep([flame(j / 7) + Vector((0, -.012, .012)) for j in range(1, 6)], [.006, .012, .013, .010, .003],
                          gem, (1, 1, 1), 4, .7, up=(0, 1, 0))
    else:
        # Crescent horns with a chased inner channel, unequal like a waning moon.
        for sign, grow in ((-1, 1.08), (1, .92)):
            pts, w = [], []
            for j in range(13):
                a = j / 12 * 2.08
                pts.append((sign * (.29 + .34 * grow * sin(a)), .10 + .12 * sin(a), .33 + .45 * grow * (1 - cos(a))))
                w.append(.088 * (1 - (j / 12)**1.6) + .002)
            hat.sweep(pts, w, "plate", metal, 9, .8)
            hat.sweep([(x, y - .066 * (1 - (j / 12)**1.6), z + .03) for j, (x, y, z) in enumerate(pts[1:11])],
                      [.02 * (1 - j / 10) + .003 for j in range(10)], gem, (1, 1, 1), 4)
            for i in range(3):
                x, y, z = brim(2, .95, 0, sign * (1.44 + .28 * i))
                hat.sweep([(x, y, z), (x, y, z - .1)], [.007, .007], "hammer", metal, 4)
                hat.sweep([(x, y, z - .1), (x, y, z - .15), (x, y, z - .15 - .1 - .03 * i)], [.004, .03, .002], gem, (1, 1, 1), 5, flat=True)
        hat.gem((0, .10, .93), (0, -1, .2), .062, .11, .05, gem, metal, 4)
    hat.object(name)
    export(out / f"cowl{k}.glb")
