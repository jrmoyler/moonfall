// Architecture and landscape for the three arenas, modelled in code.
// Stone, trim and glow are merged per arena, so sixteen pillars cost four
// instanced draws and the perimeter is culled in eighths.
import * as T from "three";
import { mergeGeometries, mergeVertices, toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";
const tau = Math.PI * 2,
  { sin, cos, abs, min, max, PI, hypot } = Math,
  V = T.Vector3;

let seed = 5;
const reseed = (n) => (seed = n);
function rnd(a = 1, b) {
  seed = (seed * 16807) % 2147483647;
  const v = seed / 2147483647;
  return b === undefined ? v * a : a + v * (b - a);
}

/* ---- modelling helpers ---- */
// A turned form. Each span of the profile owns its vertices, so mouldings stay
// crisp while the surface runs smoothly around the axis.
function loft(profile, seg, shape = (a, y, r) => r, rows = 1) {
  const pos = [],
    idx = [];
  for (let k = 0; k < profile.length - 1; k++) {
    const [r0, y0] = profile[k],
      [r1, y1] = profile[k + 1],
      n = abs(y1 - y0) > 0.4 ? rows : 1;
    const base = pos.length / 3;
    for (let j = 0; j <= n; j++) {
      const f = j / n,
        y = y0 + (y1 - y0) * f,
        r = r0 + (r1 - r0) * f;
      for (let i = 0; i < seg; i++) {
        const a = (i / seg) * tau,
          q = shape(a, y, r);
        pos.push(q * sin(a), y, q * cos(a));
      }
    }
    for (let j = 0; j < n; j++)
      for (let i = 0; i < seg; i++) {
        const a = base + j * seg + i,
          b = base + j * seg + ((i + 1) % seg);
        idx.push(a, b, a + seg, b, b + seg, a + seg);
      }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
// A boulder: a sphere cut by random planes, then roughened. Reads as broken
// rock with real cleavage faces rather than a low-poly ball.
function rock(cuts = 9, rough = 0.05, detail = 3) {
  const g = mergeVertices(new T.IcosahedronGeometry(1, detail).deleteAttribute("normal").deleteAttribute("uv"), 1e-3),
    p = g.attributes.position,
    v = new V(),
    planes = Array.from({ length: cuts }, () => [
      new V(rnd(-1, 1), rnd(-0.7, 1), rnd(-1, 1)).normalize(),
      rnd(0.62, 0.92),
    ]);
  const k = [rnd(9), rnd(9), rnd(9)];
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).normalize();
    let r = 1;
    for (const [n, d] of planes) {
      const c = v.dot(n);
      if (c > 0.05) r = min(r, d / c);
    }
    r +=
      rough *
      (sin(v.x * 9 + k[0]) * sin(v.y * 8 + k[1]) +
        0.6 * sin(v.z * 17 + k[2]) * sin(v.x * 15));
    p.setXYZ(i, v.x * r, v.y * r, v.z * r);
  }
  // Weathered faces shade smoothly; only the cleavage edges stay sharp.
  const out = toCreasedNormals(g, 0.45);
  g.dispose();
  return out;
}
// An uneven six-sided shaft: a crystal when it has a point, a basalt column
// when it is cut flat with a chamfer.
function shaft(r, h, tip = 0, lean = 0) {
  const pos = [],
    around = Array.from({ length: 6 }, (_, i) => {
      const a = (i / 6) * tau + rnd(-0.13, 0.13),
        q = r * rnd(0.88, 1.08);
      return [q * sin(a), q * cos(a)];
    });
  const ring = (s, y) => around.map(([x, z]) => [x * s + lean * y, y, z * s]);
  const levels = tip
    ? [ring(0.82, 0), ring(1, h * 0.35), ring(0.9, h - tip)]
    : [ring(1, 0), ring(0.99, h - r * 0.14), ring(0.84, h)];
  const crown = [lean * h + (tip ? r * 0.22 : 0), h, 0];
  const tri = (...p) => p.forEach((q) => pos.push(...q));
  for (let k = 0; k < 2; k++)
    for (let i = 0; i < 6; i++) {
      const j = (i + 1) % 6,
        a = levels[k],
        b = levels[k + 1];
      tri(a[i], a[j], b[i]);
      tri(a[j], b[j], b[i]);
    }
  for (let i = 0; i < 6; i++) tri(levels[2][i], levels[2][(i + 1) % 6], crown);
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}
const torus = (r, w, seg = 40, side = 8, arc = tau) =>
  new T.TorusGeometry(r, w, side, seg, arc);
const put = (g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) =>
  g.applyMatrix4(
    new T.Matrix4().compose(
      new V(x, y, z),
      new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, "YXZ")),
      s instanceof V ? s : new V(s, s, s),
    ),
  );
const flat = (g, y = 0) => put(g, 0, y, 0, PI / 2);

