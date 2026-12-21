import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// Sculpt in idle-pose model metres. Bake each cluster once into its joint
// frame so that skin animation, hit reactions and death all carry the armour.
// Every piece is cut from the Moonloom sheet, so a dressed Warden adds no
// texture and no material of its own. Rows match sheet.json.
export const strips = {
  enamel: [640, 704],
  hammer: [704, 784],
  rope: [784, 848],
  frost: [928, 960],
  ember: [960, 992],
  storm: [992, 1024],
};
const cache = new Map();
const plain = new T.MeshStandardMaterial({
  vertexColors: true,
  roughness: 0.4,
  side: T.DoubleSide,
});
// [strip, dye]. Dark enamel is lacquer, so it stays above the 30 sRGB floor.
const brass = ["hammer", "f6cf98"],
  cord = ["rope", "f6cf98"],
  bone = ["enamel", "ecdcb6"],
  jet = ["enamel", "544d74"],
  ruby = ["enamel", "c4482c"],
  jade = ["enamel", "2f9c84"],
  violet = ["enamel", "7a5fb8"],
  coal = ["ember", "ffffff"],
  aurora = ["frost", "ffffff"],
  dusk = ["storm", "ffffff"];
const V = T.Vector3;

function forge(rig, index) {
  const components = new Map();
  let joint;
  function bind(name) {
    joint = name;
    if (!components.has(name)) components.set(name, []);
  }
  // Rows of points become one strip-mapped shell. Flat keeps gem facets crisp.
  function shell(rows, [strip, dye], { along = false, flat = false } = {}) {
    rows = rows.map((r) => [...r, r[0]]);
    const n = rows.length,
      m = rows[0].length,
      [a, b] = strips[strip],
      pos = [],
      uv = [],
      faces = [];
    let run = 0;
    rows.forEach((row, j) => {
      if (j) run += row[0].distanceTo(rows[j - 1][0]);
      row.forEach((p, i) => {
        const k = i / (m - 1),
          w = 1 - Math.abs(2 * k - 1);
        pos.push(p.x, p.y, p.z);
        uv.push(
          (along ? run : k * 0.3) / 2,
          (a + 2 + (b - a - 4) * (along ? w : j / (n - 1))) / 1024,
        );
        if (i && j) {
          const o = j * m + i;
          faces.push(o - m - 1, o - 1, o - m, o - m, o - 1, o);
        }
      });
    });
    let geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    geo.setIndex(faces);
    if (flat) {
      const split = geo.toNonIndexed();
      geo.dispose();
      geo = split;
      geo.computeVertexNormals();
    } else {
      geo.computeVertexNormals();
      const nor = geo.attributes.normal;
      for (let j = 0; j < n; j++) {
        const s = j * m,
          e = s + m - 1,
          q = new V().fromBufferAttribute(nor, s);
        q.add(new V().fromBufferAttribute(nor, e)).normalize();
        nor.setXYZ(s, q.x, q.y, q.z);
        nor.setXYZ(e, q.x, q.y, q.z);
      }
      const split = geo.toNonIndexed();
      geo.dispose();
      geo = split;
    }
    const c = new T.Color("#" + dye),
      col = new Float32Array(geo.attributes.position.count * 3);
    for (let i = 0; i < col.length; i += 3) c.toArray(col, i);
    geo.setAttribute("color", new T.BufferAttribute(col, 3));
    components.get(joint).push(geo);
  }
  // Table-cut stone in a raised brass bezel, or a plain boss for metal.
  function gem([x, y, z], [w, h, d], skin, tilt = 0) {
    const out = new V(x, 0, z < 0 ? z - 0.2 : z + 0.05).normalize();
    if (Math.abs(x) < 0.01) out.set(0, 0, z < -0.2 ? -1 : 1);
    if (d > w && d > h) out.set(0, 1, 0);
    const up = Math.abs(out.y) > 0.9 ? new V(0, 0, 1) : new V(0, 1, 0),
      right = up.clone().cross(out).normalize();
    up.copy(out).cross(right);
    if (d > w && d > h) [h, d] = [d, h];
    const c = new V(x, y, z),
      boss = skin[0] === "enamel",
      count = boss ? 14 : 8;
    const ring = (s, t) =>
      Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2 + tilt;
        return c
          .clone()
          .addScaledVector(right, Math.sin(a) * w * s)
          .addScaledVector(up, Math.cos(a) * h * s)
          .addScaledVector(out, t * d);
      });
    // Joint bosses are domed lacquer with a turned rim, not cut stones.
    if (boss) {
      shell(
        [-0.9, -0.55, -0.1, 0.35, 0.7, 0.93, 1].map((t) =>
          ring(Math.sqrt(Math.max(1e-5, 1 - t * t)), t),
        ),
        skin,
      );
      shell([ring(1, -0.18), ring(1.1, -0.1), ring(1.1, 0.06), ring(0.98, 0.16)], brass);
      return;
    }
    shell([ring(1.24, -0.8), ring(1.28, 0.1), ring(1.1, 0.5), ring(0.98, 0.3)], brass, { flat: true });
    shell([ring(1, 0.2), ring(0.94, 0.6), ring(0.55, 1), ring(0.001, 1)], skin, { flat: true });
  }
  // Swept blade: two concave flutes meet at a raised spine, thin edges, and a
  // cord inlay along the crest.
  const section = [
    [-1, 0],
    [-0.7, 0.3],
    [-0.26, 0.5],
    [0, 1],
    [0.26, 0.5],
    [0.7, 0.3],
    [1, 0],
    [0.5, -0.48],
    [0, -0.62],
    [-0.5, -0.48],
  ];
  function quill(path, width, depth, skin, inlay) {
    const line = new T.CatmullRomCurve3(path.map((p) => new V(...p)));
    const rows = [],
      crest = [];
    for (let i = 0; i <= 10; i++) {
      const t = i / 10,
        point = line.getPointAt(t),
        axis = line.getTangentAt(t);
      const u = new V().crossVectors(axis, new V(0, 0, 1)).normalize();
      const v = new V().crossVectors(u, axis);
      const w = Math.max(
        0.004,
        (0.43 + 0.83 * Math.sin(t * Math.PI)) * (1 - t ** 1.45),
      );
      rows.push(
        section.map(([x, y]) =>
          point
            .clone()
            .addScaledVector(u, width * w * x)
            .addScaledVector(v, depth * w * y),
        ),
      );
      crest.push(rows[i][3].clone());
    }
    shell(rows, skin, { along: true });
    if (inlay) {
      tube(crest, width * 0.095, inlay === brass ? cord : inlay);
      // A turned collar seats the blade at its root.
      const root = rows[0].map((p) => p.clone().sub(line.getPointAt(0)));
      const at = (t, s) => root.map((p) => p.clone().multiplyScalar(s).add(line.getPointAt(t)));
      shell([at(0, 1.05), at(0.02, 1.32), at(0.09, 1.42), at(0.12, 1.2)], brass);
    }
  }
  function tube(points, r, skin, sides = 6) {
    const line = new T.CatmullRomCurve3(points),
      n = Math.max(10, points.length),
      frames = line.computeFrenetFrames(n);
    shell(
      Array.from({ length: n + 1 }, (_, i) => {
        const p = line.getPointAt(i / n);
        return Array.from({ length: sides }, (_, k) => {
          const a = (k / sides) * Math.PI * 2;
          return p
            .clone()
            .addScaledVector(frames.normals[i], Math.cos(a) * r)
            .addScaledVector(frames.binormals[i], Math.sin(a) * r);
        });
      }),
      skin,
      { along: true },
    );
  }
  const wire = (points, r, skin) =>
    tube(
      points.map((p) => new V(...p)),
      r,
      skin,
    );
  const sides = [-1, 1];
  if (index === 1) {
    // Ashkeeper. Swept volcanic horns, overlapping cheek blades, pinions,
    // and a dark breastplate with an exposed ember in its throat.
    bind("head");
    for (const s of sides) {
      for (let i = 0; i < 3; i++) {
        const h = 0.27 * i;
        quill(
          [
            [0.105 * s, 2.25 + h * 0.33, 1.22],
            [0.31 * s, 2.24 + h * 0.6, 1.09],
            [(0.58 - 0.06 * i) * s, 2.21 + h, 0.87],
            [(0.65 - 0.115 * i) * s, 2.28 + h * 1.28, 0.58],
          ],
          0.122,
          0.115,
          i === 2 ? bone : jet,
          brass,
        );
      }
      quill(
        [
          [0, 2.45, 1.58],
          [0.15 * s, 2.5, 1.38],
          [0.26 * s, 2.59, 1.14],
        ],
        0.074,
        0.08,
        jet,
        brass,
      );
    }
    gem([0, 2.475, 1.405], [0.071, 0.074, 0.13], coal);
    bind("chest");
    for (const s of sides) {
      for (let i = 0; i < 3; i++) {
        const y = 1.04 + i * 0.17;
        quill(
          [
            [0, y - 0.15, 0.605],
            [0.28 * s, y, 0.55],
            [0.47 * s, y + 0.1, 0.31],
            [0.49 * s, y + 0.19, -0.05],
          ],
          0.13,
          0.076,
          jet,
          brass,
        );
      }
      quill(
        [
          [0.33 * s, 1.42, 0.31],
          [0.53 * s, 1.67, 0.2],
          [0.61 * s, 1.95, -0.09],
        ],
        0.14,
        0.115,
        ruby,
        brass,
      );
    }
    // Dorsal furnace crest, tallest between the wings.
    for (let i = 0; i < 5; i++) {
      const z = 0.06 - i * 0.17,
        y = 1.86 - 0.035 * i,
        rise = [0.4, 0.56, 0.62, 0.5, 0.34][i];
      quill(
        [
          [0, y - 0.14, z],
          [0, y + rise * 0.5, z - 0.06],
          [0, y + rise, z - 0.26],
        ],
        0.07,
        0.17,
        i % 2 ? ruby : jet,
        brass,
      );
    }
    gem([0, 1.225, 0.624], [0.126, 0.24, 0.08], ruby);
    gem([0, 1.235, 0.672], [0.088, 0.196, 0.055], coal);
    for (let s of sides) {
      bind(s < 0 ? "wing2_L" : "wing2_R");
      gem([0.729 * s, 1.923, -0.022], [0.144, 0.136, 0.148], jet);
      gem([0.74 * s, 1.98, 0.088], [0.085, 0.085, 0.05], brass);
      quill(
        [
          [0.685 * s, 1.89, 0],
          [0.805 * s, 2.064, -0.068],
          [1.18 * s, 2.252, -0.36],
        ],
        0.106,
        0.09,
        jet,
        brass,
      );
      for (let i = 0; i < 3; i++) {
        const z = -0.12 - i * 0.19;
        quill(
          [
            [s * (0.76 + i * 0.08), 1.89, z],
            [s * (0.935 + i * 0.08), 2.12 - i * 0.043, z - 0.15],
            [s * (1.13 + i * 0.08), 2.16 - i * 0.043, z - 0.4],
          ],
          0.084,
          0.07,
          ruby,
          brass,
        );
      }
    }
  } else if (index === 2) {
    // Nightweaver. Eight patinated knee spurs and a cathedral of turquoise
    // chitin opening over the abdomen.
    for (let s of sides)
      for (let [i, [x, y, z]] of [
        [0.368, 1.144, 0.735],
        [0.604, 1.099, 0.402],
        [0.608, 1.077, -0.038],
        [0.359, 1.121, -0.427],
      ].entries()) {
        bind("tibia" + (i + 1) + (s < 0 ? "_L" : "_R"));
        gem([s * x, y, z], [0.084, 0.108, 0.091], jet);
        quill(
          [
            [s * x, y - 0.09, z + 0.02],
            [s * (x + 0.047), y + 0.079, z],
            [s * (x + 0.17), y + 0.175, z - 0.109],
          ],
          0.083,
          0.067,
          jade,
          brass,
        );
        gem([s * x, y, z + 0.079], [0.036, 0.04, 0.026], aurora);
      }
    bind("abdomen");
    for (let i = 0; i < 5; i++) {
      const z = -0.38 - i * 0.138,
        y = 0.98 + Math.sin(0.76 * i) * 0.176;
      for (let s of sides) {
        quill(
          [
            [0, y, z],
            [s * 0.237, y - 0.012, z - 0.06],
            [s * 0.36, y - 0.14, z - 0.01],
            [s * 0.399, y - 0.317, z + 0.04],
          ],
          0.084,
          0.102,
          jet,
          brass,
        );
        quill(
          [
            [s * 0.17, y - 0.02, z],
            [s * 0.26, y + 0.089, z - 0.06],
            [s * 0.342, y + 0.145, z - 0.18],
          ],
          0.055,
          0.066,
          jade,
          cord,
        );
      }
      gem([0, y + 0.022, z], [0.054, 0.048, 0.088], aurora);
    }
    bind("hips");
    for (let s of sides) {
      quill(
        [
          [0, 0.72, 0.34],
          [0.145 * s, 0.79, 0.32],
          [0.26 * s, 0.95, 0.165],
        ],
        0.095,
        0.067,
        jet,
        brass,
      );
      quill(
        [
          [s * 0.113, 0.572, 0.404],
          [s * 0.18, 0.523, 0.502],
          [s * 0.139, 0.411, 0.602],
          [s * 0.07, 0.38, 0.609],
        ],
        0.05,
        0.05,
        bone,
      );
    }
  } else {
    // Eclipse Regent. The notched nimbus follows the skull, while the
    // layered funerary gorget and cuffs follow the upper body independently.
    bind("head");
    for (let s of sides) {
      for (let i = 0; i < 7; i++) {
        const a = 0.27 + i * 0.287,
          ray = (r) => [s * r * Math.sin(a), 1.97 + r * Math.cos(a), -0.062];
        quill(
          [ray(0.31), ray(0.415), ray(i % 2 ? 0.51 : 0.625)],
          0.064,
          0.031,
          jet,
          brass,
        );
      }
      wire(
        [
          [0, 2.41, -0.061],
          [s * 0.314, 2.28, -0.061],
          [s * 0.438, 1.96, -0.061],
          [s * 0.32, 1.67, -0.061],
        ],
        0.016,
        cord,
      );
    }
    bind("chest");
    for (let s of sides)
      for (let i = 0; i < 4; i++) {
        const y = 1.343 + i * 0.082;
        quill(
          [
            [0, y, 0.209],
            [s * 0.174, y + 0.124, 0.177],
            [s * 0.257, y + 0.21, 0.066],
            [s * 0.366, y + 0.226, -0.04],
          ],
          0.061,
          0.05,
          jet,
          brass,
        );
      }
    // Mourning pauldrons, swagged chains and a split tabard.
    for (const s of sides) {
      for (let i = 0; i < 3; i++)
        quill(
          [
            [s * (0.2 + 0.03 * i), 1.62 - 0.07 * i, 0.08],
            [s * (0.36 + 0.05 * i), 1.72 - 0.08 * i, 0.02],
            [s * (0.54 + 0.07 * i), 1.66 - 0.11 * i, -0.08],
          ],
          0.085,
          0.07,
          i % 2 ? violet : jet,
          brass,
        );
      for (const low of [0, 1])
        wire(
          [
            [s * 0.3, 1.52, 0.16],
            [s * 0.17, 1.36 - 0.1 * low, 0.24],
            [0, 1.3 - 0.13 * low, 0.26],
          ],
          0.011,
          cord,
        );
    }
    gem([0, 1.58, 0.235], [0.068, 0.123, 0.038], violet);
    gem([0, 1.58, 0.258], [0.051, 0.104, 0.031], dusk);
    for (let s of sides) {
      bind(s < 0 ? "forearm_L" : "forearm_R");
      for (let i = 0; i < 3; i++)
        quill(
          [
            [s * 0.358, 1.308, 0.391],
            [s * (0.423 + 0.036 * i), 1.393, 0.306],
            [s * (0.491 + 0.055 * i), 1.566 - i * 0.05, 0.224],
          ],
          0.045,
          0.037,
          jet,
          brass,
        );
    }
  }
  return [...components].map(([name, parts]) => {
    const joint = rig.getObjectByName(name);
    const geometry = mergeGeometries(parts);
    geometry.applyMatrix4(joint.matrixWorld.clone().invert());
    parts.forEach((g) => g.dispose());
    return { name, geometry };
  });
}

export function dressWarden(rig, index, loom = plain) {
  if (!cache.has(index)) cache.set(index, forge(rig, index));
  for (let { name, geometry } of cache.get(index)) {
    const piece = new T.Mesh(geometry, loom);
    piece.castShadow = true;
    piece.name = "Armour_" + name;
    rig.getObjectByName(name).add(piece);
  }
}
