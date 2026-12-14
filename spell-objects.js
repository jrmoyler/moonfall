import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

const { PI, sin, cos } = Math,
  tau = 2 * PI;
const gold = 0xffb332,
  white = 0xfff5d8,
  ice = 0x75dcff,
  violet = 0xd065ff,
  leaf = 0x94ef28,
  ember = 0xff440d,
  wine = 0xc51344;
const vec = (p) => new T.Vector3(...p),
  up = vec([0, 1, 0]);
const orbit = (a, r, y = 0) => [cos(a) * r, y, sin(a) * r];
function repeat(count, fn) {
  for (let i = 0; i < count; i++) fn((i * tau) / count, i);
}

// Bake facets in pivot-local space. One draw per independently moving layer.
export function spellObject(id) {
  const root = new T.Group(),
    motions = [];
  root.name = id;
  let pieces = [];
  function bake(name, animate, alpha = 1) {
    const geo = mergeGeometries(pieces);
    pieces.forEach((g) => g.dispose());
    pieces = [];
    const mat = new T.MeshStandardMaterial({
      vertexColors: true,
      flatShading: true,
      roughness: 0.36,
      metalness: 0.16,
      transparent: true,
      depthWrite: false,
      opacity: alpha,
      emissive: 0xffffff,
      emissiveIntensity: 0.045,
    });
    const mesh = new T.Mesh(geo, mat);
    mesh.name = name;
    root.add(mesh);
    motions.push(animate);
  }
  function add(geo, c, at = [0, 0, 0]) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    if (g !== geo) geo.dispose();
    g.deleteAttribute("uv");
    const p = g.attributes.position,
      paint = new Float32Array(p.count * 3),
      tone = new T.Color(c).toArray();
    g.computeBoundingBox();
    const low = g.boundingBox.min.y,
      height = g.boundingBox.max.y - low || 1;
    for (let i = 0; i < p.count; i++) {
      const f = (p.getY(i) - low) / height;
      const shade = 0.42 + 0.79 * f + 0.12 * sin(Math.floor(i / 3) * 12.456);
      for (let j = 0; j < 3; j++)
        paint[i * 3 + j] = tone[j] * shade + 0.16 * f ** 5;
    }
    g.setAttribute("color", new T.BufferAttribute(paint, 3));
    g.translate(...at);
    pieces.push(g);
  }
  function gem(p, w, h, d, c) {
    add(new T.OctahedronGeometry(1).scale(w, h, d), c, p);
  }
  function ball(p, r, c) {
    add(new T.IcosahedronGeometry(r, 1), c, p);
  }
  function spike(a, b, r, c, taper = 0) {
    const delta = vec(b).sub(vec(a));
    add(
      new T.CylinderGeometry(taper, r, delta.length(), 6).applyQuaternion(
        new T.Quaternion().setFromUnitVectors(up, delta.normalize()),
      ),
      c,
      vec(a).lerp(vec(b), 0.5).toArray(),
    );
  }
  function path(points, r, c) {
    for (let i = 1; i < points.length; i++)
      spike(
        points[i - 1],
        points[i],
        r,
        c,
        i === points.length - 1 ? 0 : r * 0.93,
      );
  }
  function hoop(center, r, w, c, x = PI / 2, y = 0, z = 0) {
    add(
      new T.TorusGeometry(r, w, 5, 32).rotateX(x).rotateY(y).rotateZ(z),
      c,
      center,
    );
  }
  function gear(center, r, c) {
    hoop(center, r, 0.035, c);
    repeat(12, (a) => {
      const pt = (d) =>
        vec(center)
          .add(vec(orbit(a, d)))
          .toArray();
      spike(pt(r * 0.94), pt(r * 1.21), 0.055, c, 0.045);
    });
  }
  const spin = (s) => (o, t) => (o.rotation.y = t * s);
  const roll = (s) => (o, t) => (o.rotation.z = t * s);
  const grow = (o, t, u) => {
    o.rotation.y = t * 0.32;
    o.scale.y = 0.88 + 0.15 * sin(6 * t) + 0.22 * u;
  };
  switch (id) {
    case "B08_01":
      repeat(11, (a, i) => {
        const h = 1.1 + 0.62 * sin(i * 4);
        spike(orbit(a, 0.59), orbit(a + 0.48, 0.85, h), 0.23, ember);
        spike(orbit(a, 0.62), orbit(a + 0.16, 0.72, h * 0.75), 0.15, gold);
      });
      bake("Fire tongues", grow, 0.88);
      repeat(9, (a, i) =>
        gem(orbit(a, 0.78, 1 + i * 0.14), 0.038, 0.12, 0.04, gold),
      );
      bake("Rising sparks", spin(2));
      break;
    case "B08_02":
      repeat(8, (a, i) => {
        spike(
          orbit(a, 0.54),
          orbit(a, 0.78, 1.4 + 0.58 * cos(i * 3)),
          0.39,
          ice,
        );
        gem(orbit(a, 0.94, 0.88), 0.058, 0.21, 0.055, white);
      });
      bake("Stasis prism", grow, 0.62);
      break;
    case "B08_03":
      hoop([0, 2, 0], 0.72, 0.035, gold);
      hoop([0, 2, 0], 0.96, 0.018, gold, 1.4);
      repeat(5, (a) => {
        const p = orbit(a, 0.83, 2);
        for (let j = 0; j < 5; j++)
          spike(
            p,
            [
              p[0] + 0.25 * cos((j * tau) / 5),
              2 + 0.25 * sin((j * tau) / 5),
              p[2],
            ],
            0.105,
            gold,
          );
      });
      bake("Dazed stars", spin(3.4));
      break;
    case "B08_04":
      repeat(15, (a, i) =>
        ball(orbit(a, 0.75, 0.11 + i * 0.11), 0.055 + (i % 4) * 0.04, leaf),
      );
      bake(
        "Bile bubbles",
        (o, t) => {
          o.position.y = 0.14 * sin(t * 5);
          o.rotation.y = -t * 1.9;
        },
        0.78,
      );
      break;
    case "B08_05":
      add(new T.IcosahedronGeometry(1.23, 1), ice, [0, 1, 0]);
      bake("Aegis", spin(0.4), 0.21);
      for (const sign of [-1, 1]) {
        hoop([0, 1, 0], 1.18, 0.035, ice, 1.57 + sign * 0.55);
        ball([sign * 1.18, 1, 0], 0.115, white);
      }
      bake("Polar wards", spin(-2));
      break;
    case "B08_06":
      for (const z of [-0.64, 0.64])
        for (const s of [-1, 1])
          spike(
            [-0.55, 0.54 * s + 1, z],
            [0.55, 1 - 0.54 * s, z],
            0.087,
            violet,
            0.087,
          );
      repeat(12, (a, i) =>
        hoop(orbit(a, 0.8, 0.23), 0.19, 0.037, 0x7f33c9, (i % 2) * 1.57, a),
      );
      bake("Seal of silence", spin(0.46));
      break;
    case "B08_07":
      repeat(10, (a, i) =>
        path(
          [
            orbit(a, 0.39, 0.8),
            orbit(a + 0.25, 0.84, 0.62 + (i % 3) * 0.38),
            orbit(a, 0.95, 0.74 + (i % 3) * 0.38),
            orbit(a + 0.19, 1.55, 0.7 + (i % 4) * 0.4),
          ],
          0.047,
          i % 2 ? white : ice,
        ),
      );
      bake("Shock branches", (o, t) =>
        o.scale.setScalar(1 + 0.16 * sin(39 * t)),
      );
      break;
    case "B08_08":
      hoop([0, 0.06, 0], 1.17, 0.05, wine);
      repeat(14, (a, i) =>
        spike(
          orbit(a, 0.6),
          orbit(a, 1.1, 0.5 + (i % 2) * 0.58),
          0.14,
          i % 2 ? wine : ember,
        ),
      );
      bake("Fury crown", grow);
      break;
    case "B08_09":
      repeat(2, (a) =>
        path(
          Array.from({ length: 22 }, (_, i) =>
            orbit(a + i * 0.37, 0.81, 0.1 * i),
          ),
          0.083,
          wine,
        ),
      );
      bake("Blood siphon", spin(-4));
      break;
    case "B09_01":
      ball([0, 0, 0], 0.33, gold);
      repeat(7, (a, i) =>
        spike(
          [0.21 * cos(a), 0.21 * sin(a), 0],
          [0.31 * cos(a), 0.31 * sin(a), -1.2 - (i % 3) * 0.38],
          0.16,
          ember,
        ),
      );
      bake("Comet", roll(5));
      break;
    case "B09_02":
      gem([0, 0, -0.48], 0.24, 0.24, 1.13, ice);
      for (const s of [-1, 1])
        spike([s * 0.16, 0, -0.61], [s * 0.38, 0, -1.6], 0.12, white);
      bake("Lance", roll(2));
      break;
    case "B09_03":
      for (const s of [-1, 1])
        path(
          Array.from({ length: 9 }, (_, i) => [
            s * sin(i * 8) * 0.24,
            0.14 * cos(i * 4),
            -0.31 * i,
          ]),
          0.068,
          s === 1 ? white : ice,
        );
      bake("Forked lightning", roll(11));
      break;
    case "B09_04":
      repeat(3, (a) => {
        gem([0.24 * cos(a), 0.24 * sin(a), 0], 0.105, 0.105, 0.31, ice);
        path(
          Array.from({ length: 12 }, (_, i) => [
            0.24 * cos(a + i * 0.44),
            0.24 * sin(a + i * 0.44),
            -i * 0.2,
          ]),
          0.045,
          violet,
        );
      });
      bake("Triple helix", roll(5));
      break;
    case "B09_05":
      spike([0, 0, 0], [0, 0, -2], 0.26, 0x30104a);
      repeat(4, (_, i) =>
        hoop([0, 0, -0.38 * i], 0.38 - i * 0.06, 0.038, violet, 0.3, i * 0.13),
      );
      bake("Rift throat", roll(-6));
      break;
    case "B09_06":
      spike([0, 0, -1.9], [0, 0, 0.28], 0.15, 0x688d21);
      repeat(8, (a, i) =>
        spike(
          [0, 0, -i * 0.19],
          [0.35 * cos(a), 0.35 * sin(a), -i * 0.19 - 0.28],
          0.09,
          i % 2 ? leaf : 0xb66223,
        ),
      );
      bake("Barbed shoot", roll(3));
      break;
    case "B09_07":
      gem([0, 0, 0], 0.34, 0.13, 0.52, gold);
      for (const s of [-1, 1])
        path(
          [
            [0, 0, 0.15],
            [s * 0.38, 0, -0.39],
            [0, 0, -0.88],
            [s * 0.26, 0, -1.9],
          ],
          0.052,
          white,
        );
      bake("Solar shuttle", roll(2));
      break;
    case "B09_08":
      ball([0, 0, 0], 0.31, leaf);
      repeat(9, (a, i) =>
        ball([0.16 * sin(a), 0.14 * cos(a), -0.19 * i], 0.17 - i * 0.014, leaf),
      );
      bake("Venom droplets", roll(-4), 0.84);
      break;
    case "B09_09":
      gear([0, 0, -0.44], 0.41, gold);
      gem([0, 0, -0.36], 0.18, 0.18, 0.94, white);
      bake("Escapement", roll(4));
      break;
    case "B12_01":
      repeat(6, (a, i) => {
        const p = orbit(a, 1.66, (i % 3) * 0.56);
        ball(p, 0.26, 0xac3511);
        spike(p, [p[0] + 0.36, p[1] + 1.38, p[2]], 0.31, ember);
      });
      bake(
        "Meteor shower",
        (o, t, u) => (o.position.y = Math.max(0, 3 - u * 5)),
      );
      repeat(14, (a) =>
        spike(
          orbit(a, 0.18),
          orbit(a, 1.14, 1.1 + sin(8 * a) * 0.68),
          0.29,
          gold,
        ),
      );
      bake("Impact plume", grow);
      break;
    case "B12_02":
      repeat(21, (a, i) =>
        spike(
          orbit(a, 0.84),
          orbit(a, 1.45 + (i % 3) * 0.28, 0.7 + (i % 4) * 0.45),
          0.36,
          i % 3 ? ice : white,
        ),
      );
      bake("Glacial caldera", grow, 0.83);
      break;
    case "B12_03":
      repeat(7, (a) =>
        path(
          [
            orbit(a, 1.72, 3.8),
            orbit(a + 0.26, 1.2, 2),
            orbit(a + 0.11, 1.48, 2.17),
            orbit(a, 1.5, 0.3),
            [0, 0, 0],
          ],
          0.082,
          ice,
        ),
      );
      bake("Storm cage", (o, t) => (o.rotation.y = Math.floor(t * 13) * 0.16));
      hoop([0, 0.1, 0], 1.66, 0.068, white);
      bake("Discharge", grow);
      break;
    case "B12_04":
      for (const r of [0.95, 1.35, 2.12]) hoop([0, 0.08, 0], r, 0.033, ice);
      repeat(13, (a) => {
        gem(orbit(a, 1.72, 0.08), 0.11, 0.18, 0.1, violet);
        hoop(orbit(a, 1.72, 0.08), 0.21, 0.023, violet);
      });
      bake("Rune dial", spin(-1.32));
      break;
    case "B12_05":
      ball([0, 1, 0], 0.56, 0x140329);
      bake("Collapsed star", spin(-1));
      repeat(3, (a) => hoop([0, 1, 0], 1.63, 0.039, violet, 0.81, a));
      bake("Accretion", spin(4));
      break;
    case "B12_06":
      repeat(17, (a, i) =>
        ball(
          orbit(a, 0.54 + (i % 3) * 0.55, 0.46 + 0.38 * sin(i * 5)),
          0.36 + (i % 4) * 0.13,
          i % 2 ? leaf : 0x399415,
        ),
      );
      bake("Miasma", grow, 0.57);
      break;
    case "B12_07":
      add(new T.SphereGeometry(2, 16, 8, 0, tau, 0, PI / 2), gold);
      bake("Sanctuary dome", spin(0.4), 0.19);
      hoop([0, 0.13, 0], 2, 0.04, gold);
      repeat(12, (a, i) =>
        spike(orbit(a, 1.75), orbit(a, 1.75, 1 + (i % 3) * 0.67), 0.066, white),
      );
      bake("Sun pillars", spin(1));
      break;
    case "B12_08":
      repeat(8, (a) => {
        path(
          Array.from({ length: 10 }, (_, i) =>
            orbit(
              a + i * 0.105,
              1.57 - 0.43 * cos(i * 0.65),
              0.14 + 1.05 * sin(i * 0.34),
            ),
          ),
          0.114,
          0x567727,
        );
        for (let j = 1; j <= 3; j++)
          spike(
            orbit(a + j * 0.22, 1.58, 0.96),
            orbit(a + j * 0.22, 2, 1.48),
            0.14,
            0xc56827,
          );
      });
      bake("Bramble knot", grow);
      break;
    case "B12_09":
      gear([0, 0.17, 0], 0.86, gold);
      hoop([0, 0.22, 0], 2, 0.042, white);
      bake("Main wheel", spin(-1.3));
      repeat(4, (a) => gear(orbit(a, 1.49, 0.25), 0.42, gold));
      bake("Planet wheels", spin(1.17));
      break;
    default:
      throw new RangeError(id);
  }
  root.userData.tick = (t, move, cast) =>
    motions.forEach((animate, i) => animate(root.children[i], t, cast ?? 0));
  return root;
}