// Collects coloured pieces for the three shared materials.
function kit() {
  const parts = { stone: [], trim: [], glow: [] };
  const c = new T.Color();
  return {
    add(kind, g, color) {
      let q = g.index ? g.toNonIndexed() : g;
      for (const k of Object.keys(q.attributes))
        if (k !== "position" && k !== "normal") q.deleteAttribute(k);
      c.set(color);
      const n = q.attributes.position.count,
        col = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        col[3 * i] = c.r;
        col[3 * i + 1] = c.g;
        col[3 * i + 2] = c.b;
      }
      q.setAttribute("color", new T.BufferAttribute(col, 3));
      parts[kind].push(q);
      if (q !== g) g.dispose();
    },
    done() {
      const out = {};
      for (const [k, list] of Object.entries(parts))
        if (list.length) {
          out[k] = mergeGeometries(list);
          list.forEach((g) => g.dispose());
        }
      return out;
    },
  };
}

/* ---- pillars: every variant fits the same 1.12 m cylinder ---- */
// Observatory pier: stepped octagon, fluted drum, brass collars, petal cap.
function pier() {
  const k = kit(),
    dial = kit(),
    pale = "#a7adb8",
    dim = "#78818f",
    brass = "#c2914c";
  const oct = (a, y, r) => {
    const f = ((a + PI / 8) % (PI / 4)) - PI / 8;
    return (r * 0.962) / cos(f);
  };
  k.add("stone", loft([[1.17, 0], [1.17, 0.15], [1.11, 0.2], [1.0, 0.2]], 48, oct), dim);
  k.add("stone", loft([[1.01, 0.2], [1.01, 0.32], [0.95, 0.37], [0.8, 0.37]], 48, oct), pale);
  k.add("stone", loft([[0.86, 0.37], [0.87, 0.43], [0.83, 0.49], [0.72, 0.52], [0.7, 0.57]], 40), pale);
  k.add(
    "stone",
    loft([[0.66, 0.57], [0.6, 1.64]], 96, (a, y, r) => r - 0.05 * abs(sin(a * 8)) ** 0.7 * min(1, (y - 0.57) * 9, (1.64 - y) * 9), 9),
    pale,
  );
  k.add("stone", loft([[0.62, 1.64], [0.67, 1.68], [0.67, 1.74], [0.62, 1.78]], 40), dim);
  k.add(
    "stone",
    loft([[0.58, 1.78], [0.74, 1.95], [0.92, 2.1], [0.9, 2.15], [0.55, 2.16]], 64, (a, y, r) => r * (1 - 0.10 * max(0, (y - 1.8) * 3) * abs(sin(a * 4)))),
    pale,
  );
  for (const [r, y, w] of [
    [0.985, 0.385, 0.022],
    [0.715, 0.575, 0.03],
    [0.655, 1.62, 0.026],
    [0.69, 1.71, 0.022],
  ])
    k.add("trim", flat(torus(r, w, 48, 8), y), brass);
  // Four cast fins carry the light down from the instrument.
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * tau + PI / 4;
    const fin = new T.Shape();
    fin.moveTo(0.58, 1.0);
    fin.quadraticCurveTo(0.74, 1.18, 0.7, 1.5);
    fin.quadraticCurveTo(0.74, 1.95, 0.98, 2.28);
    fin.quadraticCurveTo(0.80, 2.18, 0.7, 2.0);
    fin.quadraticCurveTo(0.58, 1.6, 0.58, 1.0);
    const g = new T.ExtrudeGeometry(fin, { depth: 0.05, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 1, curveSegments: 8 });
    g.translate(0, 0, -0.025);
    k.add("trim", put(g, 0, 0, 0, 0, a), brass);
  }
  k.add("glow", loft([[0.5, 2.165], [0.02, 2.165]], 32), "#15394f");
  dial.add("trim", put(torus(0.56, 0.026, 44, 8), 0, 0, 0, 0.42), brass);
  dial.add("trim", put(torus(0.49, 0.020, 44, 8), 0, 0, 0, -0.75, 0.9), brass);
  dial.add("trim", flat(torus(0.62, 0.016, 48, 8)), brass);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * tau;
    dial.add("trim", put(new T.SphereGeometry(i % 3 ? 0.022 : 0.045, 8, 6), 0.62 * sin(a), 0, 0.62 * cos(a)), brass);
  }
  dial.add("glow", new T.IcosahedronGeometry(0.2, 3), "#a9ecff");
  return { body: k.done(), dial: dial.done(), lift: 2.72 };
}
// Winter obelisk: broken shaft held in blue ice, with a hovering shard crown.
function obelisk() {
  reseed(77);
  const k = kit(),
    dial = kit(),
    face = "#7f91a3";
  k.add("stone", loft([[1.16, 0], [1.13, 0.16], [1.04, 0.22], [0.92, 0.24], [0.88, 0.40], [0.72, 0.46]], 60, (a, y, r) => r * (1 + 0.012 * sin(a * 11) + 0.01 * sin(a * 23))), "#5f7184");
  const cut = (a, y, r) => {
    const f = ((a + PI / 6) % (PI / 3)) - PI / 6;
    return (r * 0.9) / cos(f) - 0.012 * abs(sin(y * 9 + a * 3));
  };
  k.add("stone", loft([[0.68, 0.46], [0.66, 1.02], [0.6, 1.06], [0.6, 1.14], [0.64, 1.18], [0.53, 2.05], [0.36, 2.28], [0.05, 2.34]], 60, cut, 5), face);
  for (const y of [1.1, 1.86]) k.add("trim", flat(torus(y < 1.5 ? 0.6 : 0.54, 0.024, 6, 8), y), "#c9dce8");
  // Crystal growth climbs one side, so the silhouette is never symmetrical.
  for (let i = 0; i < 17; i++) {
    const a = 0.6 + rnd(-1.5, 1.9) + (i % 4 ? 0 : PI),
      low = i / 17,
      r = 0.93 - 0.42 * low,
      h = rnd(0.4, 0.95) * (1.15 - 0.45 * low);
    k.add(
      "trim",
      put(shaft(rnd(0.075, 0.15), h, h * 0.34), r * sin(a), 0.1 + low * 1.35, r * cos(a), 0.42 + rnd(-0.15, 0.2), a),
      i % 3 ? "#5fb4d2" : "#a6e2f2",
    );
  }
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * tau;
    dial.add("trim", put(shaft(0.07, rnd(0.34, 0.5), 0.2), 0.40 * sin(a), -0.2, 0.40 * cos(a), 0.3, a), "#9ddff2");
  }
  const heart = shaft(0.12, 0.34, 0.2);
  heart.translate(0, -0.05, 0);
  dial.add("glow", heart, "#8ff0ff");
  dial.add("glow", put(shaft(0.12, 0.26, 0.2), 0, -0.05, 0, PI), "#5fc9ea");
  return { body: k.done(), dial: dial.done(), lift: 2.78 };
}
// Caldera stack: living basalt columns bound with bronze around a live core.
function stack() {
  reseed(191);
  const k = kit(),
    dial = kit(),
    bronze = "#8a5631";
  const R = 0.245;
  for (let q = -2; q <= 2; q++)
    for (let r = -2; r <= 2; r++) {
      const x = R * 1.76 * (q + r / 2),
        z = R * 1.53 * r,
        d = hypot(x, z);
      if (d > 0.93) continue;
      const inner = d < 0.2,
        h = inner ? 1.75 : d < 0.55 ? rnd(1.7, 2.25) : rnd(0.55, 1.65);
      k.add("stone", put(shaft(R * 1.0, h), x, 0, z), ["#8b8380", "#6d666a", "#7b7374"][Math.floor(rnd(3))]);
    }
  // Rubble keeps the foot from looking planted.
  for (let i = 0; i < 9; i++) {
    const a = rnd(tau),
      s = rnd(0.1, 0.2);
    k.add("stone", put(rock(7, 0.04, 2), 0.96 * sin(a), s * 0.35, 0.96 * cos(a), rnd(3), rnd(3), 0, s), "#3a3436");
  }
  // Heat shows only in the joints between columns.
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * tau + PI / 6;
    k.add("glow", put(new T.PlaneGeometry(0.05, 1.15), 0.475 * sin(a), 0.72, 0.475 * cos(a), 0, a), "#ff5a14");
  }
  k.add("glow", loft([[0.36, 1.78], [0.02, 1.83]], 12), "#ff7a22");
  k.add("trim", loft([[0.3, 1.72], [0.44, 1.98], [0.47, 1.98], [0.34, 1.7]], 24), bronze);
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * tau;
    dial.add("stone", put(rock(6, 0.03, 1), 0.46 * sin(a), 0.07 * sin(a * 3), 0.46 * cos(a), a, a, 0, i % 2 ? 0.07 : 0.10), "#3d3432");
  }
  dial.add("glow", put(rock(8, 0.06, 2), 0, -0.05, 0, 0, 0, 0, 0.19), "#ffb04a");
  return { body: k.done(), dial: dial.done(), lift: 2.42 };
}

