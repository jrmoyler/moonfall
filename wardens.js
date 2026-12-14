import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// Sculpt in idle-pose model coordinates. Bake each cluster once into its joint
// frame so that skin animation, hit reactions and death all carry the armour.
const cache = new Map();
const enamel = new T.MeshStandardMaterial({
  vertexColors: true,
  metalness: 0.32,
  roughness: 0.35,
  side: T.DoubleSide,
});
const brass = "#f3bd63",
  bone = "#ffe6b4",
  jet = "#242039",
  gild = "#fff1ab",
  ruby = "#ed4a12",
  jade = "#15c58e",
  opal = "#b7fff5",
  iris = "#9671e6";
const V = T.Vector3;

function forge(rig, index) {
  const components = new Map();
  let joint;
  function bind(name) {
    joint = name;
    if (!components.has(name)) components.set(name, []);
  }
  function add(g, color) {
    let geo = g.index ? g.toNonIndexed() : g;
    if (geo !== g) g.dispose();
    geo.deleteAttribute("uv");
    geo.computeVertexNormals();
    const count = geo.attributes.position.count;
    const c = new T.Color(color);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) c.toArray(col, i * 3);
    geo.setAttribute("color", new T.BufferAttribute(col, 3));
    components.get(joint).push(geo);
  }
  function gem(center, radii, color, tilt = 0) {
    const g = new T.IcosahedronGeometry(1, 1);
    add(
      g
        .scale(...radii)
        .rotateZ(tilt)
        .translate(...center),
      color,
    );
  }
  // A swept asymmetric cross-section with a high central ridge.
  function quill(path, width, depth, color, inlay) {
    const line = new T.CatmullRomCurve3(path.map((p) => new V(...p)));
    const geo = new T.BufferGeometry(),
      pos = [],
      faces = [],
      crest = [];
    for (let i = 0; i <= 10; i++) {
      const t = i / 10,
        point = line.getPointAt(t),
        axis = line.getTangentAt(t);
      const u = new V().crossVectors(axis, new V(0, 0, 1)).normalize();
      const v = new V().crossVectors(u, axis);
      const w = (0.43 + 0.83 * Math.sin(t * Math.PI)) * (1 - t ** 1.45);
      for (let [x, y] of [
        [-1, 0],
        [0, 1],
        [1, 0],
        [0, -0.73],
      ]) {
        const p = point
          .clone()
          .addScaledVector(u, width * w * x)
          .addScaledVector(v, depth * w * y);
        pos.push(...p.toArray());
        if (y === 1) crest.push(p);
      }
      for (let j = 0; j < 4 && i > 0; j++) {
        const a = (i - 1) * 4 + j,
          b = (i - 1) * 4 + ((j + 1) % 4);
        faces.push(a, b, a + 4, b, b + 4, a + 4);
      }
    }
    geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    geo.setIndex(faces);
    add(geo, color);
    if (inlay)
      add(
        new T.TubeGeometry(new T.CatmullRomCurve3(crest), 10, width * 0.083, 5),
        inlay,
      );
  }
  function wire(points, r, color) {
    add(
      new T.TubeGeometry(
        new T.CatmullRomCurve3(points.map((p) => new V(...p))),
        16,
        r,
        6,
      ),
      color,
    );
  }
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
    gem([0, 2.475, 1.405], [0.071, 0.074, 0.13], ruby);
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
        jet,
        ruby,
      );
    }
    gem([0, 1.225, 0.624], [0.126, 0.24, 0.08], brass);
    gem([0, 1.235, 0.672], [0.088, 0.196, 0.055], ruby);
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
        gem([s * x, y, z + 0.079], [0.036, 0.04, 0.026], opal);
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
          jade,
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
          opal,
        );
      }
      gem([0, y + 0.022, z], [0.054, 0.048, 0.088], brass);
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
        0.012,
        brass,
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
    gem([0, 1.58, 0.235], [0.068, 0.123, 0.038], gild);
    gem([0, 1.58, 0.258], [0.051, 0.104, 0.031], iris);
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

export function dressWarden(rig, index) {
  if (!cache.has(index)) cache.set(index, forge(rig, index));
  for (let { name, geometry } of cache.get(index)) {
    const piece = new T.Mesh(geometry, enamel);
    piece.name = "Armour_" + name;
    rig.getObjectByName(name).add(piece);
  }
}
