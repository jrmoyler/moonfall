import { castRibbons } from "./ribbons.js";
import { corona } from "./corona.js";
// Moonfall VFX. Everything here is render-only: it reads the match the
// simulation produces (fx ids, shots, hazards, fields, mages) and never
// writes back, so quick play, dailies, rooms and tests stay deterministic.
//
//  - GPU particles: two ring buffers (additive light, alpha smoke). Motion is
//    solved in the vertex shader from spawn data, so a particle costs one
//    upload when it is born and nothing afterwards.
//  - Shockwave rings, soul pillars, scorch decals, chain-lightning ribbons,
//    meteor telegraphs and a small pool of flash lights.
//  - Camera trauma (shake + zoom punch), hitstop / slow motion for solo play.
//  - A post pass that keeps the authored look: the frame is drawn exactly as
//    before, copied, then bloom, shock distortion, chromatic aberration,
//    flashes, hurt vignette and grain are composited back on top.
import * as T from "three";

const tau = Math.PI * 2;
let seed = 911;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const spread = (s) => (rand() - 0.5) * 2 * s;
const col = new T.Color();
function rgb(hex) {
  col.set(hex);
  return [col.r, col.g, col.b];
}
const SCHOOL = ["#65eaff", "#ff923e", "#be97ff"];
const HOT = ["#e9fdff", "#fff0c2", "#f3e8ff"];

// ---------------------------------------------------------------- particles
// Ease secondary effects away from the local mage's projected torso and
// face. Ground indicators, bolt geometry and target silhouettes stay intact.
const mageMask = `
  uniform vec4 mageEllipse;
  float mageCoverage(){
    vec2 d = (gl_FragCoord.xy - mageEllipse.xy) * mageEllipse.zw;
    return 1. - smoothstep(.12, 1., dot(d,d));
  }`;
function particles(count, additive, mageEllipse) {
  const g = new T.BufferGeometry();
  const attr = (name, size) => {
    const a = new T.BufferAttribute(new Float32Array(count * size), size);
    a.setUsage(T.DynamicDrawUsage);
    g.setAttribute(name, a);
    return a;
  };
  const A = {
    position: attr("position", 3),
    v0: attr("v0", 3),
    color: attr("color", 3),
    // born, life, size, drag
    meta: attr("meta", 4),
    // gravity, spin, kind (0 disc, 1 star, 2 smoke)
    extra: attr("extra", 3),
  };
  A.meta.array.fill(-1000);
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: additive ? T.AdditiveBlending : T.NormalBlending,
    uniforms: { mageEllipse, now: { value: 0 }, scale: { value: 30 } },
    vertexShader: `
      attribute vec3 v0, color; attribute vec4 meta; attribute vec3 extra;
      uniform float now, scale;
      varying vec3 vC; varying float vA, vK, vS;
      void main(){
        float a = now - meta.x, k = a / meta.y;
        if (a < 0. || k >= 1.) { gl_Position = vec4(9.,9.,9.,1.); gl_PointSize = 0.; return; }
        float d = meta.w;
        float s = d > 0. ? (1. - exp(-d * a)) / d : a;
        vec3 p = position + v0 * s;
        p.y -= .5 * extra.x * a * a;
        p.y = max(p.y, .03);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
        float grow = extra.z > 1.5 ? (.45 + 1.1 * k) : (1. - k * k);
        gl_PointSize = max(1., meta.z * grow * scale);
        vC = color; vK = extra.z; vS = extra.y * a;
        vA = extra.z > 1.5 ? smoothstep(0., .15, k) * (1. - k) : (1. - k) * smoothstep(0., .04, k + .02);
      }`,
    fragmentShader: `
      ${mageMask}
      varying vec3 vC; varying float vA, vK, vS;
      void main(){
        vec2 q = gl_PointCoord - .5;
        float opacity = vA * (1. - mageCoverage() * ${additive ? "0.56" : "0.78"});
        if (vK > .5 && vK < 1.5) {
          float c = cos(vS), s = sin(vS);
          q = mat2(c, -s, s, c) * q;
          float star = max(1. - abs(q.x) * 9. - abs(q.y) * 1.6, 1. - abs(q.y) * 9. - abs(q.x) * 1.6);
          float core = 1. - smoothstep(0., .22, length(q));
          float a = clamp(star, 0., 1.) + core;
          gl_FragColor = vec4(vC * a * (1. + core), a * opacity);
          return;
        }
        float r = length(q) * 2.;
        if (r > 1.) discard;
        if (vK > 1.5) {
          float a = (1. - smoothstep(.1, 1., r)) * opacity * .55;
          gl_FragColor = vec4(vC, a);
          return;
        }
        float a = 1. - smoothstep(0., 1., r);
        float hot = pow(a, 5.);
        gl_FragColor = vec4(vC * (a + 1.4 * hot), a * opacity);
      }`,
  });
  const points = new T.Points(g, material);
  points.frustumCulled = false;
  points.renderOrder = additive ? 30 : 20;
  let head = 0,
    lo = count,
    hi = -1,
    wrapped = false;
  function emit(x, y, z, vx, vy, vz, c, life, size, now, o = {}) {
    const i = head;
    head = (head + 1) % count;
    if (head === 0) wrapped = true;
    A.position.array.set([x, y, z], i * 3);
    A.v0.array.set([vx, vy, vz], i * 3);
    A.color.array.set(c, i * 3);
    A.meta.array.set([now, life, size, o.drag ?? 2.2], i * 4);
    A.extra.array.set([o.gravity ?? 0, o.spin ?? 0, o.kind ?? 0], i * 3);
    lo = Math.min(lo, i);
    hi = Math.max(hi, i);
  }
  function flush() {
    if (hi < 0) return;
    for (const [name, a] of Object.entries(A)) {
      a.clearUpdateRanges();
      if (!wrapped)
        a.addUpdateRange(lo * a.itemSize, (hi - lo + 1) * a.itemSize);
      a.needsUpdate = true;
      void name;
    }
    lo = count;
    hi = -1;
    wrapped = false;
  }
  return { points, emit, flush, material };
}

// -------------------------------------------------------------- flat pools
function pool(scene, n, make) {
  const items = Array.from({ length: n }, () => {
    const o = make();
    o.visible = false;
    scene.add(o);
    return o;
  });
  let next = 0;
  return {
    items,
    take() {
      const o = items[next];
      next = (next + 1) % n;
      return o;
    },
  };
}
const flat = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
const ringShader = `
  varying vec2 vUv; uniform float k, width, fill; uniform vec3 tint;
  void main(){
    float r = length(vUv - .5) * 2.;
    float e = exp(-pow((r - .93) / width, 2.));
    float inner = smoothstep(.93, 0., r) * fill * (1. - k);
    float a = (e * 1.25 + inner * .35) * (1. - k) * (1. - k);
    gl_FragColor = vec4(tint * (1. + e), a);
  }`;