// The seal prize: a cast crown with fleur points around a floating moonstone.
export function crown() {
  const k = kit(),
    gold = "#c08a3e",
    deep = "#7d5524";
  k.add("trim", loft([[0.02, 0.05], [0.5, 0.05], [0.56, 0.02], [0.60, 0.05], [0.60, 0.12], [0.56, 0.15], [0.545, 0.30], [0.575, 0.33], [0.575, 0.37], [0.54, 0.39], [0.505, 0.37], [0.505, 0.10], [0.02, 0.08]], 64), gold);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * tau,
      big = i % 2 === 0,
      h = big ? 0.42 : 0.24,
      w = big ? 0.15 : 0.10,
      s = new T.Shape();
    s.moveTo(-0.05, 0);
    s.quadraticCurveTo(-0.03, h * 0.35, -w, h * 0.5);
    s.quadraticCurveTo(-w * 0.55, h * 0.72, 0, h);
    s.quadraticCurveTo(w * 0.55, h * 0.72, w, h * 0.5);
    s.quadraticCurveTo(0.03, h * 0.35, 0.05, 0);
    const g = new T.ExtrudeGeometry(s, { depth: 0.022, bevelSize: 0.014, bevelThickness: 0.014, bevelSegments: 2, curveSegments: 8 });
    k.add("trim", put(g, 0.535 * sin(a), 0.36, 0.535 * cos(a), 0.2, a), gold);
    k.add("trim", put(new T.SphereGeometry(big ? 0.042 : 0.03, 12, 8), (0.55 + h * 0.21) * sin(a), 0.37 + h * 1.02, (0.55 + h * 0.21) * cos(a)), gold);
    k.add("trim", put(torus(0.06, 0.014, 20, 6), 0.605 * sin(a + tau / 16), 0.225, 0.605 * cos(a + tau / 16), 0, a + tau / 16), deep);
    k.add("glow", put(new T.SphereGeometry(0.036, 10, 8), 0.562 * sin(a), 0.225, 0.562 * cos(a), 0, 0, 0, new V(1, 1.3, 1)), big ? "#ffd98a" : "#9fe4ff");
  }
  k.add("glow", put(new T.OctahedronGeometry(0.17, 1), 0, 0.42, 0, 0, 0.4, 0, new V(0.8, 1.35, 0.8)), "#ffe2a0");
  return k.done();
}

