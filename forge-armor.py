"""nice blender -b -t 2 --python forge-armor.py, then node dress.mjs raiment
School mantles in spine2-local metres (x side, y up, z forward).
A draped yoke and layered pauldrons leave each sorcerer's own coat visible."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path.cwd()))
from forge_kit import *

out = Path.cwd() / "frames/forge"
out.mkdir(parents=True, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
B = lambda x, y, z: (x, -z, y)  # game axes to Blender

CLOTH = [srgb("4f7c9e"), srgb("9c3a2c"), srgb("6a4a92")]
ENAMEL = [srgb("6f97b4"), srgb("a8493a"), srgb("7d5ea6")]
METAL = [srgb("e2ebf4"), srgb("f6cf98"), srgb("f0d49c")]
STONE = ["frost", "ember", "storm"]

for school in range(3):
    kit = Piece()
    cloth, plate, metal, gem = CLOTH[school], ENAMEL[school], METAL[school], STONE[school]

    # Yoke: gathered cloth from the neck to the shoulder points, with a
    # pointed front and back. Folds deepen toward the free edge.
    def yoke(t, lift=0):
        row = []
        for i in range(40):
            a = tau * i / 40
            s, c = sin(a), cos(a)
            wide = .112 + (.268 - .112) * t**.8
            deep = .105 + (.182 - .105) * t**.7
            fold = 1 + t * (.022 * cos(11 * a + 1) + .018 * cos(7 * a))
            point = max(0, abs(c) - .55) / .45
            y = .158 - .092 * t - .012 * t * abs(s) - (.115 if c > 0 else .15) * t * t * point**1.4
            row.append(B((wide + lift) * fold * s, y + lift * .5, (deep + lift) * fold * c + .008))
        return row
    kit.grid([yoke(t) for t in (0, .2, .42, .65, .85, 1)], "brocade", cloth, shade=lambda v, u: 1.05 - .28 * v)
    kit.grid([yoke(.9, .004), yoke(.95, .013), yoke(1.02, .013), yoke(1.05, .002), yoke(1.0, -.006)], "rope", metal, fit=True)
    # Standing collar, open at the throat.
    def collar(t):
        flare = .108 + .03 * t
        return [B(flare * sin(a), .15 + (.075 + .018 * school) * t - .035 * t * abs(cos(a / 2)) ** 6, (flare - .004) * cos(a) + .006)
                for a in [.62 + (tau - 1.24) * i / 26 for i in range(27)]]
    kit.grid([collar(0), collar(.5), collar(1)], "leather", plate, closed=False, fit=True)
    kit.grid([collar(.93), [Vector(p) * 1.012 for p in collar(1.03)], collar(1.08)], "rope", metal, closed=False, fit=True)

    for side in (-1, 1):
        heavy = 1.1 if side < 0 else .94  # the off-hand shoulder carries more plate
        # Shells wrap the resting upper arm: out, down and slightly forward.
        origin = Vector((.163 * side, .092, 0))
        axis = Vector((side * .50, -.80, .24)).normalized()
        crown = Vector((side, .62, 0))
        crown = (crown - axis * crown.dot(axis)).normalized()
        fore = axis.cross(crown) * side

        def lame(j, u, v, off=0.):
            """u around the arm, v down it."""
            a = u * (1.5 - .12 * j)
            point = [.026 * (1 - abs(u)) ** 1.5, .016 * abs(cos(2.5 * pi * u)) ** 1.5, .026 * u * u][school] * v
            along = -.062 + .046 * j + .060 * v + point
            r = [.050 + .046 * sin(pi / 2 * v), .083 + .015 * v, .085 + .017 * v][j]
            r = (r + .010 * (1 - abs(u)) ** 3 + off) * heavy
            return B(*(origin + axis * along * heavy + (crown * cos(a) + fore * sin(a)) * r))
        for j in range(2, -1, -1):
            us = [-1 + i / 6 for i in range(13)]
            top = [[lame(j, u, v, .010) for u in us] for v in (0, .3, .62, .9)]
            rim = [[lame(j, u, v, o) for u in us] for v, o in ((.86, .010), (.90, .018), (1.0, .018), (1.05, .008), (1.0, -.002), (.8, -.002))]
            kit.grid(top, "plate" if j == 1 else "enamel", metal if j == 1 else plate, closed=False, fit=True, shade=lambda v, u: .82 + .25 * v)
            kit.grid(rim, "rope", metal, closed=False, fit=True)
            for u in (-.82, .82):
                p = Vector(lame(j, u, .45, .012))
                kit.gem(p, Vector(p) - Vector(B(*origin)), .008, .008, .007, gem if j == 0 else "hammer", metal, 5)
        kit.gem(lame(0, 0, .5, .006), B(*crown), .026, .034, .024, gem, metal, [6, 5, 4][school])
        # Order crest: ice spurs, pinions or a crescent fin, taller off-hand.
        root = origin + crown * .058 - axis * .045
        for i in range([3, 4, 1][school]):
            if school == 0:
                z = .075 - .068 * i
                h = (.085 + .05 * i) * heavy
                p = root + Vector((side * .022, -.008, z))
                tip = Vector((side * .062, h, -.03 - .02 * i))
                kit.sweep([B(*(p + tip * q)) for q in (0, .22, .7, 1)], [.016, .021, .014, .001], gem, (1, 1, 1), 5, .8, flat=True)
                kit.sweep([B(*(p + tip * q)) for q in (-.12, .12, .3)], [.024, .026, .02], "hammer", metal, 5, .8, flat=True)
            elif school == 1:
                p = root + Vector((side * .01, -.008, .05 - .04 * i))
                curl = lambda q: p + Vector((side * (.095 + .010 * i) * q, (.040 + .026 * i) * q + .03 * q * q, -(.07 + .03 * i) * q * q)) * heavy
                kit.sweep([B(*curl(q / 6)) for q in range(7)], [.013, .025, .03, .027, .02, .011, .001], "hammer",
                          metal if i % 2 else srgb("f2b98a"), 6, .3, up=(1, 0, 0))
            else:
                arc = lambda q: root + Vector((side * (.035 + .135 * sin(2.1 * q)), -.012 + .17 * (1 - cos(2.1 * q)), -.03 - .05 * q)) * heavy + root * (1 - heavy)
                kit.sweep([B(*arc(q / 9)) for q in range(10)], [.034 * (1 - (q / 9)**1.8) + .001 for q in range(10)], "plate", metal, 7, .55, up=(0, 1, 0))
                kit.sweep([B(*(arc(q / 9) + Vector((0, 0, .016)))) for q in range(1, 8)], [.008 * (1 - q / 9) + .001 for q in range(1, 8)], gem, (1, 1, 1), 4)
        # Two swagged cords tie the shoulder to the clasp.
        for low in (0, 1):
            p, q = Vector((side * .172, .085 - .035 * low, .100 + .01 * low)), Vector((side * .036, -.03 - .02 * low, .196))
            pts = []
            for i in range(9):
                t = i / 8
                c = p.lerp(q, t)
                c.y -= (.035 + .03 * low) * sin(pi * t)
                c.z += .034 * sin(pi * t)
                pts.append(B(*c))
            kit.sweep(pts, [.006] * 9, "rope", metal, 5)
    # Clasp over the breastbone and a small seal between the shoulder blades.
    kit.gem(B(0, -.035, .205), B(0, .1, 1), .034, .047, .028, gem, metal, [6, 5, 4][school])
    kit.gem(B(0, .02, -.182), B(0, .2, -1), .026, .034, .02, gem, metal, 4)
    kit.object("Order" + str(school))
export(out / "raiment.glb")
