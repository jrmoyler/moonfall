import * as T from "three";
import { motifs } from "./arcana.js";
import { clone } from "three/addons/utils/SkeletonUtils.js";
import { makeSpells } from "./vfx-spells.js";
// Spell signatures for active moves. Everything here is pooled: one Points
// draw for all particles, one dynamic ribbon mesh for trails, arcs and falling
// streaks, and small immediate-mode pools for sigils, columns, rings and domes.
// The arena camera sits at a fixed (0, 26, 29) offset, so billboards and
// ribbons can face it with a constant basis.
const tau = Math.PI * 2,
  { sin, cos, exp, random, min, max, sqrt, abs } = Math;
const VIEW = new T.Vector3(0, 26, 29).normalize(),
  UP_Y = 29 / Math.hypot(26, 29),
  UP_Z = -26 / Math.hypot(26, 29);
const kinetic = new Set(["ember", "spark", "debris", "drop", "dash"]);
const MAX_PARTICLES = 3200,
  MAX_SEGMENTS = 1600;
const schoolElement = ["frost", "fire", "storm"];
// Per-element behaviour. b: particle behaviour, hot: highlight colour mixed
// towards white-hot, arcs: crackle style (1 jagged, 2 circuit, 3 rays).
const presets = {
  fire: { b: "ember", hot: "#fff2b0", deep: "#5a0c00", n: 1.8 },
  frost: { b: "shard", hot: "#ffffff", deep: "#1d4dff" },
  water: { b: "drop", hot: "#e8ffff", deep: "#0a3a8a" },
  crystal: { b: "shard", hot: "#ffffff", deep: "#7a3cff", big: 1 },
  storm: { b: "spark", hot: "#ffffff", deep: "#3a2cff", arcs: 1 },
  tech: { b: "spark", hot: "#e8fff8", deep: "#00806a", arcs: 2, square: 1 },
  light: { b: "ray", hot: "#ffffff", deep: "#ffb000", arcs: 3 },
  void: { b: "spiral", hot: "#f0d8ff", deep: "#12002a" },
  shadow: { b: "spiral", hot: "#c8b8ff", deep: "#05000f", wisp: 1 },
  cosmic: { b: "spiral", hot: "#ffffff", deep: "#1a0a5a", star: 1 },
  nature: { b: "petal", hot: "#f4ffd0", deep: "#0f5a10" },
  poison: { b: "bubble", hot: "#f0ffb0", deep: "#2a5a00" },
  blood: { b: "drop", hot: "#ffb0b0", deep: "#3a0006", dark: 1 },
  earth: { b: "debris", hot: "#ffe2b0", deep: "#3a2410" },
  force: { b: "debris", hot: "#ffffff", deep: "#203a80", rings: 1 },
  gravity: { b: "lift", hot: "#e0d0ff", deep: "#180840" },
  wind: { b: "gust", hot: "#ffffff", deep: "#3a8a7a" },
  motion: { b: "dash", hot: "#ffffff", deep: "#204a8a" },
  sound: { b: "pulse", hot: "#ffffff", deep: "#5a2a8a" },
  time: { b: "orbit", hot: "#fff6d0", deep: "#5a4000", reverse: 1 },
  arcane: { b: "orbit", hot: "#ffe8ff", deep: "#40107a" },
  holy: { b: "orbit", hot: "#ffffff", deep: "#a07000", rise: 1 },
  illusion: { b: "orbit", hot: "#ffffff", deep: "#7a1a6a", flicker: 1 },
};
for (const p of Object.values(presets)) {
  p.hotC = new T.Color(p.hot);
  p.deepC = new T.Color(p.deep);
}
const pointVertex = `
attribute vec4 info;
varying vec3 tone;
varying vec3 look;
uniform float scale;
void main(){
 tone=color;
 look=info.yzw;
 vec4 mv=modelViewMatrix*vec4(position,1.);
 gl_Position=projectionMatrix*mv;
 gl_PointSize=min(info.x*scale*1.5,480.);
}`;
// look: x alpha, y sprite shape, z rotation.
const pointFragment = `
varying vec3 tone;
varying vec3 look;
void main(){
 vec2 q=gl_PointCoord-.5;
 float c=cos(look.z),s=sin(look.z);
 q=vec2(c*q.x-s*q.y,s*q.x+c*q.y);
 float r=length(q),a=0.,core=0.;
 int k=int(look.y+.5);
 if(k==0){a=exp(-r*r*13.);core=exp(-r*r*70.);}
 else if(k==1){float d=abs(q.x)*3.2+abs(q.y)*1.15;a=1.-smoothstep(.36,.5,d);core=(1.-smoothstep(.0,.3,d))*.9;}
 else if(k==2){float d=length(vec2(q.x,q.y*7.));a=exp(-d*d*16.);core=exp(-d*d*60.);}
 else if(k==3){a=exp(-pow((r-.4)/.045,2.));core=a*.4;}
 else if(k==4){a=max(exp(-abs(q.x)*26.),exp(-abs(q.y)*26.))*(1.-smoothstep(.25,.5,r))+exp(-pow((r-.2)/.03,2.))*.7;core=exp(-r*r*90.);}
 else if(k==5){float d=length(vec2(q.x*1.2,q.y*2.6));a=1.-smoothstep(.28,.42,d);core=(1.-smoothstep(.0,.3,d))*.35;}
 else if(k==6){float d=max(abs(q.x),abs(q.y));a=1.-smoothstep(.28,.4,d);core=(1.-smoothstep(.0,.22,d))*.5;}
 else {a=exp(-pow((r-.34)/.06,2.))+exp(-length(q-vec2(-.12,-.12))*40.)*1.2;core=0.;}
 if(a<.01)discard;
 gl_FragColor=vec4(mix(tone,vec3(1.),clamp(core,0.,1.)*.8),a*look.x);
 #include <colorspace_fragment>
}`;
const ribbonVertex = `
attribute vec4 rgba;
attribute float side;
varying vec4 tone;
varying float edge;
void main(){
 tone=rgba;
 edge=side;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`;
const ribbonFragment = `
varying vec4 tone;
varying float edge;
void main(){
 float e=1.-abs(edge);
 float core=pow(e,7.);
 gl_FragColor=vec4(mix(tone.rgb,vec3(1.),core*.85),tone.a*(e*e*.85+core));
 #include <colorspace_fragment>
}`;
const surfaceVertex = `
varying vec2 st;
varying float rim;
void main(){
 st=uv;
 vec3 n=normalize(normalMatrix*normal);
 rim=1.-abs(n.z);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`;
const columnFragment = `
varying vec2 st;
varying float rim;
uniform vec3 color;
uniform float fade,time,seed,core;
void main(){
 float y=st.y;
 float body=pow(1.-y,1.4)*smoothstep(0.,.05,y);
 float flow=.5+.5*sin(st.x*56.5+seed*7.+y*16.-time*11.)*sin(st.x*25.1-seed*3.+y*7.-time*5.);
 float a=fade*body*(core>.5?.5:(.1+1.05*rim*rim))*(.45+.8*flow);
 gl_FragColor=vec4(mix(color,vec3(1.),core>.5?.3:.18*rim),a);
 #include <colorspace_fragment>
}`;
const ringVertex = `
varying vec2 st;
void main(){
 st=uv*2.-1.;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`;