/* ---- perimeter pieces ---- */
// Observatory tower with buttresses, string courses and a slate cone.
function tower(k, x, z, h, s, face) {
  const at = (g) => put(g, x, 0, z, 0, face, 0, s);
  const wall = "#5a6a80",
    lead = "#273349",
    brass = "#a87b3e";
  k.add("stone", at(loft([[2.5, -7], [2.05, 0], [1.86, h * 0.62], [2.02, h * 0.64], [2.02, h * 0.68], [1.8, h * 0.70], [1.76, h], [2.18, h + 0.35], [2.18, h + 0.62], [1.9, h + 0.62]], 24, undefined, 4)), wall);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * tau;
    const b = new T.Shape();
    b.moveTo(1.6, -7);
    b.lineTo(3.0, -7);
    b.lineTo(2.55, h * 0.25);
    b.quadraticCurveTo(2.4, h * 0.48, 1.7, h * 0.58);
    const g = new T.ExtrudeGeometry(b, { depth: 0.42, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 1, curveSegments: 6 });
    g.translate(0, 0, -0.21);
    k.add("stone", at(put(g, 0, 0, 0, 0, a)), wall);
  }
  k.add("stone", at(loft([[2.32, h + 0.6], [2.05, h + 0.95], [1.15, h + 2.7], [0.32, h + 4.9], [0.03, h + 5.9]], 24, (a, y, r) => r * (1 + 0.02 * abs(sin(a * 6))), 3)), lead);
  k.add("trim", at(flat(torus(2.2, 0.06, 32, 6), h + 0.62)), brass);
  k.add("trim", at(put(new T.SphereGeometry(0.17, 10, 8), 0, h + 5.95, 0)), brass);
  k.add("trim", at(put(torus(0.42, 0.04, 20, 6, PI * 1.35), 0, h + 6.6, 0, 0, 0, -0.6)), brass);
  // Lancet windows, recessed glow with a brass mullion.
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * tau + 0.39,
      w = new T.Shape();
    w.moveTo(-0.17, 0);
    w.lineTo(0.17, 0);
    w.lineTo(0.17, 0.62);
    w.quadraticCurveTo(0.15, 0.95, 0, 1.12);
    w.quadraticCurveTo(-0.15, 0.95, -0.17, 0.62);
    k.add("glow", at(put(new T.ShapeGeometry(w, 6), 1.84 * sin(a), h * 0.76, 1.84 * cos(a), 0, a)), i % 3 ? "#ffb555" : "#7a4d22");
    k.add("trim", at(put(new T.BoxGeometry(0.04, 1.05, 0.05), 1.86 * sin(a), h * 0.76 + 0.52, 1.86 * cos(a), 0, a)), brass);
  }
}
function balustrade(k, a0, a1) {
  const n = 9,
    r = 32.75,
    stone = "#808b9c";
  for (let i = 0; i < n; i++) {
    const a = a0 + ((a1 - a0) * (i + 0.5)) / n;
    k.add("stone", put(loft([[0.13, 0], [0.13, 0.06], [0.07, 0.1], [0.12, 0.24], [0.06, 0.42], [0.1, 0.48], [0.1, 0.52]], 10), r * sin(a), 0, r * cos(a)), stone);
  }
  const arc = (y, w, h) => {
    const pos = [],
      idx = [],
      m = 10,
      prof = [[-w, 0], [w, 0], [w, h * 0.7], [w * 0.7, h], [-w * 0.7, h], [-w, h * 0.7]];
    for (let i = 0; i <= m; i++) {
      const a = a0 + ((a1 - a0) * i) / m;
      for (const [d, v] of prof) pos.push((r + d) * sin(a), y + v, (r + d) * cos(a));
    }
    const p = prof.length;
    for (let i = 0; i < m; i++)
      for (let j = 0; j < p; j++) {
        const a = i * p + j,
          b = i * p + ((j + 1) % p);
        idx.push(a, a + p, b, b, a + p, b + p);
      }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    const q = g.toNonIndexed();
    q.computeVertexNormals();
    return q;
  };
  k.add("stone", arc(-0.35, 0.3, 0.36), stone);
  k.add("stone", arc(0.52, 0.17, 0.14), stone);
  {
    const a = a0;
    k.add("stone", put(loft([[0.3, -0.35], [0.3, 0.72], [0.36, 0.76], [0.36, 0.84], [0.25, 0.9], [0.02, 1.02]], 4, (t, y, q) => q * 1.2), r * sin(a), 0, r * cos(a), 0, a + PI / 4), stone);
    k.add("trim", put(new T.SphereGeometry(0.13, 12, 8), r * sin(a), 1.1, r * cos(a)), "#b58747");
  }
}
// Clipped garden hedge, bare twig under packed snow.
function hedge(k, a0, a1, r, w, h) {
  const m = 14,
    p = 11,
    pos = [],
    idx = [];
  for (let i = 0; i <= m; i++) {
    const a = a0 + ((a1 - a0) * i) / m,
      end = i === 0 || i === m ? 0.72 : 1;
    for (let j = 0; j < p; j++) {
      const t = PI * (j / (p - 1)),
        bump = 1 + 0.10 * sin(i * 2.7 + j * 1.9) + 0.07 * sin(i * 5.1 - j * 3.3),
        c = cos(t),
        s = sin(t),
        d = w * Math.sign(c) * abs(c) ** 0.55 * bump * end,
        y = h * s ** 0.5 * bump * end - 0.25;
      pos.push((r + d) * sin(a), y, (r + d) * cos(a));
    }
  }
  for (let i = 0; i < m; i++)
    for (let j = 0; j < p - 1; j++) {
      const a = i * p + j;
      idx.push(a, a + p, a + 1, a + 1, a + p, a + p + 1);
    }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  k.add("stone", g, "#5a7a70");
}
function ices(k, x, z, s, n = 7) {
  for (let i = 0; i < n; i++) {
    const a = rnd(tau),
      d = i ? rnd(0.25, 0.9) * s : 0,
      h = (i ? rnd(0.9, 2.3) : 3.3) * s;
    k.add(
      "trim",
      put(shaft(rnd(0.16, 0.34) * s, h, h * 0.3), x + d * sin(a), -0.9, z + d * cos(a), i ? rnd(0.12, 0.5) : 0.06, a),
      ["#4b9fc0", "#7cc7de", "#b5e6f2"][i % 3],
    );
  }
}
// A grown tree: forking limbs, then thousands of small leaves gathered on the
// outer twigs. Leaf normals follow the crown so it shades as one soft mass.
function grow(k, foliage, { bark, leaves, spread = 0.62, bare = false }) {
  const up = new V(0, 1, 0),
    tips = [];
  function limb(from, dir, len, r, depth) {
    const bend = new V(rnd(-1, 1), rnd(-0.1, 0.5), rnd(-1, 1)).multiplyScalar(0.22),
      mid = from.clone().addScaledVector(dir, len * 0.5),
      to = mid.clone().addScaledVector(dir.clone().add(bend).normalize(), len * 0.55);
    const curve = new T.QuadraticBezierCurve3(from, mid, to),
      g = new T.TubeGeometry(curve, depth > 2 ? 5 : 3, r, depth > 1 ? 7 : 4, false),
      p = g.attributes.position,
      side = depth > 1 ? 8 : 5,
      rows = p.count / side;
    for (let i = 0; i < p.count; i++) {
      const c = curve.getPoint(Math.floor(i / side) / (rows - 1)),
        f = 1 - 0.42 * (Math.floor(i / side) / (rows - 1));
      p.setXYZ(i, c.x + (p.getX(i) - c.x) * f, c.y + (p.getY(i) - c.y) * f, c.z + (p.getZ(i) - c.z) * f);
    }
    k.add("stone", g, bark);
    if (depth <= 1) tips.push(to);
    if (!depth) return;
    const out = to.clone().sub(mid).normalize(),
      n = depth > 2 ? 4 : 3;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * tau + rnd(1.4),
        d = out.clone().multiplyScalar(0.75).add(new V(sin(a) * spread, rnd(0.05, 0.4), cos(a) * spread)).normalize();
      limb(to, d, len * rnd(0.6, 0.78), r * 0.56, depth - 1);
    }
  }
  limb(new V(0, -0.4, 0), up.clone().add(new V(rnd(-0.12, 0.12), 0, rnd(-0.12, 0.12))).normalize(), 1.7, bare ? 0.2 : 0.17, 3);
  if (bare) return;
  const pos = [],
    nor = [],
    col = [],
    c = new T.Color(),
    heart = tips.reduce((a, b) => a.add(b), new V()).divideScalar(tips.length);
  for (const t of tips)
    for (let i = 0; i < 15; i++) {
      const o = new V(rnd(-1, 1), rnd(-0.8, 1), rnd(-1, 1));
      if (o.lengthSq() > 1) o.normalize();
      const q = t.clone().addScaledVector(o, 0.42),
        n = q.clone().sub(heart).normalize().addScaledVector(o, 0.5).normalize(),
        a = new V(rnd(-1, 1), rnd(-0.6, 0.6), rnd(-1, 1)).normalize(),
        b = a.clone().cross(n).normalize(),
        l = rnd(0.10, 0.17),
        w = l * 0.5;
      const A = q.clone().addScaledVector(a, l),
        B = q.clone().addScaledVector(b, w),
        C = q.clone().addScaledVector(a, -l),
        D = q.clone().addScaledVector(b, -w);
      for (const v of [A, B, C, A, C, D]) {
        pos.push(v.x, v.y, v.z);
        nor.push(n.x, n.y, n.z);
      }
      c.set(leaves[Math.floor(rnd(leaves.length))]).multiplyScalar(0.62 + 0.5 * max(0, o.y * 0.5 + 0.5));
      for (let j = 0; j < 6; j++) col.push(c.r, c.g, c.b);
    }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new T.Float32BufferAttribute(nor, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(col, 3));
  foliage.push(g);
}
// Six quarried shapes per arena, turned and stretched so no two look alike.
function quarry() {
  const cut = (cuts, detail) => Array.from({ length: 6 }, () => rock(cuts, 0.028, detail));
  return { near: cut(15, 6), far: cut(15, 4) };
}
function cliffs(k, tone, tall, stones) {
  // Two staggered belts of broken rock hide the cylinder edge.
  for (let i = 0; i < 9; i++) {
    const a = k.from + ((i + rnd(0.25, 0.75)) / 9) * (tau / 8);
    for (let j = 0; j < 2; j++) {
      const b = a + j * 0.045,
        s = rnd(1.05, 1.75) * (j ? 1.35 : 1),
        r = 32.15 + s * 0.98 + j * 1.5;
      k.add(
        "stone",
        put(stones[j ? "far" : "near"][Math.floor(rnd(6))].clone(), r * sin(b), -1.55 - j * 0.9 + (j ? tall * rnd() : 0), r * cos(b), rnd(3), rnd(6), 0, new V(s, s * rnd(0.8, 1.25), s)),
        tone[(i + j) % tone.length],
      );
    }
  }
}

