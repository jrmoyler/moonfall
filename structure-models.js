import { sitePoses } from "./site-poses.js";
// Arena mechanisms. Batch the cast metal, masonry and luminous inlays per moving part.
import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
const pi = Math.PI,
  { sin, cos } = Math;
const stone = 0x877c72,
  pale = 0xc5bbae,
  dark = 0x302d34,
  iron = 0x555664,
  silver = 0xbcc7d4,
  gold = 0xe5ac57,
  bronze = 0x975529,
  wood = 0x723e26,
  moss = 0x527438;
const cyan = "#57eaff",
  ice = "#b6edff",
  hot = "#ff6720",
  amber = "#ffcb57",
  green = "#a1fb57",
  violet = "#ca75ff";
export function structureModel(id) {
  const root = new T.Group(),
    motion = new T.Group();
  root.name = id;
  const assembly = new T.Group();
  root.add(assembly);
  assembly.add(motion);
  let group = root;
  const batches = new Map(),
    animations = [];
  function add(g, c, x, y, z, rx = 0, ry = 0, rz = 0) {
    const lit = typeof c === "string";
    const key =
      (group === root ? 0 : group === motion ? 3 : 6) +
      (lit ? 2 : [gold, bronze, iron, silver].includes(c) ? 1 : 0);
    if (!batches.has(key)) batches.set(key, []);
    if (g.index) g = g.toNonIndexed();
    g.deleteAttribute("uv");
    g.applyMatrix4(
      new T.Matrix4()
        .makeRotationFromEuler(new T.Euler(rx, ry, rz, "YXZ"))
        .setPosition(x, y, z),
    );
    const color = new T.Color(c),
      attr = new Float32Array(g.attributes.position.count * 3);
    // Preserve visible facets on self-illuminated crystals even in darkness.
    const n = g.attributes.normal;
    for (let v = 0; v < n.count; v++) {
      const light = lit ? 0.72 + 0.38 * n.getY(v) - 0.25 * n.getX(v) : 1;
      attr[v * 3] = color.r * light;
      attr[v * 3 + 1] = color.g * light;
      attr[v * 3 + 2] = color.b * light;
    }
    g.setAttribute("color", new T.BufferAttribute(attr, 3));
    batches.get(key).push(g);
  }
  const box = (c, x, y, z, w, h, d, ...rot) =>
    add(new RoundedBoxGeometry(w, h, d, 1, 0.028), c, x, y, z, ...rot);
  const disc = (c, y, r, h, x = 0, z = 0, r2 = r, n = 12) =>
    add(new T.CylinderGeometry(r2, r, h, n), c, x, y, z);
  const ring = (c, y, r, t, x = 0, z = 0, rx = pi / 2) =>
    add(new T.TorusGeometry(r, t, 6, 32), c, x, y, z, rx);
  function gem(c, x, y, z, r, h = r, rz = 0, rx = 0) {
    add(new T.OctahedronGeometry(1).scale(r, h, r), c, x, y, z, rx, 0, rz);
  }
  function beam(c, p, q, r, end = r) {
    const a = new T.Vector3(...p),
      b = new T.Vector3(...q);
    const v = b.clone().sub(a);
    const g = new T.CylinderGeometry(end, r, v.length(), 7);
    g.applyQuaternion(
      new T.Quaternion().setFromUnitVectors(
        new T.Vector3(0, 1, 0),
        v.normalize(),
      ),
    );
    add(g, c, ...a.lerp(b, 0.5).toArray());
  }
  function radial(n, r, f, offset = 0) {
    for (let i = 0; i < n; i++) {
      const a = (2 * pi * i) / n + offset;
      f(r * sin(a), r * cos(a), a, i);
    }
  }
  function spiral(c, r, y, h, k = 1) {
    const pts = Array.from({ length: 40 }, (_, i) => {
      const t = i / 39,
        a = t * 8;
      return new T.Vector3(r * sin(a) * k, y + h * t, r * cos(a) * k);
    });
    add(
      new T.TubeGeometry(new T.CatmullRomCurve3(pts), 40, 0.018, 5),
      c,
      0,
      0,
      0,
    );
  }
  const sides = [-1, 1];
  const block = Number(id.slice(1, 3)),
    i = Number(id.slice(-2));
  const flat = block === 2 && [1, 2, 5, 7, 8].includes(i);
  if (flat) {
    box(dark, 0, 0.065, 0, 1.93, 0.13, 1.93);
    box(iron, 0, 0.15, 0, 1.86, 0.08, 1.86);
    for (const s of sides)
      for (const t of sides) disc(gold, 0.205, 0.062, 0.055, 0.8 * s, 0.8 * t);
  } else {
    disc(dark, 0.055, 1, 0.11);
    disc(stone, 0.14, 0.98, 0.085);
    disc(dark, 0.181, 0.856, 0.01);
    disc(block === 1 ? moss : stone, 0.19, 0.83, 0.026);
    radial(
      12,
      0.9,
      (x, z, a, j) => {
        box(j % 3 ? stone : pale, x, 0.155, z, 0.45, 0.08, 0.134, 0, a);
        if (!(j % 3)) box(dark, x, 0.122, z, 0.146, 0.165, 0.189, 0, a);
      },
      pi / 12,
    );
  }
  function rotor(speed = 1, bob = 0) {
    animations.push((t, a) => {
      motion.rotation.y = t * speed;
      motion.position.y = bob * sin(t * 2) + a * 0.15;
    });
  }
  function collar(c, r = 0.66) {
    disc(iron, 0.24, r + 0.08, 0.12);
    ring(gold, 0.299, r, 0.037);
    ring(c, 0.31, r * 0.8, 0.019);
    radial(6, r + 0.015, (x, z, a) => {
      box(bronze, x, 0.285, z, 0.17, 0.16, 0.28, 0, a);
      box(gold, x, 0.366, z, 0.1, 0.027, 0.2, 0, a);
    });
  }
  function arch(c) {
    for (const s of sides) {
      box(stone, s * 0.7, 0.5, 0, 0.26, 0.61, 0.29);
      box(pale, s * 0.7, 0.32, 0, 0.39, 0.22, 0.41);
      box(gold, s * 0.7, 0.79, 0, 0.34, 0.08, 0.36);
    }
    for (let j = -5; j <= 5; j++) {
      const a = (j * pi) / 11;
      box(
        j === 0 ? gold : j % 2 ? stone : pale,
        0.7 * sin(a),
        0.83 + 0.7 * cos(a),
        0,
        0.193,
        j === 0 ? 0.37 : 0.247,
        0.3,
        0,
        0,
        -a,
      );
    }
    ring(c, 0.83, 0.553, 0.036, 0, 0, 0);
    ring(gold, 0.83, 0.69, 0.018, 0, 0.155, 0);
  }
  function branches(s, scale = 1) {
    let last = [s * 0.65, 0.2, 0];
    for (let j = 1; j <= 9; j++) {
      const t = j / 9,
        angle = t * 2.45;
      const p = [
        s * (0.67 * cos(angle) + 0.08 * sin(8 * t)),
        0.2 + scale * (sin(angle) * 0.8 + 0.6 * t),
        0.13 * sin(t * 7),
      ];
      beam(wood, last, p, 0.175 - 0.014 * j, 0.16 - 0.014 * j);
      beam(
        bronze,
        [last[0], last[1], last[2] + 0.098],
        [p[0], p[1], p[2] + 0.098],
        0.05,
        0.041,
      );
      if (j % 2) {
        beam(wood, p, [p[0] + s * 0.21, p[1] + 0.27, p[2]], 0.07, 0);
        for (let k = 0; k < 3; k++)
          gem(
            k === 1 ? 0x90ba45 : moss,
            p[0] + s * 0.15 + k * 0.055,
            p[1] + 0.23,
            p[2] + 0.07 * k,
            0.093,
            0.21,
            k - 1,
          );
      }
      last = p;
    }
  }
  group = assembly;
  switch (id) {
    case "B01_09":
      disc(cyan, 0.21, 0.53, 0.024);
      radial(13, 0.55, (x, z, a) =>
        box(stone, x, 0.235, z, 0.24, 0.11, 0.12, 0, a),
      );
      branches(1, 1.21);
      branches(-1, 0.88);
      group = motion;
      spiral(green, 0.3, 0.24, 0.97);
      spiral(cyan, 0.26, 0.24, 0.78, -1);
      rotor();
      break;
    case "B02_01":
    case "B02_02":
    case "B02_05":
      for (let j = -2; j <= 2; j++) {
        box(silver, j * 0.3, 0.225, 0, 0.104, 0.07, 1.45);
        if (j < 2)
          box(i === 2 ? hot : dark, j * 0.3 + 0.15, 0.204, 0, 0.13, 0.02, 1.21);
      }
      if (i === 5)
        for (const s of sides) {
          ring(bronze, 0.29, 0.18, 0.078, s * 0.6, 0, 0);
          disc(iron, 0.25, 0.24, 0.1, 0.6 * s);
        }
      group = motion;
      if (i === 5) {
        disc(green, 0.58, 0.19, 0.75, 0, 0, 0.094);
        radial(8, 0.25, (x, z, a, j) => {
          beam(
            green,
            [0, 0.92, 0],
            [x, 1.12 + 0.24 * sin(j * 3), z],
            0.067,
            0.024,
          );
          gem(green, x * 1.42, 0.9 + 0.19 * cos(a), z * 1.42, 0.05, 0.092);
        });
      } else
        for (let j = 0; j < 4; j++)
          for (let k = 0; k < 4; k++) {
            const x = (j - 1.5) * 0.3,
              z = (k - 1.5) * 0.34;
            const height =
              i === 1
                ? 0.91
                : 1.25 - 0.62 * Math.hypot(x, z) + 0.24 * sin(k * 11 + j);
            if (i === 2) {
              beam(
                (k + j) % 2 ? hot : amber,
                [x, 0.21, z],
                [x + 0.09 * sin(k), 0.21 + height * 0.66, z],
                0.148,
                0.104,
              );
              beam(
                (k + j) % 2 ? amber : hot,
                [x + 0.09 * sin(k), 0.21 + height * 0.66, z],
                [x - 0.115, 0.21 + height, z + 0.06],
                0.105,
                0,
              );
            } else disc(silver, 0.21 + height / 2, 0.089, height, x, z, 0, 6);
          }
      animations.push((t, a) => {
        motion.scale.y = 0.08 + 0.87 * a + 0.05 * sin(6 * t);
        motion.position.y = 0.21 * (1 - motion.scale.y);
      });
      break;
    case "B02_03":
      disc(iron, 0.34, 0.75, 0.27, 0, 0, 0.47);
      ring(silver, 0.47, 0.43, 0.044);
      disc(cyan, 0.48, 0.27, 0.05);
      group = motion;
      radial(8, 0.39, (x, z, a) =>
        gem(ice, x, 0.65, z, 0.13, 0.43, 0, 0.48 * cos(a)),
      );
      animations.push((t, a) => (motion.position.y = a * 0.38));
      break;
    case "B02_04":
      disc(iron, 0.64, 0.33, 0.89, 0, 0, 0.105);
      for (let j = 0; j < 4; j++) {
        ring(bronze, 0.36 + j * 0.195, 0.32 - j * 0.051, 0.068);
        ring(cyan, 0.44 + j * 0.195, 0.26 - j * 0.051, 0.017);
      }
      add(new T.IcosahedronGeometry(0.194, 1), gold, 0, 1.18, 0);
      group = motion;
      rotor(3);
      spiral(cyan, 0.23, 0.43, 0.81);
      break;
    case "B02_06":
      collar(violet);
      group = motion;
      rotor(-2);
      for (const s of sides) spiral(violet, 0.39, 0.31, 0.18, s);
      disc(dark, 0.309, 0.47, 0.02);
      break;
    case "B02_07":
      for (const s of sides) {
        box(iron, 0.75 * s, 0.71, 0, 0.22, 1.02, 0.38);
        box(gold, 0.75 * s, 0.39, 0, 0.31, 0.39, 0.45);
        disc(cyan, 1.21, 0.12, 0.13, 0.75 * s);
      }
      group = motion;
      for (let j = -3; j <= 3; j++) {
        box(iron, 0.196 * j, 0.69, 0, 0.191, 0.84 - 0.05 * Math.abs(j), 0.145);
        gem(cyan, 0.196 * j, 0.69, 0.076, 0.083, 0.187);
      }
      animations.push((t, a) => (motion.position.y = 0.16 * a));
      break;
    case "B02_08":
      disc(iron, 0.39, 0.61, 0.39, 0, 0, 0.37);
      ring(bronze, 0.56, 0.38, 0.056);
      group = motion;
      box(iron, 0, 0.77, 0, 0.75, 0.47, 0.74);
      box(gold, 0, 0.94, 0, 0.12, 0.17, 0.75);
      for (const s of sides) {
        box(dark, s * 0.24, 0.79, 0.45, 0.225, 0.27, 0.64);
        ring(hot, 0.79, 0.081, 0.023, s * 0.24, 0.78, 0);
      }
      animations.push((t, a) => {
        motion.rotation.y = sin(t) * 1.3;
        motion.position.z = -a * 0.1;
      });
      break;
    case "B02_09":
    case "B07_03":
      disc(i === 3 ? wood : iron, 0.78, 0.46, 1.13);
      for (const y of [0.265, 0.47, 1.08, 1.32])
        ring(i === 3 ? iron : silver, y, 0.461, 0.042);
      radial(12, 0.465, (x, z, a) =>
        box(i === 3 ? bronze : dark, x, 0.78, z, 0.035, 0.99, 0.022, 0, a),
      );
      group = motion;
      disc(i === 3 ? cyan : hot, 1.35, 0.36, 0.03);
      radial(8, 0.47, (x, z) =>
        gem(i === 3 ? cyan : hot, x, 0.78, z, 0.106, 0.212),
      );
      animations.push((t, a) => motion.scale.setScalar(1 + a * 0.075));
      break;
    case "B07_01":
    case "B11_05":
    case "B11_07":
      collar(i === 7 ? violet : cyan);
      group = motion;
      rotor(0.67, 0.054);
      gem(i === 5 ? cyan : violet, 0, 1, 0, 0.31, 0.65);
      if (block === 7)
        radial(7, 0.345, (x, z, a) =>
          gem(a < pi ? ice : 0x9573ed, x, 0.75, z, 0.155, 0.41, -x, z),
        );
      else spiral(i === 5 ? cyan : violet, 0.402, 0.41, 0.86);
      break;
    case "B07_02":
      for (let j = 0; j < 4; j++)
        for (let k = -1; k <= 1; k++) {
          box(
            j % 2 ? stone : pale,
            0.55 * k,
            0.338 + j * 0.267,
            0,
            0.535,
            0.258,
            0.52,
          );
          if (j === 2) gem(amber, 0.55 * k, 0.87, 0.267, 0.058, 0.104);
        }
      for (let j = -2; j <= 2; j++)
        box(stone, 0.346 * j, 1.384, 0, 0.235, 0.26, 0.56);
      break;
    case "B07_04":
      box(wood, 0, 0.51, 0, 1.48, 0.613, 0.84);
      for (const x of [-0.68, -0.39, 0.39, 0.68])
        box(gold, x, 0.51, 0, 0.095, 0.61, 0.87);
      box(bronze, 0, 0.65, 0.46, 0.286, 0.316, 0.09);
      gem(amber, 0, 0.65, 0.51, 0.067, 0.11);
      group = motion;
      beam(wood, [-0.73, 0, 0.413], [0.73, 0, 0.413], 0.418);
      for (const x of [-0.68, -0.39, 0.39, 0.68])
        beam(gold, [x - 0.04, 0, 0.413], [x + 0.04, 0, 0.413], 0.434);
      motion.position.set(0, 0.819, -0.413);
      animations.push((t, a) => (motion.rotation.x = -1.46 * a));
      break;
    case "B07_05":
      branches(-1);
      branches(1);
      ring(green, 0.79, 0.37, 0.024, 0, 0, 0);
      break;
    case "B07_06":
      box(bronze, 0, 0.84, 0, 1.29, 1.28, 1.29);
      radial(4, 0.645, (x, z, a) => {
        box(wood, x, 0.84, z, 1.1, 1.06, 0.06, 0, a);
        for (const s of sides)
          for (const t of sides)
            box(
              gold,
              x + s * 0.536 * cos(a),
              0.84 + t * 0.52,
              z - s * 0.536 * sin(a),
              0.185,
              0.185,
              0.11,
              0,
              a,
            );
      });
      ring(gold, 0.84, 0.32, 0.049, 0, 0.688, 0);
      for (let j = -2; j <= 2; j++)
        box(amber, j * 0.098, 0.84, 0.69, 0.035, 0.435, 0.023);
      break;
    case "B07_07":
      collar(cyan);
      group = motion;
      rotor(0.64, 0.11);
      disc(stone, 1.16, 0.35, 1.15, 0, 0, 0.26, 4);
      gem(stone, 0, 1.73, 0, 0.259, 0.33);
      radial(
        4,
        0.227,
        (x, z, a) => box(cyan, x, 1.16, z, 0.052, 0.73, 0.033, 0, a),
        pi / 4,
      );
      ring(cyan, 0.781, 0.385, 0.025);
      break;
    case "B07_08":
      box(stone, 0, 0.43, 0, 0.87, 0.46, 0.85);
      box(pale, 0, 0.66, 0, 0.94, 0.1, 0.92);
      gem(stone, 0, 1, 0, 0.416, 0.56);
      add(new T.IcosahedronGeometry(0.256, 1), stone, 0, 1.417, 0.235);
      for (const s of sides) {
        beam(
          stone,
          [s * 0.23, 1.24, 0.2],
          [s * 0.23, 0.73, 0.369],
          0.121,
          0.076,
        );
        beam(stone, [s * 0.132, 1.56, 0.215], [s * 0.26, 1.85, 0.07], 0.101, 0);
        gem(hot, s * 0.097, 1.45, 0.453, 0.048, 0.045);
        beam(
          stone,
          [s * 0.146, 1.02, -0.06],
          [s * 0.741, 1.78, -0.06],
          0.12,
          0.087,
        );
        beam(
          stone,
          [s * 0.741, 1.78, -0.06],
          [s * 0.978, 1.18, -0.25],
          0.085,
          0.023,
        );
        for (let j = 0; j < 6; j++)
          beam(
            j % 2 ? stone : iron,
            [s * (0.2 + 0.108 * j), 1.04 + 0.146 * j, -0.06],
            [s * (0.38 + 0.126 * j), 0.97 + 0.04 * j, -0.25],
            0.119,
            0.014,
          );
      }
      break;
    case "B07_09":
      for (let j = -3; j <= 3; j++) {
        disc(wood, 0.797, 0.138, 1.19, j * 0.253, 0, 0.138, 7);
        disc(silver, 1.51, 0.141, 0.27, j * 0.253, 0, 0, 7);
      }
      for (const s of sides) {
        box(bronze, 0, 0.81 + s * 0.406, 0.15, 1.847, 0.134, 0.105);
        box(wood, 0, 0.81, 0.212, 1.44, 0.094, 0.07, 0, 0, s * 0.56);
      }
      break;
    case "B11_01":
    case "B11_04":
      collar(i === 1 ? cyan : green);
      if (i === 1) {
        ring(cyan, 0.317, 0.317, 0.019);
        radial(6, 0.307, (x, z, a) =>
          box(gold, x, 0.318, z, 0.048, 0.019, 0.311, 0, a),
        );
      }
      if (i === 4)
        radial(8, 0.295, (x, z, a) =>
          box(iron, x, 0.316, z, 0.122, 0.05, 0.46, 0, a),
        );
      group = motion;
      rotor(2.5);
      for (const s of sides)
        spiral(i === 1 ? cyan : green, 0.362, 0.344, 1.18, s);
      break;
    case "B11_02":
      arch(violet);
      group = motion;
      spiral(violet, 0.325, 0.515, 0.636);
      rotor();
      break;
    case "B11_03":
      box(iron, 0, 0.224, 0, 1.19, 0.111, 1.891);
      for (const s of sides) box(gold, s * 0.563, 0.295, 0, 0.076, 0.07, 1.93);
      group = motion;
      for (let j = -1; j <= 1; j++)
        for (const s of sides)
          box(
            amber,
            s * 0.196,
            0.29,
            j * 0.47,
            0.454,
            0.027,
            0.098,
            0,
            s * 0.49,
          );
      animations.push((t) => (motion.position.z = 0.186 * sin(t * 5)));
      break;
    case "B11_06":
      for (const s of sides) {
        box(bronze, s * 0.662, 0.63, 0, 0.231, 0.89, 0.277);
        ring(gold, 1.1, 0.16, 0.063, s * 0.662, 0, 0);
      }
      beam(cyan, [-0.66, 1.1, 0], [0.66, 1.1, 0], 0.027);
      group = motion;
      box(iron, 0, 1.1, 0, 0.27, 0.18, 0.184);
      animations.push((t) => (motion.position.x = 0.428 * sin(t * 2)));
      break;
    case "B11_08":
      for (let j = 0; j < 4; j++)
        radial(
          11,
          0.481 - 0.108 * j,
          (x, z, a, k) =>
            gem(
              [moss, 0x305750, 0x695587][(k + j) % 3],
              x,
              0.45 + j * 0.172,
              z,
              0.187,
              0.431,
              -x * 2,
              z * 2,
            ),
          j * 0.37,
        );
      break;
    case "B11_09":
      disc(pale, 0.49, 0.263, 0.606, 0, 0, 0.145);
      group = motion;
      disc(0x945bc3, 0.928, 0.71, 0.36, 0, 0, 0.327);
      ring(cyan, 0.753, 0.668, 0.04);
      radial(9, 0.499, (x, z) => gem(cyan, x, 0.952, z, 0.082, 0.063));
      animations.push(
        (t, a) => (motion.position.y = 0.048 * sin(t * 3) + a * 0.28),
      );
      break;
    case "B18_01":
      box(wood, 0, 0.361, 0.096, 0.63, 0.329, 0.619);
      box(iron, 0, 0.568, 0.096, 0.84, 0.145, 0.52);
      box(iron, 0, 0.731, 0.096, 0.462, 0.244, 0.319);
      box(silver, 0, 0.899, 0.096, 1.07, 0.171, 0.427);
      beam(iron, [-0.534, 0.902, 0.096], [-0.94, 0.922, 0.096], 0.132, 0.02);
      disc(iron, 0.501, 0.258, 0.602, 0.49, -0.424);
      ring(bronze, 0.808, 0.187, 0.061, 0.49, -0.424);
      disc(hot, 0.814, 0.156, 0.036, 0.49, -0.424);
      group = motion;
      beam(wood, [0.35, 1.005, -0.65], [0, 1.13, 0.085], 0.041);
      box(iron, 0, 1.121, 0.08, 0.265, 0.245, 0.204);
      animations.push((t, a) => (motion.position.y = 0.43 * a));
      break;
    case "B18_02":
      add(new T.IcosahedronGeometry(0.515, 1), bronze, 0, 0.671, 0);
      ring(gold, 1, 0.437, 0.064);
      disc(green, 1, 0.41, 0.04);
      radial(3, 0.379, (x, z) =>
        beam(iron, [x, 0.565, z], [x * 1.306, 0.212, z * 1.306], 0.071, 0.099),
      );
      for (const s of sides) {
        disc(iron, 0.265, 0.153, 0.121, s * 0.699, 0.38);
        add(
          new T.IcosahedronGeometry(0.126, 1),
          s === 1 ? cyan : violet,
          0.699 * s,
          0.452,
          0.38,
        );
        disc(silver, 0.595, 0.052, 0.123, 0.699 * s, 0.38);
      }
      group = motion;
      rotor(1, 0.06);
      radial(7, 0.234, (x, z, a) =>
        gem(a < pi ? green : cyan, x, 1.11 + 0.33 * sin(2 * a) ** 2, z, 0.043),
      );
      break;
    case "B18_03":
      collar(cyan);
      for (const s of sides) {
        beam(iron, [s * 0.649, 0.305, 0], [s * 0.843, 0.816, 0], 0.103, 0.069);
        ring(gold, 1, 0.232, 0.054, s * 0.698, 0, 0);
        gem(cyan, s * 0.698, 1, 0, 0.168);
      }
      group = motion;
      rotor(1, 0.093);
      radial(9, 0.214, (x, z, a) =>
        gem(iron, x, 0.746 + 0.164 * sin(2 * a), z, 0.091, 0.117),
      );
      break;
    case "B18_04":
    case "B18_05":
    case "B18_09":
      if (i === 9) {
        for (const s of sides)
          for (const t of sides)
            box(wood, s * 0.656, 0.442, t * 0.381, 0.132, 0.5, 0.159);
        box(wood, 0, 0.731, 0, 1.548, 0.134, 0.946);
        box(bronze, -0.352, 1.131, -0.39, 0.788, 0.664, 0.116);
        box(0x296894, -0.352, 1.131, -0.32, 0.699, 0.577, 0.027);
        ring(cyan, 1.131, 0.19, 0.01, -0.35, -0.302, 0);
        box(0x296894, 0, 0.8, 0.033, 0.893, 0.035, 0.602);
      } else {
        collar(amber);
        if (i === 4)
          for (let j = 0; j < 3; j++) {
            box(
              iron,
              -0.664,
              0.475,
              j * 0.278,
              0.272,
              0.272,
              0.257,
              0,
              0,
              0.36,
            );
            disc(gold, 0.623, 0.084, 0.036, -0.71, j * 0.278);
          }
        else
          for (const s of sides)
            gem(s > 0 ? violet : ice, 0.606 * s, 0.562, 0.1, 0.137, 0.274);
      }
      {
        const h = i === 9 ? 0.8 : 0.32;
        beam(bronze, [0.577, h, -0.32], [0.536, h + 0.545, -0.32], 0.074);
        beam(gold, [0.536, h + 0.545, -0.32], [0, h + 0.74, 0], 0.057);
        for (const p of [
          [0.536, h + 0.545, -0.32],
          [0, h + 0.74, 0],
        ])
          add(new T.IcosahedronGeometry(0.097, 1), bronze, ...p);
        if (i === 5) ring(gold, h + 0.62, 0.222, 0.047);
        group = motion;
        disc(gold, h + 0.546, 0.021, 0.323, 0, 0, 0.079);
        gem(i === 9 ? cyan : amber, 0, h + 0.186, 0, 0.087, 0.174);
        animations.push(
          (t, a) => (motion.position.y = 0.064 * sin(4 * t) - a * 0.095),
        );
      }
      break;
    case "B18_06":
      disc(wood, 0.597, 0.275, 0.79, 0, 0, 0.172);
      for (const y of [0.324, 0.842]) ring(gold, y, 0.235, 0.042);
      box(wood, 0, 1, 0, 1.207, 0.131, 0.841, 0.47);
      for (const s of sides) {
        box(
          pale,
          s * 0.246,
          1.106,
          0.048,
          0.48,
          0.122,
          0.705,
          0.47,
          0,
          s * 0.063,
        );
        for (let j = 0; j < 5; j++)
          box(
            bronze,
            s * 0.256,
            1.192 - 0.05 * j + 0.087,
            -0.128 + 0.1 * j,
            0.306,
            0.009,
            0.019,
            0.47,
          );
        beam(gold, [0, 0.7, 0], [s * 0.708, 0.748, 0], 0.023);
        disc(pale, 0.884, 0.05, 0.29, s * 0.708);
        gem(amber, s * 0.708, 1.09, 0, 0.047, 0.114);
      }
      group = motion;
      gem(amber, 0, 1.506, 0, 0.157, 0.202);
      rotor(1.23, 0.058);
      break;
    case "B18_07":
      box(iron, -0.26, 0.607, -0.173, 0.853, 0.814, 0.723);
      disc(dark, 1.199, 0.133, 0.553, -0.407, -0.237);
      ring(silver, 1.461, 0.131, 0.037, -0.407, -0.237);
      box(dark, -0.26, 0.559, 0.19, 0.551, 0.489, 0.058);
      for (let j = -2; j <= 2; j++)
        box(hot, -0.26 + j * 0.098, 0.55, 0.228, 0.031, 0.366, 0.025);
      disc(bronze, 0.61, 0.235, 0.816, 0.457, -0.162);
      ring(iron, 1, 0.241, 0.048, 0.457, -0.162);
      disc(amber, 1.03, 0.21, 0.035, 0.457, -0.162);
      box(dark, 0.457, 0.247, 0.451, 0.434, 0.089, 0.444);
      group = motion;
      beam(hot, [0.457, 1.039, 0], [0.457, 0.332, 0.431], 0.061);
      disc(hot, 0.299, 0.175, 0.024, 0.457, 0.451);
      break;
    case "B18_08":
      collar(violet);
      radial(3, 0.728, (x, z) => {
        disc(iron, 0.381, 0.203, 0.357, x, z, 0.132);
        ring(gold, 0.564, 0.158, 0.034, x, z);
        gem(cyan, x, 0.686, z, 0.093, 0.156);
      });
      group = motion;
      rotor(1, 0.041);
      spiral(violet, 0.273, 0.415, 0.782);
      spiral(cyan, 0.274, 0.415, 0.782, -1);
      gem(ice, 0, 0.861, 0, 0.131, 0.236);
      break;
    default:
      throw new Error("Unknown structure " + id);
  }
  const glow = new T.MeshBasicMaterial({
    vertexColors: true,
    toneMapped: false,
  });
  for (const [key, pieces] of batches) {
    const material =
      key % 3 === 2
        ? glow
        : new T.MeshStandardMaterial({
            vertexColors: true,
            metalness: key % 3 ? 0.49 : 0.06,
            roughness: key % 3 ? 0.36 : 0.82,
          });
    const mesh = new T.Mesh(mergeGeometries(pieces), material);
    mesh.castShadow = key % 3 !== 2;
    mesh.receiveShadow = true;
    (key >= 6 ? assembly : key >= 3 ? motion : root).add(mesh);
  }
  batches.clear();
  root.userData.tick = (t, moving = 0, attack = 0) => {
    for (const animate of animations) animate(t, attack);
    glow.color.setScalar(0.91 + 0.09 * sin(t * 3) + attack * 0.45);
  };
  sitePoses(root, assembly, id);
  root.userData.tick(0);
  return root;
}
