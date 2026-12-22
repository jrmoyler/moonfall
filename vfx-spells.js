// Everything a fight throws: bolts, impacts, novas, hazards, shards and the
// marks they leave. The simulation stays authoritative; this module watches
// it (new fx, vanished hazards, collected shards, falling wards) and plays its
// own, longer clock, so anticipation, contact and residue can overlap.
//
// Drawing is immediate mode into a handful of fixed instanced batches. Each
// batch is one draw call however crowded the arena becomes, and nothing is
// allocated on the GPU after makeSpells() returns.
import * as T from "three";
import {
  groundVertex,
  groundFragment,
  airVertex,
  airFragment,
  sparkVertex,
  sparkFragment,
  solidVertex,
  solidFragment,
} from "./vfx-glsl.js";
import baked from "./baked.json" with { type: "json" };
const tau = Math.PI * 2,
  { sin, cos, min, max, abs, hypot, atan2, sqrt, exp, floor, PI } = Math;
const UP_Z = -0.6675,
  GOLDEN = 2.39996;
// Shared with the contrast check in tests: every signal colour in one place.
export const palette = {
  schools: ["#65eaff", "#ff923e", "#be97ff"],
  threat: "#ff4a42",
  own: "#73ffe8",
  hazard: "#ff3a22",
  gold: "#ffcf6e",
  silver: "#cfe2ff",
  heal: "#47ffab",
  power: "#ffc95e",
  ward: "#9db8ff",
  swift: "#e4fff6",
  gale: "#a9efd6",
  frenzied: "#ff5a3c",
};
// Pool sizes for High; Deck runs at about a third. These are hard caps.
export const caps = {
  high: { ground: 128, front: 56, air: 220, bolts: 150, crystals: 260, rocks: 150, sparks: 2400, acts: 72, decals: 40, spikes: 170, chunks: 48 },
  deck: { ground: 72, front: 40, air: 110, bolts: 110, crystals: 110, rocks: 90, sparks: 700, acts: 40, decals: 16, spikes: 64, chunks: 16 },
};
const premultiplied = {
  transparent: true,
  depthWrite: false,
  side: T.DoubleSide,
  forceSinglePass: true,
  blending: T.CustomBlending,
  blendSrc: T.OneFactor,
  blendDst: T.OneMinusSrcAlphaFactor,
  blendSrcAlpha: T.OneFactor,
  blendDstAlpha: T.OneMinusSrcAlphaFactor,
};
const inks = new Map();
// Lift dark swatches so every ink clears the slate floor.
function ink(hex) {
  let c = inks.get(hex);
  if (!c) {
    c = new T.Color(hex);
    c.multiplyScalar(max(1, 0.7 / max(0.01, c.r, c.g, c.b)));
    inks.set(hex, c);
  }
  return c;
}
const SCHOOL = palette.schools.map(ink),
  THREAT = ink(palette.threat),
  OWN = ink(palette.own),
  HAZARD = ink(palette.hazard),
  GOLD = ink(palette.gold),
  SILVER = ink(palette.silver),
  WARD = ink(palette.ward),
  SWIFT = ink(palette.swift),
  GALE = ink(palette.gale),
  MAGENTA = ink("#ff5aa8"),
  STEAM = new T.Color("#9fb4c4"),
  SOOT = new T.Color("#241a1c"),
  DUST = new T.Color("#7c8496"),
  STONE = new T.Color("#5a6684"),
  BRASS = new T.Color("#8a5f2c"),
  PALE = new T.Color("#e9f6ff"),
  EMBER_HOT = new T.Color("#ffc46a"),
  EMBER_COOL = new T.Color("#7a1604"),
  FROST_DEEP = ink("#2f7dff"),
  STORM_DEEP = ink("#5b3cff"),
  FRENZY = ink(palette.frenzied);
const DEEP = [FROST_DEEP, EMBER_COOL, STORM_DEEP],
  SPARK = [PALE, EMBER_HOT, PALE];
const loots = {
  heal: { slot: 0, color: ink(palette.heal), sides: 4 },
  power: { slot: 1, color: ink(palette.power), sides: 8 },
  ward: { slot: 2, color: WARD, sides: 6 },
  swift: { slot: 3, color: SWIFT, body: ink("#8fd8c8"), sides: 3 },
};
const WALL_INK = ["#7fe9ff", "#a8f0ff", "#ffb066"].map(ink);
// What each arena's pillars are made of (arena-props.js), and where their light floats.
const MASON = ["#56678a", "#76889a", "#473a3f"].map((c) => new T.Color(c)),
  GRIT = ["#7c8496", "#a3b0bd", "#5f5250"].map((c) => new T.Color(c)),
  LAMP = [2.72, 2.78, 2.42];
