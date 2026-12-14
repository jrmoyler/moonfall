// B14 ceremonial armor. All coordinates are relative to the joint that
// wears the piece. Bake the individual repoussé details into one draw per
// joint so shoulders can articulate independently in combat.
import * as T from "three";
const V = (x, y, z) => new T.Vector3(x, y, z);
const gilding = [
  [0x9e2522, 0xffbb5a, 0xff7831],
  [0x336eaa, 0x9adfff, 0xddffff],
  [0x985943, 0xf4b27a, 0x95e7ff],
  [0x301d4e, 0x81519d, 0xce92fb],
  [0x61402b, 0xc59c64, 0xb0ed76],
  [0x704321, 0xf6bb50, 0xffec90],
  [0x2a383c, 0xe7d8b4, 0x8dfbc7],
  [0xf8eacf, 0xeab450, 0xfff5b6],
  [0x5898b8, 0xc1e3fa, 0xeaffff],
];
function smith(parent) {
  const pos = [],
    normal = [],
    color = [];
  function add(g, tint) {
    const p = g.attributes.position,
      n = g.attributes.normal;
    const c = new T.Color(tint);
    for (let k = 0; k < (g.index?.count ?? p.count); k++) {
      const i = g.index ? g.index.getX(k) : k;
      pos.push(p.getX(i), p.getY(i), p.getZ(i));
      normal.push(n.getX(i), n.getY(i), n.getZ(i));
      color.push(c.r, c.g, c.b);
    }
  }
  const pebble = (t, x, y, z, w, h, d, gem = false) => {
    const g = gem
      ? new T.OctahedronGeometry(1)
      : new T.SphereGeometry(1, 10, 7);
    add(g.scale(w, h, d).translate(x, y, z), t);
  };
  const ring = (t, x, y, z, r, bar, flat = false) => {
    const g = new T.TorusGeometry(r, bar, 6, 32);
    if (flat) g.rotateX(Math.PI / 2);
    add(g.translate(x, y, z), t);
  };
  // Successive rings normal to the curved spine. Vary thickness per knot
  // for knuckles, needle tips and the flared bases of antlers.
  function horn(t, ...knots) {
    const p = knots.map((k) => V(...k)),
      points = [],
      ids = [];
    let guide = V(0, 0, 1);
    for (let j = 0; j < p.length; j++) {
      const tangent = p[Math.min(j + 1, p.length - 1)]
        .clone()
        .sub(p[Math.max(j - 1, 0)])
        .normalize();
      let u = guide.clone().cross(tangent).normalize();
      if (u.lengthSq() < 0.01) u = V(1, 0, 0);
      guide = tangent.clone().cross(u).normalize();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4,
          r = knots[j][3];
        const q = p[j]
          .clone()
          .addScaledVector(u, r * Math.cos(a))
          .addScaledVector(guide, r * Math.sin(a));
        points.push(q.x, q.y, q.z);
        const k = j * 8 + i,
          l = j * 8 + ((i + 1) % 8);
        if (j) ids.push(k - 8, l - 8, k, k, l - 8, l);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(points, 3));
    g.setIndex(ids);
    g.computeVertexNormals();
    add(g, t);
  }
  // Raised central ridge with an independent front and back bevel.
  function leaf(t, a, b, c, width, depth) {
    const curve = new T.QuadraticBezierCurve3(V(...a), V(...b), V(...c));
    const points = [],
      ids = [];
    for (let i = 0; i <= 8; i++) {
      const v = i / 8,
        mid = curve.getPoint(v),
        dir = curve.getTangent(v);
      const across = V(-dir.y, dir.x, 0).normalize();
      const f = (0.28 + 0.88 * Math.sin(Math.PI * v)) * (1 - v * v);
      for (const [x, z] of [
        [1, 0],
        [0, 1],
        [-1, 0],
        [0, -1],
      ]) {
        const q = mid.clone().addScaledVector(across, x * width * f);
        points.push(q.x, q.y, q.z + z * depth * f);
      }
      for (let j = 0; j < 4 && i; j++) {
        const k = 4 * i + j,
          l = 4 * i + ((j + 1) % 4);
        ids.push(k - 4, l - 4, k, k, l - 4, l);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(points, 3));
    g.setIndex(ids);
    const faceted = g.toNonIndexed();
    faceted.computeVertexNormals();
    add(faceted, t);
  }
  function finish() {
    if (!pos.length) return;
    const g = new T.BufferGeometry();
    for (const [name, arr] of Object.entries({ position: pos, normal, color }))
      g.setAttribute(name, new T.Float32BufferAttribute(arr, 3));
    const mesh = new T.Mesh(
      g,
      new T.MeshStandardMaterial({
        vertexColors: true,
        metalness: 0.24,
        roughness: 0.44,
        side: T.DoubleSide,
      }),
    );
    mesh.name = "B14 • articulated regalia";
    parent.add(mesh);
  }
  return { horn, pebble, ring, leaf, finish };
}

export function crest(index, head, shoulders, chest) {
  const [base, edge, gem] = gilding[index];
  const h = smith(head),
    torso = smith(chest);
  // The cleric fans the two banks of flight feathers during the invocation.
  const wings = [];
  if (index === 7) h.ring(0xffdf78, 0, 0.69, 0, 0.36, 0.021, true);
  for (const s of [-1, 1]) {
    const a = smith(shoulders[s < 0 ? 0 : 1]);
    const plate = (y, w, d, t) => a.pebble(t, 0.043 * s, y, 0, w, 0.115, d);
    const jewel = (x, y, z, r) => {
      a.pebble(edge, x * s, y, z, r, r * 1.18, r * 0.52, true);
      a.pebble(gem, x * s, y, z + 0.026, r * 0.64, r * 0.78, r * 0.4, true);
    };
    const fan = (t, x, y, z, bend, width) => {
      a.leaf(
        t,
        [-0.05 * s, 0.06, z],
        [s * x * 0.69, y * 0.5 + bend, z + 0.055],
        [s * x, y, z],
        width,
        width * 0.73,
      );
    };
    // Graduated lames with a rolled edge.
    const layers = [1, 1, 3, 2, 2, 3, 1, 1, 2][index];
    for (let j = 0; j < layers; j++) {
      const y = 0.117 - j * 0.092,
        w = 0.268 - j * 0.021,
        d = 0.248 - j * 0.011;
      plate(y - 0.026, w + 0.009, d + 0.01, edge);
      plate(y, w, d, base);
    }
    switch (index) {
      case 0:
        h.horn(
          0x714134,
          [0.235 * s, 0.26, 0.178, 0.103],
          [0.338 * s, 0.435, 0.124, 0.087],
          [0.378 * s, 0.528, 0.028, 0.059],
          [0.366 * s, 0.628, -0.056, 0.033],
          [0.39 * s, 0.717, -0.108, 0.001],
        );
        h.horn(
          edge,
          [0.238 * s, 0.257, 0.179, 0.105],
          [0.278 * s, 0.333, 0.154, 0.106],
        );
        fan(edge, 0.38, 0.36, 0.044, -0.151, 0.188);
        fan(base, 0.325, 0.35, 0.085, -0.116, 0.144);
        jewel(-0.09, 0.094, 0.222, 0.077);
        break;
      case 1:
        for (let j = 0; j < 4; j++) {
          const x = 0.135 + j * 0.119,
            y = 0.692 - j * 0.145;
          a.leaf(
            j % 2 ? edge : gem,
            [-0.08 * s, 0.056, 0.098],
            [s * x * 0.43, y * 0.56, 0.125],
            [x * s, y, -0.061],
            0.098,
            0.112,
          );
        }
        jewel(-0.067, 0.099, 0.225, 0.105);
        break;
      case 2:
        a.horn(
          edge,
          [-0.163 * s, 0.076, 0.177, 0.027],
          [-0.02 * s, 0.193, 0.178, 0.032],
          [0.164 * s, 0.144, 0.169, 0.03],
          [0.274 * s, 0.069, 0.085, 0.024],
        );
        a.pebble(0xf9cf88, 0.148 * s, 0.072, 0.222, 0.028, 0.028, 0.024);
        break;
      case 3:
        for (let j = 0; j < 3; j++)
          fan(
            j === 2 ? edge : base,
            0.389 - j * 0.068,
            0.154 + j * 0.107,
            -0.03 - j * 0.068,
            0.04,
            0.109,
          );
        break;
      case 4:
        h.horn(
          0x94633e,
          [0.229 * s, 0.243, 0.173, 0.076],
          [0.356 * s, 0.457, 0.104, 0.064],
          [0.547 * s, 0.548, 0.047, 0.05],
          [0.628 * s, 0.717, 0, 0.03],
          [0.568 * s, 0.91, 0.015, 0.002],
        );
        h.horn(
          edge,
          [0.359 * s, 0.457, 0.104, 0.044],
          [0.438 * s, 0.603, 0.081, 0.028],
          [0.407 * s, 0.751, 0.087, 0.001],
        );
        h.horn(
          0xba915c,
          [0.542 * s, 0.55, 0.048, 0.039],
          [0.724 * s, 0.59, 0.003, 0.025],
          [0.803 * s, 0.697, -0.04, 0.001],
        );
        for (let i = 0; i < 3; i++)
          fan(
            i === 1 ? edge : 0x93603c,
            0.45 - i * 0.058,
            0.105 + i * 0.13,
            0.068 - i * 0.051,
            -0.063,
            0.114,
          );
        jewel(-0.094, 0.087, 0.234, 0.088);
        break;
      case 5:
        fan(edge, 0.41, 0.227, 0.087, 0.014, 0.13);
        fan(base, 0.339, 0.21, 0.113, 0.032, 0.094);
        a.ring(edge, -0.093 * s, 0.13, 0.21, 0.083, 0.021);
        for (let k = 0; k < 8; k++) {
          const angle = (k * Math.PI) / 4;
          a.pebble(
            edge,
            -0.093 * s + 0.102 * Math.cos(angle),
            0.13 + 0.102 * Math.sin(angle),
            0.21,
            0.022,
            0.022,
            0.017,
            true,
          );
        }
        a.pebble(gem, -0.093 * s, 0.13, 0.222, 0.047, 0.047, 0.025);
        break;
      case 6:
        a.pebble(edge, 0, 0.185, 0.054, 0.197, 0.189, 0.169);
        a.pebble(edge, 0, 0.099, 0.165, 0.116, 0.115, 0.085);
        for (const side of [-1, 1]) {
          a.horn(
            edge,
            [side * 0.132, 0.206, 0.043, 0.068],
            [side * 0.209, 0.308, 0.017, 0.045],
            [side * 0.242, 0.437, -0.009, 0.001],
          );
          a.pebble(0x18181c, side * 0.073, 0.196, 0.208, 0.052, 0.058, 0.028);
        }
        a.pebble(0x241e1e, 0, 0.129, 0.25, 0.025, 0.038, 0.012, true);
        for (let i = -2; i <= 2; i++)
          a.pebble(edge, 0.032 * i, 0.027, 0.216, 0.015, 0.039, 0.025);
        for (let j = 0; j < 4; j++) {
          const y = 0.256 - j * 0.115,
            x = 0.398 - j * 0.023;
          torso.horn(
            edge,
            [s * 0.011, y, 0.318, 0.038],
            [s * 0.149, y - 0.051, 0.305, 0.031],
            [s * x * 0.78, y - 0.033, 0.251, 0.031],
            [s * x, y + 0.056, 0.181, 0.018],
          );
        }
        break;
      case 7: {
        const root = new T.Group();
        root.name = "Flight feathers " + s;
        root.position.set(s * 0.24, 0.2, -0.23);
        chest.add(root);
        wings.push({ root, s });
        const wing = smith(root);
        for (let i = 0; i < 7; i++) {
          const x = 1.41 - 0.093 * i,
            y = 1.43 - 0.231 * i;
          const edge = -0.14 - 0.028 * i;
          wing.leaf(
            i % 2 ? 0xffe6a7 : 0xfff9dd,
            [s * 0.04, 0.05, -0.11],
            [s * x * 0.63, 0.19 + y * 0.62, edge],
            [s * x, y, edge - 0.17],
            0.132,
            0.046,
          );
          wing.horn(
            0xffcb69,
            [s * 0.12, 0.08, -0.084, 0.027],
            [s * x * 0.65, 0.17 + y * 0.61, edge + 0.038, 0.014],
            [s * x, y, edge - 0.16, 0.001],
          );
        }
        wing.finish();
        for (let i = 0; i < 4; i++)
          fan(
            i % 2 ? 0xfff0c7 : 0xfffdee,
            0.523 - i * 0.055,
            0.28 + i * 0.199,
            -0.069 - i * 0.039,
            -0.069,
            0.113,
          );
        a.ring(edge, -0.103 * s, 0.126, 0.216, 0.081, 0.025);
        jewel(-0.103, 0.126, 0.214, 0.063);
        for (const z of [-0.31, 0.31]) {
          h.pebble(0xffea90, 0.184 * s, 0.694, z, 0.039, 0.089, 0.04, true);
        }
        break;
      }
      case 8:
        for (let i = 0; i < 3; i++)
          fan(
            i === 1 ? edge : 0x90c5dc,
            0.568 - i * 0.048,
            0.113 + i * 0.193,
            0.008 - i * 0.06,
            -0.135,
            0.093,
          );
        jewel(-0.079, 0.088, 0.235, 0.074);
        break;
    }
    a.finish();
  }
  if (index === 6) torso.pebble(edge, 0, 0.055, 0.341, 0.067, 0.276, 0.05);
  h.finish();
  torso.finish();
  return (frame) => {
    const lift = Math.max(0, 1 - Math.abs(frame - 4) * 0.42);
    for (const { root, s } of wings) {
      root.visible = lift > 0.02;
      root.scale.setScalar(0.3 + 0.7 * lift);
      root.rotation.set(-0.18, s * (1 - lift) * 0.79, s * (lift - 1) * 0.65);
    }
  };
}