const ringFragment = `
varying vec2 st;
uniform vec3 color;
uniform float fade,width,seed;
void main(){
 float r=length(st),a=atan(st.y,st.x);
 float band=exp(-pow((r-.92)/width,2.));
 float crack=.65+.35*sin(a*13.+seed*9.)*sin(a*5.-seed*4.);
 float fill=.12*smoothstep(.2,.92,r)*(1.-smoothstep(.92,1.,r));
 float v=(band*crack+fill)*(1.-smoothstep(.97,1.,r));
 gl_FragColor=vec4(mix(color,vec3(1.),band*.45),v*fade);
 #include <colorspace_fragment>
}`;
const domeFragment = `
varying vec2 st;
varying float rim;
uniform vec3 color;
uniform float fade,time;
void main(){
 vec2 h=vec2(st.x*24.,st.y*9.);
 h.x+=mod(floor(h.y),2.)*.5;
 vec2 f=abs(fract(h)-.5);
 float hex=1.-smoothstep(.0,.06,min(.5-f.x,.5-f.y));
 float sweep=exp(-abs(fract(st.y*1.5-time*.9)-.5)*14.);
 float v=pow(rim,2.4)*1.25+.06+hex*.22*(.4+rim)+sweep*.35;
 gl_FragColor=vec4(mix(color,vec3(1.),pow(rim,4.)*.6),v*fade*(1.-smoothstep(.92,1.,1.-st.y)));
 #include <colorspace_fragment>
}`;
export function makeVFX(scene, effects) {
  // ---- particles -------------------------------------------------------
  const N = MAX_PARTICLES;
  const pos = new Float32Array(N * 3),
    col = new Float32Array(N * 3),
    info = new Float32Array(N * 4),
    vel = new Float32Array(N * 3),
    c0 = new Float32Array(N * 3),
    c1 = new Float32Array(N * 3),
    age = new Float32Array(N),
    life = new Float32Array(N),
    size0 = new Float32Array(N),
    size1 = new Float32Array(N),
    drag = new Float32Array(N),
    grav = new Float32Array(N),
    mode = new Uint8Array(N),
    shape = new Uint8Array(N),
    rot = new Float32Array(N),
    spin = new Float32Array(N),
    flick = new Float32Array(N),
    glint = new Float32Array(N),
    seed = new Float32Array(N),
    cx = new Float32Array(N),
    cz = new Float32Array(N),
    ang = new Float32Array(N),
    angV = new Float32Array(N),
    radius = new Float32Array(N),
    radV = new Float32Array(N),
    alive = new Uint8Array(N);
  let cursor = 0,
    live = 0,
    cap = N;
  const pgeo = new T.BufferGeometry();
  const pAttr = new T.BufferAttribute(pos, 3).setUsage(T.DynamicDrawUsage),
    cAttr = new T.BufferAttribute(col, 3).setUsage(T.DynamicDrawUsage),
    iAttr = new T.BufferAttribute(info, 4).setUsage(T.DynamicDrawUsage);
  pgeo.setAttribute("position", pAttr);
  pgeo.setAttribute("color", cAttr);
  pgeo.setAttribute("info", iAttr);
  const pmat = new T.ShaderMaterial({
    uniforms: { scale: { value: 40 } },
    vertexShader: pointVertex,
    fragmentShader: pointFragment,
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
  });
  const points = new T.Points(pgeo, pmat);
  points.frustumCulled = false;
  points.renderOrder = 3;
  scene.add(points);
  // Allocate the next slot, overwriting the oldest particle when full.
  function emit(x, y, z, vx, vy, vz, l, s0, s1, a, b, sh) {
    let i = cursor % cap;
    for (let k = 0; k < cap && alive[i]; k++) i = (i + 1) % cap;
    cursor = (i + 1) % cap;
    if (!alive[i]) live++;
    alive[i] = 1;
    pos[i * 3] = x;
    pos[i * 3 + 1] = y;
    pos[i * 3 + 2] = z;
    vel[i * 3] = vx;
    vel[i * 3 + 1] = vy;
    vel[i * 3 + 2] = vz;
    c0[i * 3] = a.r;
    c0[i * 3 + 1] = a.g;
    c0[i * 3 + 2] = a.b;
    c1[i * 3] = b.r;
    c1[i * 3 + 1] = b.g;
    c1[i * 3 + 2] = b.b;
    age[i] = 0;
    life[i] = l;
    size0[i] = s0;
    size1[i] = s1;
    drag[i] = 0;
    grav[i] = 0;
    mode[i] = 0;
    shape[i] = sh;
    rot[i] = random() * tau;
    spin[i] = 0;
    flick[i] = 0;
    glint[i] = 0;
    seed[i] = random();
    return i;
  }
  // Orbiting / spiralling particles keep polar coordinates around a centre.
  function polar(i, x, z, a, r, av, rv) {
    mode[i] = 1;
    cx[i] = x;
    cz[i] = z;
    ang[i] = a;
    radius[i] = r;
    angV[i] = av;
    radV[i] = rv;
  }
  function stepParticles(dt) {
    if (!live) return;
    for (let i = 0; i < cap; i++) {
      if (!alive[i]) continue;
      const l = (age[i] += dt);
      if (l >= life[i]) {
        alive[i] = 0;
        live--;
        info[i * 4] = 0;
        info[i * 4 + 1] = 0;
        continue;
      }
      const j = i * 3,
        px = pos[j],
        py = pos[j + 1],
        pz = pos[j + 2];
      vel[j + 1] += grav[i] * dt;
      const d = exp(-drag[i] * dt);
      vel[j] *= d;
      vel[j + 1] *= d;
      vel[j + 2] *= d;
      if (mode[i]) {
        ang[i] += angV[i] * dt;
        // radV > 0 grows linearly, < 0 collapses exponentially.
        radius[i] =
          radV[i] >= 0 ? radius[i] + radV[i] * dt : radius[i] * exp(radV[i] * dt);
        pos[j] = cx[i] + sin(ang[i]) * radius[i];
        pos[j + 2] = cz[i] + cos(ang[i]) * radius[i];
        pos[j + 1] = py + vel[j + 1] * dt;
      } else {
        pos[j] = px + vel[j] * dt;
        pos[j + 1] = py + vel[j + 1] * dt;
        pos[j + 2] = pz + vel[j + 2] * dt;
      }
      if (pos[j + 1] < 0.04 && vel[j + 1] < 0) {
        // Bounce once and skid: debris and shards settle on the flagstones.
        pos[j + 1] = 0.04;
        vel[j + 1] *= -0.28;
        vel[j] *= 0.5;
        vel[j + 2] *= 0.5;
      }
      const p = l / life[i];
      let r = rot[i] + spin[i] * dt;
      if (shape[i] === 2) {
        const sx = pos[j] - px,
          sy = (pos[j + 1] - py) * UP_Y - (pos[j + 2] - pz) * UP_Z;
        if (sx * sx + sy * sy > 1e-8) r = Math.atan2(-sy, sx);
      }
      rot[i] = r;
      let alpha = min(1, l / (0.06 * life[i] + 0.001)) * (1 - p);
      if (flick[i])
        alpha *= 1 - flick[i] * 0.5 * (1 + sin(seed[i] * 91 + l * 38));
      let g = 0;
      if (glint[i]) g = glint[i] * Math.pow(max(0, sin(l * 9 + seed[i] * 30)), 14);
      col[j] = c0[j] + (c1[j] - c0[j]) * p + g;
      col[j + 1] = c0[j + 1] + (c1[j + 1] - c0[j + 1]) * p + g;
      col[j + 2] = c0[j + 2] + (c1[j + 2] - c0[j + 2]) * p + g;
      const k = i * 4;
      info[k] = size0[i] + (size1[i] - size0[i]) * p;
      info[k + 1] = alpha;
      info[k + 2] = shape[i];
      info[k + 3] = r;
    }
    pAttr.needsUpdate = cAttr.needsUpdate = iAttr.needsUpdate = true;
  }
  // ---- ribbons ---------------------------------------------------------
  const RV = MAX_SEGMENTS * 6;
  const rpos = new Float32Array(RV * 3),
    rcol = new Float32Array(RV * 4),
    rside = new Float32Array(RV);
  const rgeo = new T.BufferGeometry();
  const rpA = new T.BufferAttribute(rpos, 3).setUsage(T.DynamicDrawUsage),
    rcA = new T.BufferAttribute(rcol, 4).setUsage(T.DynamicDrawUsage),
    rsA = new T.BufferAttribute(rside, 1).setUsage(T.DynamicDrawUsage);
  rgeo.setAttribute("position", rpA);
  rgeo.setAttribute("rgba", rcA);
  rgeo.setAttribute("side", rsA);
  rgeo.setDrawRange(0, 0);
  const ribbons = new T.Mesh(
    rgeo,
    new T.ShaderMaterial({
      vertexShader: ribbonVertex,
      fragmentShader: ribbonFragment,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      side: T.DoubleSide,
    }),
  );
  ribbons.frustumCulled = false;
  ribbons.renderOrder = 3;
  scene.add(ribbons);
  let rv = 0;
  function upload(attribute, size) {
    attribute.clearUpdateRanges();
    attribute.addUpdateRange(0, rv * size);
    attribute.needsUpdate = true;
  }
  const line = new Float32Array(64 * 3),
    offs = new Float32Array(64 * 3);
  // Draw a camera-facing strip through `count` points of `line`, tapering
  // width w0 → w1 and alpha a0 → a1 from first to last point.
  function strip(count, w0, w1, color, a0, a1) {
    if (count < 2 || rv + (count - 1) * 6 > RV) return;
    for (let k = 0; k < count; k++) {
      const a = max(0, k - 1),
        b = min(count - 1, k + 1);
      let dx = line[b * 3] - line[a * 3],
        dy = line[b * 3 + 1] - line[a * 3 + 1],
        dz = line[b * 3 + 2] - line[a * 3 + 2];
      // side = dir × view
      let sx = dy * VIEW.z - dz * VIEW.y,
        sy = dz * VIEW.x - dx * VIEW.z,
        sz = dx * VIEW.y - dy * VIEW.x;
      const len = Math.hypot(sx, sy, sz) || 1;
      const w = (w0 + (w1 - w0) * (k / (count - 1))) * 0.5;
      offs[k * 3] = (sx / len) * w;
      offs[k * 3 + 1] = (sy / len) * w;
      offs[k * 3 + 2] = (sz / len) * w;
    }
    for (let k = 0; k < count - 1; k++) {
      const u0 = k / (count - 1),
        u1 = (k + 1) / (count - 1);
      const al0 = a0 + (a1 - a0) * u0,
        al1 = a0 + (a1 - a0) * u1;
      // two triangles: (k,-) (k,+) (k+1,+) / (k,-) (k+1,+) (k+1,-)
      vert(k, -1, color, al0);
      vert(k, 1, color, al0);
      vert(k + 1, 1, color, al1);
      vert(k, -1, color, al0);
      vert(k + 1, 1, color, al1);
      vert(k + 1, -1, color, al1);
    }
  }
  function vert(k, s, c, a) {
    const o = rv * 3;
    rpos[o] = line[k * 3] + offs[k * 3] * s;
    rpos[o + 1] = line[k * 3 + 1] + offs[k * 3 + 1] * s;
    rpos[o + 2] = line[k * 3 + 2] + offs[k * 3 + 2] * s;
    const q = rv * 4;
    rcol[q] = c.r;
    rcol[q + 1] = c.g;
    rcol[q + 2] = c.b;
    rcol[q + 3] = a;
    rside[rv] = s;
    rv++;
  }
  // ---- immediate-mode mesh pools ----------------------------------------
  function pool(make, limit = Infinity) {
    const items = [];
    let n = 0;
    return {
      take() {
        if (n >= limit) return null;
        let o = items[n];
        if (!o) items.push((o = make()));
        n++;
        o.visible = true;
        o.rotation.set(0, 0, 0);
        return o;
      },
      finish() {
        for (let i = n; i < items.length; i++) items[i].visible = false;
        n = 0;
      },
      items,
    };
  }
  const flat = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
    tube = new T.CylinderGeometry(1, 1, 1, 40, 1, true).translate(0, 0.5, 0),
    dome = new T.SphereGeometry(1, 40, 16, 0, tau, 0, Math.PI / 2);
  // A sigil disc reuses the elemental seal shader with its own fade.
  const sealSource = effects.material(0, "#ffffff", true, "frost", 0);
  const sealFragment =
    "uniform float fade;\n" +
    sealSource.fragmentShader.replace(/\}\s*$/, " gl_FragColor.a*=fade;\n}");
  const sigils = pool(() => {
    const m = new T.Mesh(
      flat,
      new T.ShaderMaterial({
        uniforms: {
          clock: effects.clock,
          mark: { value: 0 },
          motif: { value: 0 },
          ink: { value: new T.Color() },
          fade: { value: 0 },
        },
        vertexShader: sealSource.vertexShader,
        fragmentShader: sealFragment,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        side: T.DoubleSide,
        forceSinglePass: true,
      }),
    );
    m.renderOrder = 2;
    scene.add(m);
    return m;
  });
  const surface = (geometry, fragment, extra = {}) =>
    pool(() => {
      const m = new T.Mesh(
        geometry,
        new T.ShaderMaterial({
          uniforms: {
            color: { value: new T.Color() },
            fade: { value: 0 },
            time: { value: 0 },
            seed: { value: 0 },
            core: { value: 0 },
            width: { value: 0.05 },
          },
          vertexShader: geometry === flat ? ringVertex : surfaceVertex,
          fragmentShader: fragment,
          transparent: true,
          depthWrite: false,
          blending: T.AdditiveBlending,
          side: T.DoubleSide,
          ...extra,
        }),
      );
      m.renderOrder = 3;
      m.frustumCulled = false;
      scene.add(m);
      return m;
    });
  const holes = pool(() => {
    const m = new T.Mesh(
      new T.SphereGeometry(1, 24, 16),
      new T.MeshBasicMaterial({
        color: 0x020006,
        transparent: true,
        opacity: 0.8,
        depthWrite: false,
      }),
    );
    m.renderOrder = 2;
    scene.add(m);
    return m;
  });
  const columns = surface(tube, columnFragment),
    rings = surface(flat, ringFragment),
    domes = surface(dome, domeFragment);
  // Lights must keep their visibility to keep lit shader programs stable; the
  // unused ones sit at zero intensity.
  const lightSlots = [0, 1].map(() => {
    const l = new T.PointLight(0xffffff, 0, 13, 2);
    scene.add(l);
    return l;
  });
  let lightN = 0;
  let spectres = [];
  const spectrePool = {
    n: 0,
    take() {
      const s = spectres[this.n];
      if (!s) return null;
      this.n++;
      s.root.visible = true;
      return s;
    },
    finish() {
      for (let i = this.n; i < spectres.length; i++)
        spectres[i].root.visible = false;
      this.n = 0;
    },
  };
  function flash(color, x, y, z, intensity) {
    if (quality < 1 || intensity < 0.5) return;
    const l = lightSlots[lightN++];
    if (!l) return;
    l.color.copy(color);
    l.intensity = intensity;
    l.position.set(x, y, z);
  }
  const spells = makeSpells(scene, { line, strip, light: flash });
  // ---- casts -----------------------------------------------------------
  const seen = new WeakSet(),
    trails = new WeakMap(),
    casts = [],
    spare = [],
    falls = [],
    recent = new Map();
  const tmpA = new T.Color(),
    tmpB = new T.Color(),
    tmpC = new T.Color(),
    white = new T.Color(1, 1, 1);
  let clock = 0,
    quality = 1,
    primed = false;
  function tone(e, out) {
    return out.set(
      e.tint ||
        ["#65eaff", "#ff923e", "#be97ff"][e.type | 0] ||
        "#ffffff",
    );
  }
  function presetOf(e) {
    return presets[e.element] || presets[schoolElement[e.type | 0] || "arcane"];
  }
  function ownerIndex(o) {
    return o && typeof o === "object" ? o.i : o;
  }
  function acquire() {
    return (
      spare.pop() || {
        color: new T.Color(),
        hot: new T.Color(),
        deep: new T.Color(),
      }
    );
  }
  function startCast(e, match) {
    const r = acquire();
    r.x = e.x;
    r.z = e.z;
    r.age = 0;
    r.tier = max(1, min(5, e.tier | 0 || 1));
    r.shape = e.shape || "";
    r.element = presets[e.element] ? e.element : schoolElement[e.type | 0];
    r.preset = presetOf(e);
    r.motif = motifs.indexOf(r.element);
    if (r.motif < 0) r.motif = e.type | 0;
    r.mark = e.engraving | 0;
    tone(e, r.color);
    // Lift dark swatches so additive layers still read on slate.
    r.color.multiplyScalar(
      max(1, 0.7 / max(0.01, r.color.r, r.color.g, r.color.b)),
    );
    r.hot.copy(r.color).lerp(r.preset.hotC, 0.6);
    r.deep.copy(r.color).lerp(r.preset.deepC, 0.55);
    r.radius = 1.25 + 0.42 * r.tier + 0.2 * min(4, e.size || 1);
    r.seed = random() * 100;
    r.emitted = 0;
    r.owner = ownerIndex(e.owner);
    const mage = match.mages?.[r.owner];
    r.yaw = mage ? mage.yaw : 0;
    r.life = 1.25 + 0.12 * r.tier;
    const echo =
      mage?.echo || (r.owner === match.me?.i ? match.echo : null) || null;
    r.ex = echo ? echo.x : r.x + sin(r.yaw) * 1.8;
    r.ez = echo ? echo.z : r.z + cos(r.yaw) * 1.8;
    casts.push(r);
    if (r.shape === "rain" || r.shape === "fault")
      recent.set(r.owner, {
        until: clock + 4,
        preset: r.preset,
        shape: r.shape,
        color: r.color.clone(),
        tier: r.tier,
      });
    const count = (24 + 26 * r.tier) * quality * (r.preset.n || 1);
    for (let k = 0; k < count; k++) spawn(r, true);
    if (r.shape === "summon" || r.shape === "gate")
      for (let k = 0; k < 18 * quality; k++) spawnAt(r, r.ex, r.ez, 0.8, true);
  }
  // Spawn one particle of the record's elemental behaviour.
  function spawn(r, burst) {
    spawnAt(r, r.x, r.z, r.radius, burst);
  }
  function spawnAt(r, x, z, R, burst) {
    const P = r.preset,
      a = random() * tau,
      sa = sin(a),
      ca = cos(a);
    let i;
    switch (P.b) {
      case "ember": {
        const d = sqrt(random()) * R * 0.75;
        const tongue = random() < 0.22;
        i = emit(
          x + sa * d,
          0.1 + random() * 0.4,
          z + ca * d,
          sa * random() * (burst ? 2.2 : 0.8),
          tongue ? 5 + random() * 3 : 2 + random() * (burst ? 5.5 : 3),
          ca * random() * (burst ? 2.2 : 0.8),
          tongue ? 0.32 + random() * 0.2 : 0.7 + random() * 0.8,
          tongue ? 0.95 : 0.3,
          tongue ? 0.12 : 0.04,
          tongue ? r.hot : P.hotC,
          r.deep,
          0,
        );
        grav[i] = 1.6;
        drag[i] = 1.1;
        flick[i] = tongue ? 0.2 : 0.6;
        break;
      }
      case "shard": {
        const big = P.big ? 1.4 : 1;
        if (burst) {
          const sp = 3 + random() * 5;
          i = emit(
            x + sa * 0.4,
            0.6 + random() * 0.8,
            z + ca * 0.4,
            sa * sp,
            4 + random() * 6,
            ca * sp,
            0.9 + random() * 0.5,
            0.34 * big,
            0.22 * big,
            white,
            r.color,
            1,
          );
          grav[i] = -15;
          drag[i] = 0.5;
        } else {
          const d = sqrt(random()) * R;
          i = emit(
            x + sa * d,
            3 + random() * 2.5,
            z + ca * d,
            0,
            -3 - random() * 2,
            0,
            0.9,
            0.26 * big,
            0.18 * big,
            white,
            r.color,
            1,
          );
          grav[i] = -6;
        }
        spin[i] = (random() - 0.5) * 16;
        glint[i] = 1.4;
        break;
      }
      case "drop": {
        if (random() < 0.25) {
          // splash ring on the ground
          const d = sqrt(random()) * R;
          i = emit(x + sa * d, 0.12, z + ca * d, 0, 0, 0, 0.5, 0.15, 1.2, r.hot, r.deep, 3);
        } else {
          const sp = 2 + random() * 4;
          i = emit(
            x + sa * 0.3,
            0.5 + random() * 0.6,
            z + ca * 0.3,
            sa * sp,
            4 + random() * 5,
            ca * sp,
            0.8 + random() * 0.4,
            P.dark ? 0.2 : 0.22,
            0.12,
            P.dark ? r.color : r.hot,
            r.deep,
            P.dark ? 0 : 7,
          );
          grav[i] = -18;
        }
        break;
      }
      case "spark": {
        const sp = 7 + random() * 9;
        const up = (random() - 0.2) * 7;
        let vx = sa * sp,
          vz = ca * sp;
        if (P.square) {
          // circuit sparks travel along the arena axes
          if (random() < 0.5) vx = (vx > 0 ? 1 : -1) * sp, (vz = 0);
          else vz = (vz > 0 ? 1 : -1) * sp, (vx = 0);
        }
        i = emit(
          x,
          0.9 + random() * 0.8,
          z,
          vx,
          up,
          vz,
          0.22 + random() * 0.3,
          P.square ? 0.16 : 0.62,
          P.square ? 0.08 : 0.14,
          white,
          r.color,
          P.square ? 6 : 2,
        );
        drag[i] = 4.5;
        grav[i] = -6;
        flick[i] = 0.5;
        break;
      }
      case "ray": {
        if (random() < 0.55) {
          const sp = 8 + random() * 8;
          const tilt = random();
          i = emit(
            x,
            1,
            z,
            sa * sp * (1 - tilt * 0.7),
            sp * tilt * 1.2,
            ca * sp * (1 - tilt * 0.7),
            0.3 + random() * 0.25,
            0.95,
            0.2,
            white,
            r.color,
            2,
          );
          drag[i] = 3.5;
        } else {
          i = emit(x, 0.3, z, 0, 1.5 + random() * 2, 0, 1 + random() * 0.6, 0.22, 0.08, P.hotC, r.color, 4);
          polar(i, x, z, a, R * (0.4 + random() * 0.6), 2.5, 0.3);
          glint[i] = 1;
        }
        break;
      }
      case "spiral": {
        const y = 0.2 + random() * 2.6;
        i = emit(
          x,
          y,
          z,
          0,
          (1.1 - y) * 1.3,
          0,
          0.85 + random() * 0.45,
          P.wisp ? 0.75 : P.star ? 0.32 : 0.24,
          P.wisp ? 0.25 : 0.04,
          P.star ? white : P.wisp ? r.color : r.hot,
          r.deep,
          P.star ? 4 : 0,
        );
        polar(i, x, z, a, R * (1.1 + random() * 0.9), 3 + random() * 3, -2.6);
        if (P.star) glint[i] = 1.5;
        if (P.wisp) flick[i] = 0.3;
        break;
      }
      case "petal": {
        const d = sqrt(random()) * R * 0.6,
          sp = 1 + random() * 2.5;
        i = emit(
          x + sa * d,
          0.25 + random() * 0.5,
          z + ca * d,
          sa * sp,
          2 + random() * 3,
          ca * sp,
          1.3 + random() * 0.8,
          0.34,
          0.26,
          random() < 0.35 ? P.hotC : r.hot,
          r.color,
          5,
        );
        grav[i] = -2.4;
        drag[i] = 1.5;
        spin[i] = (random() - 0.5) * 9;
        break;
      }
      case "bubble": {
        const d = sqrt(random()) * R;
        i = emit(
          x + sa * d,
          0.1 + random() * 0.3,
          z + ca * d,
          (random() - 0.5) * 0.6,
          1 + random() * 2,
          (random() - 0.5) * 0.6,
          0.8 + random() * 0.7,
          0.14,
          0.42,
          r.hot,
          r.color,
          7,
        );
        grav[i] = 0.8;
        drag[i] = 0.6;
        break;
      }
      case "debris": {
        if (P.rings && random() < 0.3) {
          i = emit(x, 0.9 + random() * 0.6, z, 0, 0, 0, 0.45, 0.4, 3.2 + random() * 1.5, white, r.color, 3);
          break;
        }
        const sp = 4 + random() * 6;
        i = emit(
          x + sa * 0.5,
          0.2,
          z + ca * 0.5,
          sa * sp,
          3 + random() * 4,
          ca * sp,
          0.8 + random() * 0.4,
          0.22 + random() * 0.16,
          0.18,
          P.rings ? white : tmpC.copy(r.hot).lerp(P.deepC, 0.35),
          r.deep,
          P.rings ? 2 : 6,
        );
        grav[i] = -22;
        drag[i] = 0.4;
        spin[i] = (random() - 0.5) * 14;
        break;
      }
      case "lift": {
        const d = sqrt(random()) * R;
        if (random() < 0.5) {
          i = emit(x + sa * d, 0.1, z + ca * d, 0, 2 + random() * 2.5, 0, 1.1 + random() * 0.4, 0.3, 0.2, r.hot, r.deep, 6);
          drag[i] = 2.2;
          spin[i] = (random() - 0.5) * 4;
        } else {
          i = emit(x, 0.3 + random() * 2, z, 0, 0.4, 0, 0.9 + random() * 0.4, 0.2, 0.05, white, r.color, 0);
          polar(i, x, z, a, R * (1 + random()), 1.4, -1.8);
        }
        break;
      }
      case "gust": {
        i = emit(x, 0.2 + random() * 1.5, z, 0, 0.6 + random(), 0, 0.6 + random() * 0.35, 0.8, 0.25, white, r.color, 2);
        polar(i, x, z, a, 0.4 + random() * 0.6, 5 + random() * 3, 3.2 + random() * 2);
        break;
      }
      case "dash": {
        const fx = sin(r.yaw),
          fz = cos(r.yaw),
          side = (random() - 0.5) * R * 1.2,
          sp = 10 + random() * 8;
        i = emit(
          x - fz * side,
          0.3 + random() * 1.8,
          z + fx * side,
          fx * sp,
          0,
          fz * sp,
          0.26 + random() * 0.18,
          0.9,
          0.2,
          white,
          r.color,
          2,
        );
        drag[i] = 2.5;
        break;
      }
      case "pulse": {
        if (random() < 0.3)
          i = emit(x, 1 + random() * 0.6, z, 0, 0, 0, 0.55, 0.3, (2.5 + 0.7 * r.tier) * 2, r.hot, r.color, 3);
        else {
          const sp = 3 + random() * 4;
          i = emit(x, 1.2, z, sa * sp, (random() - 0.3) * 3, ca * sp, 0.6, 0.2, 0.08, white, r.color, 0);
          drag[i] = 2;
        }
        break;
      }
      default: {
        // orbit: time, arcane, holy, illusion
        const dir = P.reverse ? -1 : 1;
        i = emit(
          x,
          0.3 + random() * 2,
          z,
          0,
          P.rise ? 1.6 + random() : 0.5,
          0,
          1 + random() * 0.6,
          P.reverse ? 0.36 : 0.3,
          0.12,
          P.hotC,
          r.color,
          P.reverse ? 3 : 4,
        );
        polar(i, x, z, a, R * (0.45 + random() * 0.6), dir * (2 + random() * 2), 0.25);
        spin[i] = dir * 3;
        glint[i] = 0.8;
        if (P.flicker) flick[i] = 0.9;
      }
    }
    return i;
  }
  // A few particles behind each elemental projectile.
  function trailParticle(P, color, hot, deep, x, y, z, ax, az) {
    const j = (random() - 0.5) * 0.3;
    let i;
    switch (P.b) {
      case "ember":
        i = emit(x + j, y, z - j, -ax * 1.5, 1.5 + random() * 1.5, -az * 1.5, 0.5, 0.26, 0.04, P.hotC, deep, 0);
        flick[i] = 0.5;
        break;
      case "shard":
      case "drop":
        i = emit(x + j, y, z + j, -ax + j * 3, 0.5, -az - j * 3, 0.55, 0.2, 0.12, white, color, P.b === "shard" ? 1 : 7);
        grav[i] = -9;
        spin[i] = 8;
        glint[i] = 1;
        break;
      case "spark":
      case "ray":
        i = emit(x, y, z, (random() - 0.5) * 9, (random() - 0.5) * 6, (random() - 0.5) * 9, 0.14, P.square ? 0.14 : 0.42, 0.1, white, color, P.square ? 6 : 2);
        drag[i] = 5;
        break;
      case "spiral":
        i = emit(x, y, z, 0, 0, 0, 0.45, 0.24, 0.03, hot, deep, P.star ? 4 : 0);
        polar(i, x, z, random() * tau, 0.6, 6, -4);
        break;
      case "petal":
      case "bubble":
        i = emit(x + j, y, z + j, j * 4, 0.6, -j * 4, 0.9, 0.24, 0.18, hot, color, P.b === "petal" ? 5 : 7);
        grav[i] = P.b === "petal" ? -1.2 : 0.6;
        spin[i] = 5;
        break;
      case "debris":
      case "lift":
        i = emit(x + j, y, z - j, -ax * 2 + j * 4, 1 + random() * 2, -az * 2 - j * 4, 0.6, 0.2, 0.16, hot, deep, 6);
        grav[i] = P.b === "lift" ? 1.5 : -16;
        spin[i] = 9;
        break;
      case "gust":
      case "dash":
      case "pulse":
        i = emit(x + j, y + j, z, -ax * 6, 0, -az * 6, 0.25, 0.6, 0.15, white, color, P.b === "pulse" ? 3 : 2);
        if (P.b === "pulse") size1[i] = 0.9;
        break;
      default:
        i = emit(x, y, z, 0, 0.3, 0, 0.6, 0.22, 0.08, P.hotC, color, P.reverse ? 3 : 4);
        polar(i, x, z, random() * tau, 0.35, (P.reverse ? -1 : 1) * 7, 0.5);
        if (P.flicker) flick[i] = 0.8;
    }
  }
  let arcSeed = 1;
  const arcRandom = () => (arcSeed = (arcSeed * 16807) % 2147483647) / 2147483647;
  function arcs(r) {
    const style = r.preset.arcs,
      n = 2 + r.tier;
    arcSeed = 1 + ((r.seed * 1000 + floorDiv(r.age, 0.055) * 7919) | 0) % 2147483646;
    const fade = 1 - r.age / 0.6;
    for (let k = 0; k < n; k++) {
      const a = arcRandom() * tau,
        len = r.radius * (0.7 + arcRandom() * 0.9);
      const tx = r.x + sin(a) * len,
        tz = r.z + cos(a) * len;
      let count = 0;
      if (style === 2) {
        // circuit traces: alternate axis-aligned steps towards the target
        let x = r.x,
          z = r.z;
        line[0] = x;
        line[1] = 0.12;
        line[2] = z;
        count = 1;
        for (let s = 0; s < 6; s++) {
          if (s % 2 === 0) x += (tx - x) * (0.4 + arcRandom() * 0.5);
          else z += (tz - z) * (0.4 + arcRandom() * 0.5);
          line[count * 3] = x;
          line[count * 3 + 1] = 0.12;
          line[count * 3 + 2] = z;
          count++;
        }
        strip(count, 0.24, 0.1, r.color, fade, fade * 0.5);
        strip(count, 0.08, 0.04, white, fade, fade * 0.5);
      } else if (style === 3) {
        // light: straight rays climbing out of the sigil
        line[0] = r.x;
        line[1] = 0.2;
        line[2] = r.z;
        line[3] = tx;
        line[4] = 3 + arcRandom() * 4;
        line[5] = tz;
        strip(2, 0.3, 0.02, r.hot, fade * 0.8, 0);
      } else {
        const segs = 8;
        for (let s = 0; s <= segs; s++) {
          const u = s / segs,
            jit = s && s < segs ? (arcRandom() - 0.5) * 0.7 : 0;
          line[s * 3] = r.x + (tx - r.x) * u + jit * cos(a);
          line[s * 3 + 1] = 1.4 * (1 - u) + 0.1 + (arcRandom() - 0.5) * 0.3 * (s && s < segs ? 1 : 0);
          line[s * 3 + 2] = r.z + (tz - r.z) * u - jit * sin(a);
        }
        strip(segs + 1, 0.13, 0.05, white, fade, fade * 0.6);
        strip(segs + 1, 0.42, 0.2, r.color, fade * 0.35, fade * 0.2);
      }
    }
  }
  function floorDiv(a, b) {
    return Math.floor(a / b);
  }
  const ease = (x) => {
    const c = 1.9;
    x = min(1, max(0, x));
    return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2;
  };
  function drawCast(r, dt) {
    const age = r.age,
      p = age / r.life,
      tier = r.tier;
    const out = p > 0.45 ? max(0, 1 - (p - 0.45) / 0.55) : 1;
    // Ground sigil: spins up, blooms, fades.
    const sigilCount = tier >= 4 ? 2 : 1;
    for (let k = 0; k < sigilCount; k++) {
      const s = sigils.take();
      const u = s.material.uniforms;
      u.motif.value = r.motif;
      u.mark.value = r.mark;
      u.ink.value.copy(r.color).lerp(white, 0.065);
      const pop = 1 + 0.9 * exp(-age * 7);
      u.fade.value = min(1, age * 12) * out * pop * (k ? 0.8 : 1);
      const R = r.radius * (k ? 0.62 : 1) * ease(age / (k ? 0.32 : 0.24));
      s.scale.setScalar(2 * max(0.01, R));
      s.position.set(r.x, 0.09 + k * 0.02, r.z);
      s.rotation.y = (k ? -1 : 1) * (r.seed + 6 * (1 - exp(-age * 3)) + age * 0.6);
    }
    // Light column: outer glow + bright core; height grows with tier.
    const H = 2.6 + 2 * tier,
      rise = min(1, age / 0.14);
    const colFade = min(1, age * 10) * (0.3 + 0.9 * exp(-age * 4)) * out;
    for (let k = 0; k < 2; k++) {
      const c = columns.take(),
        u = c.material.uniforms;
      u.color.value.copy(k ? r.hot : r.color);
      u.core.value = k;
      u.time.value = clock;
      u.seed.value = r.seed + k;
      u.fade.value = colFade * (k ? 0.7 : 0.9);
      const w = (k ? 0.08 + 0.035 * tier : 0.55 + 0.17 * tier) * (1 - 0.6 * p);
      c.scale.set(w, H * rise * (1 + 0.15 * p), w);
      c.position.set(r.x, 0.05, r.z);
    }
    // Ground shockwaves, one per tier, staggered; halos ride up the column.
    const implode = r.preset.b === "spiral" || r.preset.b === "lift";
    for (let k = 0; k < tier; k++) {
      const t0 = k * 0.075,
        q0 = (age - t0) / 0.6;
      if (q0 <= 0 || q0 >= 1) continue;
      // Void, shadow, cosmic and gravity pull their rings inward.
      const q = implode ? 1 - q0 : q0;
      const g = rings.take(),
        u = g.material.uniforms;
      u.color.value.copy(k % 2 ? r.hot : r.color);
      u.fade.value = implode ? sin(Math.PI * q0) * 1.3 : (1 - q) * (1 - q) * 1.7;
      u.width.value = 0.028;
      u.seed.value = r.seed + k;
      g.scale.setScalar(2 * (0.5 + (r.radius * 1.5 + k * 0.6) * (1 - (1 - q) ** 3)));
      g.position.set(r.x, 0.11 + k * 0.004, r.z);
      g.rotation.x = 0;
    }
    // Rising halos belong to the radiant schools; kinetic ones skip them.
    const halos = !kinetic.has(r.preset.b);
    for (let k = 1; halos && k < tier; k++) {
      const t0 = 0.05 + k * 0.09,
        q = (age - t0) / 0.7;
      if (q <= 0 || q >= 1) continue;
      const g = rings.take(),
        u = g.material.uniforms;
      u.color.value.copy(r.hot);
      u.fade.value = sin(Math.PI * q) * 0.95;
      u.width.value = 0.07;
      u.seed.value = r.seed * 3 + k;
      g.scale.setScalar(2 * (0.45 + 0.2 * tier) * (1.3 - 0.6 * q));
      g.position.set(r.x, 0.3 + q * H * 0.85, r.z);
    }
    if (r.preset.arcs && age < 0.6) arcs(r);
    if (implode) {
      // A dark core swallows the light before the motes arrive.
      const h = holes.take();
      const grow = min(1, age * 7),
        end = p > 0.6 ? max(0, 1 - (p - 0.6) / 0.4) : 1;
      const R = (0.35 + 0.12 * tier) * grow * end * (1 + 0.06 * sin(clock * 30));
      h.scale.setScalar(max(0.001, R));
      h.position.set(r.x, 1.25, r.z);
      h.material.opacity = 0.82 * end;
      const g = rings.take(),
        u = g.material.uniforms;
      u.color.value.copy(r.hot);
      u.fade.value = 1.2 * end * grow;
      u.width.value = 0.09;
      u.seed.value = r.seed;
      g.scale.setScalar(max(0.001, R * 2.6));
      g.position.set(r.x, 1.25, r.z);
      g.rotation.x = 1.1;
    }
    // Shape extras.
    const sh = r.shape;
    if (sh === "self" || sh === "stance" || sh === "counter") {
      const d = domes.take(),
        u = d.material.uniforms;
      u.color.value.copy(r.color);
      u.time.value = clock;
      const q = min(1, age / 0.18);
      u.fade.value = (sh === "counter" ? 1.4 : 1.1) * out * (0.55 + 1.2 * exp(-age * 5));
      const R = 2.1 * (0.6 + 0.4 * ease(q)) * (sh === "counter" ? 1.05 + 0.05 * sin(clock * 40) : 1);
      d.scale.set(R, R * 1.25, R);
      d.position.set(r.x, 0, r.z);
    }
    if (sh === "summon" || sh === "gate") {
      const s = spectrePool.take();
      if (s) {
        const q = age / r.life;
        s.root.position.set(r.ex, 0.05 + 0.3 * q, r.ez);
        s.root.rotation.y = r.yaw;
        s.root.scale.setScalar(1 + 0.18 * sin(min(1, q * 3) * Math.PI * 0.5));
        s.material.color.copy(r.color);
        s.material.opacity = (0.85 * exp(-age * 2.2) + 0.2 * sin(clock * 22) ** 2) * out;
      }
      const g = rings.take();
      if (g) {
        const u = g.material.uniforms,
          q = min(1, age / 0.5);
        u.color.value.copy(r.color);
        u.fade.value = (1 - q) * 1.4;
        u.width.value = 0.06;
        u.seed.value = r.seed;
        g.scale.setScalar(2 * (0.6 + 1.6 * q));
        g.position.set(r.ex, 0.12, r.ez);
      }
    }
    // Sustained emission for the first half second.
    if (age < 0.55) {
      r.emitted += dt * (36 + 26 * tier) * quality * (r.preset.n || 1);
      while (r.emitted >= 1) {
        r.emitted--;
        spawn(r, false);
      }
    }
    // Flash light (not in compact mode).
    if (tier >= 3 && quality === 1 && age < 0.5) {
      const l = lightSlots[lightN++];
      if (l) {
        l.color.copy(r.color);
        l.intensity = (14 + 12 * tier) * exp(-age * 7);
        l.position.set(r.x, 2.2, r.z);
      }
    }
  }
  function drawFall(f) {
    const land = 0.2,
      many = f.shape !== "fault";
    // Rain drops a volley of streaks; a fault drives one heavy spike.
    for (let k = 0; k < (many ? 4 : 1); k++) {
      const age = f.age - k * 0.045;
      if (age < 0 || age >= land + 0.07) continue;
      const q = min(1, age / land),
        a = k * 2.4 + f.x,
        d = k ? f.radius * 0.55 : 0;
      const x = f.x + sin(a) * d,
        z = f.z + cos(a) * d,
        head = 9 * (1 - q) + 0.1;
      line[0] = x + 0.9;
      line[1] = head + 5;
      line[2] = z - 0.45;
      line[3] = x;
      line[4] = head;
      line[5] = z;
      const fade = age < land ? 1 : 1 - (age - land) / 0.07,
        w = many ? 0.7 : 1.3;
      strip(2, 0.05, w, f.color, 0, fade);
      strip(2, 0.02, w * 0.35, white, 0, fade);
    }
    if (f.age >= land && !f.splashed) {
      f.splashed = true;
      const n = 22 * quality;
      for (let k = 0; k < n; k++) spawnAt(f.rec, f.x, f.z, f.radius * 0.6, true);
    }
    if (f.age > land) {
      const q = (f.age - land) / 0.45;
      if (q < 1) {
        const g = rings.take(),
          u = g.material.uniforms;
        u.color.value.copy(f.color);
        u.fade.value = (1 - q) * 1.6;
        u.width.value = 0.07;
        u.seed.value = f.x;
        g.scale.setScalar(2 * (0.3 + f.radius * 1.1 * (1 - (1 - q) ** 3)));
        g.position.set(f.x, 0.13, f.z);
      }
    }
  }
  return {
    // The Deck and High budgets. Also runs when the preset changes mid-match.
    preset(compact) {
      spells.preset(compact);
      quality = compact ? 0.35 : 1;
      cap = compact ? 1100 : N;
      for (const l of lightSlots) l.visible = !compact;
    },
    // Rebuild per-match resources (echo spectres from the local mage's body).
    reset(match, body, compact) {
      spells.reset(match, compact);
      this.preset(compact);
      for (const s of spectres) {
        scene.remove(s.root);
        s.root.traverse((o) => o.skeleton?.dispose());
        s.material.dispose();
      }
      spectres = [];
      if (body)
        for (let k = 0; k < 2; k++) {
          const material = new T.MeshBasicMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 0,
            depthWrite: false,
            blending: T.AdditiveBlending,
          });
          // Rim-lit silhouette: bright at grazing angles, hollow in the middle.
          material.onBeforeCompile = (shader) => {
            shader.vertexShader =
              "varying float vRim;\n" +
              shader.vertexShader.replace(
                "#include <project_vertex>",
                "#include <project_vertex>\n vRim=1.-abs(normalize(normalMatrix*normal).z);",
              );
            shader.fragmentShader =
              "varying float vRim;\n" +
              shader.fragmentShader.replace(
                "vec4 diffuseColor = vec4( diffuse, opacity );",
                "vec4 diffuseColor = vec4( diffuse*(.3+1.5*vRim*vRim), opacity*(.18+vRim*vRim) );",
              );
          };
          const inner = clone(body);
          inner.position.set(0, 0, 0);
          inner.rotation.set(0, 0, 0);
          inner.traverse((o) => {
            if (o.isMesh) {
              o.material = material;
              o.castShadow = false;
              o.renderOrder = 3;
            }
          });
          const root = new T.Group();
          root.add(inner);
          root.visible = false;
          scene.add(root);
          spectres.push({ root, material });
        }
      for (const l of lightSlots) {
        l.visible = !compact;
        l.intensity = 0;
      }
      casts.length = falls.length = 0;
      recent.clear();
      for (let i = 0; i < N; i++) {
        alive[i] = 0;
        info[i * 4] = info[i * 4 + 1] = 0;
      }
      live = cursor = 0;
      iAttr.needsUpdate = true;
    },
    // Force every pooled program to exist for warm()'s compile pass.
    prime() {
      primed = true;
      spells.prime();
    },
    // Returns a decaying camera shake amplitude.
    shake(match, compact) {
      let s = 0;
      for (const e of match.fx)
        if (e.kind === "shake") {
          const q = 1 - e.age / (e.life || 0.35);
          if (q > 0) s += (e.amount ?? 0.3) * q * q;
        }
      return min(0.9, s) * (compact ? 0.5 : 1);
    },
    // view: { pillars, halfX, halfZ, calm } lets spells cull and settle.
    update(match, dt, pixelsPerUnit, view) {
      clock += dt;
      pmat.uniforms.scale.value = pixelsPerUnit;
      rv = 0;
      lightN = 0;
      for (const l of lightSlots) l.intensity = 0;
      // New cast signatures.
      for (const e of match.fx) {
        if (e.kind !== "cast" || seen.has(e)) continue;
        seen.add(e);
        if (e.veiled) continue;
        if (match.mages?.[ownerIndex(e.owner)]?.absent) continue;
        startCast(e, match);
      }
      // Falling streaks into freshly opened rain / fault fields.
      for (const f of match.fields) {
        if (seen.has(f)) continue;
        seen.add(f);
        if (f.age > 0.5 || f.veiled) continue;
        const o = ownerIndex(f.owner);
        const hint = recent.get(o);
        const shaped = f.shape === "rain" || f.shape === "fault";
        if (!shaped && !(hint && hint.until > clock)) continue;
        const src = hint && hint.until > clock ? hint : null;
        const P = presets[f.element] || src?.preset || presetOf(f);
        const color = new T.Color();
        if (f.tint || !src) {
          tone(f, color);
          color.multiplyScalar(max(1, 0.7 / max(0.01, color.r, color.g, color.b)));
        } else color.copy(src.color);
        const rec = {
          preset: P,
          color,
          hot: color.clone().lerp(P.hotC, 0.6),
          deep: color.clone().lerp(P.deepC, 0.55),
          tier: src?.tier || 2,
          radius: f.radius || 2,
          yaw: 0,
        };
        falls.push({
          x: f.x,
          z: f.z,
          age: 0,
          radius: f.radius || 2,
          color: rec.color,
          rec,
          shape: f.shape || src?.shape,
          splashed: false,
        });
      }
      // Cast records.
      for (let k = casts.length - 1; k >= 0; k--) {
        const r = casts[k];
        r.age += dt;
        if (r.age >= r.life) {
          casts.splice(k, 1);
          spare.push(r);
          continue;
        }
        drawCast(r, dt);
      }
      for (let k = falls.length - 1; k >= 0; k--) {
        const f = falls[k];
        f.age += dt;
        if (f.age > 0.75) {
          falls.splice(k, 1);
          continue;
        }
        drawFall(f);
      }
      // Elemental projectile trails.
      for (const s of match.shots) {
        if ((!s.element && !s.tint) || s.veiled) continue;
        let h = trails.get(s);
        if (!h) {
          const P = presets[s.element] || presets[schoolElement[s.type | 0]];
          const c = tone(s, new T.Color());
          c.multiplyScalar(max(1, 0.7 / max(0.01, c.r, c.g, c.b)));
          h = {
            pts: new Float32Array(18 * 3),
            n: 0,
            P,
            color: c,
            hot: c.clone().lerp(P.hotC, 0.55),
            deep: c.clone().lerp(P.deepC, 0.5),
            acc: 0,
            frame: 0,
          };
          trails.set(s, h);
        }
        const x = s.x,
          z = s.z,
          y = 1.12;
        const pts = h.pts;
        const lx = pts[0],
          lz = pts[2];
        if (!h.n || (x - lx) ** 2 + (z - lz) ** 2 > 0.04) {
          pts.copyWithin(3, 0, pts.length - 3);
          pts[0] = x;
          pts[1] = y;
          pts[2] = z;
          h.n = min(18, h.n + 1);
        }
        if (h.n > 1) {
          for (let k = 0; k < h.n; k++) {
            line[k * 3] = pts[k * 3];
            line[k * 3 + 1] = pts[k * 3 + 1];
            line[k * 3 + 2] = pts[k * 3 + 2];
          }
          strip(h.n, 0.7, 0.04, h.color, 0.9, 0);
          strip(h.n, 1.6, 0.2, h.deep, 0.28, 0);
        }
        h.acc += dt * 70 * quality;
        while (h.acc >= 1) {
          h.acc--;
          trailParticle(h.P, h.color, h.hot, h.deep, x, y, z, s.ax || 0, s.az || 0);
        }
      }
      spells.update(match, dt, view);
      if (primed) {
        // Make one of each pooled program visible for compileAsync.
        for (const p of [sigils, columns, rings, domes]) {
          const o = p.take();
          o.material.uniforms.fade.value = 0;
          o.scale.setScalar(0.001);
        }
        {
          const o = holes.take();
          o.scale.setScalar(0.001);
          const g = spectrePool.take();
          if (g) g.material.opacity = 0;
        }
        primed = false;
      }
      stepParticles(dt);
      points.visible = live > 0;
      rgeo.setDrawRange(0, rv);
      if (rv) {
        upload(rpA, 3);
        upload(rcA, 4);
        upload(rsA, 1);
      }
      ribbons.visible = rv > 0;
      sigils.finish();
      columns.finish();
      rings.finish();
      domes.finish();
      holes.finish();
      spectrePool.finish();
    },
    stats: spells.stats,
    dissolve: spells.dissolve,
    dispose() {
      spells.dispose();
      scene.remove(points, ribbons);
      pgeo.dispose();
      pmat.dispose();
      rgeo.dispose();
      ribbons.material.dispose();
      for (const p of [sigils, columns, rings, domes, holes])
        for (const m of p.items) {
          scene.remove(m);
          m.material.dispose();
        }
      flat.dispose();
      tube.dispose();
      dome.dispose();
    },
  };
}