const vUv =
  "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }";

// ------------------------------------------------------------------ factory
export function makeVFX(scene, renderer, camera, reduceMotion) {
  const mageEllipse = { value: new T.Vector4() };
  const glow = particles(14000, true, mageEllipse),
    smoke = particles(3000, false, mageEllipse);
  scene.add(glow.points, smoke.points);
  const drawCorona = corona(scene);
  const ribbons = castRibbons(scene);
  let now = 0;

  const rings = pool(scene, 32, () => {
    const m = new T.Mesh(
      flat,
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        uniforms: {
          k: { value: 0 },
          width: { value: 0.06 },
          fill: { value: 0 },
          tint: { value: new T.Color() },
        },
        vertexShader: vUv,
        fragmentShader: ringShader,
      }),
    );
    m.renderOrder = 25;
    m.userData = { life: 0, age: 1, size: 1, y: 0.06 };
    return m;
  });
  function ring(
    x,
    z,
    size,
    color,
    life = 0.5,
    width = 0.06,
    fill = 0,
    y = 0.07,
  ) {
    const o = rings.take();
    Object.assign(o.userData, { life, age: 0, size, y });
    o.material.uniforms.tint.value.set(color);
    o.material.uniforms.width.value = width;
    o.material.uniforms.fill.value = fill;
    o.position.set(x, y, z);
    o.visible = true;
  }

  // Vertical light shafts for deaths, crowns, seals and second wind.
  const pillarGeo = new T.CylinderGeometry(1, 1, 1, 24, 1, true).translate(
    0,
    0.5,
    0,
  );
  const pillars = pool(scene, 10, () => {
    const m = new T.Mesh(
      pillarGeo,
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: T.DoubleSide,
        blending: T.AdditiveBlending,
        uniforms: {
          k: { value: 0 },
          tint: { value: new T.Color() },
          t: { value: 0 },
        },
        vertexShader: vUv,
        fragmentShader: `varying vec2 vUv; uniform float k, t; uniform vec3 tint;
          void main(){
            float fade = pow(1. - vUv.y, 1.6) * (1. - k);
            float streak = .65 + .35 * sin(vUv.x * 62.8 + t * 9. + vUv.y * 8.);
            gl_FragColor = vec4(tint * (.7 + .6 * streak), fade * streak * .55);
          }`,
      }),
    );
    m.renderOrder = 26;
    m.userData = { life: 1, age: 1, r: 1, h: 8 };
    return m;
  });
  function pillar(x, z, color, r = 0.9, h = 9, life = 0.9) {
    const o = pillars.take();
    Object.assign(o.userData, { life, age: 0, r, h });
    o.material.uniforms.tint.value.set(color);
    o.position.set(x, 0, z);
    o.visible = true;
  }

  // Scorch marks that glow, then cool to char and fade.
  const scorches = pool(scene, 72, () => {
    const m = new T.Mesh(
      flat,
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        uniforms: {
          k: { value: 0 },
          tint: { value: new T.Color() },
          s: { value: 0 },
        },
        vertexShader: vUv,
        fragmentShader: `varying vec2 vUv; uniform float k, s; uniform vec3 tint;
          float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7)) + s) * 43758.5); }
          float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
            return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+1.), f.x), f.y); }
          void main(){
            vec2 p = vUv - .5; float r = length(p) * 2.;
            float ang = atan(p.y, p.x);
            float edge = .72 + .22 * n(vec2(ang * 2.5, s)) + .12 * n(p * 9.);
            float m = smoothstep(edge, edge - .35, r);
            float cracks = smoothstep(.1, 0., abs(n(p * 7. + s) - .5)) * m;
            float heat = exp(-k * 5.5);
            vec3 c = mix(vec3(.03, .025, .035), tint * 2.2, heat * (.35 + cracks));
            float a = m * (.62 + .3 * cracks) * (1. - smoothstep(.55, 1., k));
            gl_FragColor = vec4(c, a);
          }`,
      }),
    );
    m.renderOrder = 2;
    m.userData = { life: 8, age: 99, size: 1 };
    return m;
  });
  function scorch(x, z, size, color, life = 8) {
    const o = scorches.take();
    Object.assign(o.userData, { life, age: 0, size });
    o.material.uniforms.tint.value.set(color);
    o.material.uniforms.s.value = rand() * 50;
    o.position.set(x, 0.028, z);
    o.rotation.y = rand() * tau;
    o.scale.setScalar(size);
    o.visible = true;
  }

  // Meteor and storm telegraphs. Keyed per frame from the live hazard list.
  const warnings = pool(scene, 40, () => {
    const m = new T.Mesh(
      flat,
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        uniforms: {
          p: { value: 0 },
          t: { value: 0 },
          tint: { value: new T.Color() },
        },
        vertexShader: vUv,
        fragmentShader: `varying vec2 vUv; uniform float p, t; uniform vec3 tint;
          void main(){
            vec2 q = vUv - .5; float r = length(q) * 2.;
            if (r > 1.) discard;
            float rim = smoothstep(.06, 0., abs(r - .96));
            float fill = step(r, p) * (.18 + .12 * p);
            float front = smoothstep(.05, 0., abs(r - p)) * .9;
            float ang = atan(q.y, q.x);
            float ticks = step(.82, fract(ang * 3.8197 - t * .8)) * smoothstep(.75, .9, r) * smoothstep(1., .92, r);
            float pulse = .6 + .4 * sin(t * (8. + 22. * p));
            gl_FragColor = vec4(tint * (1. + front), (rim * pulse + fill + front + ticks * .6) * .85);
          }`,
      }),
    );
    m.renderOrder = 3;
    return m;
  });

  // Chain lightning ribbons, rebuilt every frame so they crackle.
  const SEG = 14;
  const bolts = pool(scene, 10, () => {
    const g = new T.BufferGeometry();
    g.setAttribute(
      "position",
      new T.BufferAttribute(new Float32Array((SEG + 1) * 6), 3),
    );
    g.setAttribute(
      "side",
      new T.BufferAttribute(
        new Float32Array((SEG + 1) * 2).map((_, i) => i % 2),
        1,
      ),
    );
    const idx = [];
    for (let i = 0; i < SEG; i++) {
      const a = i * 2;
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
    g.setIndex(idx);
    const m = new T.Mesh(
      g,
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: T.DoubleSide,
        blending: T.AdditiveBlending,
        uniforms: { a: { value: 1 }, tint: { value: new T.Color("#d9c4ff") } },
        vertexShader:
          "attribute float side; varying float vS; void main(){ vS = side; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
        fragmentShader:
          "varying float vS; uniform float a; uniform vec3 tint; void main(){ float c = 1. - abs(vS - .5) * 2.; gl_FragColor = vec4(mix(tint, vec3(1.), c * c) * 1.6, c * a); }",
      }),
    );
    m.frustumCulled = false;
    m.renderOrder = 31;
    return m;
  });

  const lights = Array.from({ length: 4 }, () => {
    const l = new T.PointLight(0xffffff, 0, 9, 2);
    l.userData = { life: 0.3, age: 1, power: 0 };
    scene.add(l);
    return l;
  });
  let lightNext = 0;
  function flashLight(x, z, color, power, life = 0.28, y = 1.6) {
    const l = lights[lightNext];
    lightNext = (lightNext + 1) % lights.length;
    l.color.set(color);
    l.position.set(x, y, z);
    Object.assign(l.userData, { life, age: 0, power });
  }

  // ------------------------------------------------------------ emitters
  function burst(x, y, z, n, color, o = {}) {
    const c = rgb(color),
      speed = o.speed ?? 6,
      up = o.up ?? 2,
      life = o.life ?? 0.5,
      size = o.size ?? 0.32;
    for (let i = 0; i < n; i++) {
      const a = rand() * tau,
        s = speed * (0.35 + 0.65 * rand()),
        dir = o.dir;
      let vx = Math.sin(a) * s,
        vz = Math.cos(a) * s;
      if (dir) {
        vx = vx * 0.45 + dir[0] * speed;
        vz = vz * 0.45 + dir[1] * speed;
      }
      glow.emit(
        x + spread(o.jitter ?? 0.1),
        y,
        z + spread(o.jitter ?? 0.1),
        vx,
        up * (0.3 + rand()) + (o.lift ?? 0),
        vz,
        o.hot && rand() < 0.35 ? rgb(o.hot) : c,
        life * (0.55 + 0.6 * rand()),
        size * (0.5 + rand()),
        now,
        {
          drag: o.drag ?? 3.2,
          gravity: o.gravity ?? 6,
          kind: o.kind ?? (rand() < (o.stars ?? 0.15) ? 1 : 0),
          spin: spread(9),
        },
      );
    }
  }
  function puff(x, y, z, n, color, o = {}) {
    const c = rgb(color);
    for (let i = 0; i < n; i++) {
      const a = rand() * tau,
        s = (o.speed ?? 2.5) * (0.4 + 0.6 * rand());
      smoke.emit(
        x + spread(o.jitter ?? 0.3),
        y + rand() * 0.3,
        z + spread(o.jitter ?? 0.3),
        Math.sin(a) * s,
        (o.rise ?? 0.9) * (0.5 + rand()),
        Math.cos(a) * s,
        c,
        (o.life ?? 1.2) * (0.7 + 0.6 * rand()),
        (o.size ?? 1.6) * (0.7 + 0.6 * rand()),
        now,
        { drag: 2.4, gravity: -0.15, kind: 2 },
      );
    }
  }
  function spiral(x, z, n, color, radius = 0.8, rise = 3.2, life = 0.9) {
    const c = rgb(color);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * tau * 2 + rand() * 0.3,
        r = radius * (0.6 + 0.5 * rand());
      glow.emit(
        x + Math.sin(a) * r,
        0.15 + rand() * 0.5,
        z + Math.cos(a) * r,
        Math.cos(a) * 1.6,
        rise * (0.6 + 0.6 * rand()),
        -Math.sin(a) * 1.6,
        c,
        life * (0.6 + 0.6 * rand()),
        0.26 + rand() * 0.22,
        now,
        {
          drag: 1.2,
          gravity: -0.5,
          kind: rand() < 0.3 ? 1 : 0,
          spin: spread(6),
        },
      );
    }
  }
  function implode(x, z, n, color, radius = 4, life = 0.7) {
    const c = rgb(color);
    for (let i = 0; i < n; i++) {
      const a = rand() * tau,
        r = radius * (0.7 + 0.5 * rand());
      glow.emit(
        x + Math.sin(a) * r,
        0.3 + rand() * 1.8,
        z + Math.cos(a) * r,
        (-Math.sin(a) * r) / life,
        0.4,
        (-Math.cos(a) * r) / life,
        c,
        life,
        0.28 + rand() * 0.2,
        now,
        { drag: 0, gravity: 0 },
      );
    }
  }

  // ------------------------------------------------------------- feel
  let trauma = 0,
    punch = 0,
    hitstop = 0,
    slow = 0,
    ca = 0,
    flash = 0,
    hurt = 0,
    desat = 0;
  const flashColor = new T.Color();
  const waves = [];
  function shake(amount) {
    if (!reduceMotion.matches) trauma = Math.min(1, trauma + amount);
  }
  function wave(x, z, strength, speed = 1.6) {
    if (reduceMotion.matches) return;
    waves.push({ x, z, age: 0, strength, speed });
    if (waves.length > 4) waves.shift();
  }
  function flashScreen(color, amount) {
    flashColor.set(color);
    flash = Math.max(flash, reduceMotion.matches ? amount * 0.3 : amount);
  }

  // --------------------------------------------------- event dispatcher
  const seen = new Set(),
    shotsSeen = new Map();
  let lastMatch = null,
    lastHp = 0,
    lastCharge = 0,
    lastLevel = 1,
    lastKills = 0,
    lastAlive = 16,
    fieldsSeen = new WeakSet(),
    fieldKeys = new Set();
  const near = (m, e, r = 12) => (e.x - m.x) ** 2 + (e.z - m.z) ** 2 < r * r;
  function tintOf(e) {
    return e.tint || SCHOOL[e.type ?? 0] || SCHOOL[0];
  }
  function onFx(e, M) {
    const me = M.me,
      c = tintOf(e),
      hot = HOT[e.type ?? 0] || "#ffffff",
      mine = me && near(me, e, 1.2);
    switch (e.kind) {
      case "convergence":
        SCHOOL.forEach((color, i) => {
          spiral(e.x, e.z, 20, color, 1 + i * 0.25, 5 + i, 1.1);
          ring(
            e.x,
            e.z,
            8 - i * 0.6,
            color,
            0.55 + i * 0.09,
            0.025,
            0,
            0.12 + i * 0.18,
          );
        });
        flashLight(e.x, e.z, "#ffe9bf", 70, 0.35);
        if (me && near(me, e, 10)) wave(e.x, e.z, 0.6);
        break;
      case "echoNova":
        implode(e.x, e.z, 32, c, 3.5, 0.45);
        ring(e.x, e.z, 7, "#86ffe2", 0.5, 0.04, 0.08);
        break;
      case "impact":
        burst(e.x, 1.1, e.z, 16, c, {
          speed: 7,
          up: 2.5,
          life: 0.42,
          hot,
          stars: 0.25,
        });
        ring(e.x, e.z, 1.7, c, 0.32, 0.1, 0.25);
        puff(e.x, 0.6, e.z, 2, "#2a3550", { size: 1.1, life: 0.7 });
        flashLight(e.x, e.z, c, 22, 0.18);
        if (me && near(me, e, 2.2)) {
          shake(0.16);
          ca = Math.max(ca, 0.6);
        } else if (me && near(me, e, 9)) shake(0.04);
        break;
      case "ground":
        scorch(e.x, e.z, 1.3 + rand() * 0.6, c, 6);
        break;
      case "nova": {
        const big = e.size >= 2.8;
        ring(e.x, e.z, e.size * 2.1, c, 0.55, 0.045, 0.4);
        ring(e.x, e.z, e.size * 1.35, hot, 0.38, 0.09, 0);
        burst(e.x, 0.5, e.z, big ? 70 : 46, c, {
          speed: e.size * 3.2,
          up: 4,
          life: 0.75,
          hot,
          gravity: 9,
          stars: 0.2,
        });
        puff(e.x, 0.3, e.z, big ? 14 : 8, big ? "#3a2a2a" : "#27324a", {
          speed: e.size * 1.4,
          size: 2.2,
          life: 1.5,
        });
        scorch(e.x, e.z, e.size * 1.5, c, big ? 10 : 6);
        flashLight(e.x, e.z, c, big ? 90 : 55, 0.4, 2.2);
        wave(e.x, e.z, big ? 1 : 0.7);
        if (me && near(me, e, big ? 10 : 7)) shake(big ? 0.45 : 0.25);
        if (mine) flashScreen(c, 0.18);
        break;
      }
      case "reaction": {
        ring(e.x, e.z, e.size * 2.4, c, 0.6, 0.05, 0.3);
        ring(e.x, e.z, e.size * 1.2, "#ffffff", 0.3, 0.12, 0);
        spiral(e.x, e.z, 36, c, 1, 5, 0.9);
        burst(e.x, 1.2, e.z, 40, "#ffffff", {
          speed: 9,
          up: 5,
          life: 0.5,
          stars: 0.5,
          size: 0.28,
        });
        flashLight(e.x, e.z, c, 80, 0.35);
        wave(e.x, e.z, 0.6);
        ca = Math.max(ca, 1);
        if (me && near(me, e, 10)) shake(0.22);
        break;
      }
      case "death": {
        burst(e.x, 1.2, e.z, 90, c, {
          speed: 10,
          up: 7,
          life: 1,
          hot,
          gravity: 7,
          stars: 0.12,
          size: 0.32,
        });
        burst(e.x, 1, e.z, 22, "#ffffff", {
          speed: 4,
          up: 9,
          life: 0.7,
          stars: 0.4,
          size: 0.18,
          gravity: 2,
        });
        puff(e.x, 0.5, e.z, 18, "#1c1f2d", { speed: 3.5, size: 2.6, life: 2 });
        spiral(e.x, e.z, 50, c, 1.1, 7, 1.6);
        ring(e.x, e.z, 7, c, 0.8, 0.04, 0.35);
        ring(e.x, e.z, 3.4, "#ffffff", 0.4, 0.1, 0);
        pillar(e.x, e.z, c, 0.75, 14, 1.2);
        scorch(e.x, e.z, 4.2, c, 14);
        flashLight(e.x, e.z, c, 140, 0.6, 2.5);
        wave(e.x, e.z, 1.2, 1.3);
        if (me && near(me, e, 14)) shake(0.35);
        break;
      }
      case "blink":
        burst(e.x, 1.1, e.z, 7, c, {
          speed: 1.8,
          up: 1.5,
          life: 0.55,
          gravity: -1,
          stars: 0.4,
          size: 0.4,
        });
        puff(e.x, 0.6, e.z, 1, c, { size: 1.2, life: 0.5, speed: 0.4 });
        break;
      case "loot":
        spiral(e.x, e.z, 28, c, 0.9, 4.5, 1);
        ring(e.x, e.z, 2.6, c, 0.5, 0.06, 0.2);
        if (e.size >= 2) pillar(e.x, e.z, c, 1.2, 10, 1.1);
        break;
      case "warning":
        implode(e.x, e.z, 46, "#ff5b4a", 4.8, 0.9);
        ring(e.x, e.z, 6, "#ff3b3b", 0.9, 0.03, 0.15);
        break;
      case "break":
        burst(e.x, 1.6, e.z, 60, "#ffd9a6", {
          speed: 6,
          up: 6,
          life: 0.9,
          gravity: 14,
          size: 0.26,
          stars: 0.05,
        });
        puff(e.x, 0.6, e.z, 22, "#4a5060", {
          speed: 3.4,
          size: 2.4,
          life: 2.2,
          rise: 1.4,
        });
        ring(e.x, e.z, 5, "#ffcf8a", 0.5, 0.05, 0.25);
        scorch(e.x, e.z, 3.6, "#ffb860", 12);
        flashLight(e.x, e.z, "#ffcf8a", 70, 0.4);
        wave(e.x, e.z, 0.8);
        if (me && near(me, e, 12)) shake(0.3);
        break;
      case "number":
        if (e.crit) {
          burst(e.x, 1.6, e.z, 22, "#fff3b0", {
            speed: 8,
            up: 4,
            life: 0.35,
            stars: 0.8,
            size: 0.3,
          });
          ca = Math.max(ca, 0.8);
          if (me && near(me, e, 12)) shake(0.12);
        }
        break;
      // Gameplay moments added with the feel pass.
      case "perfect":
        ring(e.x, e.z, 5, "#ffffff", 0.45, 0.05, 0.3);
        ring(e.x, e.z, 3, c, 0.6, 0.08, 0);
        spiral(e.x, e.z, 40, c, 1.3, 4, 0.8);
        burst(e.x, 1.2, e.z, 30, "#ffffff", {
          stars: 0.9,
          speed: 5,
          size: 0.34,
          life: 0.6,
        });
        flashScreen("#ffffff", 0.22);
        wave(e.x, e.z, 0.8, 2);
        if (e.i === me?.i || mine) {
          slow = Math.max(slow, 0.55);
          desat = 0.55;
        }
        break;
      case "streak":
        pillar(e.x, e.z, c, 0.9, 16, 1.4);
        ring(e.x, e.z, 4 + e.size * 1.5, c, 0.9, 0.035, 0.2);
        spiral(e.x, e.z, 30 + e.size * 14, c, 1.4, 8, 1.4);
        flashScreen(c, 0.12 + 0.05 * e.size);
        if (mine) punch = Math.min(1, punch + 0.4);
        break;
      case "clash":
        burst(e.x, 1.1, e.z, 26, "#ffffff", {
          speed: 8,
          up: 3,
          life: 0.35,
          stars: 0.7,
          size: 0.3,
        });
        burst(e.x, 1.1, e.z, 14, c, { speed: 5, up: 2, life: 0.4 });
        ring(e.x, e.z, 2.3, "#ffffff", 0.25, 0.12, 0.4);
        flashLight(e.x, e.z, "#ffffff", 35, 0.15);
        if (me && near(me, e, 8)) shake(0.07);
        break;
      case "empower":
        ring(e.x, e.z, 2.4, c, 0.3, 0.1, 0.3, 1.1);
        burst(e.x, 1.1, e.z, 18, hot, {
          speed: 5,
          up: 1,
          life: 0.3,
          stars: 0.6,
        });
        if (mine || (me && near(me, e, 2))) shake(0.06);
        break;
      case "wind":
        pillar(e.x, e.z, "#9dffd8", 1.2, 9, 1.3);
        ring(e.x, e.z, 6, "#9dffd8", 0.7, 0.05, 0.35);
        spiral(e.x, e.z, 60, "#c4fff0", 1.2, 5, 1.2);
        flashScreen("#9dffd8", 0.2);
        slow = Math.max(slow, 0.45);
        break;
    }
  }

  // ---------------------------------------------------------- per frame
  const proj = new T.Vector3();
  function update(M, dt, compact) {
    drawCorona(M, compact, reduceMotion.matches);
    ribbons(M, compact, reduceMotion.matches);
    now += dt;
    const me = M.me;
    if (M !== lastMatch) {
      lastMatch = M;
      seen.clear();
      shotsSeen.clear();
      fieldsSeen = new WeakSet();
      fieldKeys.clear();
      lastHp = me?.hp ?? 0;
      lastCharge = me?.charge ?? 0;
      lastLevel = me?.level ?? 1;
      lastKills = me?.kills ?? 0;
      lastAlive = M.alive ?? 16;
      for (const e of M.fx || []) if (e.id) seen.add(e.id);
      for (const s of M.shots || []) shotsSeen.set(s.id, s);
      trauma = punch = hitstop = slow = ca = flash = hurt = desat = 0;
    }
    // New fx. Ids come from the simulation, so rooms and solo agree.
    for (const e of M.fx || []) {
      if (e.id == null || seen.has(e.id)) continue;
      seen.add(e.id);
      if ((e.age ?? 0) < 0.4) onFx(e, M);
    }
    if (seen.size > 4000) {
      const keep = [...seen].slice(-1500);
      seen.clear();
      keep.forEach((k) => seen.add(k));
    }

    // Shots: muzzle flash on birth, then a trail every frame.
    const rate = compact ? 0.5 : 1,
      live = new Set();
    for (const s of M.shots || []) {
      live.add(s.id);
      const c = s.tint || SCHOOL[s.type] || SCHOOL[0],
        cc = rgb(c),
        hot = rgb(HOT[s.type] || "#ffffff");
      if (!shotsSeen.has(s.id)) {
        shotsSeen.set(s.id, true);
        burst(
          s.x + s.ax * 0.5,
          1.12,
          s.z + s.az * 0.5,
          s.empowered ? 20 : 9,
          c,
          {
            dir: [s.ax, s.az],
            speed: 5,
            up: 1,
            life: 0.22,
            size: 0.28,
            stars: 0.3,
          },
        );
      }
      const n = Math.max(
        1,
        Math.round((s.empowered ? 4 : 2) * rate * Math.min(2, dt * 60)),
      );
      for (let i = 0; i < n; i++) {
        const back = rand() * 0.5;
        glow.emit(
          s.x - s.ax * back + spread(0.08),
          1.12 + spread(0.08),
          s.z - s.az * back + spread(0.08),
          -s.ax * 2 + spread(0.7),
          spread(0.5) + 0.3,
          -s.az * 2 + spread(0.7),
          rand() < 0.25 ? hot : cc,
          0.22 + rand() * 0.2,
          (s.empowered ? 0.5 : 0.32) * (0.6 + rand() * 0.6),
          now,
          {
            drag: 3,
            gravity: -0.5,
            kind: rand() < 0.12 ? 1 : 0,
            spin: spread(8),
          },
        );
      }
      // Hot head so bloom has something to catch.
      glow.emit(
        s.x,
        1.12,
        s.z,
        0,
        0,
        0,
        hot,
        0.05,
        s.empowered ? 0.8 : 0.5,
        now,
        { drag: 0 },
      );
    }
    if (shotsSeen.size > 600)
      for (const k of shotsSeen.keys()) if (!live.has(k)) shotsSeen.delete(k);

    // Hazards: telegraph discs and a burning meteor on approach.
    let w = 0;
    for (const h of M.hazards || []) {
      const o = warnings.items[w++];
      if (!o) break;
      const color = h.storm ? "#c9b0ff" : "#ff4d2e",
        p = Math.min(1, Math.max(0, 1 - h.left / (h.storm ? 1.1 : 1.9)));
      o.visible = true;
      o.position.set(h.x, 0.05, h.z);
      o.scale.setScalar(6);
      o.material.uniforms.p.value = p;
      o.material.uniforms.t.value = now;
      o.material.uniforms.tint.value.set(color);
      if (!compact || rand() < 0.5) {
        const y = h.left * 7;
        for (let i = 0; i < 2; i++)
          glow.emit(
            h.x + spread(0.3),
            y + 0.4,
            h.z + spread(0.3),
            spread(1),
            2.5 + rand() * 2,
            spread(1),
            rgb(h.storm ? "#e2d4ff" : rand() < 0.5 ? "#ffcf6b" : "#ff5a1f"),
            0.5,
            0.7 + rand() * 0.5,
            now,
            { drag: 1.5, gravity: -1 },
          );
        if (!h.storm && rand() < 0.4)
          smoke.emit(
            h.x + spread(0.3),
            y + 0.8,
            h.z + spread(0.3),
            spread(0.4),
            1.2,
            spread(0.4),
            rgb("#2d2226"),
            1,
            1.4,
            now,
            { drag: 1.5, kind: 2 },
          );
      }
    }
    for (; w < warnings.items.length; w++) warnings.items[w].visible = false;

    // Crown fields: a burst when one opens, motes rising while it lasts.
    for (const f of M.fields || []) {
      const key =
        f.owner + ":" + Math.round(f.x * 10) + ":" + Math.round(f.z * 10);
      const fresh =
        typeof f === "object" && !fieldsSeen.has(f) && !fieldKeys.has(key);
      fieldsSeen.add(f);
      if (fresh && (f.age ?? 0) < 0.3) {
        fieldKeys.add(key);
        const c = f.tint || SCHOOL[f.type];
        ring(f.x, f.z, f.radius * 2.6, c, 0.7, 0.03, 0.5);
        ring(f.x, f.z, f.radius * 2, "#ffffff", 0.35, 0.08, 0);
        pillar(f.x, f.z, c, f.radius * 0.35, 12, 0.9);
        burst(f.x, 0.4, f.z, 80, c, {
          speed: f.radius * 2.6,
          up: 5,
          life: 0.8,
          stars: 0.3,
        });
        flashLight(f.x, f.z, c, 120, 0.5, 3);
        wave(f.x, f.z, 1);
        if (me && near(me, f, 14)) shake(0.3);
      }
      const n = compact ? 1 : 3;
      for (let i = 0; i < n; i++) {
        const a = rand() * tau,
          r = Math.sqrt(rand()) * f.radius;
        glow.emit(
          f.x + Math.sin(a) * r,
          0.1,
          f.z + Math.cos(a) * r,
          0,
          1.5 + rand() * 2.5,
          0,
          rgb(f.tint || SCHOOL[f.type]),
          0.9,
          0.3 + rand() * 0.3,
          now,
          {
            drag: 0.6,
            gravity: -0.3,
            kind: rand() < 0.2 ? 1 : 0,
            spin: spread(4),
          },
        );
      }
    }
    if (fieldKeys.size > 200) fieldKeys.clear();

    // Chain lightning between victims.
    let b = 0;
    for (const e of M.fx || []) {
      if (e.kind !== "chain" || b >= bolts.items.length) continue;
      const o = bolts.items[b++],
        pos = o.geometry.attributes.position.array,
        dx = e.x2 - e.x,
        dz = e.z2 - e.z,
        len = Math.hypot(dx, dz) || 1,
        nx = -dz / len,
        nz = dx / len;
      for (let i = 0; i <= SEG; i++) {
        const k = i / SEG,
          j = i && i < SEG ? spread(0.45) : 0,
          wdt = 0.08 + 0.05 * Math.sin(k * Math.PI),
          x = e.x + dx * k + nx * j,
          y =
            1.15 +
            Math.sin(k * Math.PI) * 0.4 +
            spread(0.15) * (i && i < SEG ? 1 : 0),
          z = e.z + dz * k + nz * j;
        pos.set(
          [x + nx * wdt, y, z + nz * wdt, x - nx * wdt, y, z - nz * wdt],
          i * 6,
        );
      }
      o.geometry.attributes.position.needsUpdate = true;
      o.material.uniforms.a.value = 1 - (e.age ?? 0) / (e.life || 0.26);
      o.visible = true;
      if (rand() < 0.5)
        burst(e.x2, 1.15, e.z2, 3, "#e7dbff", {
          speed: 3,
          life: 0.2,
          size: 0.25,
        });
    }
    for (; b < bolts.items.length; b++) bolts.items[b].visible = false;

    // Mages: Crown-ready aura, hit sparks, low vitality embers.
    for (const a of M.mages || []) {
      if (!a.hp) continue;
      if (me && !near(me, a, 22)) continue;
      const c = rgb(SCHOOL[a.type]);
      if (a.charge >= 100 && rand() < (compact ? 0.3 : 0.8)) {
        const t = now * 3 + a.i,
          r = 0.85;
        glow.emit(
          a.x + Math.sin(t) * r,
          0.2 + rand() * 0.4,
          a.z + Math.cos(t) * r,
          Math.cos(t) * 1.5,
          1.8 + rand(),
          -Math.sin(t) * 1.5,
          c,
          0.7,
          0.3,
          now,
          { drag: 1, gravity: -0.4, kind: rand() < 0.3 ? 1 : 0, spin: 3 },
        );
      }
      if (a.windup && rand() < 0.9) {
        const ang = rand() * tau;
        glow.emit(
          a.x + Math.sin(ang) * 3,
          0.4 + rand() * 2,
          a.z + Math.cos(ang) * 3,
          -Math.sin(ang) * 4,
          0.3,
          -Math.cos(ang) * 4,
          rgb("#ff6a50"),
          0.6,
          0.3,
          now,
          { drag: 0 },
        );
      }
      if (a.guard > 0 && rand() < 0.4) {
        const ang = rand() * tau;
        glow.emit(
          a.x + Math.sin(ang) * 0.9,
          0.3 + rand() * 1.8,
          a.z + Math.cos(ang) * 0.9,
          0,
          0.4,
          0,
          rgb("#e6fbff"),
          0.4,
          0.22,
          now,
          { drag: 0, kind: 1, spin: 4 },
        );
      }
    }

    // The local mage: what happened to me since last frame.
    if (me) {
      if (me.hp < lastHp - 3) {
        const lost = lastHp - me.hp;
        shake(Math.min(0.5, 0.12 + lost * 0.012));
        ca = Math.max(ca, Math.min(1.4, 0.5 + lost * 0.03));
        hurt = Math.min(1, hurt + 0.25 + lost * 0.015);
        burst(me.x, 1.2, me.z, 14, "#ff4a5e", {
          speed: 4,
          up: 3,
          life: 0.4,
          size: 0.26,
        });
      }
      if (me.hp > lastHp + 8) spiral(me.x, me.z, 26, "#47ffab", 0.8, 3.5, 0.8);
      if (lastCharge < 100 && me.charge >= 100) {
        ring(me.x, me.z, 4, "#ffe29a", 0.6, 0.05, 0.3);
        spiral(me.x, me.z, 40, "#ffe29a", 1, 6, 1.1);
        flashScreen("#ffe29a", 0.12);
      }
      if (me.level > lastLevel) {
        pillar(me.x, me.z, "#ffd471", 0.8, 6, 0.8);
        spiral(me.x, me.z, 30, "#ffd471", 0.9, 5, 0.9);
      }
      if (me.kills > lastKills) {
        hitstop = Math.max(hitstop, 0.075);
        punch = Math.min(1, punch + 0.35);
        ca = Math.max(ca, 1.2);
        if (
          (M.alive ?? 2) <= 1 ||
          M.mages?.some(
            (a) => a.warden && !a.hp && a.place === (M.alive ?? 0) + 1,
          )
        )
          slow = Math.max(slow, 0.9);
      }
      if ((M.alive ?? 16) <= 1 && lastAlive > 1) {
        slow = Math.max(slow, 1.2);
        flashScreen("#ffffff", 0.35);
      }
      const frac = me.max ? me.hp / me.max : 1;
      const low = me.hp > 0 && frac < 0.3 ? (0.3 - frac) / 0.3 : 0;
      hurt = Math.max(hurt, low * (0.4 + 0.2 * Math.sin(now * (5 + 6 * low))));
      if (low > 0 && rand() < 0.3)
        glow.emit(
          me.x + spread(0.4),
          0.3 + rand() * 1.5,
          me.z + spread(0.4),
          0,
          0.8,
          0,
          rgb("#ff3045"),
          0.6,
          0.2,
          now,
          { drag: 0 },
        );
      lastHp = me.hp;
      lastCharge = me.charge;
      lastLevel = me.level;
      lastKills = me.kills;
      lastAlive = M.alive ?? 16;
    }

    // Age pools.
    for (const o of rings.items) {
      if (!o.visible) continue;
      const u = o.userData;
      u.age += dt;
      const k = u.age / u.life;
      if (k >= 1) {
        o.visible = false;
        continue;
      }
      o.material.uniforms.k.value = k;
      o.scale.setScalar(u.size * (1 - (1 - k) ** 3) + 0.05);
    }
    for (const o of pillars.items) {
      if (!o.visible) continue;
      const u = o.userData;
      u.age += dt;
      const k = u.age / u.life;
      if (k >= 1) {
        o.visible = false;
        continue;
      }
      o.material.uniforms.k.value = k;
      o.material.uniforms.t.value = now;
      const r = u.r * (k < 0.12 ? k / 0.12 : 1 - 0.7 * (k - 0.12));
      o.scale.set(r, u.h * Math.min(1, k * 6), r);
    }
    for (const o of scorches.items) {
      if (!o.visible) continue;
      const u = o.userData;
      u.age += dt;
      const k = u.age / u.life;
      if (k >= 1) {
        o.visible = false;
        continue;
      }
      o.material.uniforms.k.value = k;
      o.scale.setScalar(u.size * Math.min(1, 0.3 + u.age * 8));
    }
    for (const l of lights) {
      const u = l.userData;
      u.age += dt;
      const k = Math.min(1, u.age / u.life);
      l.intensity = compact ? 0 : u.power * (1 - k) * (1 - k);
      l.visible = l.intensity > 0.01;
    }
    glow.flush();
    smoke.flush();

    // Feel state decays in real time, not simulation time.
    trauma = Math.max(0, trauma - dt * 1.7);
    punch = Math.max(0, punch - dt * 3.2);
    ca = Math.max(0, ca - dt * 3.5);
    flash = Math.max(0, flash - dt * 3.2);
    hurt = Math.max(0, hurt - dt * 1.4);
    desat = Math.max(0, desat - dt * 1.6);
    for (const wv of waves) wv.age += dt * wv.speed;
    while (waves.length && waves[0].age > 1) waves.shift();
    void proj;
  }

  // Camera offsets for the frame (ortho: pan in the view plane + zoom punch).
  function camera3(t) {
    if (reduceMotion.matches) return { x: 0, y: 0, zoom: 1 };
    const s = trauma * trauma,
      n = (f, o) =>
        Math.sin(t * f + o) * 0.6 + Math.sin(t * f * 2.31 + o * 1.7) * 0.4;
    return {
      x: s * 0.75 * n(37, 1.3),
      y: s * 0.55 * n(41, 4.1),
      zoom: 1 - 0.045 * punch * punch,
    };
  }
  // Solo play stretches the simulation clock for hitstop and slow motion.
  function timeScale(dt) {
    if (reduceMotion.matches) return 1;
    if (hitstop > 0) {
      hitstop -= dt;
      return 0.04;
    }
    if (slow > 0) {
      slow -= dt;
      return 0.3 + 0.7 * Math.max(0, 1 - slow / 0.5) ** 2;
    }
    return 1;
  }

  // ---------------------------------------------------------------- post
  const post = (() => {
    const quad = new T.Mesh(new T.PlaneGeometry(2, 2));
    const ortho = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const stage = new T.Scene();
    stage.add(quad);
    const fsVert =
      "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }";
    let W = 0,
      H = 0,
      grab,
      levels = [];
    const opts = { type: T.HalfFloatType, depthBuffer: false };
    function resize(w, h) {
      if (w === W && h === H) return;
      W = w;
      H = h;
      grab?.dispose();
      levels.forEach((l) => (l.a.dispose(), l.b.dispose()));
      grab = new T.FramebufferTexture(w, h);
      levels = [2, 4, 8, 16].map((d) => {
        const lw = Math.max(1, Math.round(w / d)),
          lh = Math.max(1, Math.round(h / d));
        return {
          a: new T.WebGLRenderTarget(lw, lh, opts),
          b: new T.WebGLRenderTarget(lw, lh, opts),
          w: lw,
          h: lh,
        };
      });
    }
    const bright = new T.ShaderMaterial({
      uniforms: {
        src: { value: null },
        threshold: { value: 0.68 },
        texel: { value: new T.Vector2() },
      },
      vertexShader: fsVert,
      fragmentShader: `varying vec2 vUv; uniform sampler2D src; uniform float threshold; uniform vec2 texel;
        void main(){
          vec3 c = texture2D(src, vUv).rgb * .25 + texture2D(src, vUv + texel).rgb * .25 + texture2D(src, vUv - texel).rgb * .25 + texture2D(src, vUv + vec2(texel.x, -texel.y)).rgb * .25;
          float l = max(c.r, max(c.g, c.b));
          float soft = clamp(l - threshold + .18, 0., .36); soft = soft * soft / .72;
          float w = max(soft, l - threshold) / max(l, 1e-4);
          gl_FragColor = vec4(c * w, 1.);
        }`,
    });
    const blur = new T.ShaderMaterial({
      uniforms: { src: { value: null }, dir: { value: new T.Vector2() } },
      vertexShader: fsVert,
      fragmentShader: `varying vec2 vUv; uniform sampler2D src; uniform vec2 dir;
        void main(){
          vec3 c = texture2D(src, vUv).rgb * .227;
          c += (texture2D(src, vUv + dir * 1.385).rgb + texture2D(src, vUv - dir * 1.385).rgb) * .316;
          c += (texture2D(src, vUv + dir * 3.231).rgb + texture2D(src, vUv - dir * 3.231).rgb) * .07;
          gl_FragColor = vec4(c, 1.);
        }`,
    });
    const copy = new T.ShaderMaterial({
      uniforms: { src: { value: null } },
      vertexShader: fsVert,
      fragmentShader:
        "varying vec2 vUv; uniform sampler2D src; void main(){ gl_FragColor = vec4(texture2D(src, vUv).rgb, 1.); }",
    });
    const finish = new T.ShaderMaterial({
      uniforms: {
        scene: { value: null },
        b0: { value: null },
        b1: { value: null },
        b2: { value: null },
        b3: { value: null },
        mageEllipse,
        bloom: { value: 0.6 },
        res: { value: new T.Vector2() },
        time: { value: 0 },
        ca: { value: 0 },
        flash: { value: 0 },
        flashColor: { value: new T.Color() },
        hurt: { value: 0 },
        desat: { value: 0 },
        waves: { value: Array.from({ length: 4 }, () => new T.Vector4()) },
      },
      vertexShader: fsVert,
      fragmentShader: `varying vec2 vUv;
        ${mageMask}
        uniform sampler2D scene, b0, b1, b2, b3;
        uniform float bloom, time, ca, flash, hurt, desat;
        uniform vec2 res; uniform vec3 flashColor; uniform vec4 waves[4];
        float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main(){
          float cover = mageCoverage();
          vec2 uv = vUv, aspect = vec2(res.x / res.y, 1.);
          for (int i = 0; i < 4; i++) {
            vec4 w = waves[i];
            if (w.w <= 0.) continue;
            vec2 d = (uv - w.xy) * aspect;
            float r = length(d);
            float offset = (r - w.z) / .045;
            float band = exp(-offset * offset) * (1. - .85 * cover);
            uv -= normalize(d + 1e-5) / aspect * band * w.w * .022;
          }
          vec2 c = uv - .5;
          float k = (.0003 + ca * .0024) * (1. - cover);
          vec3 color = vec3(texture2D(scene, uv - c * k * 2.).r, texture2D(scene, uv).g, texture2D(scene, uv + c * k * 2.).b);
          vec3 glow = texture2D(b0, uv).rgb * .45 + texture2D(b1, uv).rgb * .6 + texture2D(b2, uv).rgb * .8 + texture2D(b3, uv).rgb * 1.;
          color += glow * bloom * (1. - .72 * cover);
          color += flashColor * flash * (.45 - .27 * cover);
          float l = dot(color, vec3(.299, .587, .114));
          color = mix(color, vec3(l) * vec3(.92, .97, 1.08), desat);
          float v = 1. - smoothstep(.3, 1.05, length(c * vec2(aspect.x * .78, 1.)));
          color *= mix(.78, 1., v);
          color = mix(color, vec3(.5, .02, .07), hurt * (1. - v) * .9);
          color += (hash(vUv * res + fract(time) * 91.) - .5) * .025;
          gl_FragColor = vec4(color, 1.);
        }`,
    });
    function pass(material, target) {
      quad.material = material;
      renderer.setRenderTarget(target);
      renderer.render(stage, ortho);
    }
    function render(scene3, cam, w, h) {
      // The authored frame first, straight to the canvas as it always was.
      renderer.setRenderTarget(null);
      renderer.render(scene3, cam);
      resize(w, h);
      renderer.copyFramebufferToTexture(grab);
      bright.uniforms.src.value = grab;
      bright.uniforms.texel.value.set(1 / w, 1 / h);
      pass(bright, levels[0].a);
      let src = levels[0].a;
      levels.forEach((L, i) => {
        if (i) {
          copy.uniforms.src.value = src.texture;
          pass(copy, L.a);
        }
        blur.uniforms.src.value = L.a.texture;
        blur.uniforms.dir.value.set(1 / L.w, 0);
        pass(blur, L.b);
        blur.uniforms.src.value = L.b.texture;
        blur.uniforms.dir.value.set(0, 1 / L.h);
        pass(blur, L.a);
        src = L.a;
      });
      const U = finish.uniforms;
      U.scene.value = grab;
      [U.b0, U.b1, U.b2, U.b3].forEach(
        (u, i) => (u.value = levels[i].a.texture),
      );
      U.res.value.set(w, h);
      U.time.value = now;
      U.ca.value = reduceMotion.matches ? ca * 0.3 : ca;
      U.flash.value = flash;
      U.flashColor.value.copy(flashColor);
      U.hurt.value = hurt;
      U.desat.value = desat;
      for (let i = 0; i < 4; i++) {
        const wv = waves[i],
          out = U.waves.value[i];
        if (!wv) {
          out.set(0, 0, 0, 0);
          continue;
        }
        proj.set(wv.x, 0.5, wv.z).project(cam);
        out.set(
          (proj.x + 1) / 2,
          (proj.y + 1) / 2,
          wv.age * 0.55,
          wv.strength * (1 - wv.age),
        );
      }
      pass(finish, null);
    }
    return { render };
  })();

  return {
    update,
    camera: camera3,
    timeScale,
    render(scene3, cam, w, h, compact) {
      glow.material.uniforms.now.value = smoke.material.uniforms.now.value =
        now;
      // Ortho: world units to pixels.
      const scale = (cam.projectionMatrix.elements[5] * h) / 2;
      glow.material.uniforms.scale.value = smoke.material.uniforms.scale.value =
        scale;
      // Project after camera shake and look-ahead, before either render path.
      const me = lastMatch?.me;
      if (me?.hp > 0 && scale > 0) {
        cam.updateMatrixWorld();
        proj.set(me.x, 1.93, me.z).project(cam);
        mageEllipse.value.set(
          (proj.x + 1) * w * .5,
          (proj.y + 1) * h * .5,
          1 / (.89 * scale),
          1 / (1.48 * scale),
        );
      } else mageEllipse.value.set(-10, -10, 1, 1);
      if (compact) {
        renderer.setRenderTarget(null);
        renderer.render(scene3, cam);
      } else post.render(scene3, cam, w, h);
    },
    get stats() {
      return { trauma, hitstop, slow, ca, hurt, waves: waves.length, now };
    },
  };
}
