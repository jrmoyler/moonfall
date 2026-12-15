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
export function spellParts(id) {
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
  function animate(t, u) {
    motions.forEach((fn, i) => {
      const mesh = root.children[i];
      mesh.position.set(0, 0, 0);
      mesh.rotation.set(0, 0, 0);
      mesh.scale.setScalar(1);
      mesh.visible = true;
      fn(mesh, t, u);
    });
  }
  return {
    root,
    animate,
    add,
    gem,
    ball,
    spike,
    path,
    hoop,
    gear,
    bake,
    roll,
    spin,
    grow,
  };
}

// Each key records the silhouette envelope at the corresponding plate cell.
// A short second pulse handles the collapse, rebound or shatter.
const envelope = {
  B08_01: [
    0.3, 0.4, 0.65, 0.88, 0.95, 0.82, 1.17, 0.55, 1, 0.7, 0.55, 0.31, 0.16,
    0.11, 0.06, 0.02,
  ],
  B08_02: [
    0.08, 0.18, 0.34, 0.6, 0.95, 1, 1, 1.05, 1, 0.96, 0.55, 0.22, 0.15, 0.08,
    0.04, 0.02,
  ],
  B08_03: [
    0.23, 0.72, 0.87, 0.97, 1, 0.86, 1.08, 1.12, 1, 0.86, 0.75, 0.55, 0.34,
    0.17, 0.09, 0.02,
  ],
  B08_04: [
    0.31, 0.47, 0.54, 0.7, 0.92, 1, 1.03, 0.75, 0.85, 0.78, 0.57, 0.4, 0.25,
    0.16, 0.09, 0.04,
  ],
  B08_05: [
    0.25, 0.37, 0.69, 0.92, 1, 1, 1, 1.11, 0.97, 0.89, 0.72, 0.39, 0.16, 0.11,
    0.05, 0.02,
  ],
  B08_06: [
    0.49, 0.72, 0.91, 1.08, 1, 0.89, 0.98, 1.09, 1, 1.03, 0.82, 0.55, 0.25,
    0.13, 0.09, 0.02,
  ],
  B08_07: [
    0.24, 0.52, 0.76, 0.85, 0.74, 0.97, 1.13, 0.84, 0.78, 0.32, 0.64, 0.29,
    0.52, 0.14, 0.11, 0.03,
  ],
  B08_08: [
    0.28, 0.46, 0.54, 0.78, 0.91, 1, 1.23, 0.71, 1.13, 0.84, 0.81, 0.63, 0.52,
    0.37, 0.21, 0.06,
  ],
  B08_09: [
    0.22, 0.34, 0.58, 0.79, 0.93, 1, 1.09, 0.72, 0.96, 0.82, 0.55, 0.38, 0.21,
    0.12, 0.08, 0.03,
  ],
  B12_01: [
    0.15, 0.29, 0.54, 0.78, 1, 0.95, 1.05, 1.1, 0.62, 0.74, 0.83, 0.57, 0.39,
    0.15, 0.08, 0.02,
  ],
  B12_02: [
    0.06, 0.12, 0.22, 0.29, 0.49, 0.75, 1.14, 0.63, 0.85, 0.72, 0.47, 0.23,
    0.15, 0.07, 0.04, 0.02,
  ],
  B12_03: [
    0.08, 0.22, 0.39, 0.68, 0.86, 0.94, 1.08, 0.73, 0.48, 0.97, 0.71, 0.54,
    0.31, 0.16, 0.08, 0.04,
  ],
  B12_04: [
    0.21, 0.39, 0.57, 0.52, 0.75, 0.93, 1, 1.16, 1, 0.95, 0.78, 0.58, 0.41,
    0.23, 0.1, 0.03,
  ],
  B12_05: [
    0.15, 0.4, 0.63, 0.85, 1.09, 0.92, 0.66, 0.44, 0.87, 0.82, 0.74, 0.61, 0.36,
    0.19, 0.07, 0.02,
  ],
  B12_06: [
    0.14, 0.25, 0.39, 0.66, 0.93, 1, 1.08, 0.39, 0.82, 0.74, 0.56, 0.43, 0.31,
    0.19, 0.09, 0.04,
  ],
  B12_07: [
    0.12, 0.24, 0.41, 0.69, 0.83, 0.94, 1, 1.13, 0.97, 0.86, 0.69, 0.55, 0.36,
    0.21, 0.09, 0.03,
  ],
  B12_08: [
    0.1, 0.19, 0.37, 0.57, 0.79, 0.92, 1.03, 1.16, 0.97, 0.7, 0.52, 0.44, 0.29,
    0.14, 0.07, 0.03,
  ],
  B12_09: [
    0.14, 0.26, 0.42, 0.6, 0.83, 0.99, 1.05, 1.14, 0.97, 0.91, 0.85, 0.71, 0.47,
    0.3, 0.13, 0.05,
  ],
};
const boltTints = [
  ember,
  ice,
  white,
  violet,
  0xa420ff,
  leaf,
  gold,
  0x88e819,
  0xffad2f,
];
export function spellObject(id) {
  const {
    root,
    animate,
    add,
    gem,
    ball,
    spike,
    path,
    hoop,
    gear,
    bake,
    roll,
    spin,
    grow,
  } = spellParts(id);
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
      hoop([0, 0.22, 0], 2, 0.062, gold);
      repeat(36, (a, i) => {
        spike(orbit(a, 1.97, 0.22), orbit(a, 2.19, 0.22), 0.085, gold, 0.067);
        if (i % 3 === 0)
          spike(
            orbit(a, 1.46, 0.16),
            orbit(a, 1.85, 0.16),
            0.034,
            white,
            0.023,
          );
      });
      bake("Main wheel", (o, t, u) => {
        o.rotation.y = -1.3 * t;
        o.scale.setScalar(1 - Math.max(0, (u - 0.74) / 0.26) ** 2);
      });
      repeat(4, (a) => gear(orbit(a, 1.49, 0.25), 0.42, gold));
      bake("Planet wheels", (o, t, u) => {
        o.rotation.y = t * 1.17;
        o.scale.setScalar(Math.min(1, 6 * u, 4 * (1 - u)));
      });
      // The clock face stands upright on panel six. Facets rise above
      // the ground gears, pulse again on panel eleven, then break apart.
      repeat(12, (a, i) => {
        const point = (r) => [r * sin(a), 1.18 + r * cos(a), 0.03];
        spike(point(0.84), point(1.01), i % 3 ? 0.023 : 0.046, gold, 0.025);
      });
      hoop([0, 1.18, 0], 1.08, 0.036, gold, 0);
      spike([0, 1.18, 0], [0.75, 1.56, 0], 0.053, white);
      spike([0, 1.18, 0], [-0.35, 1.86, 0], 0.057, white);
      bake("Clock face", (o, t, u) => {
        o.visible = u > 0.24 && u < 0.43;
        o.scale.setScalar(0.4 + 0.65 * Math.sin((PI * (u - 0.24)) / 0.19));
        o.rotation.y = -0.35 + 0.65 * Math.sin(t * 5);
      });
      add(new T.SphereGeometry(1.56, 20, 9, 0, tau, 0, PI / 2), gold);
      const dome = (o, t, u) => {
        const k =
          T.MathUtils.smoothstep(u, 0.06, 0.22) *
          (1 - T.MathUtils.smoothstep(u, 0.67, 0.77));
        o.visible = k > 0.001;
        o.scale.setScalar(k * (0.91 + 0.09 * cos(6 * PI * u)));
        o.rotation.y = t * 0.81;
        o.position.y = 0.13;
      };
      bake("Amber glass", dome, 0.39);
      for (let j = 0; j < 3; j++) {
        const point = (i, h) =>
          orbit(
            ((i + 0.5 * h) * tau) / 10,
            1.57 * cos((h * PI) / 6),
            1.57 * sin((h * PI) / 6),
          );
        repeat(10, (_, i) => {
          const a = point(i, j);
          for (const b of [
            point(i + 1, j),
            point(i, j + 1),
            point(i - 1, j + 1),
          ])
            spike(a, b, 0.015, white, 0.014);
          ball(a, 0.042, white);
        });
      }
      bake("Stasis lattice", dome);
      repeat(32, (a, i) =>
        gem(
          orbit(a, 1.12 + 0.31 * cos(i), 0.88 + 0.58 * sin(7 * i)),
          0.067,
          0.21,
          0.054,
          i % 4 ? gold : white,
        ),
      );
      bake("Shattered glass", (o, t, u) => {
        const k = T.MathUtils.clamp((u - 0.69) / 0.31, 0, 1);
        o.visible = k > 0 && k < 1;
        o.scale.set(1 + 0.74 * k, 1 - k, 1 + 0.74 * k);
        o.position.y = sin(PI * k) * 0.43;
        o.rotation.y = k * 0.93;
      });
      break;
    default:
      throw new RangeError(id);
  }
  const n = Number(id.slice(-2)),
    bolt = id.startsWith("B09"),
    nova = id.startsWith("B12");
  const mainCount = root.children.length;
  if (bolt) {
    const c = boltTints[n - 1];
    repeat(10, (a, i) => {
      const p = orbit(a, 0.65 + (i % 3) * 0.19, 0.2 + 0.5 * sin(i * 5));
      switch (n) {
        case 1:
          ball(p, 0.24 + (i % 2) * 0.13, i % 2 ? c : gold);
          break;
        case 2:
          spike(orbit(a, 0.43), p, 0.135, c);
          break;
        case 3:
          path(
            [[0, 0, 0], orbit(a + 0.32, 0.5, 0.42), orbit(a, 0.58, 0.21), p],
            0.043,
            i % 2 ? ice : c,
          );
          break;
        case 4:
          gem(p, 0.08, 0.27, 0.08, i % 2 ? c : ice);
          break;
        case 5:
          path([p, orbit(a + 0.53, 0.52, 0.39), [0, 0, 0]], 0.082, c);
          break;
        case 6:
          spike(
            orbit(a, 0.72, -0.65),
            orbit(a + 0.45, 0.92, 0.68),
            0.128,
            i % 2 ? c : 0x976229,
          );
          break;
        case 7:
          spike([0, 0, 0], p, 0.095, i % 2 ? white : c);
          break;
        case 8:
          ball(p, 0.08 + (i % 3) * 0.05, c);
          break;
        case 9:
          gem(p, 0.13, 0.17, 0.06, c);
          break;
      }
    });
    if (n === 9) gear([0, 0, 0], 0.88, gold);
    else if ([4, 5, 7, 8].includes(n)) hoop([0, 0, 0], 1, 0.05, c);
    bake("Contact", (o, t, u) => {
      o.rotation.y = (n === 5 ? -1 : 1) * u * 1.7;
      o.scale.setScalar(n === 5 ? 1.4 - u : 0.27 + Math.sqrt(u) * 1.07);
      o.position.y = n === 8 ? -u : u * 0.35;
    });
  } else {
    const c = nova
      ? [ember, ice, ice, violet, 0xc948ff, leaf, gold, 0x4dc86b, gold][n - 1]
      : [gold, ice, gold, leaf, ice, violet, white, ember, wine][n - 1];
    const r = nova ? 1.87 : 0.92;
    // Ground seal catches the first pulse, then gives way to the rising volume.
    hoop([0, 0.075, 0], r, 0.028, c);
    repeat(nova ? 12 : 6, (a) =>
      spike(orbit(a, r * 0.86, 0.07), orbit(a, r * 1.12, 0.07), 0.054, c),
    );
    bake(
      "Seal",
      (o, t, u) => {
        o.rotation.y = 2.1 * u;
        o.scale.setScalar(0.56 + 0.5 * Math.min(1, u * 6));
      },
      0.8,
    );
    repeat(15, (a, i) => {
      const p = orbit(
        a,
        r * (0.86 + 0.26 * sin(i * 4)),
        0.5 + 0.43 * sin(i * 7),
      );
      if (n === 2 || (!nova && n === 5)) gem(p, 0.1, 0.22, 0.095, ice);
      else if (nova && n === 6) ball(p, 0.12, c);
      else spike(p, orbit(a, r * 1.29, p[1] + 0.29), 0.065, i % 3 ? c : white);
    });
    bake("Break", (o, t, u) => {
      const k = Math.max(
        0,
        (u - (n === 2 ? 0.56 : nova && n === 9 ? 0.69 : 0.4)) * 3.6,
      );
      o.visible = k > 0 && k < 1.7;
      o.scale.set(0.42 + k, 1, 0.42 + k);
      o.position.y = 1.12 * Math.sin(k * 2.1);
      o.rotation.y = k * 0.4;
    });
  }
  // The main volume collapses before the final beat. Keep the remnants at
  // world scale instead of shrinking the whole particle cloud into the origin.
  if (!bolt && !nova) {
    const tint = [ember, ice, gold, leaf, ice, violet, white, ember, wine][
      n - 1
    ];
    repeat(9, (a, i) => {
      const center = orbit(
        a,
        0.57 + 0.22 * cos(i * 3),
        0.44 + 0.31 * sin(i * 4),
      );
      if (n === 4 || n === 9) ball(center, 0.062 + 0.022 * (i % 3), tint);
      else if (n === 7)
        path(
          [
            center,
            orbit(a + 0.18, 0.78, center[1] + 0.12),
            orbit(a, 0.91, center[1] + 0.18),
          ],
          0.041,
          i % 2 ? ice : white,
        );
      else
        gem(center, 0.052, 0.1 + (i % 3) * 0.027, 0.052, i % 3 ? tint : white);
    });
    bake(
      "Afterglow",
      (o, t, u) => {
        const k = Math.max(0, (u - 0.68) / 0.32);
        o.visible = k > 0;
        o.scale.setScalar(0.9 + 0.17 * sin(PI * k));
        o.position.y = n === 7 || n === 2 ? 0.32 * (1 - k) : 0.15 + 0.62 * k;
        o.rotation.y = n === 7 ? Math.floor(15 * k) * 0.22 : k * 0.81;
        o.material.emissive.setHex(tint);
        o.material.emissiveIntensity = 0.63 - 0.31 * k;
      },
      0.72,
    );
  }
  function phase(t, u) {
    animate(t, u);
    if (bolt) return;
    const keys = envelope[id],
      f = u * 15,
      i = Math.floor(f);
    const strength = T.MathUtils.lerp(
      keys[i],
      keys[Math.min(15, i + 1)],
      f - i,
    );
    for (let j = 0; j < mainCount; j++) {
      const mesh = root.children[j];
      if (nova || n === 1 || n === 2 || n === 8) mesh.scale.y *= strength;
      else mesh.scale.multiplyScalar(strength);
      mesh.material.emissiveIntensity = 0.035 + 0.22 * strength ** 4;
    }
    root.children[mainCount].visible = u < 0.85;
  }
  root.userData.tick = (t, move, cast = 0) => {
    const u = T.MathUtils.clamp(cast, 0, 1);
    phase(t, u);
    if (bolt) {
      root.children[0].visible = !!move || u < 0.29;
      root.children[1].visible = !move;
      if (!move) root.children[0].scale.multiplyScalar(1 - 0.65 * u);
    }
  };
  root.userData.frame = root.frame = (frame) => {
    const f = T.MathUtils.clamp(frame, 0, 15);
    if (!bolt) return phase(f * 0.1, f / 15);
    const flying = f < 9,
      u = flying ? f / 9 : (f - 9) / 6;
    root.userData.tick(f * 0.1, +flying, u);
    root.children[0].position.z = flying ? -2.5 * (1 - u) : 0;
    if (f < 3) root.children[0].scale.multiplyScalar(0.26 + 0.24 * f);
    if (f > 12) root.children[1].scale.multiplyScalar((16 - f) / 4);
  };
  return root;
}