export function makeProps(scene, { stone: grainMap, gate, lantern, fern }) {
  const deposit = { value: new T.Color() },
    settle = { value: 0 },
    ember = { value: new T.Color() };
  const stone = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.84 });
  stone.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { grain: { value: grainMap }, deposit, settle, ember });
    s.vertexShader =
      "varying vec3 op;varying vec3 on;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nop=position;on=normal;",
      );
    s.fragmentShader =
      "varying vec3 op;varying vec3 on;uniform sampler2D grain;uniform vec3 deposit;uniform float settle;uniform vec3 ember;\n" +
      s.fragmentShader
        .replace(
          "#include <color_fragment>",
          `#include <color_fragment>
vec3 bn=normalize(on+vec3(0.,1e-5,0.)),bw=pow(abs(bn),vec3(5.));bw/=bw.x+bw.y+bw.z;
vec3 gx=texture2D(grain,op.zy*.37).rgb,gy=texture2D(grain,op.xz*.37).rgb,gz=texture2D(grain,op.xy*.37).rgb;
float grit=dot(vec3(gx.b,gy.b,gz.b),bw);
diffuseColor.rgb*=.30+1.40*grit;
// Snow, moss or ash rests on whatever faces the sky.
float rest=settle*smoothstep(.50,.82,bn.y+(grit-.45)*.55);
diffuseColor.rgb=mix(diffuseColor.rgb,deposit*(.75+.5*grit),rest);
diffuseColor.rgb*=mix(.42,1.,smoothstep(-.15,.75,op.y));`,
        )
        .replace(
          "#include <emissivemap_fragment>",
          "totalEmissiveRadiance+=ember*exp(-abs(op.y)*1.9)*(.35+grit)*(1.-abs(bn.y));",
        )
        .replace(
          "#include <normal_fragment_maps>",
          `vec3 dn=vec3(0.,gx.g-.5,gx.r-.5)*bw.x+vec3(gy.r-.5,0.,gy.g-.5)*bw.y+vec3(gz.r-.5,gz.g-.5,0.)*bw.z;
normal=normalize(normal+(viewMatrix*vec4(dn,0.)).xyz*1.9*(1.-.6*rest));`,
        );
  };
  const metal = new T.MeshStandardMaterial({ vertexColors: true, metalness: 0.82, roughness: 0.36 }),
    // Ice: dielectric, smooth, with a little light carried inside.
    ice = new T.MeshStandardMaterial({ vertexColors: true, metalness: 0, roughness: 0.13, emissive: 0x0d4a5e, emissiveIntensity: 0.6, flatShading: true }),
    glow = new T.MeshBasicMaterial({ vertexColors: true }),
    leafage = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, side: T.DoubleSide });
  const trims = [metal, ice, metal];
  const built = [];

  // Tinted copies of the imported models, instanced and culled by eighths.
  function scatter(root, model, spots, dress) {
    model.updateMatrixWorld(true);
    const sectors = Array.from({ length: 8 }, () => []);
    for (const s of spots) {
      const a = (Math.atan2(s.x, s.z) + tau) % tau;
      sectors[Math.floor((a / tau) * 8) % 8].push(s);
    }
    const dummy = new T.Object3D(),
      m = new T.Matrix4();
    model.traverse((o) => {
      if (!o.isMesh) return;
      const mat = dress(o.material, o);
      if (!mat) return;
      for (const list of sectors) {
        if (!list.length) continue;
        const i = new T.InstancedMesh(o.geometry, mat, list.length);
        list.forEach((s, n) => {
          dummy.position.set(s.x, s.y ?? 0, s.z);
          dummy.rotation.set(0, s.yaw ?? 0, 0);
          dummy.scale.setScalar(s.s ?? 1);
          dummy.updateMatrix();
          i.setMatrixAt(n, m.multiplyMatrices(dummy.matrix, o.matrixWorld));
        });
        i.computeBoundingSphere();
        root.add(i);
      }
    });
  }
  const ringOf = (n, r, fn) =>
    Array.from({ length: n }, (_, i) => {
      const a = ((i + 0.5) / n) * tau;
      return fn(a, r * sin(a), r * cos(a), i);
    });
  function perimeter(realm) {
    reseed(300 + realm * 41);
    const root = new T.Group(),
      stones = quarry();
    for (let e = 0; e < 8; e++) {
      const from = (e / 8) * tau,
        wide = tau / 8,
        k = kit();
      k.from = from;
      const polar = (a, r) => [r * sin(from + a * wide), r * cos(from + a * wide)];
      if (realm === 0) {
        cliffs(k, ["#5d6a7c", "#4c586b", "#69717c"], 0.3, stones);
        // The balustrade breaks at the four gates.
        for (let j = 0; j < 4; j++) {
          const a0 = from + (j / 4) * wide,
            mid = a0 + wide / 8,
            gateAt = abs(mid - PI);
          if (gateAt > 0.13) balustrade(k, a0, a0 + wide / 4);
        }
        if (polar(0.5, 45)[1] < 24)
          for (let j = -1; j <= 1; j++) {
            const [u, v] = polar(0.5 + j * 0.16, 45 + abs(j) * -2.5);
            tower(k, u, v, j ? rnd(4, 6.5) : rnd(8, 11), j ? 0.8 : 1.15, from);
          }
      } else if (realm === 1) {
        cliffs(k, ["#8296a8", "#6d8398", "#93a5b4"], 0.5, stones);
        for (let j = 0; j < 4; j++) {
          const a = from + ((j + 0.5) / 4) * wide;
          if (abs(a - PI) < 0.13) continue;
          hedge(k, a - wide * 0.105, a + wide * 0.105, 33.1, 0.5, 0.95);
        }
        for (const [a, r, s] of [
          [0.2, 36.4, 0.9],
          [0.52, 38.5, 1.5],
          [0.83, 35.8, 0.7],
        ]) {
          const [x, z] = polar(a, r);
          ices(k, x, z, s * (z > 12 ? 0.55 : 1), 8);
        }
        // Glacier teeth on the horizon.
        for (let j = 0; j < 4; j++) {
          const [x, z] = polar((j + 0.5) / 4, rnd(45, 53));
          if (z > 20) continue;
          const h = rnd(6, 13);
          k.add("stone", put(rock(14, 0.03, 8), x, -2, z, 0, rnd(6), 0, new V(rnd(3, 5), h, rnd(3, 5))), "#8fa9bd");
        }
      } else {
        cliffs(k, ["#332c2d", "#423837", "#2a2527"], 0.7, stones);
        // Basalt shelves step down into the lava.
        for (let j = 0; j < 34; j++) {
          const a = rnd(),
            r = 33.6 + rnd() ** 1.5 * 6.5,
            [x, z] = polar(a, r),
            t = rnd(0.32, 0.62);
          if (abs(from + a * wide - PI) < 0.12) continue;
          const top = (z > 10 ? 0.4 : 1) * (0.2 + 2.6 * abs(sin(a * 9 + e)) * rnd(0.4, 1));
          k.add("stone", put(shaft(t, top + 3), x, -3, z), rnd() < 0.35 ? "#4a403e" : "#312b2d");
        }
        // Obsidian blades and a pair of vents on the horizon.
        for (let j = 0; j < 5; j++) {
          const [x, z] = polar(rnd(), rnd(41, 50));
          if (z > 20) continue;
          k.add("stone", put(shaft(rnd(1, 2), rnd(7, 14), 5, rnd(-0.12, 0.12)), x, -2, z, 0, rnd(6)), "#2a2226");
        }
        if (e % 2 && polar(0.5, 1)[1] < 0.6) {
          const [x, z] = polar(0.5, 55);
          k.add("stone", put(loft([[11, -2], [7.5, 2.5], [4.4, 7], [2.7, 11], [1.9, 11.4], [1.5, 10.4]], 40, (a, y, r) => r * (1 + 0.07 * sin(a * 9 + y) + 0.05 * sin(a * 17)), 4), x, 0, z), "#3a3031");
          k.add("glow", put(loft([[1.55, 10.6], [0.02, 10.5]], 20), x, 0, z), "#ff7a26");
        }
      }
      const geos = k.done();
      for (const [kind, g] of Object.entries(geos)) {
        const o = new T.Mesh(g, kind === "stone" ? stone : kind === "trim" ? trims[realm] : glow);
        g.computeBoundingSphere();
        root.add(o);
      }
    }
    // Imported models, dressed for each climate.
    scatter(
      root,
      gate,
      [2].map((i) => ({ x: 34.5 * sin((i * tau) / 4), y: -0.28, z: 34.5 * cos((i * tau) / 4), yaw: (i * tau) / 4 })),
      () => gateMats[realm],
    );
    const grove = ringOf(realm === 2 ? 14 : 26, 1, (a, u, v, i) => {
      const r = 35.4 + ((i * 7) % 5) * 0.6;
      return { x: u * r, y: -0.9, z: v * r, yaw: a * 7, s: v > 0.3 ? 0.62 : 0.95 + ((i * 13) % 7) * 0.07 };
    }).filter((t) => t.z > 0 || abs(t.x) > 4.6);
    for (let kind = 0; kind < 2; kind++) {
      const k = kit(),
        foliage = [];
      grow(k, foliage, {
        bark: ["#5a5048", "#66727d", "#2a2120"][realm],
        leaves: [
          ["#2f5546", "#3f6d58", "#27443f", "#8a7442"],
          ["#b7cfdb", "#d2e1e8", "#8fb0c2"],
          [],
        ][realm],
        spread: kind ? 0.72 : 0.55,
        bare: realm === 2,
      });
      const model = new T.Group();
      model.add(new T.Mesh(k.done().stone, stone));
      if (foliage[0]) model.add(new T.Mesh(foliage[0], leafage));
      scatter(root, model, grove.filter((_, i) => i % 2 === kind), (m) => m);
    }
    if (realm < 2) {
      const dye = new Map();
      const wash = (m) => {
        if (!dye.has(m)) {
          const c = m.clone();
          if (realm) c.color.lerp(new T.Color("#cfe6f2"), 0.72);
          dye.set(m, c);
        }
        return dye.get(m);
      };
      scatter(root, fern, ringOf(24, 31.95, (a, x, z) => ({ x, z, yaw: a, s: realm ? 0.5 : 0.75 })), wash);
    }
    const lamps = ringOf(realm === 2 ? 16 : 24, 32.75, (a, x, z) => ({ x, y: realm === 0 ? 0.62 : 0.1, z, yaw: a })).filter((l) => l.z > 0 || abs(l.x) > (realm ? 3.6 : 7));
    const posts = kit();
    if (realm)
      for (const l of lamps)
        posts.add(
          "stone",
          realm === 1
            ? put(loft([[0.62, -3], [0.46, -0.2], [0.5, -0.12], [0.5, 0.02], [0.4, 0.1], [0.02, 0.1]], 8), l.x, 0, l.z, 0, l.yaw)
            : put(shaft(0.5, 3.1), l.x, -3, l.z, 0, l.yaw),
          realm === 1 ? "#8495a5" : "#4d4545",
        );
    if (realm) root.add(new T.Mesh(posts.done().stone, stone));
    scatter(root, lantern, lamps, (m) => m);
    scene.add(root);
    return root;
  }
  // The arch model keeps its silhouette and takes the arena's rock and rest.
  function rockface(hex) {
    const m = stone.clone();
    m.onBeforeCompile = stone.onBeforeCompile;
    m.vertexColors = false;
    m.color.set(hex);
    return m;
  }
  const gateMats = ["#8d97a8", "#8fa2b3", "#6a5a58"].map(rockface);

  const designs = [pier, obelisk, stack];
  const dummy = new T.Object3D(),
    heights = new Float32Array(16).fill(1);
  function columns(realm) {
    const { body, dial, lift } = designs[realm](),
      list = [];
    const make = (geos, spin) => {
      for (const [kind, g] of Object.entries(geos)) {
        const o = new T.InstancedMesh(g, kind === "stone" ? stone : kind === "trim" ? trims[realm] : glow, 16);
        o.instanceMatrix.setUsage(T.DynamicDrawUsage);
        o.frustumCulled = false;
        o.castShadow = kind !== "glow";
        o.receiveShadow = kind !== "glow";
        scene.add(o);
        list.push([o, spin]);
      }
    };
    make(body, false);
    make(dial, true);
    return { list, lift };
  }
  const rests = [
    ["#3f5230", 0.55],
    ["#c4d3dd", 1],
    ["#6d6460", 0.5],
  ];
  let live = null;
  return {
    rockface,
    enter(match) {
      const realm = match.arena;
      for (const [i, b] of built.entries())
        if (b) {
          b.root.visible = i === realm;
          for (const [o] of b.columns.list) o.visible = i === realm;
        }
      // Built on first visit and kept: at most three sets ever exist.
      live = built[realm] ??= { root: perimeter(realm), columns: columns(realm) };
      deposit.value.set(rests[realm][0]);
      settle.value = rests[realm][1];
      // Lava light climbs the lower stone in the crater.
      ember.value.setRGB(...(realm === 2 ? [0.13, 0.024, 0.004] : [0, 0, 0]));
      heights.fill(1);
    },
    update(match, t, dt, clamp, focus, w2, h2) {
      const m = match.me;
      const { list, lift } = live.columns;
      for (const [o, spin] of list) {
        let n = 0;
        for (let i = 0; i < 16; i++) {
          const w = match.walls[i];
          if (o === list[0][0] && w) {
            const hides = abs(w.x - m.x) < 1.55 && w.z - m.z > 0.2 && w.z - m.z < 4,
              goal = clamp(w.hp) * (hides ? 0.32 : 1);
            heights[i] = dt > 0 ? goal + (heights[i] - goal) * Math.exp(-dt * 16) : goal;
          }
          if (!(w?.hp > 0) || abs(w.x - focus.x) > w2 || abs(w.z - focus.z) > h2)
            continue;
          dummy.scale.set(1, heights[i], 1);
          dummy.rotation.set(0, i * 2.399, 0);
          dummy.position.set(w.x, 0, w.z);
          if (spin) {
            dummy.scale.setScalar(0.55 + 0.45 * heights[i]);
            dummy.position.y = lift * heights[i] + 0.07 * sin(t * 2 + i);
            dummy.rotation.y = t * (1 + (i % 3) * 0.3);
          }
          dummy.updateMatrix();
          o.setMatrixAt(n++, dummy.matrix);
        }
        o.count = n;
        o.instanceMatrix.needsUpdate = true;
      }
    },
  };
}