const back = (x) => {
  const c = 1.5;
  x = min(1, max(0, x));
  return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2;
};
const out3 = (x) => 1 - (1 - min(1, max(0, x))) ** 3;
// A cut gem: six uneven sides, a shoulder and an off-centre tip, so clusters
// never read as cones.
function gem() {
  const p = [],
    ring = (y, r, k) =>
      Array.from({ length: 6 }, (_, i) => {
        const a = (i * tau) / 6 + k,
          m = r * (0.78 + 0.22 * sin(i * 2.7 + 1));
        return [sin(a) * m, y, cos(a) * m];
      });
  const low = ring(0, 0.62, 0),
    mid = ring(0.62, 1, 0.12),
    tip = [0.16, 1, -0.1];
  for (let i = 0; i < 6; i++) {
    const j = (i + 1) % 6;
    p.push(...low[i], ...low[j], ...mid[j], ...low[i], ...mid[j], ...mid[i], ...mid[i], ...mid[j], ...tip);
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
  return g;
}
function plaque(points, holes = []) {
  const shapes = points.map((ring) => new T.Shape(ring.map(([x, y]) => new T.Vector2(x, y))));
  for (const h of holes) shapes[0].holes.push(new T.Path(h.map(([x, y]) => new T.Vector2(x, y))));
  const g = new T.ExtrudeGeometry(shapes, {
    depth: 0.12,
    bevelEnabled: true,
    bevelThickness: 0.12,
    bevelSize: 0.09,
    bevelSegments: 1,
    curveSegments: 6,
  });
  g.translate(0, 0, -0.06);
  return g;
}
// Shape first, hue second: cross, star, shield, twin chevron.
const lootShapes = [
  () => {
    const a = 0.24,
      b = 0.86;
    return plaque([[[-a, b], [a, b], [a + 0.05, a + 0.05], [b, a], [b, -a], [a + 0.05, -a - 0.05], [a, -b], [-a, -b], [-a - 0.05, -a - 0.05], [-b, -a], [-b, a], [-a - 0.05, a + 0.05]]]);
  },
  () =>
    plaque([
      Array.from({ length: 16 }, (_, i) => {
        const r = i % 2 ? 0.34 : i % 4 ? 0.56 : 1.02,
          a = (i * tau) / 16;
        return [sin(a) * r, cos(a) * r];
      }),
    ]),
  () =>
    plaque(
      [[[0, 0.96], [0.42, 0.78], [0.8, 0.74], [0.76, 0.1], [0.5, -0.5], [0, -0.98], [-0.5, -0.5], [-0.76, 0.1], [-0.8, 0.74], [-0.42, 0.78]]],
      [[[0, 0.6], [-0.42, 0.44], [-0.38, 0.02], [0, -0.52], [0.38, 0.02], [0.42, 0.44]]],
    ),
  () => {
    const wing = (o) => [[-0.72, -0.5 + o], [0, 0.14 + o], [0.72, -0.5 + o], [0.72, -0.06 + o], [0, 0.6 + o], [-0.72, -0.06 + o]];
    return plaque([wing(-0.42), wing(0.4)]);
  },
];
export function makeSpells(scene, host) {
  const time = { value: 0 },
    deck = { value: 0 };
  let seed = 9137;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const rs = () => rnd() * 2 - 1;
  // ---- batches ----------------------------------------------------------
  const quad = new T.PlaneGeometry(1, 1),
    rubble = new T.BoxGeometry(1.55, 1.3, 1.45, 2, 2, 2);
  {
    // Chisel the block out of true once: broken masonry, clinker, debris.
    const p = rubble.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i),
        corner = x * y * z ? 0.66 : 1,
        h = abs(sin(x * 7.1 + y * 13.7 + z * 5.3) * 43.7) % 1;
      const k = corner * (0.7 + 0.46 * h);
      p.setXYZ(i, x * k, y * k, z * k);
    }
  }
  const batches = [];
  function batch(base, material, most, order) {
    const data = new Float32Array(most * 16),
      buffer = new T.InstancedInterleavedBuffer(data, 16).setUsage(T.DynamicDrawUsage),
      geometry = new T.InstancedBufferGeometry();
    if (base.index) geometry.setIndex(base.index);
    geometry.setAttribute("position", base.attributes.position);
    ["iA", "iB", "iC", "iD"].forEach((name, k) =>
      geometry.setAttribute(name, new T.InterleavedBufferAttribute(buffer, 4, 4 * k)),
    );
    const mesh = new T.Mesh(geometry, material);
    mesh.frustumCulled = false;
    mesh.renderOrder = order;
    mesh.visible = false;
    scene.add(mesh);
    const b = {
      n: 0,
      cap: most,
      mesh,
      add(a0, a1, a2, a3, b0, b1, b2, b3, c, alpha, d0, d1, d2, d3) {
        if (b.n >= b.cap) return;
        let o = b.n++ * 16;
        data[o++] = a0;
        data[o++] = a1;
        data[o++] = a2;
        data[o++] = a3;
        data[o++] = b0;
        data[o++] = b1;
        data[o++] = b2;
        data[o++] = b3;
        data[o++] = c.r;
        data[o++] = c.g;
        data[o++] = c.b;
        data[o++] = alpha;
        data[o++] = d0;
        data[o++] = d1;
        data[o++] = d2;
        data[o] = d3;
      },
      end() {
        geometry.instanceCount = b.n;
        mesh.visible = b.n > 0;
        if (b.n) {
          buffer.clearUpdateRanges();
          buffer.addUpdateRange(0, b.n * 16);
          buffer.needsUpdate = true;
        }
        b.n = 0;
      },
    };
    batches.push(b);
    return b;
  }
  const shade = (vertexShader, fragmentShader, extra) =>
    new T.ShaderMaterial({ uniforms: { time, deck }, vertexShader, fragmentShader, ...extra });
  const floorMat = shade(groundVertex, groundFragment, premultiplied),
    airMat = shade(airVertex, airFragment, premultiplied),
    solidMat = shade(solidVertex, solidFragment, { side: T.DoubleSide });
  const top = caps.high;
  // Draw order is the readability contract: residue, then spectacle, then
  // warnings, then bolts.
  const ground = batch(quad, floorMat, top.ground, 1),
    front = batch(quad, floorMat, top.front, 6),
    air = batch(quad, airMat, top.air, 4),
    bolts = batch(quad, airMat, top.bolts, 9),
    crystals = batch(gem(), solidMat, top.crystals, 0),
    rocks = batch(rubble, solidMat, top.rocks, 0),
    shards = lootShapes.map((make) => batch(make(), solidMat, 32, 0));
  // kind, x, z, radius, rotation, colour, alpha, p, q, k, w, seed, y
  const G = (b, kind, x, z, r, rot, c, al, p = 0, q = 0, k = 0, w = 0, sd = 0, y = 0.07) =>
    b.add(x, y, z, rot, 2 * r, 2 * r, kind, sd, c, al, p, q, k, w);
  const B = (b, kind, x, y, z, sx, sy, rot, c, al, p = 0, q = 0, k = 0, w = 0, sd = 0) =>
    b.add(x, y, z, rot, sx, sy, kind, sd, c, al, p, q, k, w);
  // Big bursts on the same spot share one budget of light, so the mages inside
  // stay readable however many land together.
  const BIG = { nova: 1, reaction: 1, meteor: 1 };
  function share(o) {
    let n = 1;
    for (const b of acts.list) if (b !== o && b.on && BIG[b.kind] && hypot(b.x - o.x, b.z - o.z) < 5) n++;
    return 1 / n;
  }
  // Snow throws far more light back than dark stone does.
  const BOUNCE = [0.8, 0.45, 1];
  // Solid with its +y axis along (dx, dy, dz).
  function S(b, x, y, z, dx, dy, dz, len, wid, c, glow, mat = 0, flash = 0) {
    const d = hypot(dx, dy, dz) || 1;
    dx /= d;
    dy /= d;
    dz /= d;
    let qx = dz,
      qz = -dx,
      qw = 1 + dy;
    if (qw < 1e-3) (qx = 1), (qz = 0), (qw = 0);
    const m = hypot(qx, qz, qw);
    b.add(x, y, z, len, qx / m, 0, qz / m, qw / m, c, 1, wid, glow, mat, flash);
  }
  // ---- particles ---------------------------------------------------------
  const PN = top.sparks,
    pdata = new Float32Array(PN * 20),
    pbuf = new T.InstancedInterleavedBuffer(pdata, 20).setUsage(T.DynamicDrawUsage),
    pgeo = new T.InstancedBufferGeometry();
  pgeo.setIndex(quad.index);
  pgeo.setAttribute("position", quad.attributes.position);
  ["iP", "iV", "iS", "iC", "iE"].forEach((name, k) =>
    pgeo.setAttribute(name, new T.InterleavedBufferAttribute(pbuf, 4, 4 * k)),
  );
  const pmesh = new T.Mesh(pgeo, shade(sparkVertex, sparkFragment, premultiplied));
  pmesh.frustumCulled = false;
  pmesh.renderOrder = 5;
  pmesh.visible = false;
  scene.add(pmesh);
  let cap = top,
    quality = 1,
    calm = false,
    clock = 0,
    pcur = 0,
    phigh = 0,
    pfirst = 0,
    padded = 0,
    pdeath = 0;
  // shape: 0 ember, 1 ice sliver, 2 streak, 3 mote, 4 smoke, 5 chip, 6 plate
  function spark(x, y, z, vx, vy, vz, life, s0, s1, grav, drag, shape, c0, c1, wait = 0) {
    let o = pcur * 20;
    pdata[o++] = x;
    pdata[o++] = y;
    pdata[o++] = z;
    pdata[o++] = clock + wait;
    pdata[o++] = vx;
    pdata[o++] = vy;
    pdata[o++] = vz;
    pdata[o++] = life;
    pdata[o++] = s0;
    pdata[o++] = s1;
    pdata[o++] = grav;
    pdata[o++] = drag;
    pdata[o++] = c0.r;
    pdata[o++] = c0.g;
    pdata[o++] = c0.b;
    pdata[o++] = shape;
    pdata[o++] = c1.r;
    pdata[o++] = c1.g;
    pdata[o++] = c1.b;
    pdata[o] = rnd();
    pcur = (pcur + 1) % cap.sparks;
    phigh = max(phigh, pcur || cap.sparks);
    padded++;
    pdeath = max(pdeath, clock + wait + life);
  }
  function flushSparks() {
    if (padded) {
      pbuf.clearUpdateRanges();
      if (padded >= cap.sparks) pbuf.addUpdateRange(0, cap.sparks * 20);
      else {
        const tail = min(padded, cap.sparks - pfirst);
        pbuf.addUpdateRange(pfirst * 20, tail * 20);
        if (padded > tail) pbuf.addUpdateRange(0, (padded - tail) * 20);
      }
      pbuf.needsUpdate = true;
    }
    pgeo.instanceCount = phigh;
    pmesh.visible = clock <= pdeath && phigh > 0;
    if (clock > pdeath) pcur = phigh = 0;
    pfirst = pcur;
    padded = 0;
  }
  const many = (n) => Math.ceil(n * quality);
  // A round spray from one point: speed s0..s1, lift u0..u1.
  function spray(n, x, y, z, s0, s1, u0, u1, life, a, b, grav, drag, shape, c0, c1, wait = 0) {
    for (let i = many(n); i--; ) {
      const t = rnd() * tau,
        s = s0 + rnd() * (s1 - s0);
      spark(x, y, z, sin(t) * s, u0 + rnd() * (u1 - u0), cos(t) * s, life * (0.6 + 0.6 * rnd()), a * (0.7 + 0.6 * rnd()), b, grav, drag, shape, c0, c1, wait);
    }
  }
  const smoke = (n, x, y, z, r, size, life, c, wait = 0) => {
    for (let i = Math.ceil(n * (quality < 1 ? 0.5 : 1)); i--; ) {
      const t = rnd() * tau,
        d = r * sqrt(rnd());
      spark(x + sin(t) * d, y + rnd() * 0.4, z + cos(t) * d, sin(t) * r * 0.8, 0.7 + rnd() * 0.9, cos(t) * r * 0.8, life * (0.7 + 0.5 * rnd()), size * 0.55, size * (1.2 + 0.5 * rnd()), 0.1, 1.6, 4, c, c, wait);
    }
  };
  // ---- records -----------------------------------------------------------
  // Fixed rings of plain records; the oldest is recycled when one is full.
  function ringOf(n, make) {
    const list = Array.from({ length: n }, () => Object.assign(make(), { on: false }));
    let at = 0;
    return {
      list,
      limit: n,
      take() {
        for (let k = 0; k < this.limit; k++) {
          const o = list[at];
          at = (at + 1) % this.limit;
          if (!o.on) return (o.on = true), o;
        }
        const o = list[at];
        at = (at + 1) % this.limit;
        o.on = true;
        return o;
      },
      clear() {
        for (const o of list) o.on = false;
        at = 0;
      },
    };
  }
  const acts = ringOf(top.acts, () => ({ kind: "", x: 0, y: 0, z: 0, born: 0, life: 1, type: 0, size: 1, seed: 0, c: SCHOOL[0], a: 0, b: 0, n: 0 })),
    decals = ringOf(top.decals, () => ({ kind: 1, x: 0, z: 0, born: 0, life: 1, r: 1, rot: 0, c: SCHOOL[0], seed: 0, al: 1 })),
    spikes = ringOf(top.spikes, () => ({ x: 0, y: 0, z: 0, dx: 0, dy: 1, dz: 0, len: 1, wid: 0.1, born: 0, life: 1, c: SCHOOL[0], glow: 0, burst: false })),
    chunks = ringOf(top.chunks, () => ({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, size: 0.2, born: 0, life: 1, spin: 1, mat: 1, c: STONE }));
  function act(kind, life, x, y, z, type, size, c, a = 0, b = 0, n = 0) {
    const o = acts.take();
    o.kind = kind;
    o.life = life;
    o.x = x;
    o.y = y;
    o.z = z;
    o.type = type;
    o.size = size;
    o.c = c;
    o.a = a;
    o.b = b;
    o.n = n;
    o.born = clock;
    o.seed = rnd() * 10;
    return o;
  }
  function decal(kind, x, z, r, life, c, al = 1) {
    const o = decals.take();
    o.kind = kind;
    o.x = x;
    o.z = z;
    o.r = r;
    o.life = life;
    o.c = c;
    o.al = al;
    o.rot = rnd() * tau;
    o.seed = rnd() * 10;
    o.born = clock;
  }
  function spike(x, y, z, dx, dy, dz, len, wid, life, c, wait = 0, glow = 0.35, burst = false) {
    const o = spikes.take();
    o.x = x;
    o.y = y;
    o.z = z;
    o.dx = dx;
    o.dy = dy;
    o.dz = dz;
    o.len = len;
    o.wid = wid;
    o.life = life;
    o.c = c;
    o.born = clock + wait;
    o.glow = glow;
    o.burst = burst;
  }
  // Crystals grow in clumps: one lead blade and shorter leaners at its foot.
  function clump(x, z, dx, dz, len, life, c, wait = 0, burst = false) {
    spike(x, 0, z, dx * 0.55, 1, dz * 0.55, len, len * 0.17, life, c, wait, 0.35, burst);
    const n = quality < 1 ? 1 : 2;
    for (let i = 0; i < n; i++) {
      const s = i ? 1 : -1;
      spike(x - dz * s * len * 0.16, 0, z + dx * s * len * 0.16, dx * 0.5 - dz * s * 0.55, 0.9, dz * 0.5 + dx * s * 0.55, len * (0.42 + 0.22 * rnd()), len * 0.13, life * (0.85 + 0.15 * rnd()), c, wait + 0.03 + 0.03 * i, 0.3);
    }
  }
  function chunk(x, y, z, speed, lift, size, life, mat, c) {
    const o = chunks.take(),
      t = rnd() * tau,
      s = speed * (0.4 + 0.8 * rnd());
    o.x = x;
    o.y = y;
    o.z = z;
    o.vx = sin(t) * s;
    o.vz = cos(t) * s;
    o.vy = lift * (0.6 + 0.7 * rnd());
    o.size = size * (0.6 + 0.8 * rnd());
    o.life = life;
    o.spin = 4 + 9 * rnd();
    o.mat = mat;
    o.c = c;
    o.born = clock;
  }
  // ---- arcs --------------------------------------------------------------
  // Jagged ribbon a -> b with forks. `beat` re-rolls the path.
  const { line, strip } = host;
  let arcSeed = 1;
  const ar = () => (arcSeed = (arcSeed * 16807) % 2147483647) / 2147483647;
  function zap(ax, ay, az, bx, by, bz, beat, amp, width, c, alpha, forks = 1) {
    if (alpha < 0.02) return;
    arcSeed = 1 + (abs(floor(ax * 91 + bz * 57 + beat * 7919)) % 2147483000);
    const len = hypot(bx - ax, by - ay, bz - az),
      n = max(4, min(14, Math.ceil(len * 2.6)));
    const px = -(bz - az) / (len || 1),
      pz = (bx - ax) / (len || 1);
    const forkAt = 1 + floor(ar() * (n - 2));
    let fx = 0,
      fy = 0,
      fz = 0;
    for (let i = 0; i <= n; i++) {
      const u = i / n,
        e = sin(u * PI) ** 0.6,
        j = (ar() - 0.5) * amp * e * (i % 2 ? 1.4 : 0.8),
        k = (ar() - 0.5) * amp * e * 0.7;
      line[i * 3] = ax + (bx - ax) * u + px * j;
      line[i * 3 + 1] = max(0.08, ay + (by - ay) * u + k);
      line[i * 3 + 2] = az + (bz - az) * u + pz * j;
      if (i === forkAt) (fx = line[i * 3]), (fy = line[i * 3 + 1]), (fz = line[i * 3 + 2]);
    }
    strip(n + 1, width * 4.2, width * 3, c, alpha * 0.42, alpha * 0.28);
    strip(n + 1, width, width * 0.7, PALE, alpha, alpha * 0.8);
    for (let f = 0; f < forks; f++) {
      const s = ar() < 0.5 ? -1 : 1,
        l = len * (0.18 + 0.2 * ar());
      for (let i = 0; i < 5; i++) {
        const u = i / 4;
        line[i * 3] = fx + ((bx - ax) / len) * l * u + px * s * l * u * 0.9 + (i ? (ar() - 0.5) * 0.2 : 0);
        line[i * 3 + 1] = max(0.08, fy - u * 0.4);
        line[i * 3 + 2] = fz + ((bz - az) / len) * l * u + pz * s * l * u * 0.9 + (i ? (ar() - 0.5) * 0.2 : 0);
      }
      strip(5, width * 0.7, 0.01, c, alpha * 0.9, 0);
    }
  }
  const beat = (rate, k = 0) => floor(clock * (calm ? rate * 0.4 : rate)) + k * 37;
  // ---- watched state -----------------------------------------------------
  const tracks = new Map(),
    seen = new WeakSet(),
    heard = [], // recent events for rooms, whose snapshots clone every fx
    hazards = [],
    fields = [];
  let used = [],
    lootBorn = [],
    wallHp = [],
    wallMax = 60,
    folk = [],
    star = null,
    me = null,
    match = null,
    halfX = 20,
    halfZ = 16,
    tick = 0,
    priming = false;
  const near = (x, z, m = 3) => !me || (abs(x - me.x) < halfX + m && abs(z - me.z) < halfZ + m);
  const indexOf = (o) => (o && typeof o === "object" ? o.i : o);
  function fresh(e) {
    if (seen.has(e)) return false;
    seen.add(e);
    if (typeof match.tick === "function") return true;
    const born = match.time - e.age;
    for (const h of heard) if (h.kind === e.kind && abs(h.x - e.x) < 0.01 && abs(h.z - e.z) < 0.01 && abs(h.born - born) < 0.06) return false;
    heard.push({ kind: e.kind, x: e.x, z: e.z, born });
    if (heard.length > 160) heard.splice(0, 40);
    return true;
  }
  // ---- events ------------------------------------------------------------
  const tint = (e) => (e.tint ? ink(e.tint) : SCHOOL[e.type | 0] || SCHOOL[0]);
  function muzzle(s, x, z) {
    const c = tint(s),
      t = s.type | 0;
    act("muzzle", 0.16, x + s.ax * 0.7, 1.25, z + s.az * 0.7, t, 1, c, s.ax, s.az);
    for (let i = many(t === 1 ? 7 : 5); i--; ) {
      const v = 5 + rnd() * 7;
      spark(x + s.ax * 0.7, 1.2, z + s.az * 0.7, s.ax * v + rs() * 2.4, rs() * 1.6 + 0.5, s.az * v + rs() * 2.4, 0.2 + rnd() * 0.14, t === 1 ? 0.22 : 0.3, 0.05, t === 1 ? 2 : -5, 4, t === 1 ? 0 : t ? 2 : 1, SPARK[t], c);
    }
  }
  function impact(e) {
    const t = e.type | 0,
      c = tint(e),
      { x, z } = e;
    act("impact", t === 1 ? 0.5 : 0.42, x, 1.05, z, t, 1, c);
    if (t === 0) {
      const a0 = rnd() * tau;
      for (let i = 0; i < (quality < 1 ? 4 : 8); i++) {
        const a = a0 + i * GOLDEN,
          l = 0.3 + 0.75 * rnd() ** 2;
        spike(x + sin(a) * 0.1, 0.7 + rnd() * 0.5, z + cos(a) * 0.1, sin(a), -0.2 + rnd() * 1.5, cos(a), l, l * 0.13, 0.2 + 0.18 * rnd(), c, 0, 0.15, true);
      }
      spray(12, x, 1, z, 2.5, 7, 1.5, 6, 0.6, 0.26, 0.14, -15, 0.8, 1, PALE, c);
      smoke(2, x, 0.4, z, 0.4, 0.9, 0.7, STEAM);
    } else if (t === 1) {
      spray(14, x, 1, z, 1.5, 5.5, 1.5, 6.5, 0.75, 0.2, 0.04, 1.6, 1.8, 0, EMBER_HOT, EMBER_COOL);
      spray(4, x, 1, z, 3, 7, 1, 4, 0.35, 0.36, 0.08, -8, 2, 2, EMBER_HOT, c);
      smoke(3, x, 0.7, z, 0.45, 1.15, 0.95, SOOT, 0.06);
    } else {
      spray(11, x, 1.05, z, 5, 13, -2, 6, 0.24, 0.42, 0.08, -9, 5, 2, PALE, c);
      spray(5, x, 1, z, 0.5, 2, 0.3, 1.6, 0.7, 0.2, 0.05, 0, 1.5, 3, PALE, DEEP[2], 0.05);
    }
  }
  function nova(e) {
    const t = e.type | 0,
      c = tint(e),
      { x, z } = e,
      R = e.size || 5,
      grand = R > 3 && !e.element;
    act("nova", 0.6, x, 0, z, t, R, c, grand ? 1 : 0);
    if (!grand) return spray(12, x, 0.4, z, R, R * 2.2, 0.5, 2.5, 0.45, 0.3, 0.06, -4, 3, t === 1 ? 0 : 2, SPARK[t], c);
    const n = quality < 1 ? 7 : 13;
    if (t === 0) {
      for (let i = 0; i < n; i++) {
        const a = (i / n) * tau + rs() * 0.12,
          d = R * (0.8 + 0.12 * rnd());
        clump(x + sin(a) * d, z + cos(a) * d, sin(a), cos(a), 0.75 + 0.6 * rnd(), 0.7 + 0.25 * rnd(), c, 0.1 + 0.03 * rnd(), true);
      }
      spray(26, x, 0.7, z, R * 1.2, R * 2.4, 1, 6, 0.6, 0.3, 0.12, -13, 1.6, 1, PALE, c);
    } else if (t === 1) {
      spray(34, x, 0.4, z, R, R * 2.6, 1, 6, 0.8, 0.26, 0.05, 1.4, 2.4, 0, EMBER_HOT, EMBER_COOL);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * tau;
        spark(x + sin(a) * R * 0.5, 0.3, z + cos(a) * R * 0.5, sin(a) * 5, 0.8, cos(a) * 5, 0.9, 0.7, 1.9, 0.3, 2.4, 4, SOOT, SOOT, 0.12);
      }
    } else {
      spray(30, x, 0.9, z, R * 2, R * 4, -0.5, 3, 0.26, 0.5, 0.08, -5, 4, 2, PALE, c);
    }
    decal([1, 2, 3][t], x, z, R * 0.92, t === 0 ? 3.2 : 4, c, 0.75);
  }
  function reaction(e) {
    const { x, z } = e;
    // The simulation reports the second school; the victim still carries the first.
    let victim = null,
      best = 1;
    for (const a of match.mages) {
      const d = hypot(a.x - x, a.z - z);
      if (d < best) (best = d), (victim = a);
    }
    const t = e.type | 0,
      m = victim && victim.mark >= 0 && victim.mark !== t ? victim.mark : t === 2 ? 0 : t ^ 1,
      pair = max(1, min(3, m + t));
    act("reaction", [0, 0.8, 1, 0.8][pair], x, 0, z, pair, 3.6, SCHOOL[t]);
    if (pair === 1) {
      for (let i = 0; i < 6; i++) {
        const a = i * GOLDEN,
          l = 0.8 + 0.6 * rnd();
        spike(x + sin(a) * 0.5, 0, z + cos(a) * 0.5, sin(a) * 0.8, 1, cos(a) * 0.8, l, l * 0.15, 0.36, SCHOOL[0], 0, 0.7, true);
      }
      spray(16, x, 1, z, 3, 7, 2, 7, 0.7, 0.24, 0.05, 1.2, 1.6, 0, EMBER_HOT, EMBER_COOL, 0.08);
      smoke(9, x, 0.5, z, 1.3, 1.9, 1.2, STEAM, 0.1);
    } else if (pair === 2) {
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * tau + rs() * 0.25;
        clump(x + sin(a) * 1.55, z + cos(a) * 1.55, sin(a), cos(a), 1 + 0.55 * rnd(), 0.72 + 0.15 * rnd(), SCHOOL[0], 0.02 * i, true);
      }
      spray(14, x, 1, z, 3, 8, 0, 5, 0.3, 0.4, 0.08, -6, 4, 2, PALE, SCHOOL[2]);
    } else {
      spray(26, x, 1.1, z, 6, 13, -1, 6, 0.4, 0.5, 0.08, -3, 3, 2, EMBER_HOT, MAGENTA);
      spray(12, x, 1, z, 1, 3, 1, 4, 0.9, 0.24, 0.04, 0.8, 1.4, 3, MAGENTA, STORM_DEEP, 0.08);
    }
  }
  function death(e) {
    const t = e.type | 0,
      c = tint(e),
      { x, z } = e;
    act("soul", 1.7, x, 0, z, t, 1, c);
    decal([1, 2, 3][t], x, z, 1.7, 5, c, 0.8);
    spray(12, x, 1.4, z, 3, 8, 0, 5, 0.4, 0.45, 0.06, -5, 3, 2, PALE, c);
    // The body comes apart from the hem up; each layer leaves a little later.
    for (let i = many(74); i--; ) {
      const h = rnd() ** 0.8,
        a = rnd() * tau,
        r = (0.2 + 0.34 * (1 - h)) * sqrt(rnd());
      spark(x + sin(a) * r, 0.15 + h * 2.6, z + cos(a) * r, sin(a) * 0.7, 1.1 + 1.7 * rnd(), cos(a) * 0.7, 0.9 + 0.7 * rnd(), t === 0 ? 0.24 : 0.22, 0.04, 0.8, 0.5, t === 0 ? (rnd() < 0.5 ? 1 : 3) : t === 1 ? 0 : 3, SPARK[t], t === 1 ? EMBER_COOL : c, 0.08 + h * 0.42 + rnd() * 0.08);
    }
    if (t === 0) for (let i = 0; i < 6; i++) clump(x + sin(i * 1.05) * 0.6, z + cos(i * 1.05) * 0.6, sin(i * 1.05), cos(i * 1.05), 0.7 + 0.8 * rnd(), 0.62, c, 0, true);
    if (t === 1) smoke(5, x, 0.8, z, 0.7, 1.6, 1.4, SOOT, 0.2);
  }
  function blink(points, count, e) {
    const c = tint(e),
      t = e.type | 0,
      ax = points[0],
      az = points[1];
    // The mage has already arrived: end the streak at its feet when it is close.
    let bx = points[count * 2 - 2],
      bz = points[count * 2 - 1];
    for (const a of match.mages)
      if (a.hp > 0 && hypot(a.x - bx, a.z - bz) < 1.5) {
        bx = a.x;
        bz = a.z;
        break;
      }
    const d = hypot(bx - ax, bz - az) || 1,
      dx = (bx - ax) / d,
      dz = (bz - az) / d;
    const o = act("blink", 0.46, ax, 0, az, t, d, c, bx, bz);
    o.y = atan2(dx, dz);
    for (let i = many(16); i--; ) {
      const u = rnd(),
        h = 0.2 + rnd() * 2.3;
      spark(ax + (bx - ax) * u + rs() * 0.3, h, az + (bz - az) * u + rs() * 0.3, dx * (3 + 5 * rnd()), 0, dz * (3 + 5 * rnd()), 0.3 + 0.2 * rnd(), 0.4, 0.06, 0, 3, 2, PALE, c, u * 0.06);
    }
    // Departure folds inward; arrival opens outward.
    for (let i = many(12); i--; ) {
      const a = rnd() * tau;
      spark(ax + sin(a) * 1.3, 0.3 + rnd() * 2, az + cos(a) * 1.3, -sin(a) * 4.2, 0.4, -cos(a) * 4.2, 0.3, 0.26, 0.04, 0, 1, 3, c, PALE);
    }
    spray(10, bx, 0.7, bz, 2.5, 6, 0.3, 3, 0.4, 0.3, 0.05, -3, 3, t === 1 ? 0 : t ? 2 : 1, SPARK[t], c, 0.06);
  }
  function crater(x, z) {
    act("meteor", 0.95, x, 0, z, 1, 3, SCHOOL[1]);
    decal(7, x, z, 3, 6.5, SCHOOL[1]);
    for (let i = many(13); i--; ) chunk(x, 0.3, z, 7, 8, 0.24, 1.25, 2, SCHOOL[1]);
    spray(34, x, 0.4, z, 3, 11, 3, 11, 0.95, 0.28, 0.05, -4, 1.4, 0, EMBER_HOT, EMBER_COOL);
    spray(12, x, 0.4, z, 8, 15, 1, 5, 0.32, 0.55, 0.08, -6, 3, 2, EMBER_HOT, SCHOOL[1]);
    smoke(12, x, 0.3, z, 2.1, 2.5, 1.7, SOOT, 0.08);
  }
  function starland(x, z) {
    act("star", 1.3, x, 0, z, 2, 4, GOLD);
    spray(30, x, 0.5, z, 3, 9, 2, 9, 1.1, 0.34, 0.06, -4, 1.3, 3, GOLD, SILVER);
    spray(16, x, 0.6, z, 7, 14, 0.5, 4, 0.34, 0.5, 0.08, -3, 3, 2, PALE, GOLD);
    smoke(5, x, 0.2, z, 2.2, 2, 1.1, STEAM, 0.06);
  }
  function pickup(l) {
    const kind = loots[l.kind] || loots.power;
    act("pickup", 0.55, l.x, 0.8, l.z, kind.slot, 1, kind.color, kind.sides);
    spray(8, l.x, 0.9, l.z, 2, 5, 0.5, 3.5, 0.32, 0.36, 0.05, -2, 3, 2, PALE, kind.color);
    for (let i = many(22); i--; ) {
      const a = i * GOLDEN,
        r = 0.35 + 0.65 * rnd();
      spark(l.x + sin(a) * r, 0.15 + rnd() * 0.4, l.z + cos(a) * r, -sin(a) * 1.2, 2.4 + 2 * rnd(), -cos(a) * 1.2, 0.6, 0.26, 0.05, 0.6, 1.2, 3, PALE, kind.color, i * 0.008);
    }
  }
  function wallBreak(e) {
    spray(26, e.x, 1, e.z, 2, 7, 1, 7, 1.1, 0.2, 0.16, -14, 0.7, 5, GRIT[match.arena], MASON[match.arena]);
    smoke(12, e.x, 0.3, e.z, 1.5, 2.3, 1.7, GRIT[match.arena]);
    // The crown crystal is the last thing to go.
    spray(14, e.x, 2.4, e.z, 1.5, 5, 1, 5, 0.8, 0.28, 0.14, -10, 0.8, 1, PALE, WALL_INK[match.arena] || WALL_INK[0], 0.03);
    act("break", 0.6, e.x, 0, e.z, 0, 2.6, WALL_INK[match.arena] || WALL_INK[0]);
  }
  const wardBurst = (a) => {
    act("shell", 0.4, a.x, 1.4, a.z, 0, 1.9, WARD);
    spray(20, a.x, 1.4, a.z, 2.5, 6.5, 0, 5, 0.7, 0.36, 0.26, -9, 1, 6, SILVER, WARD);
    spray(8, a.x, 1.4, a.z, 5, 10, -1, 3, 0.24, 0.4, 0.06, 0, 4, 2, PALE, WARD);
  };
  const path = new Float32Array(32);
  function nearest(x, z) {
    let hit = null,
      best = 1.2;
    for (const a of match.mages) {
      const d = a.hp > 0 && !a.absent ? hypot(a.x - x, a.z - z) : 9;
      if (d < best) (best = d), (hit = a);
    }
    return hit;
  }
  function listen() {
    let run = 0,
      last = null;
    const flushBlink = () => {
      if (run) blink(path, run, last);
      run = 0;
    };
    for (const e of match.fx) {
      const kind = e.kind;
      if (kind === "number" || kind === "cast" || kind === "shake" || kind === "loot-text") continue;
      if (!fresh(e)) continue;
      if (e.veiled || e.age > 0.4 || !near(e.x, e.z, 7)) continue;
      if (kind === "blink") {
        if (run && (hypot(e.x - last.x, e.z - last.z) > 1.4 || run >= 15)) flushBlink();
        path[run * 2] = e.x;
        path[run * 2 + 1] = e.z;
        run++;
        last = e;
        continue;
      }
      if (kind === "impact") impact(e);
      else if (kind === "ground") {
        const t = e.type | 0;
        decal([1, 2, 3][t], e.x, e.z, [1.35, 1.25, 1.45][t], [2.8, 4.5, 3.2][t], tint(e), 0.8);
      } else if (kind === "nova") {
        if (!hazards.some((h) => h.fell && clock - h.fell < 0.4 && hypot(h.x - e.x, h.z - e.z) < 0.05)) nova(e);
      } else if (kind === "reaction") reaction(e);
      else if (kind === "death") death(e);
      else if (kind === "chain") act("chain", 0.42, e.x, 1.15, e.z, 2, 1, SCHOOL[2], e.x2, e.z2);
      else if (kind === "break") wallBreak(e);
      else if (kind === "warning") {
        // The Warden's volley draws its own lanes from mage.windup (drawFolk).
        const a = nearest(e.x, e.z);
        if (!a?.windup) act("warning", e.size > 3 ? 0.5 : 0.95, e.x, 0, e.z, e.type | 0, e.size || 2, a && a === me ? OWN : THREAT, a ? a.i : -1);
      }
      else if (kind === "star-land") starland(e.x, e.z);
      else if (kind === "moonstep") {
        act("moonstep", 0.95, e.x, 0, e.z, 0, 2, SILVER);
        spray(20, e.x, 0.9, e.z, 1.5, 4, 1, 4, 0.9, 0.28, 0.05, 0.5, 1.6, 3, PALE, SILVER);
      } else if (kind === "streak") {
        act("streak", 0.8, e.x, 0, e.z, 1, 1.5 + 0.2 * min(5, e.value || 2), GOLD, min(8, (e.value || 2) + 2));
        spray(8 + 3 * min(5, e.value || 2), e.x, 2.2, e.z, 0.6, 2, 1, 3.5, 0.8, 0.26, 0.05, 0.4, 1, 3, PALE, GOLD);
      } else if (kind === "ward-hit") {
        const f = folk.find((o) => o && hypot(o.x - e.x, o.z - e.z) < 1);
        if (f) f.flash = 1;
        spray(6, e.x, 1.5, e.z, 2, 5, 0, 3, 0.3, 0.26, 0.1, -4, 2, 6, SILVER, WARD);
      } else if (kind === "ward-break") {
        const f = folk.find((o) => o && hypot(o.x - e.x, o.z - e.z) < 1);
        if (!f || clock - f.broke > 0.3) wardBurst(e);
        if (f) f.broke = clock;
      } else if (kind === "loot") {
        // 1: a school switch, 1.5: a shard (played from the shard itself), 2+: a seal.
        if (e.size > 1.7 && e.size < 1.9) {
          // A warded elite's shell knits itself back together.
          const f = folk.find((o) => o && hypot(o.x - e.x, o.z - e.z) < 1);
          if (f) f.flash = 1;
          act("switch", 0.5, e.x, 0, e.z, 0, 1.9, WARD);
          for (let i = many(14); i--; ) {
            const b = rnd() * tau;
            spark(e.x + sin(b) * 1.9, 0.2 + rnd() * 2, e.z + cos(b) * 1.9, sin(b) * -3.4, 0.7, cos(b) * -3.4, 0.45, 0.3, 0.08, 0, 0.6, 6, SILVER, WARD);
          }
        } else if (e.size >= 2) {
          act("seal", 1.05, e.x, 0, e.z, e.type | 0, 2, GOLD);
          spray(26, e.x, 0.3, e.z, 0.6, 2.2, 2, 6, 1, 0.28, 0.05, 0, 1, 3, PALE, GOLD);
        } else if (e.size < 1.4) {
          act("switch", 0.36, e.x, 0, e.z, e.type | 0, 1.3, tint(e));
          spray(8, e.x, 0.3, e.z, 1, 2, 2, 4, 0.45, 0.24, 0.05, 0, 1.5, e.type === 1 ? 0 : 3, SPARK[e.type | 0], tint(e));
        }
      } else act("impact", 0.3, e.x, 1, e.z, e.type | 0, 0.8, tint(e));
    }
    flushBlink();
  }
  // ---- playback ----------------------------------------------------------
  function play(o) {
    const age = clock - o.born,
      p = age / o.life;
    if (p >= 1) return (o.on = false), undefined;
    if (p < 0 || !near(o.x, o.z, 6)) return;
    const { x, y, z, c, type: t, seed: s } = o,
      pop = exp(-age * 16),
      f = 1 - p;
    switch (o.kind) {
      case "muzzle": {
        const rot = atan2(o.b * UP_Z, o.a);
        B(air, 6, x, y, z, 1.5 * (0.6 + p), 0.95 * (0.6 + p), rot, c, f * f, 0, 0, t === 1 ? 6 : 4);
        if (t === 1) B(air, 5, x + o.a * 0.3, y, z + o.b * 0.3, 0.9, 1.3, rot - PI / 2, c, 0.9 * f, 0.2 + 0.7 * p, 0, 0, 0, s);
        G(ground, 0, x, z, 1.5, 0, c, 0.4 * f * f);
        break;
      }
      case "warning": {
        // Rides on the caster, whose Nova lands wherever it then stands, and
        // folds if the caster falls. Radius is the true blast.
        const a = o.a >= 0 ? match.mages.find((m) => m.i === o.a) : null;
        if (a && !(a.hp > 0)) return (o.on = false), undefined;
        if (a) (o.x = a.x), (o.z = a.z);
        const R = o.size;
        G(front, 25, o.x, o.z, R / 0.93, 0, c, min(1, 0.5 + p * 5), 0, p, t, 0, s, 0.085);
        B(air, 6, o.x, 1.3, o.z, R * 0.5 * p * p, R * 0.5 * p * p, clock * 2, SCHOOL[t], 0.8 * p, 0, 0, 6);
        if (rnd() < 0.5 * quality) {
          const b = rnd() * tau;
          spark(o.x + sin(b) * R * 0.8, 0.2 + rnd(), o.z + cos(b) * R * 0.8, -sin(b) * R * 2.2, 0.8, -cos(b) * R * 2.2, 0.3, 0.32, 0.06, 0, 0.4, 2, SPARK[t], c);
        }
        break;
      }
      case "impact": {
        const k = o.size;
        B(air, 6, x, y, z, 2.1 * k * (0.5 + out3(p * 4)), 2.1 * k * (0.5 + out3(p * 4)), s, c, 1.25 * exp(-age * 15), 0, 0, [6, 5, 8][t]);
        G(ground, 0, x, z, 2.1 * k, 0, c, 0.6 * f * f);
        if (t === 1)
          for (let i = 0; i < (quality < 1 ? 2 : 3); i++) {
            const a = s + i * 2.1,
              d = 0.3 + 0.7 * out3(p);
            B(air, 5, x + sin(a) * d * 0.8, 0.7 + 0.8 * p + 0.2 * i, z + cos(a) * d * 0.6, 1 + 0.5 * p, 1.7 - 0.2 * i, sin(a) * -0.35, c, 1, 0.1 + 0.85 * p, 0, 0, 0, s + i);
          }
        else if (t === 2) {
          for (let i = 0; i < 4; i++) {
            const a = s + i * 1.7,
              d = 0.8 + 0.7 * (((s * (i + 3)) % 1) + 0.2);
            zap(x, y, z, x + sin(a) * d, 0.15, z + cos(a) * d, beat(14, i), 0.5, 0.05, c, exp(-age * 9), 0);
          }
          B(air, 10, x, y, z, 1.9, 1.9, 0, DEEP[2], 0.3, p);
        } else B(air, 10, x, y, z, 2, 2, 0, c, 0.45, p);
        break;
      }
      case "nova": {
        const R = o.size,
          g = out3(p * 2.2) * R,
          thin = share(o);
        G(ground, 4, x, z, g / 0.9 + 0.05, s, c, 1.15, p, t, 0, 0, s);
        if (o.a) {
          if (p < 0.75) B(air, 13, x, 0, z, 2 * R * 0.86 * out3(p * 3), 2 * R * 0.86 * out3(p * 3), 0, c, 0.6 * thin, p / 0.75, 0, 0, 0, s);
          B(air, 6, x, 1.2, z, 3.8, 3.8, s, c, 0.8 * pop * thin, 0, 0, [6, 5, 8][t]);
          G(ground, 0, x, z, R * 1.15, 0, c, 0.4 * f * f * thin);
          const n = quality < 1 ? 7 : 13;
          if (t === 1)
            for (let i = 0; i < n; i++) {
              const a = (i / n) * tau + s;
              B(air, 5, x + sin(a) * g * 0.9, 0.85, z + cos(a) * g * 0.9, 1.5, 2.1 * (0.6 + 0.5 * sin(i * 7.3 + s) ** 2), -sin(a) * 0.3, c, min(1, p * 5) * (0.4 + 0.6 * thin), 0.08 + 0.92 * p, 0, 0, 0, s + i);
            }
          else if (t === 2) {
            for (let i = 0; i < (quality < 1 ? 5 : 9); i++) {
              const a = (i / 9) * tau + s;
              zap(x + sin(a) * g * 0.25, 0.9, z + cos(a) * g * 0.25, x + sin(a) * g, 0.12, z + cos(a) * g, beat(12, i), 0.9, 0.07, c, f * f * 1.2, 1);
            }
          }
        }
        host.light?.(c, x, 2, z, 46 * exp(-age * 7) * (o.a ? 1 : 0.4) * thin * BOUNCE[match.arena]);
        break;
      }
      case "reaction": {
        const R = o.size,
          thin = share(o);
        G(ground, 15 + t, x, z, R, 0, c, 1, p, 0, 0, 0, s);
        B(air, 6, x, 1.3, z, 3.4, 3.4, s, t === 3 ? MAGENTA : t === 2 ? SCHOOL[2] : EMBER_HOT, 0.85 * pop * thin, 0, 0, [0, 4, 6, 10][t]);
        if (t === 1)
          for (let i = 0; i < 4; i++) {
            const a = s + i * 1.57 + age * 3,
              d = 0.6 + 1.1 * out3(p * 1.6);
            B(air, 5, x + sin(a) * d, 0.8, z + cos(a) * d, 1.9, 2.1, 0, SCHOOL[1], 0.4 + 0.6 * thin, 0.15 + 0.85 * p, 0, 0, 0, s + i);
          }
        else if (t === 2)
          for (let i = 0; i < 6; i++) {
            const a = (i / 6) * tau,
              b = ((i + (i % 2 ? 1 : 2)) / 6) * tau;
            zap(x + sin(a) * 1.45, 1.5, z + cos(a) * 1.45, x + sin(b) * 1.45, 0.6, z + cos(b) * 1.45, beat(11, i), 0.6, 0.045, SCHOOL[2], min(1, f * 1.6), 0);
          }
        else {
          B(air, 13, x, 0, z, 4.4 * out3(p * 3), 4.4 * out3(p * 3), 0, MAGENTA, 0.45 * thin, p, 0, 0, 0, s);
          B(air, 10, x, 1, z, 5, 5, 0, EMBER_HOT, 0.55 * thin, p);
        }
        host.light?.(t === 3 ? MAGENTA : SCHOOL[t === 1 ? 1 : 2], x, 2, z, 26 * exp(-age * 6) * thin * BOUNCE[match.arena]);
        break;
      }
      case "soul": {
        const h = 6.4 * out3(p * 3),
          al = min(1, age * 14) * f * f;
        B(air, 7, x, h * 0.5 + 0.02, z, 2 * (1 - 0.45 * p), h * 0.7446, 0, c, 1.05 * al, p, 0, 0, 0, s);
        B(air, 6, x, 1.4, z, 3.4, 3.4, s, c, 1.1 * exp(-age * 12), 0, 0, [6, 5, 8][t]);
        G(ground, 4, x, z, 0.4 + 2.2 * out3(p * 2), s, c, 0.6, min(1, p * 1.7), t, 0, 0, s);
        G(ground, 0, x, z, 2.2, 0, c, 0.6 * f);
        if (t === 2 && age < 0.4) B(air, 8, x, 4, z, 2.6, 8 * 0.7446, 0, c, 1, age / 0.4, 0, 0, 0, s);
        if (t === 1 && p < 0.7) for (let i = 0; i < 3; i++) B(air, 5, x + sin(i * 2.1 + s) * 0.35, 1 + 0.5 * i + p, z, 1.3, 2.2, 0, c, 0.9, 0.1 + p * 1.28, 0, 0, 0, s + i);
        break;
      }
      case "blink": {
        const bx = o.a,
          bz = o.b,
          dir = o.y,
          e = p * p;
        // Two afterimages thin out along the path, faster at the tail.
        const cx = x + (bx - x) * (0.5 + 0.5 * e),
          cz = z + (bz - z) * (0.5 + 0.5 * e);
        const w = (1 - e) * o.size;
        for (const [h, wd, al] of [[0.5, 0.5, 0.7], [1.25, 0.9, 0.85], [2, 0.45, 0.6]]) {
          for (let i = 0; i < 6; i++) {
            const u = i / 5 - 0.5;
            line[i * 3] = cx + sin(dir) * u * w + cos(dir) * 0.16 * sin(u * 9 + s + h * 3) * f;
            line[i * 3 + 1] = h;
            line[i * 3 + 2] = cz + cos(dir) * u * w - sin(dir) * 0.16 * sin(u * 9 + s + h * 3) * f;
          }
          strip(6, 0.02, wd * f, c, 0, al * f);
          strip(6, 0.01, wd * 0.24 * f, PALE, 0, al * f);
        }
        G(ground, 4, x, z, 0.3 + 1.2 * (1 - out3(p * 1.6)), s, c, 0.9, p * 0.6, t, 0, 0, s);
        G(ground, 4, bx, bz, 0.3 + 1.6 * out3(p * 1.8), s, c, 1, p, t, 0, 0, s + 2);
        B(air, 6, bx, 1.4, bz, 2.6, 2.6, 0.4, c, 0.9 * exp(-age * 13), 0, 0, 4);
        break;
      }
      case "moonstep":
        G(ground, 20, x, z, 2.1, -0.5, c, 1, p, 0, 0, 0, s);
        G(ground, 0, x, z, 2.6, 0, c, 0.45 * f * f);
        B(air, 6, x, 1.6, z, 3, 3, 0.78, c, 0.7 * exp(-age * 9), 0, 0, 4);
        B(air, 7, x, 2.6, z, 1.9 * (1 - 0.5 * p), 5.2 * 0.7446, 0, c, 0.6 * f * f, p, 0, 0, 0, s);
        break;
      case "streak":
        G(ground, 19, x, z, o.size * back(p * 5), 0, c, f * 1.2, 0, 0);
        B(air, 6, x, 3.1, z, 2.4 * back(p * 6), 2.4 * back(p * 6), 0, c, 1.1 * f * f, 0, 0, o.a);
        break;
      case "chain": {
        const al = exp(-age * 6.5);
        zap(x, y, z, o.a, 1.15, o.b, beat(15), 0.75, 0.085, c, al * 1.25, 2);
        // Afterimage: the first path hangs in violet once the current is gone.
        zap(x, y, z, o.a, 1.15, o.b, s * 100, 0.75, 0.05, DEEP[2], f * 0.6, 0);
        B(air, 6, o.a, 1.15, o.b, 1.9, 1.9, s, c, al, 0, 0, 8);
        G(ground, 3, o.a, o.b, 1.2, s, c, al, 0.02 + 0.5 * p, 0, 0, 0, s);
        break;
      }
      case "meteor": {
        const thin = share(o);
        G(ground, 4, x, z, 0.6 + 3.3 * out3(p * 2.4), s, c, 1.2, min(1, p * 1.3), 1, 0, 0, s);
        G(ground, 0, x, z, 4.6, 0, c, 0.6 * f * f * thin);
        B(air, 6, x, 1, z, 5.6, 5.6, s, SCHOOL[1], 0.95 * exp(-age * 11) * thin, 0, 0, 10);
        for (let i = 0; i < (quality < 1 ? 4 : 9); i++) {
          const a = i * GOLDEN + s,
            d = 0.35 + 1.5 * sqrt(i / 9) * out3(p * 2);
          B(air, 5, x + sin(a) * d, 1 + 0.5 * p, z + cos(a) * d, 1.7, 2.7 - 0.14 * i, -sin(a) * 0.3, c, 0.4 + 0.6 * thin, min(0.98, 0.06 + p * 1.15), 0, 0, 0, s + i);
        }
        host.light?.(c, x, 2.2, z, 62 * exp(-age * 5) * thin * BOUNCE[match.arena]);
        break;
      }
      case "star": {
        const h = 9 * out3(p * 4);
        B(air, 7, x, h / 2, z, 2.6 * (1 - 0.4 * p), h * 0.7446, 0, c, 0.6 * f * f, p, 0, 0, 0, s);
        B(air, 6, x, 1.2, z, 4.6, 4.6, 0, GOLD, 0.6 * exp(-age * 12), 0, 0, 8);
        G(ground, 4, x, z, 0.5 + 4.1 * out3(p * 2.2), s, SILVER, 0.7, p, 1, 0, 0, s);
        G(ground, 6, x, z, 4.1, 0, c, 0.6 * f * f, 0, 1);
        G(ground, 0, x, z, 5, 0, c, 0.2 * f * f);
        host.light?.(c, x, 2.2, z, 18 * exp(-age * 6));
        break;
      }
      case "seal": {
        const h = 6 * out3(p * 3);
        B(air, 7, x, h / 2, z, 2.6 * (1 - 0.4 * p), h * 0.7446, 0, c, 0.95 * f, p, 0, 0, 0, s);
        G(ground, 8, x, z, 2.1 * (1 + 0.25 * out3(p)), 0, c, 1.2 * f, 0, 1, 0, 1);
        G(ground, 4, x, z, 0.4 + 2.8 * out3(p * 2), s, c, 0.7, p, 1, 0, 0, s);
        break;
      }
      case "pickup":
        // The shard gives itself up: a flash, a thread of light, a warm floor.
        B(air, 6, x, y + 0.5 * p, z, 2.2 * (0.5 + out3(p * 3)), 2.2 * (0.5 + out3(p * 3)), 0, c, 1.1 * exp(-age * 9), 0, 0, o.a === 3 ? 6 : o.a);
        B(air, 7, x, 1.5 + p, z, 0.9 * f, 3.4, 0, c, 0.75 * f * f, 0, 0, 0, 0, s);
        G(ground, 0, x, z, 1.1 + 0.9 * out3(p * 2), 0, c, 0.75 * f * f);
        break;
      case "switch":
        G(ground, 4, x, z, 0.4 + 1.1 * out3(p * 2), s, c, 0.9, p, t, 0, 0, s);
        B(air, 10, x, 0.6 + 1.6 * p, z, 1.7, 0.8, 0, c, 0.9, p * 0.8);
        break;
      case "break":
        G(ground, 4, x, z, 0.6 + 2.6 * out3(p * 2), s, DUST, 0.8, p, 1, 0, 0, s);
        B(air, 6, x, 2.5, z, 2.6, 2.6, s, c, exp(-age * 9), 0, 0, 6);
        break;
      case "shell":
        B(air, 14, x, y, z, 2 * o.size * (0.86 + 0.3 * out3(p)), 2 * o.size * (0.86 + 0.3 * out3(p)), 0, c, 1.2 * f, 0, 1 - 0.8 * p, f, 0, s);
        B(air, 6, x, y, z, 2.4, 2.4, 0, SILVER, 0.6 * exp(-age * 14), 0, 0, 6);
        break;
      case "cut":
        B(air, 9, x, y, z, 2.1, 1.5, o.a, c, 1, p);
        break;
    }
  }
  // ---- persistent things --------------------------------------------------
  function drawShots(dt) {
    const shots = match.shots,
      load = min(1, 16 / max(1, shots.length));
    for (const s of shots) {
      if (s.veiled) continue;
      const key = s.id ?? s;
      let r = tracks.get(key);
      const t = s.type | 0,
        o = indexOf(s.owner);
      if (!r) {
        r = { pts: new Float32Array(42), n: 0, acc: 0, seen: 0, seed: rnd() * 10, fresh: true };
        tracks.set(key, r);
      }
      r.seen = tick;
      const { x, z } = s;
      if (r.fresh) {
        r.fresh = false;
        const m = match.mages[o];
        if (m && near(x, z) && hypot(m.x - x, m.z - z) < 1.8) muzzle(s, m.x, m.z);
      }
      if (!near(x, z)) continue;
      const mine = !!me && o === me.i,
        c = tint(s),
        y = 1.12,
        q = mine ? 0 : 1;
      if (!r.n || (r.pts[0] - x) ** 2 + (r.pts[2] - z) ** 2 > 0.07) {
        r.pts.copyWithin(3, 0, 39);
        r.pts[0] = x;
        r.pts[1] = y;
        r.pts[2] = z;
        r.n = min(14, r.n + 1);
      }
      const rot = atan2(s.az * UP_Z, s.ax),
        fore = hypot(s.ax, s.az * UP_Z),
        big = mine ? 1 : 1.12;
      // The lane under the bolt gives it a place on the floor. Rivals' lanes
      // are crimson and run with chevrons: hue, shape and motion all agree.
      const len = mine ? 2.2 : 3;
      front.add(x - s.ax * len * 0.42, 0.1, z - s.az * len * 0.42, atan2(-s.ax, -s.az), mine ? 0.55 : 0.85, len, 14, 0, mine ? OWN : THREAT, mine ? 0.22 : 0.85, 0, q, mine ? 0.1 : 0.5, 0);
      if (s.element) {
        // Inscribed bolts keep their engraved body (world.js); a rival's gets a collar.
        if (!mine) B(bolts, 12, x, y, z, 1.75, 1.75, rot, c, 0.9);
        else B(bolts, 0, x, y, z, 1.1, 1.1, 0, c, 0.35);
        continue;
      }
      if (t === 0) {
        const l = 2.15 * big * (0.55 + 0.45 * fore);
        B(bolts, 1, x - s.ax * l * 0.28, y, z - s.az * l * 0.28, l, 1.1 * big, rot, c, 1, 0, q, 0, 0, r.seed);
      } else if (t === 1) {
        const l = 2.5 * big * (0.6 + 0.4 * fore);
        B(bolts, 2, x - s.ax * l * 0.17, y, z - s.az * l * 0.17, l, 1.42 * big, rot, c, 1, 0, q, 0, 0, r.seed);
      } else B(bolts, 3, x - s.ax * 0.45, y, z - s.az * 0.45, 2.6 * big * (0.6 + 0.4 * fore), 1.5 * big, rot, c, 1, 0, q, 0, 0, r.seed);
      // Wakes: a clean cut for frost, torn heat for ember, a broken path for storm.
      if (r.n > 1) {
        const n = r.n;
        for (let i = 0; i < n; i++) {
          const j = i * 3;
          line[j] = r.pts[j];
          line[j + 1] = y;
          line[j + 2] = r.pts[j + 2];
        }
        if (t === 0) {
          strip(n, 0.36, 0.02, c, 0.42, 0);
          strip(n, 0.07, 0.01, PALE, 0.7, 0);
        } else if (t === 1) {
          for (let i = 1; i < n; i++) line[i * 3 + 1] += 0.1 * i * 0.35 + 0.1 * sin(i * 1.9 - clock * 17 + r.seed);
          strip(n, 0.85, 0.12, c, 0.34, 0);
          strip(n, 0.3, 0.02, EMBER_HOT, 0.4, 0);
        } else {
          arcSeed = 1 + floor(r.seed * 9999) + beat(14) * 131;
          for (let i = 1; i < n; i++) {
            const j = (ar() - 0.5) * 0.7;
            line[i * 3] -= s.az * j;
            line[i * 3 + 2] += s.ax * j;
            line[i * 3 + 1] += (ar() - 0.5) * 0.3;
          }
          strip(n, 0.4, 0.1, c, 0.4, 0);
          strip(n, 0.085, 0.03, PALE, 0.9, 0);
        }
      }
      r.acc += dt * [22, 38, 15][t] * quality * load;
      while (r.acc >= 1) {
        r.acc--;
        const u = rnd(),
          px = x - s.ax * u * 0.6 + rs() * 0.12,
          pz = z - s.az * u * 0.6 + rs() * 0.12;
        if (t === 0) spark(px, y, pz, rs() * 1.2 - s.ax, 0.6 * rnd(), rs() * 1.2 - s.az, 0.45, 0.17, 0.08, -7, 0.8, 1, PALE, c);
        else if (t === 1) {
          if (rnd() < 0.24) spark(px, y + 0.1, pz, -s.ax, 0.7, -s.az, 0.55, 0.36, 0.85, 0.3, 1.5, 4, SOOT, SOOT);
          else spark(px, y, pz, rs() - s.ax * 1.4, 0.8 + 1.4 * rnd(), rs() - s.az * 1.4, 0.5, 0.2, 0.03, 1.2, 1.4, 0, EMBER_HOT, EMBER_COOL);
        } else spark(px, y, pz, rs() * 6, rs() * 4, rs() * 6, 0.15, 0.32, 0.06, 0, 5, 2, PALE, c);
      }
    }
    for (const [key, r] of tracks) if (r.seen !== tick) tracks.delete(key);
  }
  function drawHazards(dt) {
    for (const h of hazards) h.live = false;
    for (const h of match.hazards) {
      let r = null;
      for (const o of hazards) if (!o.fell && abs(o.x - h.x) < 0.02 && abs(o.z - h.z) < 0.02) r = o;
      if (!r) hazards.push((r = { x: h.x, z: h.z, full: max(1.75, h.left), left: h.left, fell: 0, live: true, acc: 0, seed: rnd() * 10 }));
      r.live = true;
      r.left = h.left;
    }
    for (let i = hazards.length - 1; i >= 0; i--) {
      const h = hazards[i];
      if (!h.live && !h.fell) {
        h.fell = clock || 1e-6;
        if (h.left < 0.25 && near(h.x, h.z, 7)) crater(h.x, h.z);
      }
      if (h.fell && clock - h.fell > 0.6) {
        hazards.splice(i, 1);
        continue;
      }
      if (h.fell || !near(h.x, h.z, 7)) continue;
      const q = 1 - h.left / h.full;
      // Telegraph radius is the true 3 m blast.
      G(front, 5, h.x, h.z, 3 / 0.93, 0, HAZARD, min(1, q * 12 + 0.35), 0, q, 0, 0, h.seed, 0.09);
      if (h.left < 1.05) {
        // Falls along a fixed slant from the upper right, accelerating.
        const u = h.left / 1.05,
          k = u * (0.55 + 0.45 * u),
          x = h.x + 7 * k,
          y = 0.6 + 17 * k,
          z = h.z - 4 * k;
        const rot = atan2(-17 * 0.7446 + 4 * UP_Z, -7);
        S(rocks, x, y, z, sin(clock * 5), cos(clock * 5), 0.4, 0.62, 0.62, SCHOOL[1], 0.5, 2);
        const l = 5.4;
        B(air, 2, x + 7 * 0.075, y + 17 * 0.075, z - 4 * 0.075, l, 2.7, rot, SCHOOL[1], 0.95, 0, 0, 0, 0, h.seed);
        G(ground, 0, h.x, h.z, 1 + 2.5 * (1 - u), 0, SCHOOL[1], 0.8 * (1 - u));
        h.acc += dt * 60 * quality;
        while (h.acc >= 1) {
          h.acc--;
          if (rnd() < 0.3) spark(x + rs() * 0.4, y + 1, z, 0.8, 1.6, 0, 0.8, 0.7, 1.7, 0.2, 1, 4, SOOT, SOOT);
          else spark(x + rs() * 0.5, y + rnd(), z + rs() * 0.4, 1.5 + rs() * 2, 3 + 2 * rnd(), rs(), 0.55, 0.3, 0.04, 0, 1, 0, EMBER_HOT, EMBER_COOL);
        }
      }
    }
  }
  function drawStar(dt) {
    const s = match.star;
    if (!s) return (star = null), undefined;
    if (!star || abs(star.x - s.x) > 0.05 || abs(star.z - s.z) > 0.05) star = { x: s.x, z: s.z, full: max(4, s.left || 0), at: 0, acc: 0 };
    if (!near(s.x, s.z, 9)) return;
    if (s.landed) {
      // A soft standing beam says "shards here" for a few seconds.
      if (!star.at) star.at = clock || 1e-6;
      const a = clock - star.at;
      if (a < 9) {
        const f = min(1, a * 2) * min(1, (9 - a) / 3) * min(1, max(0, 8 + (s.left || 0)));
        B(air, 7, s.x, 2.4, s.z, 1.5, 6.5, 0, GOLD, 0.34 * f, 0, 0, 0, 0, 3);
        G(ground, 6, s.x, s.z, 1.6, 0, GOLD, 0.6 * f, 0, 0.7);
      }
      return;
    }
    const q = 1 - (s.left || 0) / star.full;
    G(front, 6, s.x, s.z, 4, clock * 0.05, GOLD, min(1, 0.4 + q * 5), 0, q, 0, 0, 0, 0.08);
    B(air, 7, s.x, 2.2, s.z, 0.7, 6, 0, SILVER, 0.22 + 0.3 * q, 0, 0, 0, 0, 7);
    if (s.left < 1.3) {
      const u = max(0, s.left / 1.3),
        x = s.x - 5 * u,
        y = 0.7 + 17 * u,
        z = s.z - 3 * u;
      const vx = 5,
        vy = -17 * 0.7446 - 3 * UP_Z,
        rot = atan2(vy, vx) + PI / 2;
      // Head sits low in the quad: centre it half a body up the path.
      B(air, 11, x - 5 * 0.12, y + 17 * 0.12, z - 3 * 0.12, 2.6, 6.2, rot, GOLD, 1);
      B(air, 6, x, y, z, 3, 3, clock, GOLD, 0.6, 0, 0, 8);
      star.acc += dt * 46 * quality;
      while (star.acc >= 1) {
        star.acc--;
        spark(x + rs() * 0.4, y + rnd(), z, -1 + rs(), 2 + rnd(), rs(), 0.9, 0.3, 0.04, 0, 1, 3, PALE, GOLD);
      }
    }
  }
  // Turning Gale: gusts comb the floor the way bolts are being pushed.
  const gusts = Array.from({ length: 14 }, () => ({ x: 0, z: 0, born: -9, life: 0, seed: 0, size: 1 }));
  function drawWind(dt) {
    const w = match.wind;
    if (!w || !(w.x || w.z)) return;
    const n = calm ? 4 : deck.value ? 7 : 14,
      rot = atan2(-w.x, -w.z);
    for (let i = 0; i < n; i++) {
      const g = gusts[i];
      if (clock - g.born > g.life || !near(g.x, g.z, 6)) {
        const first = !g.life;
        g.x = me.x + rs() * halfX - w.x * 1.2;
        g.z = me.z + rs() * halfZ - w.z * 1.2;
        g.life = 1.5 + rnd() * 1.1;
        g.born = clock + (first ? rnd() * -1.5 : rnd() * 0.5);
        g.seed = rnd() * 10;
        g.size = 0.8 + rnd() * 0.5;
      }
      const p = (clock - g.born) / g.life;
      if (p < 0) continue;
      g.x += w.x * 1.7 * dt;
      g.z += w.z * 1.7 * dt;
      ground.add(g.x, 0.06, g.z, rot, 1.5 * g.size, 7 * g.size, 24, g.seed, GALE, 0.5, p, 0, 0, 0);
    }
    if (!calm && rnd() < dt * 22 * quality) spark(me.x + rs() * halfX, 0.3 + rnd() * 2, me.z + rs() * halfZ, w.x * 1.8, 0.1, w.z * 1.8, 1.4, 0.05, 0.2, 0, 0, 3, SILVER, GALE);
  }
  function drawFields(dt) {
    for (const r of fields) r.live = false;
    for (const f of match.fields) {
      if (f.veiled) continue;
      let r = null;
      for (const o of fields) if (o.f === f || (typeof match.tick !== "function" && o.owner === f.owner && abs(o.x - f.x) < 0.02 && abs(o.z - f.z) < 0.02)) r = o;
      const t = f.type | 0,
        c = tint(f),
        hostile = me && indexOf(f.owner) !== me.i ? 1 : 0;
      if (!r) {
        fields.push((r = { f, x: f.x, z: f.z, owner: f.owner, live: true, acc: 0, seed: rnd() * 10, strike: 0 }));
        if (near(f.x, f.z, 6)) {
          const n = quality < 1 ? 6 : 11,
            life = min(6, (f.left || 1) + 0.1);
          if (t === 0)
            for (let i = 0; i < n; i++) {
              const a = (i / n) * tau + rs() * 0.15;
              clump(f.x + sin(a) * f.radius * 0.93, f.z + cos(a) * f.radius * 0.93, sin(a) * 0.8, cos(a) * 0.8, (f.element ? 0.55 : 0.9) + 0.6 * rnd(), life, c, 0.16 + 0.12 * rnd(), true);
            }
          if (!f.element) act("nova", 0.5, f.x, 0, f.z, t, f.radius, c);
        }
      }
      r.f = f;
      r.live = true;
      if (!near(f.x, f.z, 6)) continue;
      const fade = min(1, f.left * 3.5);
      if (f.element) {
        G(ground, 0, f.x, f.z, f.radius * 1.05, 0, c, 0.4 * fade * min(1, f.age * 6));
        if (hostile) G(front, 23, f.x, f.z, f.radius / 0.975, 0, THREAT, fade);
      } else {
        G(ground, 10 + t, f.x, f.z, f.radius / 0.955, 0, c, hostile ? 0.85 : 0.72, f.age, hostile, fade, 0, r.seed, 0.085);
        // The rim says "do not stand here"; repeat it above the spectacle.
        if (hostile) G(front, 23, f.x, f.z, f.radius / 0.975, 0, THREAT, 0.8 * fade);
      }
      if (t === 1) {
        const n = (f.element ? 6 : 12) * (quality < 1 ? 0.5 : 1);
        for (let i = 0; i < n; i++) {
          const beatAt = f.age * 1.15 + i * 0.381,
            u = beatAt % 1,
            g = floor(beatAt),
            a = i * GOLDEN + g * 1.7 + r.seed,
            d = f.radius * (i % 3 ? 0.9 : 0.25 + 0.5 * ((g * 0.37 + i * 0.21) % 1));
          B(air, 5, f.x + sin(a) * d, 0.72 + 0.35 * u, f.z + cos(a) * d, 0.95, 1.55 + 0.5 * sin(i * 5) ** 2, 0, c, min(1, u * 8) * fade, 0.1 + 0.88 * u, 0, 0, 0, i + g);
        }
      } else if (t === 2 && !f.element) {
        const n = quality < 1 ? 2 : 4;
        for (let i = 0; i < n; i++) {
          const a = beat(3.1, i) * GOLDEN + r.seed,
            b = a + 1.1 + (i % 3) * 0.5;
          zap(f.x + sin(a) * f.radius * 0.92, 0.3, f.z + cos(a) * f.radius * 0.92, f.x + sin(b) * f.radius * 0.92, 0.3, f.z + cos(b) * f.radius * 0.92, beat(9, i), 0.9, 0.05, c, 0.8 * fade, 0);
        }
        r.strike -= dt;
        if (r.strike <= 0 && f.left > 0.25) {
          r.strike = calm ? 0.7 : 0.36;
          const a = rnd() * tau,
            d = f.radius * 0.8 * sqrt(rnd());
          act("strike", 0.3, f.x + sin(a) * d, 0, f.z + cos(a) * d, 2, 1, c);
          spray(5, f.x + sin(a) * d, 0.2, f.z + cos(a) * d, 3, 8, 1, 4, 0.25, 0.35, 0.06, -9, 4, 2, PALE, c);
        }
      }
      r.acc += dt * [7, 26, 9][t] * quality;
      while (r.acc >= 1) {
        r.acc--;
        const a = rnd() * tau,
          d = f.radius * 0.95 * sqrt(rnd()),
          x = f.x + sin(a) * d,
          z = f.z + cos(a) * d;
        if (t === 0) spark(x, 0.2 + rnd() * 1.4, z, rs() * 0.4, -0.2, rs() * 0.4, 1.1, 0.2, 0.05, 0, 0.5, 3, PALE, c);
        else if (t === 1) spark(x, 0.1, z, rs() * 0.6, 1.5 + 2.4 * rnd(), rs() * 0.6, 0.9, 0.2, 0.03, 0.9, 0.7, 0, EMBER_HOT, EMBER_COOL);
        else spark(x, 0.2, z, rs() * 3, 2 + 3 * rnd(), rs() * 3, 0.3, 0.34, 0.05, 0, 3, 2, PALE, c);
      }
    }
    for (let i = fields.length - 1; i >= 0; i--) if (!fields[i].live) fields.splice(i, 1);
  }
  function drawLoot() {
    match.loot.forEach((l, i) => {
      if (lootBorn[i] === undefined) {
        lootBorn[i] = clock;
        used[i] = !!l.used;
      }
      if (l.used) {
        if (!used[i] && near(l.x, l.z)) pickup(l);
        used[i] = true;
        return;
      }
      if (!near(l.x, l.z)) return;
      const k = loots[l.kind] || loots.power,
        pop = back((clock - lootBorn[i]) * 2.6),
        ph = l.x * 1.7 + l.z,
        yaw = 0.62 * sin(clock * 1.5 + ph),
        y = 1 + 0.13 * sin(clock * 2.3 + ph);
      // Sway, never spin edge-on: the silhouette is the label. Leaned to the lens.
      const c1 = cos(yaw / 2),
        s1 = sin(yaw / 2),
        c2 = cos(-0.365),
        s2 = sin(-0.365),
        glint = max(0, sin(clock * 1.9 + ph)) ** 40;
      shards[k.slot].add(l.x, y, l.z, 0.52 * pop, c1 * s2, s1 * c2, -s1 * s2, c1 * c2, k.body || k.color, 1, 0.52 * pop, k.body ? 0.08 : 0.3, 3, glint * 0.35);
      G(ground, 21, l.x, l.z, 1.05 * pop, 0, k.body || k.color, 0.95, 0, 0, k.sides, 0, ph);
      B(air, 0, l.x, y, l.z, 2, 2, 0, k.body || k.color, k.body ? 0.16 : 0.26);
      if (glint > 0.05) B(air, 6, l.x + 0.25, y + 0.4, l.z + 0.1, 1.5 * glint, 1.5 * glint, 0, k.color, glint, 0, 0, 4);
    });
  }
  function drawArena() {
    const c = WALL_INK[match.arena] || WALL_INK[0];
    match.seals.forEach((s, i) => {
      if (!near(s.x, s.z)) return;
      if (s.cooldown) {
        // Spent seals show their recharge as a dim silver sweep.
        G(ground, 8, s.x, s.z, 2.1, 0, SILVER, 0.22, 0, 1 - min(1, s.cooldown / 15), 0, 0);
        return;
      }
      const held = s.owner >= 0,
        rival = held && me && s.owner !== me.i;
      G(ground, 8, s.x, s.z, 2 / 0.95, 0, rival ? THREAT : GOLD, rival ? 0.5 : held ? 1.1 : 0.9, 0, min(1, s.progress / 1.25), 0, held ? 1 : 0, i, 0.08);
      G(ground, 0, s.x, s.z, 1.4, 0, rival ? THREAT : GOLD, held && !rival ? 0.45 : 0.18);
      if (held && rnd() < 0.5 * quality) {
        const a = rnd() * tau;
        spark(s.x + sin(a) * 1.8, 0.1, s.z + cos(a) * 1.8, -sin(a) * 1.4, 1.6 + rnd(), -cos(a) * 1.4, 0.8, 0.22, 0.04, 0.4, 0.8, 3, PALE, rival ? THREAT : GOLD);
      }
    });
    // The ice itself is in the floor (arena-ground.js); this is only its passing sheen.
    match.pools.forEach((p, i) => {
      if (near(p.x, p.z, 4)) G(ground, 9, p.x, p.z, 3.5, 0, SCHOOL[0], 0.32, 0, 0, 0, 0, i, 0.06);
    });
    match.walls.forEach((w, i) => {
      const was = wallHp[i];
      wallHp[i] = w.hp;
      if (!near(w.x, w.z)) return;
      const q = 1 - max(0, min(1, w.hp / wallMax)),
        // Pillars sink as they break, and duck when they would hide the player
        // (arena-props.js).
        h = (0.68 + 0.32 * (1 - q)) * (me && abs(w.x - me.x) < 1.55 && w.z - me.z > 0.2 && w.z - me.z < 4 ? 0.32 : 1);
      if (was !== undefined && w.hp < was - 0.5 && was > 0) {
        spray(10, w.x, 1.2 * h, w.z, 2, 5.5, 0.5, 5, 0.7, 0.15, 0.12, -14, 0.8, 5, GRIT[match.arena], MASON[match.arena]);
        smoke(3, w.x, 0.9 * h, w.z, 0.7, 1.1, 0.8, GRIT[match.arena]);
      }
      if (w.hp <= 0) return;
      B(air, 16, w.x, LAMP[match.arena] * h, w.z, 2.1, 2.1, 0, c, q > 0.6 ? 0.75 : 0.95, 0, q, 0, 0, i);
      if (q > 0.02) G(ground, 15, w.x, w.z, 2.7, i, q > 0.6 ? SCHOOL[1] : c, 1, 0, q, 0, 0, i);
    });
  }
  function drawFolk(dt) {
    for (const a of match.mages) {
      let f = folk[a.i];
      if (!f) folk[a.i] = f = { x: a.x, z: a.z, hp: a.hp, ward: a.ward || 0, flash: 0, angle: 0, broke: -9, acc: 0, vx: 0, vz: 0, gone: 0 };
      const hurt = f.hp - a.hp,
        ward = a.ward || 0,
        lost = f.ward - ward;
      const mx = a.x - f.x,
        mz = a.z - f.z;
      f.x = a.x;
      f.z = a.z;
      f.hp = a.hp;
      f.ward = ward;
      f.gone = a.hp > 0 || a.absent ? 0 : f.gone || clock || 1e-6;
      f.flash = max(0, f.flash - dt * 2.2);
      if (a !== me && !a.absent && a.echo && a.echo.until > match.time && !a.echo.veiled && near(a.echo.x, a.echo.z)) {
        // A rival's Moonstep echo: a thin violet shade where it can return to.
        const e = a.echo;
        G(ground, 20, e.x, e.z, 1.25, clock * 0.4, SCHOOL[2], 0.8, 0.22);
        B(air, 7, e.x, 1.3, e.z, 1.2, 3.4, 0, SCHOOL[2], 0.4, 0, 0, 0, 0, a.i);
      }
      if (a.absent || a.hp <= 0 || !near(a.x, a.z)) continue;
      const { x, z } = a,
        s = a.i * 1.37,
        tall = a.warden ? 1.45 : 1;
      if (lost > 0.4) {
        f.flash = 1;
        f.angle = rnd() * tau;
        if (ward <= 0 && clock - f.broke > 0.3) {
          f.broke = clock;
          wardBurst(a);
        }
      }
      if (hurt > 4.5) {
        const mark = SCHOOL[a.marked > 2.8 ? a.mark : 1] || PALE;
        act("cut", 0.2, x, 1.5, z, 0, 1, a === me ? THREAT : mark, rnd() * tau);
      }
      // Statuses hug the body and stay below the bolts.
      if (a.burn > 0) {
        const al = min(1, a.burn * 3);
        for (let i = 0; i < 5; i++) {
          // Licks climb from hem to shoulder down both flanks, in front of the robe.
          const v = clock * 1.25 + i * 0.37 + s,
            u = v % 1,
            g = floor(v) * 1.9 + i,
            side = i % 2 ? 1 : -1;
          B(air, 5, x + side * (0.5 - 0.22 * u) + 0.12 * sin(g), (0.55 + 0.42 * i + 0.5 * u) * tall, z + 0.75, 0.95, 1.5, side * -0.18, SCHOOL[1], al * min(1, u * 7), 0.08 + 0.9 * u, 0, 0, 0, g);
        }
        G(ground, 0, x, z, 1.5, 0, SCHOOL[1], 0.4 * al);
        if (rnd() < dt * 14 * quality) spark(x + rs() * 0.4, 0.6 + rnd() * 1.4, z + rs() * 0.3, rs(), 1.8 + rnd(), rs(), 0.7, 0.17, 0.03, 1, 1, 0, EMBER_HOT, EMBER_COOL);
      }
      if (a.slow > 0) {
        const g = min(1, a.slow * 4);
        G(ground, 1, x, z, 1.25, s, SCHOOL[0], 0.8 * g, 0.3, 0, 0, 0, s);
        for (let i = 0; i < 5; i++) {
          const b = i * 1.257 + s,
            l = (0.4 + 0.3 * sin(i * 3.1 + s) ** 2) * g;
          S(crystals, x + sin(b) * 0.55, 0, z + cos(b) * 0.55, sin(b) * 0.55, 1, cos(b) * 0.55, l, l * 0.22, SCHOOL[0], 0.3);
        }
        if (rnd() < dt * 5 * quality) spark(x + rs() * 0.5, 1.8 * rnd(), z + rs() * 0.4, rs() * 0.3, -0.5, rs() * 0.3, 0.9, 0.18, 0.05, 0, 0.6, 3, PALE, SCHOOL[0]);
      }
      if (a.stun > 0) {
        B(air, 17, x, 3.1 * tall, z, 2, 2, 0, SCHOOL[2], min(1, a.stun * 6), 0, 0, 0, 0, s);
        for (let i = 0; i < 2; i++) {
          const b = beat(7, i) * 2.1 + s;
          zap(x + sin(b) * 0.55, 2.4, z + cos(b) * 0.3, x - sin(b) * 0.5, 0.3, z + 0.35, beat(12, i), 0.6, 0.075, SCHOOL[2], 1, 1);
        }
      }
      if (ward > 0) B(air, 14, x, 1.45 * tall, z, 3.5 * tall, 3.5 * tall, 0, WARD, 0.95, 0, min(1, 0.25 + (0.75 * ward) / 40), f.flash, f.angle, s);
      if (a.swift > 0) {
        const al = min(1, a.swift * 2);
        if (mx || mz) {
          const d = hypot(mx, mz) || 1;
          f.vx += (mx / d - f.vx) * min(1, dt * 12);
          f.vz += (mz / d - f.vz) * min(1, dt * 12);
        }
        if (a.moving && f.vx ** 2 + f.vz ** 2 > 0.1) {
          front.add(x - f.vx * 1.35, 0.09, z - f.vz * 1.35, atan2(-f.vx, -f.vz), 1.2, 2.5, 22, 0, SWIFT, 0.62 * al, 0, 0, 0, 0);
          f.acc += dt * 26 * quality;
          while (f.acc >= 1) {
            f.acc--;
            spark(x + rs() * 0.4, 0.2 + rnd() * 1.9, z + rs() * 0.4, -f.vx * 4, 0, -f.vz * 4, 0.3, 0.36, 0.05, 0, 2, 2, PALE, SWIFT);
          }
        }
        G(ground, 0, x, z, 1.2, 0, SWIFT, 0.28 * al);
      }
      if (a.elite) {
        const k = a.elite === "gilded" ? 0 : a.elite === "frenzied" ? 1 : 2,
          c = [GOLD, FRENZY, WARD][k];
        G(ground, 19, x, z, 1.5 * tall, 0, c, 0.9, 0, k, 0, 0, s, 0.075);
        if (rnd() < dt * [6, 16, 4][k] * quality) {
          const b = rnd() * tau;
          if (k === 1) spark(x + sin(b) * 0.7, 0.2, z + cos(b) * 0.7, rs() * 0.4, 4 + 2 * rnd(), 0, 0.35, 0.34, 0.05, 0, 1, 2, EMBER_HOT, c);
          else spark(x + sin(b) * 0.8, 0.3 + rnd(), z + cos(b) * 0.8, 0, 0.8, 0, 1.2, 0.24, 0.05, 0, 0.3, 3, PALE, c);
        }
      }
      if (a.windup) {
        const left = max(0, a.windup - match.time),
          q = 1 - min(1, left / 0.95);
        G(front, 13, x, z, 7, 0, THREAT, min(1, 0.45 + q * 4), 0, q, 8 + 4 * (a.warden || 1), 0, s, 0.09);
        B(air, 6, x, 2.6, z, 1 + 3 * q * q, 1 + 3 * q * q, clock * 2, THREAT, q, 0, 0, 8);
        if (rnd() < dt * 40 * quality) {
          const b = rnd() * tau;
          spark(x + sin(b) * 2.6, 0.4 + 2 * rnd(), z + cos(b) * 2.6, -sin(b) * 5, 0.8, -cos(b) * 5, 0.45, 0.3, 0.05, 0, 0.5, 2, EMBER_HOT, THREAT);
        }
      }
    }
  }
  function drawResidue(dt) {
    for (const o of decals.list) {
      if (!o.on) continue;
      const p = (clock - o.born) / o.life;
      if (p >= 1) o.on = false;
      else if (near(o.x, o.z)) G(ground, o.kind, o.x, o.z, o.r, o.rot, o.c, o.al, max(0, p), 0, min(1, 1.6 / o.r), 0, o.seed, 0.055);
    }
    for (const o of spikes.list) {
      if (!o.on) continue;
      const age = clock - o.born,
        p = age / o.life;
      if (p >= 1) {
        o.on = false;
        if (o.burst && near(o.x, o.z)) {
          const n = quality < 1 ? 1 : 3;
          for (let i = 0; i < n; i++) spark(o.x + o.dx * o.len * 0.4, o.y + o.len * 0.4, o.z + o.dz * o.len * 0.4, rs() * 2.4 + o.dx, 1 + 2.5 * rnd(), rs() * 2.4 + o.dz, 0.55, 0.22, 0.1, -12, 0.6, 1, PALE, o.c);
        }
      } else if (age > 0 && near(o.x, o.z)) {
        const g = back(age / 0.13) * (p > 0.86 ? 1 - ((p - 0.86) / 0.14) ** 2 * 0.5 : 1);
        S(crystals, o.x, o.y, o.z, o.dx, o.dy, o.dz, o.len * g, o.wid * min(1, g), o.c, o.glow + exp(-age * 9), 0, 0.3 * exp(-age * 16));
      }
    }
    for (const o of chunks.list) {
      if (!o.on) continue;
      const age = clock - o.born;
      if (age >= o.life) {
        o.on = false;
        continue;
      }
      o.vy -= 22 * dt;
      o.x += o.vx * dt;
      o.y += o.vy * dt;
      o.z += o.vz * dt;
      if (o.y < o.size * 0.5) {
        o.y = o.size * 0.5;
        o.vy = abs(o.vy) > 2 ? -o.vy * 0.32 : 0;
        o.vx *= 0.6;
        o.vz *= 0.6;
        o.spin *= 0.5;
      }
      const g = min(1, (o.life - age) * 4) * o.size;
      S(rocks, o.x, o.y, o.z, sin(age * o.spin), cos(age * o.spin), sin(o.size * 40), g, g * 0.85, o.c, exp(-age * 2), o.mat);
    }
    // Pillar rubble replays the baked rigid bodies.
    for (const e of match.fx) {
      if (e.kind !== "break" || !near(e.x, e.z)) continue;
      const k = floor(e.age * 30),
        frame = baked.frames[min(k, baked.frames.length - 1)],
        g = min(1, (1.8 - e.age) * 2) * 0.4;
      if (g > 0)
        for (let i = 0; i < frame.length; i++) {
          const b = frame[i],
            // Drum halves, slabs and slivers: no two pieces share a shape.
            w = 0.58 + 0.95 * ((i * 0.618) % 1),
            brass = i % 5 === 2,
            size = g * (0.62 + 0.62 * ((i * 0.382 + 0.3) % 1)) * (brass ? 0.6 : 1);
          rocks.add(e.x + b[0], b[1] * (0.8 + 0.2 * w), e.z + b[2], size / w, b[3], b[4], b[5], b[6], brass ? BRASS : MASON[match.arena], 1, size * w, 0, brass ? 3 : 1, 0);
          if (quality < 1) continue;
          // Each block sheds a splinter that tumbles beside it.
          const a = i * GOLDEN,
            o = 0.25 + 0.5 * e.age;
          rocks.add(e.x + b[0] + sin(a) * o, max(0.06, b[1] * 0.7), e.z + b[2] + cos(a) * o, size * 0.3, b[6], b[3], b[5], b[4], MASON[match.arena], 1, size * 0.5, 0, 1, 0);
        }
    }
  }
  const basePlay = play;
  function playStrike(o) {
    const p = (clock - o.born) / o.life;
    if (p >= 1) return (o.on = false), undefined;
    if (!near(o.x, o.z)) return;
    B(air, 8, o.x, 3, o.z, 1.7, 6 * 0.7446, 0, o.c, 1, p, 0, 0, 0, o.seed);
    B(air, 6, o.x, 0.3, o.z, 1.6, 1.6, o.seed, o.c, (1 - p) ** 2, 0, 0, 8);
    G(ground, 0, o.x, o.z, 1.5, 0, o.c, 0.6 * (1 - p) ** 2);
  }
  return {
    // 0 alive, then 0..1 while a fallen mage is drawn up into its column.
    dissolve(a) {
      const f = folk[a.i];
      return f && f.gone && !a.hp ? min(1, max(0, (clock - f.gone - 0.14) / 0.42)) : 0;
    },
    // Totals for the budget report (qa builds and tests).
    stats: () => ({ sparks: phigh, tracks: tracks.size, acts: acts.list.filter((o) => o.on).length, decals: decals.list.filter((o) => o.on).length }),
    preset(compact) {
      cap = compact ? caps.deck : caps.high;
      quality = min(compact ? 0.35 : 1, calm ? 0.5 : 1);
      deck.value = compact ? 1 : 0;
      ground.cap = cap.ground;
      front.cap = cap.front;
      air.cap = cap.air;
      bolts.cap = cap.bolts;
      crystals.cap = cap.crystals;
      rocks.cap = cap.rocks;
      acts.limit = cap.acts;
      decals.limit = cap.decals;
      spikes.limit = cap.spikes;
      chunks.limit = cap.chunks;
    },
    reset(next, compact) {
      match = next;
      this.preset(compact);
      for (const r of [acts, decals, spikes, chunks]) r.clear();
      tracks.clear();
      hazards.length = fields.length = heard.length = 0;
      used = [];
      lootBorn = match.loot.map(() => -9);
      match.loot.forEach((l, i) => (used[i] = !!l.used));
      wallHp = match.walls.map((w) => w.hp);
      wallMax = match.arena === 2 ? 40 : 60;
      folk = [];
      star = null;
      clock = pcur = phigh = pfirst = padded = pdeath = tick = 0;
      pmesh.visible = false;
      seed = 9137; // reviews replay the same frames
    },
    prime() {
      priming = true;
    },
    // ctx: { halfX, halfZ, calm }
    update(next, dt, ctx = {}) {
      match = next;
      me = match.me;
      clock += dt;
      tick++;
      time.value = clock;
      halfX = ctx.halfX ?? halfX;
      halfZ = ctx.halfZ ?? halfZ;
      if (calm !== !!ctx.calm) {
        calm = !!ctx.calm;
        quality = min(deck.value ? 0.35 : 1, calm ? 0.5 : 1);
      }
      drawHazards(dt); // before listen(): a landed meteor claims its nova
      listen();
      drawResidue(dt);
      drawArena();
      drawFields(dt);
      drawLoot();
      drawFolk(dt);
      for (const o of acts.list) if (o.on) o.kind === "strike" ? playStrike(o) : basePlay(o);
      drawStar(dt);
      drawWind(dt);
      drawShots(dt);
      if (priming) {
        // One invisible instance per batch puts every program in the warm-up frame.
        priming = false;
        for (const b of batches) if (!b.n) b.add(0, -50, 0, 0, 0.001, 0.001, 0, 0, PALE, 0, 0, 0, 0, 0);
        if (!phigh) spark(0, -50, 0, 0, 0, 0, 0.01, 0, 0, 0, 0, 0, PALE, PALE);
      }
      for (const b of batches) b.end();
      flushSparks();
    },
    dispose() {
      for (const b of batches) {
        scene.remove(b.mesh);
        b.mesh.geometry.dispose();
      }
      scene.remove(pmesh);
      pgeo.dispose();
      pmesh.material.dispose();
      for (const m of [floorMat, airMat, solidMat]) m.dispose();
    },
  };
}
