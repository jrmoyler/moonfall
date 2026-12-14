import { equipmentActions } from "./equipment-actions.js";
import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

const { PI, sin, cos } = Math,
  tau = 2 * PI;
const brass = 0xe1ab54,
  bronze = 0x995430,
  leather = 0x5d3027,
  ivory = 0xffeacf,
  ink = 0x251c32,
  steel = 0x8e9db7;
const v = (p) => new T.Vector3(...p);
const up = new T.Vector3(0, 1, 0);
const sides = [-1, 1];

// Bake rigid parts together, retaining pivots for flapping wings, lids and orbitals.
export function equipmentModel(id) {
  const n = Number(id.slice(4)),
    family = id.slice(0, 3);
  const tint = {
    B06: [
      0x63cdff, 0xce69ff, 0xffc95c, 0xff6b17, 0xacffff, 0x53deff, 0xbaffff,
      0xffedb1, 0x60ff94,
    ],
    B10: [
      0x42ecff, 0xffb229, 0xffbcff, 0xff8124, 0xff1940, 0x16aaff, 0xffc047,
      0xff8631, 0xffdb5a,
    ],
    B13: [
      0x50daff, 0xff5212, 0x69ebff, 0xea4bff, 0x9effff, 0xffc533, 0x33f992,
      0x37ffbf, 0xffc262,
    ],
  }[family]?.[n - 1];
  if (!tint) throw new RangeError(id);
  const root = new T.Group(),
    wings = [],
    fingers = [],
    lit = [],
    batches = new Map(),
    animations = [];
  root.name = id;
  let parent = root;
  function pivot(x, y, z, fn) {
    const p = new T.Group();
    root.add(p);
    p.position.set(x, y, z);
    parent = p;
    animations.push((...args) => fn(p, ...args));
    return p;
  }
  function add(g, c, x, y, z, orientation) {
    if (orientation) g.applyQuaternion(orientation);
    g.translate(x, y, z);
    const mode =
      c === tint
        ? "lit"
        : c === glass
          ? "glass"
          : c === brass || c === bronze || c === steel
            ? "metal"
            : "matte";
    const colors = new Float32Array(g.attributes.position.count * 3);
    const col = new T.Color(c === glass ? 0xb8eaff : c);
    for (let i = 0; i < colors.length; i += 3) col.toArray(colors, i);
    g.setAttribute("color", new T.BufferAttribute(colors, 3));
    if (!batches.has(parent)) batches.set(parent, {});
    const batch = batches.get(parent);
    (batch[mode] ??= []).push(g.index ? g.toNonIndexed() : g);
  }
  const glass = Symbol();
  function egg(c, x, y, z, a, b = a, d = a) {
    add(new T.SphereGeometry(1, 10, 7).scale(a, b, d), c, x, y, z);
  }
  function gem(c, x, y, z, a, b = a, d = a) {
    add(new T.OctahedronGeometry().scale(a, b, d), c, x, y, z);
  }
  function box(c, x, y, z, a, b, d, r = 0) {
    add(new T.BoxGeometry(a, b, d).rotateZ(r), c, x, y, z);
  }
  function line(c, a, b, r, s = r, k = 9) {
    const delta = v(b).sub(v(a)),
      mid = v(a).lerp(v(b), 0.5);
    add(
      new T.CylinderGeometry(s, r, delta.length(), k),
      c,
      ...mid.toArray(),
      new T.Quaternion().setFromUnitVectors(up, delta.normalize()),
    );
  }
  function path(c, pts, r) {
    add(
      new T.TubeGeometry(
        new T.CatmullRomCurve3(pts.map(v)),
        pts.length * 3,
        r,
        6,
      ),
      c,
      0,
      0,
      0,
    );
  }
  function ring(c, x, y, z, r, w, rx = PI / 2, rz = 0) {
    add(new T.TorusGeometry(r, w, 6, 28).rotateX(rx).rotateZ(rz), c, x, y, z);
  }
  function lathe(c, profile, k = 16) {
    add(
      new T.LatheGeometry(
        profile.map(([y, r]) => new T.Vector2(r, y)),
        k,
      ),
      c,
      0,
      0,
      0,
    );
  }
  function orbit(y, r, w, angle, count = 4) {
    pivot(0, y, 0, (g, t, m, a) => {
      g.rotation.y = t * w;
      g.position.y = y + 0.025 * sin(t * 3) + 0.08 * a;
    });
    ring(brass, 0, 0, 0, r, 0.016, PI / 2, angle);
    for (let i = 0; i < count; i++) {
      let x = r * cos((i * tau) / count);
      gem(
        tint,
        x * cos(angle),
        x * sin(angle),
        r * sin((i * tau) / count),
        0.034,
        0.074,
        0.034,
      );
    }
    parent = root;
  }
  function focus() {
    switch (n) {
      case 1:
      case 5:
      case 6: {
        line(leather, [0, 0.07, 0], [0, 0.74, 0], 0.03, 0.022);
        for (const y of [0.08, 0.13, 0.48, 0.65, 0.72])
          line(brass, [0, y, 0], [0, y + 0.024, 0], 0.045, 0.04);
        gem(n === 6 ? brass : tint, 0, 0.05, 0, 0.045, 0.056);
        if (n === 1) {
          for (const s of sides)
            path(
              brass,
              [
                [s * 0.04, 0.67, 0],
                [-s * 0.015, 0.74, 0],
                [-s * 0.128, 0.85, 0],
                [-s * 0.108, 0.97, 0],
              ],
              0.019,
            );
          gem(tint, 0, 0.89, 0, 0.075, 0.145);
          orbit(0.81, 0.24, 0.85, 0.28, 6);
        } else if (n === 5) {
          for (let i = 0; i < 4; i++)
            ring(bronze, 0, 0.54 + i * 0.063, 0, 0.068 - i * 0.006, 0.013);
          path(
            bronze,
            Array.from({ length: 48 }, (_, i) => [
              0.033 * cos(i),
              0.15 + i * 0.006,
              0.033 * sin(i),
            ]),
            0.005,
          );
          gem(tint, 0, 0.88, 0, 0.079, 0.17);
          for (const s of sides)
            path(
              tint,
              [
                [0, 0.73, 0],
                [s * 0.115, 0.8, 0],
                [s * 0.079, 0.85, 0],
                [s * 0.14, 0.92, 0],
                [0, 1.04, 0],
              ],
              0.005,
            );
        } else {
          ring(brass, 0, 0.84, 0, 0.136, 0.024, 0);
          add(new T.IcosahedronGeometry(0.115, 0), tint, 0, 0.84, 0);
          for (let i = 0; i < 16; i++) {
            const a = (i * tau) / 16,
              r = i % 2 ? 0.208 : 0.281;
            line(
              brass,
              [0.145 * cos(a), 0.84 + 0.145 * sin(a), 0],
              [r * cos(a), 0.84 + r * sin(a), 0],
              0.034,
              0,
              5,
            );
          }
        }
        break;
      }
      case 2: {
        lathe(
          ink,
          [
            [0, 0],
            [0, 0.2],
            [0.35, 0.125],
            [0.45, 0.157],
            [0.45, 0],
          ],
          8,
        );
        for (let y of [0.04, 0.38])
          ring(brass, 0, y, 0, y < 0.1 ? 0.2 : 0.14, 0.028);
        egg(ink, 0, 0.53, 0, 0.19, 0.2, 0.097);
        for (let i = -2; i <= 2; i++) {
          const x = 0.074 * i;
          path(
            tint,
            [
              [x, 0.04, 0.19 - Math.abs(x) * 0.42],
              [x * 0.45, 0.2, 0.15],
              [x * 0.8, 0.36, 0.105],
              [x * 0.53, 0.54, 0.086],
              [x, 0.64, 0.06],
            ],
            0.009,
          );
          if (i === 2) continue;
          const a = (i + 0.5) * 0.091,
            h = 0.82 + 0.16 * cos(a * 10);
          gem(brass, a, 0.644, 0.062, 0.052, 0.067, 0.044);
          const length = h - 0.638;
          const joint = pivot(a, 0.638, 0, () => {});
          fingers.push(joint);
          line(ink, [0, 0, 0], [0, length * 0.57, 0], 0.047, 0.043);
          line(
            bronze,
            [0, length * 0.15, 0],
            [0, length * 0.44, 0],
            0.049,
            0.044,
          );
          ring(tint, 0, length * 0.45, 0, 0.044, 0.008);
          const tip = pivot(0, length * 0.57, 0, () => {});
          joint.add(tip);
          joint.userData.tip = tip;
          line(ink, [0, 0, 0], [0, length * 0.54, 0], 0.041, 0.031);
          line(
            bronze,
            [0, length * 0.26, 0],
            [0, length * 0.54, 0.005],
            0.043,
            0.03,
          );
          gem(brass, 0, 0.03, 0.034, 0.035, 0.048, 0.015);
          parent = root;
        }
        egg(tint, 0, 0.529, 0.099, 0.088, 0.09, 0.037);
        ring(brass, 0, 0.529, 0.103, 0.09, 0.013, 0);
        for (const s of sides) {
          path(
            bronze,
            [
              [0.12 * s, 0.06, 0.168],
              [0.084 * s, 0.24, 0.147],
              [0.145 * s, 0.38, 0.081],
            ],
            0.018,
          );
          gem(brass, 0.1 * s, 0.24, 0.145, 0.042, 0.065, 0.018);
        }
        const thumb = pivot(0.131, 0.46, 0, () => {});
        fingers.push(thumb);
        line(ink, [0, 0, 0], [0.12, 0.115, 0.047], 0.072, 0.046);
        line(bronze, [0.12, 0.115, 0.047], [0.126, 0.204, 0.081], 0.047, 0.03);
        parent = root;
        break;
      }
      case 3:
        lathe(
          brass,
          [
            [0, 0],
            [0, 0.32],
            [0.07, 0.32],
            [0.13, 0.2],
            [0.19, 0.31],
            [0.19, 0],
          ],
          10,
        );
        ring(tint, 0, 0.14, 0, 0.24, 0.025);
        add(new T.IcosahedronGeometry(0.341, 1), glass, 0, 0.56, 0);
        gem(tint, 0, 0.56, 0, 0.162, 0.269);
        orbit(0.56, 0.444, 0.88, 0.48);
        orbit(0.56, 0.401, -0.72, -0.86, 2);
        break;
      case 4: {
        box(ivory, 0, 0.48, 0, 0.71, 0.886, 0.186);
        for (const s of sides) {
          box(0x49215c, 0, 0.48, s * 0.114, 0.77, 0.96, 0.067);
          ring(steel, 0, 0.48, s * 0.166, 0.17, 0.024, 0);
          egg(tint, 0, 0.48, s * 0.171, 0.168, 0.113, 0.045);
          egg(ink, 0, 0.48, s * 0.212, 0.031, 0.092, 0.014);
          for (const j of sides)
            for (const k of sides) {
              gem(
                steel,
                j * 0.304,
                0.48 + k * 0.394,
                s * 0.147,
                0.097,
                0.106,
                0.018,
              );
              gem(tint, j * 0.304, 0.48 + k * 0.394, s * 0.161, 0.024);
              line(
                steel,
                [j * 0.12, 0.48 + k * 0.12, s * 0.151],
                [j * 0.304, 0.48 + k * 0.394, s * 0.151],
                0.008,
              );
            }
        }
        line(0x442157, [-0.368, 0, 0], [-0.368, 0.96, 0], 0.146);
        for (const y of [0.08, 0.24, 0.72, 0.88])
          ring(bronze, -0.368, y, 0, 0.146, 0.013);
        box(0x9620ad, -0.169, 0.012, 0, 0.09, 0.25, 0.011, 0.18);
        break;
      }
      case 7: {
        path(
          leather,
          [
            [-0.28, 0, 0],
            [-0.21, 0.32, 0.02],
            [-0.084, 0.587, -0.04],
            [0, 0.92, 0],
          ],
          0.044,
        );
        path(
          0x417632,
          [
            [-0.28, 0.024, 0.024],
            [-0.151, 0.29, 0],
            [-0.171, 0.4, -0.051],
            [-0.07, 0.52, 0.025],
            [0.02, 0.92, 0],
          ],
          0.015,
        );
        const blade = [
          [0, 0.88, 0],
          [0.17, 0.81, 0],
          [0.32, 0.656, 0],
          [0.39, 0.46, 0],
          [0.4, 0.267, 0],
        ];
        for (let i = 0; i < 4; i++)
          line(
            tint,
            blade[i],
            blade[i + 1],
            0.11 - 0.025 * i,
            i === 3 ? 0 : 0.085 - 0.025 * i,
            4,
          );
        for (const s of sides)
          for (let i = 0; i < 3; i++)
            line(
              0x6ea433,
              [0, 0.86, 0],
              [s * (0.23 - 0.05 * i), 0.81 + i * 0.1, s * 0.045],
              0.045,
              0,
              5,
            );
        break;
      }
      case 8: {
        lathe(
          ink,
          [
            [0, 0],
            [0, 0.29],
            [0.16, 0.17],
            [0.53, 0.33],
            [0.69, 0.26],
            [0.69, 0],
          ],
          8,
        );
        for (let i = 0; i < 5; i++)
          ring(
            steel,
            0,
            0.16 + i * 0.13,
            0,
            0.18 + 0.045 * Math.min(i, 2),
            0.02,
          );
        egg(ivory, 0, 0.46, 0.265, 0.17, 0.166, 0.127);
        box(ivory, 0, 0.36, 0.34, 0.169, 0.125, 0.086);
        for (const s of sides) {
          egg(ink, s * 0.075, 0.459, 0.36, 0.072, 0.064, 0.04);
          egg(tint, s * 0.075, 0.459, 0.39, 0.047, 0.041, 0.023);
          gem(ink, s * 0.025, 0.339, 0.384, 0.011, 0.044, 0.01);
        }
        gem(tint, 0, 0.797, 0, 0.14, 0.237);
        orbit(0.59, 0.456, -0.56, 0.278, 6);
        break;
      }
      case 9: {
        for (const y of [0.054, 0.945]) {
          line(brass, [0, y - 0.045, 0], [0, y + 0.045, 0], 0.347, 0.347, 10);
          ring(bronze, 0, y, 0, 0.34, 0.014);
        }
        for (let i = 0; i < 4; i++) {
          let x = 0.303 * cos((i * PI) / 2),
            z = 0.303 * sin((i * PI) / 2);
          line(brass, [x, 0.075, z], [x, 0.945, z], 0.02);
          for (const y of [0.221, 0.779]) egg(bronze, x, y, z, 0.04);
        }
        lathe(glass, [
          [0.09, 0.211],
          [0.2, 0.239],
          [0.31, 0.224],
          [0.47, 0.041],
          [0.53, 0.041],
          [0.69, 0.224],
          [0.8, 0.239],
          [0.91, 0.211],
        ]);
        lathe(tint, [
          [0.097, 0],
          [0.097, 0.204],
          [0.21, 0.21],
          [0.32, 0.011],
          [0.56, 0.011],
          [0.7, 0.179],
          [0.7, 0],
        ]);
        orbit(0.5, 0.438, 0.62, 0.194);
        break;
      }
    }
  }
  function loot() {
    if (n <= 3) {
      const shell = [0, leather, ivory, 0x4b308e][n];
      box(shell, 0, 0.28, 0, 1.18, 0.53, 0.74);
      for (const y of [0.081, 0.501]) box(brass, 0, y, 0, 1.24, 0.095, 0.78);
      for (const s of sides) {
        for (const k of sides)
          box(brass, s * 0.543, 0.295, k * 0.34, 0.107, 0.59, 0.091);
        add(
          new T.TorusGeometry(0.11, 0.027, 6, 18).rotateY(PI / 2),
          bronze,
          s * 0.624,
          0.29,
          0,
        );
        box(brass, s * 0.606, 0.394, 0, 0.082, 0.067, 0.12);
        if (n === 2) {
          path(
            brass,
            [
              [s * 0.45, 0.134, 0.379],
              [s * 0.368, 0.286, 0.379],
              [s * 0.204, 0.361, 0.379],
              [s * 0.111, 0.51, 0.379],
            ],
            0.019,
          );
          gem(0x192b6e, s * 0.208, 0.287, 0.39, 0.055, 0.09, 0.022);
        }
        if (n === 1)
          for (const y of [0.163, 0.272, 0.381])
            box(ink, 0, y, s * 0.372, 1.14, 0.01, 0.01);
      }
      pivot(0, 0.548, -0.36, (g, t, m, a) => (g.rotation.x = -1.63 * a));
      box(n === 1 ? 0x551835 : 0x172958, 0, -0.005, 0.36, 1.08, 0.01, 0.63);
      box(shell, 0, 0.057, 0.36, 1.18, 0.114, 0.72);
      add(
        new T.CylinderGeometry(0.36, 0.36, 1.18, 12, 1, false, 0, PI).rotateZ(
          PI / 2,
        ),
        shell,
        0,
        0.114,
        0.36,
      );
      for (const s of sides)
        for (const x of [0.244, 0.549]) {
          add(
            new T.TorusGeometry(0.355, 0.046, 6, 16, PI).rotateY(PI / 2),
            brass,
            x * s,
            0.114,
            0.36,
          );
          for (const z of [0, 0.72])
            box(brass, x * s, 0.067, z, 0.089, 0.15, 0.08);
        }
      gem(brass, 0, 0.034, 0.758, 0.196, 0.213, 0.068);
      gem(tint, 0, 0.034, 0.812, 0.114, 0.132, 0.04);
      parent = root;
      if (n === 3) orbit(0.524, 0.831, 0.8, 0.319, 7);
    } else if (n === 4) {
      add(new T.DodecahedronGeometry(0.318, 0), 0x7b3b32, 0, 0.37, 0);
      for (let i = 0; i < 11; i++) {
        const x = 0.293 * cos(i * 2.4),
          z = 0.293 * sin(i * 2.4);
        line(
          i % 2 ? tint : 0xe2441a,
          [x, 0.36, z],
          [x * 0.77 + 0.22, 0.795 + 0.304 * sin(i * 4), z * 0.84],
          0.073,
          0,
          5,
        );
      }
      ring(tint, 0, 0.293, 0, 0.306, 0.025);
    } else if (n <= 6) {
      const k = n === 5 ? 20 : 6;
      lathe(
        glass,
        [
          [0, 0],
          [0, 0.205],
          [0.106, 0.293],
          [0.369, 0.364],
          [0.565, n === 5 ? 0.314 : 0.364],
          [0.714, 0.146],
          [0.89, 0.146],
          [0.89, 0],
        ],
        k,
      );
      lathe(
        tint,
        [
          [0.021, 0],
          [0.021, 0.191],
          [0.124, 0.284],
          [0.362, 0.341],
          [0.53, n === 5 ? 0.302 : 0.341],
          [0.53, 0],
        ],
        k,
      );
      line(leather, [0, 0.819, 0], [0, 1, 0], 0.123, 0.141);
      ring(steel, 0, 0.849, 0, 0.161, 0.031);
      for (let i = 0; i < k; i++) {
        let a = (i * tau) / k;
        if (n === 5) {
          if (i % 2 === 0)
            ring(
              brass,
              0.316 * sin(a),
              0.267,
              0.316 * cos(a),
              0.089,
              0.014,
              PI / 2,
              0.43,
            );
        } else {
          line(
            steel,
            [0.314 * sin(a), 0.182, 0.314 * cos(a)],
            [0.37 * sin(a), 0.547, 0.37 * cos(a)],
            0.017,
          );
        }
      }
    } else if (n === 7) {
      line(ivory, [0, 0.102, 0], [0, 0.9, 0], 0.129, 0.129);
      for (const y of [0.049, 0.95]) gem(brass, 0, y, 0, 0.057, 0.063);
      for (const y of [0.118, 0.5, 0.882])
        line(brass, [0, y - 0.037, 0], [0, y + 0.037, 0], 0.148, 0.148);
      for (const s of sides)
        box(bronze, s * 0.082, 0.348, 0.14, 0.094, 0.29, 0.014, s * 0.243);
      gem(bronze, 0, 0.5, 0.141, 0.11, 0.109, 0.053);
      gem(tint, 0, 0.5, 0.177, 0.066, 0.066, 0.037);
    } else if (n === 8) {
      lathe(
        brass,
        [
          [0, 0],
          [0, 0.4],
          [0.09, 0.4],
          [0.189, 0.281],
          [0.19, 0],
        ],
        10,
      );
      add(new T.IcosahedronGeometry(0.294), tint, 0, 0.563, 0);
      orbit(0.56, 0.443, 0.82, 0.476, 10);
      orbit(0.56, 0.476, -0.73, -0.52, 10);
    } else {
      lathe(
        leather,
        [
          [0, 0],
          [0, 0.266],
          [0.38, 0.414],
          [0.628, 0.414],
          [0.84, 0.261],
          [1, 0.291],
          [1, 0.216],
          [0.824, 0.2],
          [0.76, 0],
        ],
        12,
      );
      for (const [y, r] of [
        [0.04, 0.277],
        [0.28, 0.377],
        [0.42, 0.411],
        [0.6, 0.411],
        [0.736, 0.337],
        [0.954, 0.284],
      ])
        ring(brass, 0, y, 0, r, 0.027);
      for (const s of sides) {
        ring(bronze, 0.39 * s, 0.643, 0, 0.11, 0.026, 0);
        ring(brass, 0, 0.509, 0, 0.425, 0.018, PI / 2, s * 0.413);
        for (let i = -4; i <= 4; i++)
          gem(
            tint,
            0.418 * sin(i * 0.37),
            0.51,
            s * 0.418 * cos(i * 0.37),
            0.031,
            0.062,
            0.031,
          );
      }
    }
  }
  function glider() {
    const body = [
      0,
      0x815034,
      0x432456,
      bronze,
      0xc73411,
      0x3e94b6,
      ink,
      0x7cbae6,
      0xe6e6ff,
      0x705032,
    ][n];
    const trim = [
      0,
      ivory,
      0x9951d3,
      ivory,
      0xff9820,
      0x77dfec,
      brass,
      0xc5eeff,
      0xacb7f9,
      0x659037,
    ][n];
    if (n === 6) {
      egg(brass, 0, 0.11, 0, 0.412, 0.096, 1.264);
      egg(body, 0, 0.156, 0, 0.38, 0.076, 1.194);
      for (const s of sides) {
        box(leather, 0, 0.239, s * 0.404, 0.492, 0.081, 0.186);
        path(
          steel,
          [
            [-0.201, 0.243, s * 0.404],
            [-0.112, 0.362, s * 0.404],
            [0.153, 0.362, s * 0.404],
            [0.201, 0.243, s * 0.404],
          ],
          0.032,
        );
        line(
          steel,
          [s * 0.166, 0.154, -0.19],
          [s * 0.59, 0.154, -0.86],
          0.145,
          0,
          4,
        );
        line(
          tint,
          [s * 0.166, 0.126, -0.876],
          [s * 0.26, 0.141, -1.7],
          0.127,
          0,
          6,
        );
      }
      for (const z of [-0.795, 0, 0.795]) ring(tint, 0, 0.231, z, 0.119, 0.012);
      return;
    }
    if (n === 9) {
      for (const s of sides)
        for (let i = 0; i < 5; i++) {
          line(
            i % 2 ? 0xcc7033 : 0x8c9d39,
            [s * 0.12, 0.52, -0.33],
            [s * (0.12 + i * 0.061), 0.6 + i * 0.02, -1.7 + i * 0.14],
            0.118,
            0,
            5,
          );
        }
    }
    egg(body, 0, 0.484, 0, 0.323, 0.309, 0.786);
    egg(trim, 0, 0.39, 0.02, 0.288, 0.233, 0.73);
    egg(leather, 0, 0.746, -0.036, 0.255, 0.115, 0.332);
    for (const s of sides)
      path(
        brass,
        [
          [s * 0.2, 0.722, -0.33],
          [s * 0.221, 0.773, 0.06],
          [s * 0.211, 0.905, 0.211],
        ],
        0.025,
      );
    if (n === 3) {
      for (const s of sides) {
        add(
          new T.TorusGeometry(0.168, 0.029, 6, 16).rotateY(PI / 2),
          brass,
          s * 0.321,
          0.441,
          0.302,
        );
        line(
          bronze,
          [s * 0.29, 0.441, 0.302],
          [s * 0.365, 0.441, 0.302],
          0.118,
          0.09,
        );
      }
      line(steel, [0, 0.484, 0.374], [0, 0.484, 0.936], 0.35, 0.209, 12);
      line(brass, [0, 0.484, 0.917], [0, 0.484, 0.984], 0.18, 0.156);
      for (const s of sides) {
        line(
          bronze,
          [s * 0.22, 0.561, -0.461],
          [s * 0.216, 0.68, -1.011],
          0.116,
          0.145,
        );
        line(
          tint,
          [s * 0.216, 0.68, -1.012],
          [s * 0.216, 0.683, -1.033],
          0.116,
        );
        for (let j = 0; j < 9; j++)
          gem(
            brass,
            s * 0.321,
            0.441 + 0.149 * sin((tau * j) / 9),
            0.302 + 0.149 * cos((tau * j) / 9),
            0.05,
            0.059,
            0.062,
          );
      }
    } else if (n === 5) {
      for (const s of sides)
        egg(tint, s * 0.185, 0.544, 0.596, 0.06, 0.038, 0.086);
      for (const s of sides)
        path(
          trim,
          [
            [s * 0.174, 0.546, 0.492],
            [s * 0.327, 0.424, 0.832],
            [s * 0.312, 0.526, 1.1],
          ],
          0.075,
        );
      line(trim, [0, 0.471, -0.412], [0, 0.585, -1.65], 0.174, 0.016);
    } else {
      const h = [0, 0.69, 0.516, 0, 0.773, 0, 0, 0.625, 1.032, 0.57][n];
      if (n === 8) {
        egg(steel, 0, h - 0.181, 1.246, 0.126, 0.105, 0.122);
        for (let j = 0; j < 7; j++)
          line(
            trim,
            [0, h + 0.076 - j * 0.04, 0.806 - j * 0.053],
            [0, h + 0.212 - j * 0.042, 0.57 - j * 0.062],
            0.091,
            0.009,
          );
        for (const s of sides)
          path(
            brass,
            [
              [0, h + 0.15, 1.016],
              [s * 0.097, h + 0.177, 1.048],
              [s * 0.125, h + 0.27, 1.069],
            ],
            0.022,
          );
      }
      if (n === 2 || n === 7) {
        for (let i = 0; i < 7; i++) {
          let z = -0.68 - i * 0.14;
          line(
            i % 2 ? tint : trim,
            [0, 0.493, z],
            [0, 0.676 + i * 0.021, z - 0.186],
            0.068,
            0,
            4,
          );
        }
        gem(trim, 0, 0.583, -1.565, 0.129, 0.12, 0.295);
      }
      if (n === 4) {
        for (let j = -3; j <= 3; j++) {
          line(
            j % 2 === 0 ? tint : trim,
            [j * 0.041, 0.469, -0.569],
            [j * 0.183, 0.598, -2.032 + Math.abs(j) * 0.254],
            0.122,
            0,
          );
          line(
            tint,
            [j * 0.034, h + 0.068, 0.89],
            [j * 0.082, h + 0.385, 0.552 + j * 0.052],
            0.078,
            0,
          );
        }
      }
      if (n === 9)
        for (const s of sides) {
          path(
            leather,
            [
              [s * 0.107, h, 0.814],
              [s * 0.23, h + 0.27, 0.75],
              [s * 0.182, h + 0.44, 0.508],
              [s * 0.371, h + 0.589, 0.273],
            ],
            0.041,
          );
          line(
            leather,
            [s * 0.183, h + 0.434, 0.493],
            [s * 0.132, h + 0.623, 0.39],
            0.036,
            0.007,
          );
          for (let i = 0; i < 3; i++)
            gem(
              trim,
              s * (0.19 + 0.051 * i),
              h + 0.449 + i * 0.07,
              0.491 - i * 0.079,
              0.074,
              0.115,
              0.041,
            );
        }
      line(body, [0, 0.459, 0.262], [0, h, 0.86], 0.306, 0.164);
      egg(n === 1 ? ivory : body, 0, h, 0.886, 0.213, 0.203, 0.309);
      line(
        n === 1 || n === 4 ? brass : body,
        [0, h, 0.99],
        [0, h - 0.152, 1.328],
        0.166,
        0.054,
      );
      for (const s of sides) {
        egg(ink, s * 0.151, h + 0.011, 1.032, 0.051, 0.058, 0.063);
        egg(tint, s * 0.184, h + 0.022, 1.055, 0.024, 0.029, 0.04);
        if ([2, 7, 8].includes(n))
          line(
            trim,
            [s * 0.107, h + 0.114, 0.89],
            [s * 0.226, h + 0.397, 0.616],
            0.089,
            0,
          );
        if (n !== 8)
          for (let j = 0; j < 4; j++)
            line(
              n === 1 ? ivory : trim,
              [s * 0.106, h + 0.123, 0.987 - j * 0.134],
              [s * 0.228, h + 0.178, 0.553 - j * 0.11],
              0.095,
              0,
              6,
            );
        if (n !== 4)
          for (const z of [2, 7].includes(n) ? [-0.413] : [-0.413, 0.412]) {
            const joint = [s * 0.232, 0.204, z - 0.068];
            line(body, [s * 0.168, 0.47, z], joint, 0.12, 0.071);
            line(
              n === 1 ? brass : trim,
              joint,
              [s * 0.252, 0.054, z + 0.088],
              0.063,
              0.048,
            );
            line(
              ink,
              [s * 0.252, 0.054, z + 0.088],
              [s * 0.252, 0.041, z + 0.184],
              0.061,
              0.015,
            );
          }
      }
      for (let j = -2; j <= 2; j++)
        path(
          j === 0 ? body : trim,
          [
            [0, 0.491, -0.41],
            [j * 0.043, 0.431, -0.814],
            [j * 0.071, 0.371, -1.111],
            [j * 0.103, 0.612, -1.591 + 0.106 * Math.abs(j)],
          ],
          j === 0 ? 0.087 : 0.043,
        );
    }
    for (const s of sides) {
      pivot(
        0.175 * s,
        0.656,
        0.157,
        (p, t, m, a) =>
          (p.rotation.z =
            s *
            ([0, 0.29, 0.033, 0.083, 0.54, -0.06, 0, 0.32, 0.42, 0.228][n] +
              (0.108 + 0.198 * m) * sin(t * (n === 3 ? 9 : 4.33)) +
              0.32 * a)),
      );
      wings.push(parent);
      const membrane = [2, 3, 5, 7].includes(n);
      const wrist = [
        s * 0.829,
        n === 7 ? 0.492 : 0.18,
        n === 2 ? 0.478 : 0.137,
      ];
      line(body, [0, 0, 0], wrist, 0.144, 0.093);
      line(brass, wrist, [s * 1.861, 0.374, -0.151], 0.068, 0.012);
      if (membrane) {
        const edge = [
          [0, 0, -0.42],
          [s * 0.425, -0.061, n === 2 ? -1.356 : -0.933],
          [s * 1.053, 0.024, -0.757],
          [s * 1.486, 0.145, n === 5 ? -0.436 : -0.594],
          [s * 1.861, 0.374, -0.151],
        ];
        const points = [];
        for (let i = 0; i < edge.length; i++) {
          let p = edge[i],
            q = edge[i - 1] ?? [0, 0, 0],
            mid = v(p)
              .lerp(v(q), 0.5)
              .lerp(v(wrist), n === 5 ? 0.04 : 0.18)
              .toArray();
          points.push(...wrist, ...q, ...mid, ...wrist, ...mid, ...p);
          line(n === 3 ? bronze : body, wrist, p, 0.041, 0.012);
        }
        const geo = new T.BufferGeometry();
        geo.setAttribute("position", new T.Float32BufferAttribute(points, 3));
        geo.setAttribute(
          "uv",
          new T.Float32BufferAttribute(
            new Float32Array((points.length / 3) * 2),
            2,
          ),
        );
        geo.computeVertexNormals();
        add(geo, n === 5 ? 0x405fa5 : trim, 0, 0, 0);
        for (let j = 0; j < 5; j++) {
          const p = edge[j];
          if (n === 5) {
            for (let k = 1; k < 5; k++) {
              const a = v(wrist).lerp(v(p), k * 0.18);
              gem(k % 2 ? tint : ivory, a.x, a.y + 0.036, a.z, 0.027);
            }
          } else if (n === 7) {
            line(
              tint,
              p,
              [p[0] + s * 0.083, p[1] + 0.128, p[2] - 0.166],
              0.056,
              0,
              5,
            );
          } else if (n === 2) {
            line(tint, wrist, p, 0.014, 0.005, 5);
            gem(0xc084f9, p[0], p[1], p[2], 0.038, 0.065, 0.079);
          } else {
            gem(bronze, p[0], p[1], p[2], 0.048);
          }
        }
      } else {
        for (let i = 0; i < 13; i++) {
          const f = i / 12,
            x = 0.078 + f * 0.924,
            y = 0.219 * f,
            z = 0.112 * f;
          line(
            n === 9
              ? i % 2
                ? 0xd77131
                : 0xb35d2d
              : n === 4 && i % 3 === 1
                ? tint
                : i % 3 === 1
                  ? body
                  : trim,
            [s * x, y, z],
            [s * (x + 0.895 * f), y + 0.201 * f, z - 0.785 + 0.493 * f],
            0.145,
            0,
            6,
          );
          line(
            i % 3 === 0 ? trim : body,
            [s * x, y + 0.038, z],
            [s * (x + 0.562 * f), y + 0.168 * f + 0.042, z - 0.464 + 0.302 * f],
            0.118,
            0,
            6,
          );
        }
      }
      if (n === 9) {
        for (let j = 0; j < 6; j++)
          line(
            0x569943,
            [s * (0.25 + j * 0.19), 0.15 + j * 0.028, 0],
            [s * (0.45 + j * 0.205), 0.34 + j * 0.03, -0.22],
            0.079,
            0,
            5,
          );
      }
      for (let j = 0; j < 3; j++)
        gem(
          tint,
          s * (0.423 + j * 0.252),
          0.216 + j * 0.041,
          -0.115,
          0.073,
          0.023,
          0.121,
        );
      parent = root;
    }
  }

  if (family === "B13") focus();
  else if (family === "B06") glider();
  else loot();
  const body = new T.Group();
  body.name = "Rig";
  for (const p of [...root.children]) body.add(p);
  root.add(body);
  const group = (name) => {
    const p = new T.Group();
    p.name = name;
    parent = p;
    root.add(p);
    return p;
  };
  const pose = equipmentActions({
    family,
    n,
    group,
    body,
    wings,
    tint,
    gem,
    box,
    path,
    line,
    ring,
    egg,
    add,
  });
  for (const [p, batch] of batches)
    for (const [mode, geos] of Object.entries(batch)) {
      const mat =
        mode === "lit"
          ? new T.MeshStandardMaterial({
              color: tint,
              emissive: tint,
              emissiveIntensity: 0.43,
              roughness: 0.21,
              flatShading: true,
            })
          : new T.MeshStandardMaterial({
              vertexColors: true,
              metalness: mode === "metal" ? 0.62 : 0.07,
              roughness: mode === "matte" ? 0.67 : 0.284,
              side: T.DoubleSide,
              ...(mode === "glass"
                ? { transparent: true, opacity: 0.31, depthWrite: false }
                : {}),
            });
      const mesh = new T.Mesh(mergeGeometries(geos), mat);
      if (mode === "lit") lit.push(mat);
      (p === root ? body : p).add(mesh);
    }
  let start = -Infinity,
    previous = 0,
    last = -Infinity;
  const duration = family === "B06" ? 1 : family === "B10" ? 1.45 : 0.82;
  function animate(f, t, m, active) {
    const lift =
      n === 3 && family === "B10"
        ? Math.max(0, Math.min(1, (f - 2) * 1.5, 8 - f))
        : Math.max(0, Math.min(1, (f - 2) / 3));
    for (const update of animations) update(t, m, family === "B10" ? lift : 0);
    for (let j = 0; j < fingers.length; j++) {
      const spread = [
        0.3, 0.5, 1, 0.65, 0.88, 0.96, 0.8, 1, 0.73, 0.58, 0.31, 0.18, 0.06,
        0.11, 0.22, 0.33,
      ];
      const k = Math.floor(f),
        open = spread[k] + (spread[Math.min(k + 1, 15)] - spread[k]) * (f - k);
      const joint = fingers[j];
      joint.rotation.z = (1.5 - j) * (0.03 + open * 0.257);
      joint.rotation.x = (1 - open) * (1.25 - 0.075 * j);
      if (joint.userData.tip)
        joint.userData.tip.rotation.x = (1 - open) * 1.43 + 0.12;
    }
    const power = pose(f, t, active);
    for (const mat of lit) mat.emissiveIntensity = 0.43 + power * 1.26;
  }
  root.userData.tick = (t, m = 0, a = 0) => {
    const signal = family === "B06" ? m : a;
    if (
      signal > 0 &&
      (signal > previous + 0.001 || t - last > 0.21 || t < last)
    )
      start = t;
    previous = signal;
    last = t;
    const frame = ((t - start) * 15) / duration;
    animate(frame <= 15 ? frame : 0, t, m, frame <= 15);
  };
  root.userData.frame = (frame) => {
    const f = Math.max(0, Math.min(15, frame));
    animate(f, (f * duration) / 15, 1, true);
  };
  root.userData.tick(0);
  return root;
}
