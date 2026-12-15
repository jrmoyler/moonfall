import { sitePoses } from "./site-poses.js";
// Active poses from the seventh panels. Rigid assemblies are baked per joint
// so the moving rings, jaws and conduits can animate without per-part draws.
import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
const pi = Math.PI,
  tau = 2 * pi,
  V = T.Vector3;
const gold = 0xe0a555,
  brass = 0x986132,
  iron = 0x354254,
  pale = 0xffde95,
  white = 0xffffff,
  rock = 0x9b9489,
  bark = 0x654433,
  leaf = 0x79b742,
  night = 0x291539;
const colors = {
  3: [, , , , , , , 0x93bcff, 0xffdf88, 0xbc6cff],
  15: [
    ,
    0x58eaff,
    0xff6020,
    0x8aeaff,
    0x82e8ff,
    0xe387ff,
    0xffdd79,
    0x80f439,
    0xffc755,
    0xffb665,
  ],
  16: [
    ,
    0x39dfff,
    0xff570a,
    0x62ddff,
    0x7eeaff,
    0xde5dff,
    0xffe774,
    0x84ff4f,
    0xffcf62,
    0xff8326,
  ],
  17: [
    ,
    0x73fbff,
    0xffd069,
    0x19fdea,
    0xa8fff6,
    0xffcc56,
    0x46ffff,
    0xffdb85,
    0xffc665,
    0x73eaff,
  ],
};
export function totemModel(id) {
  const [b, n] = id.slice(1).split("_").map(Number),
    c = colors[b]?.[n];
  if (!c) throw new RangeError(id);
  const root = new T.Group(),
    jobs = [],
    batches = new Map();
  root.name = id;
  const mats = [
    new T.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.48,
      metalness: 0.28,
      flatShading: true,
    }),
    new T.MeshBasicMaterial({ vertexColors: true }),
    new T.MeshBasicMaterial({
      vertexColors: true,
      side: T.DoubleSide,
      transparent: true,
      opacity: 0.22,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
  ];
  let current = root;
  function joint(x, y, z, build, animate) {
    const parent = current,
      node = (current = new T.Group());
    node.position.set(x, y, z);
    parent.add(node);
    build();
    current = parent;
    jobs.push((t, a) => animate(node, t, a));
  }
  function shape(g, col, x, y, z, k = 0, rx = 0, ry = 0, rz = 0) {
    const v = g.index ? g.toNonIndexed() : g;
    if (v !== g) g.dispose();
    v.deleteAttribute("uv");
    v.rotateZ(rz);
    v.rotateX(rx);
    v.rotateY(ry);
    v.translate(x, y, z);
    const count = v.attributes.position.count,
      values = new Float32Array(count * 3),
      color = new T.Color(col);
    for (let i = 0; i < count; i++) color.toArray(values, i * 3);
    v.setAttribute("color", new T.BufferAttribute(values, 3));
    if (!batches.has(current)) batches.set(current, [[], [], []]);
    batches.get(current)[k].push(v);
  }
  const box = (x, y, z, w, h, d, col, k = 0, rz = 0, ry = 0, rx = 0) =>
    shape(new T.BoxGeometry(w, h, d), col, x, y, z, k, rx, ry, rz);
  const cone = (x, y, z, top, base, h, col, k = 0, s = 8, rz = 0, rx = 0) =>
    shape(new T.CylinderGeometry(top, base, h, s), col, x, y, z, k, rx, 0, rz);
  const ring = (x, y, z, r, d, col, k = 0, rx = pi / 2, ry = 0, s = 32) =>
    shape(new T.TorusGeometry(r, d, 5, s), col, x, y, z, k, rx, ry);
  const gem = (x, y, z, r, h, col, k = 0, rz = 0) =>
    shape(
      new T.OctahedronGeometry(r).scale(1, h / r, 1),
      col,
      x,
      y,
      z,
      k,
      0,
      0,
      rz,
    );
  const orb = (x, y, z, r, col, k = 0) =>
    shape(new T.IcosahedronGeometry(r, 1), col, x, y, z, k);
  function line(points, d, col, k = 0) {
    const path = new T.CatmullRomCurve3(points.map((p) => new V(...p)));
    shape(
      new T.TubeGeometry(path, points.length * 3, d, 5, false),
      col,
      0,
      0,
      0,
      k,
    );
  }
  function around(N, r, f, offset = 0) {
    for (let i = 0; i < N; i++) {
      const a = (i * tau) / N + offset;
      f(r * Math.sin(a), r * Math.cos(a), a, i);
    }
  }
  function gear(x, y, z, r) {
    ring(x, y, z, r, 0.035, gold, 0, 0);
    ring(x, y, z, r * 0.4, 0.024, brass, 0, 0);
    around(12, r, (u, v, a, i) => {
      box(x + u, y + v, z, 0.04, 0.1, 0.069, gold, 0, -a);
      if (i % 3 === 0)
        box(x + u * 0.6, y + v * 0.6, z, 0.03, r * 0.7, 0.03, brass, 0, -a);
    });
  }
  function coiled(x, z, y, h) {
    cone(x, y + h * 0.4, z, 0.058, 0.125, h * 0.8, brass);
    for (let j = 0; j < 5; j++)
      ring(x, y + h * (0.34 + 0.1 * j), z, 0.088, 0.015, pale, 1);
    orb(x, y + h * 0.85, z, 0.09, gold);
  }
  function column(h) {
    cone(0, h / 2 + 0.2, 0, 0.12, 0.245, h, c, 2, 24);
    around(7, 0.12, (x, z, a, i) =>
      gem(
        x,
        0.3 + h * 0.42,
        z,
        0.042,
        h * (0.35 + i * 0.02),
        i % 2 ? white : c,
        1,
      ),
    );
  }
  function armillary(y, r) {
    for (const dir of [-1, 1])
      ring(0, y, 0, r, 0.032, gold, 0, pi * 0.34, dir * 0.82);
    ring(0, y, 0, r * 0.68, 0.013, c, 1);
  }
  // Cut stone plinth with joint lines, raised rim and illuminated inlay.
  const split = (b === 15 || b === 16) && (n === 2 || n === 9);
  cone(0, 0.048, 0, 0.99, 1.02, 0.095, iron);
  cone(0, 0.105, 0, 0.94, 0.99, 0.048, rock);
  cone(0, 0.15, 0, 0.92, 0.92, 0.05, split ? c : iron, split ? 1 : 0);
  for (let i = 0; i < 8; i++)
    shape(
      new T.CylinderGeometry(
        0.91,
        0.94,
        0.063,
        1,
        1,
        false,
        (i * pi) / 4 + 0.014,
        pi / 4 - 0.028,
      ),
      split ? 0x766051 : i % 2 ? 0x95918a : rock,
      0,
      0.193,
      0,
    );
  ring(0, 0.228, 0, 0.81, 0.013, brass, 0, pi / 2, 0, 8);
  around(
    8,
    0.735,
    (x, z, a) => {
      box(x, 0.227, z, 0.065, 0.01, 0.065, c, 1, 0, a + pi / 4);
      box(x, 0.235, z, 0.033, 0.01, 0.033, iron, 0, 0, a + pi / 4);
    },
    pi / 8,
  );
  const assembly = new T.Group();
  root.add(assembly);
  current = assembly;
  if (b === 3) {
    if (n === 7) {
      for (let i = -4; i <= 4; i++) {
        const x = i * 0.21;
        orb(
          x,
          1.12 + 0.08 * Math.cos(i * 4),
          0,
          0.216,
          i % 2 ? iron : 0x6d7e9e,
        );
        orb(x, 1.06, 0.11, 0.138, 0x93a3bf);
        line(
          [
            [x, 0.24, 0],
            [x + 0.083, 0.62, 0.05],
            [x - 0.05, 1, 0],
          ],
          0.103,
          c,
          2,
        );
        if (i % 2 === 0)
          line(
            [
              [x, 1, 0.18],
              [x - 0.11, 0.72, 0.21],
              [x + 0.09, 0.66, 0.17],
              [x - 0.04, 0.24, 0.19],
            ],
            0.014,
            c,
            1,
          );
      }
    } else if (n === 8) {
      shape(
        new T.SphereGeometry(0.94, 24, 12, 0, tau, 0, pi / 2),
        c,
        0,
        0.22,
        0,
        2,
      );
      ring(0, 0.23, 0, 0.94, 0.024, c, 1);
      around(10, 0.94, (x, z, a) =>
        shape(
          new T.TorusGeometry(0.937, 0.006, 4, 18, pi / 2),
          c,
          0,
          0.22,
          0,
          1,
          0,
          a,
        ),
      );
      for (const a of [0.36, 0.73, 1.08])
        ring(0, 0.22 + 0.94 * Math.sin(a), 0, 0.94 * Math.cos(a), 0.007, c, 1);
    } else {
      orb(0, 0.98, 0, 0.314, 0x130827);
      ring(0, 0.98, 0, 0.32, 0.022, c, 1, 0);
      joint(
        0,
        0.98,
        0,
        () => {
          ring(0, 0, 0, 0.51, 0.022, white, 1, 1.25);
          ring(0, 0, 0, 0.69, 0.028, c, 1, 1.94);
          around(7, 0.79, (x, z, a, i) =>
            gem(x, 0.17 * Math.sin(i * 3), z, 0.049, 0.094, rock, 0, a),
          );
        },
        (g, t) => (g.rotation.y = t),
      );
    }
  }
  if (b === 15) {
    if (n === 1) {
      cone(0, 0.288, 0, 0.26, 0.33, 0.13, gold);
      ring(0, 0.354, 0, 0.19, 0.025, c, 1);
      shape(
        new T.SphereGeometry(0.94, 24, 12, 0, tau, 0, pi / 2),
        c,
        0,
        0.225,
        0,
        2,
      );
      const geo = new T.IcosahedronGeometry(0.935, 1),
        p = geo.attributes.position;
      for (let i = 0; i < p.count; i += 3) {
        for (let j = 0; j < 3; j++) {
          const a = new V().fromBufferAttribute(p, i + j),
            v = new V().fromBufferAttribute(p, i + ((j + 1) % 3));
          if (
            a.y < -0.001 ||
            v.y < -0.001 ||
            a.x > v.x ||
            (a.x === v.x && a.y > v.y)
          )
            continue;
          line(
            [
              [a.x, a.y + 0.225, a.z],
              [v.x, v.y + 0.225, v.z],
            ],
            0.007,
            c,
            1,
          );
        }
      }
      geo.dispose();
    } else if (n === 2 || n === 3) {
      for (let i = -4; i <= 4; i++) {
        const x = i * 0.214,
          h = 0.62 + 0.33 * Math.cos(i * 1.7) ** 2;
        if (n === 2) {
          cone(x, 0.308, 0, 0.074, 0.15, 0.23, 0x522f25);
          gem(x, 0.35 + h * 0.45, 0, 0.16, h * 0.56, c, 1, 0.13 * Math.sin(i));
          gem(x, 0.38 + h * 0.25, 0.09, 0.085, h * 0.34, 0xffda57, 1, -0.12);
        } else {
          cone(
            x,
            0.225 + h * 0.44,
            0,
            0.121,
            0.168,
            h * 0.87,
            i % 2 ? 0x85dfff : 0x489acb,
            0,
            5,
          );
          gem(x, 0.22 + h * 0.85, 0, 0.145, 0.24, 0xabf8ff, 0, -0.095 * i);
          gem(x, 0.39, 0.154, 0.105, 0.2, c, 0, 0.37);
        }
      }
    } else if (n === 7) {
      for (let i = -1; i <= 1; i++) {
        const x = i * 0.54;
        line(
          [
            [x - 0.23, 0.22, 0.14],
            [x + 0.21, 0.8, -0.1],
            [x, 0.99, 0],
            [x - 0.23, 0.79, 0.12],
            [x + 0.2, 0.22, -0.11],
          ],
          0.078,
          bark,
        );
        line(
          [
            [x - 0.22, 0.24, 0.215],
            [x + 0.19, 0.81, -0.02],
            [x, 0.98, 0.07],
            [x - 0.2, 0.78, 0.2],
          ],
          0.02,
          c,
          1,
        );
        for (let j = -2; j <= 2; j++)
          cone(
            x + j * 0.12,
            1.072 - j * j * 0.057,
            0,
            0,
            0.054,
            0.2,
            pale,
            0,
            5,
            -j * 0.55,
          );
      }
    } else if (n === 9) {
      for (let j = 0; j < 5; j++)
        for (let i = 0; i < 7; i++)
          box(
            (i - 3) * 0.286 + (j % 2) * 0.093,
            0.301 + 0.151 * j,
            0,
            0.277,
            0.143,
            0.31,
            (i + j) % 3 ? 0x978471 : 0xb39a80,
          );
      for (let i = -3; i <= 3; i++)
        for (const s of [-1, 1])
          box(i * 0.3, 1.05, s * 0.105, 0.166, 0.15, 0.105, rock);
      for (const s of [-1, 1]) {
        box(0.65 * s, 0.495, 0.284, 0.125, 0.57, 0.112, iron, 0, 0, 0, -0.41);
        box(0.65 * s, 0.267, 0.37, 0.21, 0.088, 0.21, gold);
      }
    } else {
      box(0, 0.73, 0, 1.85, 0.98, 0.039, c, 2);
      for (const s of [-1, 1]) {
        const x = 0.92 * s;
        if (n === 4) coiled(x, 0, 0.223, 1.24);
        else {
          box(x, 0.73, 0, 0.076, 1.05, 0.113, n === 5 ? night : gold);
          gem(x, 1.25, 0, 0.097, 0.161, n === 5 ? 0x8243ad : gold);
          box(
            0,
            0.733 + s * 0.49,
            0,
            1.816,
            0.045,
            0.056,
            n === 5 ? night : gold,
          );
        }
        if (n === 8) for (const y of [0.29, 1.18]) gear(x, y, 0.073, 0.156);
      }
      if (n === 4 || n === 8) {
        for (let i = 0; i < 6; i++) {
          const x = -0.9 + i * 0.305;
          if (n === 4)
            line(
              [
                [x, 0.28, 0],
                [x + 0.13, 0.72, 0],
                [x - 0.06, 0.83, 0],
                [x + 0.22, 1.2, 0],
              ],
              0.012,
              c,
              1,
            );
          else
            for (const s of [-1, 1])
              box(x + 0.14, 0.73, 0, 0.009, 1.03, 0.014, c, 1, s * 0.34);
        }
      } else if (n === 5) {
        for (let i = 0; i < 4; i++)
          ring(0, 0.72, 0, 0.113 + i * 0.103, 0.014, c, 1, 0);
      } else
        for (let j = -1; j <= 1; j++) {
          box(j * 0.61, 0.723, 0, 0.03, 1, 0.07, gold);
          for (let i = 1; i < 3; i++)
            ring(j * 0.61, 0.72, 0.031, 0.127 * i, 0.015, c, 1, 0, 0, 4);
        }
    }
  }
  if (b === 16) {
    if (n === 1 || n === 4) {
      around(
        4,
        0.42,
        (x, z, a) => box(x, 0.426, z, 0.123, 0.47, 0.14, gold, 0, 0, a, -0.39),
        pi / 4,
      );
      cone(0, 0.63, 0, 0.436, 0.33, 0.139, iron);
      ring(0, 0.704, 0, 0.36, 0.03, c, 1);
      if (n === 1) {
        joint(
          0,
          1.13,
          0,
          () => {
            armillary(0, 0.58);
            gem(0, 0, 0, 0.231, 0.416, c, 1);
          },
          (g, t) => (g.rotation.y = t * 0.86),
        );
      } else {
        cone(0, 1.041, 0, 0.048, 0.09, 0.78, iron);
        orb(0, 1.48, 0, 0.085, gold);
        ring(0, 1.17, 0, 0.584, 0.04, gold);
        orb(0, 1.17, 0, 0.181, c, 1);
        around(6, 0.55, (x, z, a) => {
          box(x * 0.5, 1.17, z * 0.5, 0.031, 0.038, 0.55, iron, 0, 0, a);
          line(
            [
              [x, 1.17, z],
              [x * 1.43, 0.89, z * 1.38],
              [x, 0.84, z],
              [x * 1.52, 0.245, z * 1.42],
            ],
            0.014,
            c,
            1,
          );
        });
      }
    } else if (n === 2 || n === 7) {
      const plant = n === 7,
        skin = plant ? bark : iron;
      if (plant) {
        around(7, 0.72, (x, z) =>
          line(
            [
              [x, 0.226, z],
              [x * 0.6, 0.34, z * 0.55],
              [0, 0.36, 0],
            ],
            0.058,
            bark,
          ),
        );
        line(
          [
            [0, 0.27, 0],
            [0.13, 0.58, 0],
            [-0.13, 0.99, 0],
            [0, 1.2, 0],
          ],
          0.145,
          bark,
        );
        for (let i = 0; i < 5; i++)
          gem(
            (i % 2 ? 1 : -1) * 0.25,
            0.48 + i * 0.135,
            -0.03,
            0.103,
            0.26,
            leaf,
            0,
            i % 2 ? -1 : 1,
          );
      } else {
        cone(0, 0.577, 0, 0.349, 0.484, 0.69, skin);
        for (const y of [0.31, 0.81])
          ring(0, y, 0, 0.5 - 0.168 * y, 0.052, brass);
        ring(0, 0.56, 0.421, 0.17, 0.055, gold, 0, 0);
        orb(0, 0.56, 0.39, 0.166, c, 1);
        for (const s of [-1, 1])
          cone(0.493 * s, 0.638, 0, 0.079, 0.091, 0.53, brass, 0, 7, -s * 0.49);
      }
      orb(0, 1.163, -0.04, 0.324, skin);
      orb(0, 1.171, 0.153, 0.181, c, 1);
      orb(0, 1.171, 0.295, 0.089, plant ? 0xd5ff81 : 0xffd366, 1);
      for (const side of [-1, 1]) {
        gem(
          0.199 * side,
          1.397,
          0.215,
          0.069,
          0.157,
          plant ? leaf : brass,
          0,
          -0.85 * side,
        );
        gem(0.132 * side, 1.331, 0.369, 0.033, 0.083, c, 1, -1.21 * side);
      }
      for (const s of [-1, 1]) {
        gem(s * 0.23, 1.333, 0.189, 0.062, 0.121, c, 1, -s * 0.96);
        gem(
          s * 0.245,
          1.446,
          -0.119,
          0.113,
          0.299,
          plant ? leaf : brass,
          0,
          -s * 0.72,
        );
        joint(
          0,
          1.17,
          0.029,
          () => {
            box(0, 0.153 * s, 0.237, 0.43, 0.105, 0.431, skin);
            for (const d of [-1, 1])
              for (let i = 0; i < 3; i++)
                cone(
                  0.162 * d,
                  0.076 * s,
                  0.406 - i * 0.122,
                  s > 0 ? 0.04 : 0,
                  s > 0 ? 0 : 0.04,
                  0.129,
                  pale,
                  0,
                  5,
                );
          },
          (g, t, a) =>
            (g.rotation.x = -s * (0.213 + 0.09 * Math.sin(2 * t) + 0.19 * a)),
        );
      }
    } else if (n === 3) {
      around(8, 0.344, (x, z, a, i) =>
        gem(x, 0.44, z, 0.156, i % 2 ? 0.31 : 0.225, c),
      );
      gem(0, 1.136, 0, 0.36, 0.73, 0x91e8ff);
      for (const s of [-1, 1]) {
        gem(0.284 * s, 1.28, 0, 0.139, 0.401, 0x5dabdf, 0, -s * 0.45);
        box(0.129 * s, 1.213, 0.217, 0.229, 0.12, 0.104, iron, 0, 0.33 * s);
        box(0.129 * s, 1.21, 0.28, 0.174, 0.04, 0.041, white, 1, 0.33 * s);
      }
      gem(0, 1.05, 0.289, 0.08, 0.251, pale);
    } else if (n === 5) {
      orb(0, 1, 0, 0.27, night);
      orb(0, 1, 0.165, 0.163, c, 1);
      gem(0, 1, 0.319, 0.041, 0.12, white, 1);
      ring(0, 1, 0.207, 0.21, 0.014, c, 1, 0);
      for (const s of [-1, 1])
        gem(s * 0.28, 1, 0, 0.113, 0.45, 0x70449e, 0, -s * 0.17);
      gem(0, 1.423, 0, 0.08, 0.123, c, 1);
      around(8, 0.9, (x, z, a, i) =>
        line(
          [
            [0, 1, 0],
            [x * 0.49, 0.83, z * 0.38],
            [x * 0.73, 0.94, z * 0.69],
            [x, i % 2 ? 0.23 : 1.34, z],
          ],
          0.046,
          night,
        ),
      );
    } else if (n === 6) {
      gem(0, 1, 0, 0.246, 0.491, gold);
      gem(0, 1, 0.108, 0.169, 0.364, c, 1);
      ring(0, 1.603, 0, 0.24, 0.024, c, 1);
      for (const s of [-1, 1])
        joint(
          0.12 * s,
          0.95,
          0,
          () => {
            for (let i = 0; i < 6; i++)
              gem(
                s * (0.172 + 0.052 * i),
                0.075 * i,
                0,
                0.079,
                0.276 + 0.059 * i,
                i % 2 ? pale : gold,
                0,
                -s * 1.014,
              );
          },
          (g, t) => (g.rotation.z = s * 0.158 * Math.sin(t * 2)),
        );
    } else if (n === 9) {
      cone(0, 0.458, 0, 0.49, 0.563, 0.47, iron);
      cone(0, 0.726, 0, 0.38, 0.413, 0.226, c, 1);
      for (const s of [-1, 1]) {
        box(s * 0.413, 0.878, 0, 0.147, 0.825, 0.49, rock);
        gear(s * 0.458, 0.526, 0.266, 0.162);
      }
      cone(0, 1.168, 0, 0.381, 0.41, 0.78, iron, 0, 10, 0, pi / 2);
      ring(0, 1.168, 0.392, 0.288, 0.105, rock, 0, 0, 0, 10);
      orb(0, 1.168, 0.296, 0.189, c, 1);
    }
  }
  if ((b === 16 || b === 17) && n === 8) {
    for (const y of [0.367, 1.484]) {
      cone(0, y, 0, 0.336, 0.376, 0.112, gold);
      ring(0, y, 0, 0.297, 0.038, brass);
    }
    around(4, 0.28, (x, z) => cone(x, 0.927, z, 0.025, 0.025, 1.091, brass));
    cone(0, 1.163, 0, 0.216, 0.029, 0.475, c, 2, 16);
    cone(0, 0.683, 0, 0.029, 0.216, 0.486, c, 2, 16);
    cone(0, 0.567, 0, 0.015, 0.184, 0.257, pale, 1);
    cone(0, 1.081, 0, 0.118, 0.014, 0.302, pale, 1);
    cone(0, 0.784, 0, 0.009, 0.009, 0.353, c, 1);
    joint(
      0,
      0.927,
      0,
      () => {
        if (b === 17) armillary(0, 0.64);
        else {
          ring(0, 0, 0, 0.574, 0.053, gold);
          around(28, 0.628, (x, z, a) =>
            box(x, 0, z, 0.065, 0.095, 0.111, brass, 0, 0, a),
          );
        }
      },
      (g, t) => (g.rotation.y = t * 0.6),
    );
  }
  if (b === 17) {
    if (n === 1) {
      cone(0, 0.356, 0, 0.326, 0.463, 0.251, iron);
      cone(0, 1, 0, 0.128, 0.143, 0.864, rock, 0, 4);
      gem(0, 1.431, 0, 0.176, 0.187, pale);
      joint(
        0,
        0.994,
        0,
        () => armillary(0, 0.521),
        (g, t) => (g.rotation.y = t * 0.9),
      );
      column(1.72);
    } else if (n === 5) {
      // Eight locking plates unfold from tangential hinges to release the cache.
      const panels = [],
        steel = 0x97a8bb,
        edge = 0xc8d1db;
      cone(0, 0.314, 0, 0.68, 0.74, 0.17, iron);
      ring(0, 0.403, 0, 0.56, 0.037, brass, 0, pi / 2, 0, 8);
      around(8, 0.58, (x, z, a) => {
        box(x * 1.2, 0.29, z * 1.2, 0.19, 0.13, 0.31, brass, 0, 0, a);
        box(x * 1.2, 0.366, z * 1.2, 0.125, 0.034, 0.24, gold, 0, 0, a);
        const plate = new T.Group();
        assembly.add(plate);
        plate.position.set(x, 0.395, z);
        plate.rotation.order = "YXZ";
        plate.rotation.y = a;
        panels.push(plate);
        current = plate;
        cone(0, 0, 0, 0.073, 0.073, 0.399, brass, 0, 8, pi / 2);
        for (const side of [-1, 1]) {
          cone(side * 0.18, 0, 0, 0.088, 0.088, 0.047, gold, 0, 8, pi / 2);
          box(side * 0.149, 0.254, 0, 0.043, 0.49, 0.154, edge);
          box(side * 0.125, 0.592, 0, 0.038, 0.224, 0.16, edge, 0, side * 0.19);
          for (const y of [0.105, 0.44])
            orb(side * 0.127, y, 0.088, 0.023, brass);
        }
        box(0, 0.26, 0, 0.326, 0.51, 0.132, steel);
        box(0, 0.591, 0, 0.245, 0.23, 0.142, steel);
        box(0, 0.28, 0.076, 0.21, 0.324, 0.026, iron);
        box(0, 0.288, 0.092, 0.142, 0.239, 0.019, 0x53627a);
        box(0, 0.62, 0.079, 0.096, 0.038, 0.024, c, 1);
        box(0, 0.32, -0.082, 0.168, 0.524, 0.035, brass);
        box(0, 0.33, -0.104, 0.069, 0.411, 0.025, gold);
        current = assembly;
      });
      cone(0, 0.513, 0, 0.37, 0.41, 0.22, brass);
      ring(0, 0.6, 0, 0.336, 0.04, gold);
      for (const x of [-0.175, 0.175]) {
        gear(x, 0.75, 0.182, 0.117);
        gear(x, 0.75, -0.182, 0.117);
      }
      box(0, 0.734, 0, 0.521, 0.324, 0.422, 0x804322);
      box(0, 0.906, 0, 0.544, 0.046, 0.448, gold);
      box(0, 0.931, 0, 0.453, 0.018, 0.369, c, 1);
      for (const x of [-0.215, 0.215])
        box(x, 0.751, 0, 0.049, 0.321, 0.449, gold);
      const lid = new T.Group();
      assembly.add(lid);
      lid.position.set(0, 0.937, -0.218);
      current = lid;
      box(0, 0.074, 0.218, 0.541, 0.148, 0.436, iron);
      box(0, 0.142, 0.218, 0.501, 0.06, 0.396, steel);
      for (const x of [-0.216, 0.216])
        box(x, 0.087, 0.218, 0.055, 0.186, 0.457, brass);
      ring(0, 0.183, 0.218, 0.117, 0.024, gold);
      cone(0, 0.189, 0.218, 0.074, 0.097, 0.041, c, 1);
      current = assembly;
      assembly.userData.openPod = (f) => {
        panels.forEach((plate, i) => {
          const delay = (i % 2) * 0.42;
          plate.rotation.x =
            -0.308 +
            0.61 * T.MathUtils.smoothstep(f, 5.8 + delay, 7.15 + delay) +
            1.13 * T.MathUtils.smoothstep(f, 7.15 + delay, 9.22 + delay);
        });
        lid.rotation.x = -1.89 * T.MathUtils.smoothstep(f, 9, 11.4);
      };
    } else if (n === 2 || n === 9) {
      const h = n === 2 ? 0.45 : 0.71;
      cone(0, (0.226 + h) / 2, 0, 0.36, 0.436, h - 0.226, iron);
      ring(0, h, 0, 0.312, 0.05, gold);
      around(6, 0.465, (x, z, a) => {
        box(x, h * 0.5 + 0.11, z, 0.101, h * 0.76, 0.142, gold, 0, 0, a, -0.42);
        box(
          x * 1.174,
          h * 0.5 + 0.13,
          z * 1.174,
          0.053,
          h * 0.56,
          0.023,
          c,
          1,
          0,
          a,
          -0.42,
        );
      });
      if (n === 2) column(1.794);
      if (n === 9) {
        cone(0, 0.967, 0, 0.031, 0.078, 0.548, iron);
        for (let i = 0; i < 3; i++)
          ring(0, 0.77 + 0.145 * i, 0, 0.293 - 0.068 * i, 0.019, c, 1);
      }
    } else if (n === 3 || n === 6) {
      around(
        4,
        0.714,
        (x, z, a) => {
          cone(x, 0.526, z, 0.107, 0.103, 0.503, c, 1);
          for (const y of [0.314, 0.782])
            cone(x, y, z, 0.128, 0.141, 0.096, brass);
          line(
            [
              [x, 0.802, z],
              [x * 0.628, 0.939, z * 0.63],
              [x * 0.513, 0.898, z * 0.529],
              [x * 0.27, 1.081, z * 0.27],
            ],
            0.014,
            c,
            1,
          );
        },
        pi / 4,
      );
      ring(0, 1.075, 0, 0.253, 0.05, gold);
      if (n === 3) {
        cone(0, 0.689, 0, 0.15, 0.173, 0.906, iron);
        for (let i = 0; i < 4; i++)
          ring(0, 0.439 + i * 0.157, 0, 0.178, 0.021, c, 1);
      } else column(1.5);
    } else if (n === 4) {
      around(4, 0.765, (x, z) => {
        cone(x, 0.334, z, 0.114, 0.062, 0.213, gold);
        gem(x, 0.556, z, 0.073, 0.156, c, 1);
      });
      orb(0, 1.416, 0, 0.105, c, 2);
      cone(0, 1.12, 0, 0.161, 0.098, 0.327, c, 2);
      for (const s of [-1, 1]) {
        line(
          [
            [s * 0.122, 1.218, 0],
            [s * 0.226, 1, 0],
            [s * 0.31, 0.85, 0.05],
          ],
          0.041,
          c,
          2,
        );
        line(
          [
            [s * 0.061, 0.981, 0],
            [s * 0.088, 0.64, 0],
            [s * 0.081, 0.299, 0.017],
          ],
          0.056,
          c,
          2,
        );
      }
      ring(0, 1.062, 0, 0.477, 0.012, pale, 1);
    } else if (n === 7) {
      box(0, 0.62, 0, 0.832, 0.77, 0.832, iron);
      box(0, 1.013, 0, 0.8, 0.158, 0.799, c, 1);
      for (const side of [-1, 1]) {
        for (const end of [-1, 1]) {
          box(0.365 * side, 0.88, 0.367 * end, 0.153, 0.158, 0.153, gold);
          box(0.365 * side, 0.306, 0.367 * end, 0.153, 0.158, 0.153, brass);
        }
        ring(0.424 * side, 0.618, 0, 0.187, 0.029, gold, 0, 0, pi / 2);
      }
      for (const s of [-1, 1])
        for (const j of [-1, 1])
          box(0.38 * s, 0.615, 0.38 * j, 0.102, 0.781, 0.102, gold);
      ring(0, 0.62, 0.432, 0.217, 0.042, brass, 0, 0);
      box(0, 0.62, 0.446, 0.134, 0.218, 0.066, gold);
      joint(
        0,
        1,
        -0.431,
        () => {
          box(0, 0.123, 0.43, 0.892, 0.201, 0.892, rock);
          box(0, 0.047, 0.433, 0.912, 0.061, 0.916, brass);
          ring(0, 0.226, 0.434, 0.187, 0.032, gold);
          cone(0, 0.243, 0.434, 0.101, 0.136, 0.049, c, 1);
          for (const s of [-1, 1])
            box(0.237 * s, 0.128, 0.43, 0.094, 0.23, 0.918, gold);
        },
        (g, t, a) =>
          (g.rotation.x = -0.126 - 0.058 * Math.sin(t * 2) - a * 0.86),
      );
    }
  }
  joint(
    0,
    0.244,
    0,
    () => {
      ring(0, 0, 0, 0.614, 0.011, c, 1);
      around(8, 0.614, (x, z, a) =>
        box(x, 0, z, 0.044, 0.017, 0.094, c, 1, 0, a + pi / 4),
      );
    },
    (g, t, a) => {
      g.rotation.y = 0.32 * t;
      g.scale.setScalar(1 + 0.12 * a + 0.023 * Math.sin(t * 3));
    },
  );
  for (const [group, sets] of batches)
    sets.forEach((set, k) => {
      if (!set.length) return;
      const mesh = new T.Mesh(mergeGeometries(set), mats[k]);
      mesh.castShadow = k === 0;
      mesh.receiveShadow = k === 0;
      group.add(mesh);
      for (const geo of set) geo.dispose();
    });
  root.userData.tick = (t, moving = 0, attack = 0) => {
    for (const job of jobs) job(t, attack);
    mats[1].color.setScalar(1.13 + 0.24 * Math.sin(t * 3) + 1.24 * attack);
    mats[2].opacity = 0.226 + 0.036 * Math.sin(t * 2) + 0.216 * attack;
  };
  sitePoses(root, assembly, id);
  root.userData.tick(0);
  return root;
}
