// One draw for the raised part of every inscribed effect. The underlying
// etching still marks the exact hit point and simulation radius.
import * as T from "three";
import { profile } from "./inscription.js";
import entries from "./grimoire.json" with { type: "json" };

import { motionScores, penMotion } from "./rune-motion.js";
const scores = motionScores(entries);
const forms = [
  "line",
  "fan",
  "needle",
  "orbit",
  "ring",
  "rush",
  "drain",
  "weave",
  "convergence",
  "rain",
  "fault",
  "zone",
  "worldshape",
  "scribe",
  "self",
  "stance",
  "counter",
  "gate",
  "summon",
];
const families = [
  ["frost", "earth", "crystal"],
  ["fire", "blood", "poison"],
  ["storm", "tech", "force"],
  ["water", "sound", "motion"],
  ["wind", "nature"],
  ["void", "gravity", "shadow"],
  ["light", "holy", "time"],
  ["illusion", "arcane", "cosmic"],
];
const signatures = [];
function signature(id) {
  if (!signatures[id]) {
    const e = entries[id - 1];
    if (!e) return;
    // Use the full stable content ID, independent of packet order and spawn.
    let h = 2166136261;
    for (const c of e.uid) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    const ink = new T.Color(e.accent);
    ink.multiplyScalar(0.87 / Math.max(0.01, ink.r, ink.g, ink.b));
    signatures[id] = {
      score: scores.get(e.uid),
      ink,
      phase: (h & 65535) / 65536,
      tempo: (h >>> 16) / 65536,
      form: forms.indexOf(profile(e).shape),
      family: families.findIndex((group) => group.includes(e.element)),
    };
  }
  return signatures[id];
}

const vertexShader = `
attribute vec4 anchor, design, motion, score;
attribute vec3 dye;
varying vec4 enamel;
const float PI=3.14159265;
const float TAU=2.*PI;
vec2 angle(float a){return vec2(cos(a),sin(a));}
void main(){
  float u=position.x,edge=position.y,i=position.z;
  float r=anchor.z, age=anchor.w;
  int form=int(design.x), family=int(design.y);
  float phase=design.z*TAU, tempo=design.w;
  float clockTime=motion.w*(1.5+tempo*2.);
  float h=fract(phase+i*.618), signum=mod(i,2.)*2.-1.;
  float t=phase+clockTime;
  float a=phase+i*TAU/6.;
  float env=max(0.,sin(PI*u)),ridge=1.-abs(edge);
  float w=.08*env, y=.06, alpha=motion.z;
  float curl=0., lift=0.;
  if(family==0){ // planar facets
    w*=1.6-abs(2.*u-1.);
    lift=.6*env;
  }else if(family==1){ // tongues of combustion
    curl=.53*sin(6.*u-t+i)*env;
    lift=(.5+.5*h)*u*u;
  }else if(family==2){ // segmented leaders
    curl=.33*env*(fract(sin(floor(u*16.+.5)*13.7+phase+i)*175.35)-.5);
    w*=.72;
  }else if(family==3){
    lift=.23*sin(t-8.*u+i);
    curl=.27*cos(t-8.*u+i);
  }else if(family==4){
    lift=.48*u;
    curl=.8*u*u;
  }else if(family==5){
    curl=-1.1*u*u;
    lift=.45*(1.-u);
  }else if(family==6){
    w*=.65+.8*step(.69,u);
    lift=.42*env;
  }else{
    curl=.45*sin(t+u*PI+i);
    lift=.35*env;
  }
  ${penMotion}
  vec2 p;
  if(r<0.){ // In flight, every strand terminates on the collision axis.
    vec2 forward=motion.xy;
    float lengthAlong=u*(1.6+1.2*h);
    float span=(.21+.39*h)*env;
    a+=curl+t+u*(2.+tempo*3.);
    if(form==1){a=signum*.34+i*PI+curl;span*=1.32;}
    if(form==2){span*=.43;lengthAlong*=1.26;}
    if(form==3){a+=3.*u+clockTime;span*=1.2;}
    if(form==4){a-=t+3.*u;span*=1.21;}
    if(form==5){span*=.48+.5*abs(sin(8.*u));}
    if(form==6){a-=2.*clockTime;span*=u*1.4;}
    if(form==7){a+=signum*(clockTime+4.*u);}
    if(form==8){a+=floor(i*.5)*TAU/3.;span*=1.25;}
    a+=sweep; span*=spanScale; lengthAlong*=reach;
    vec2 section=angle(a)*(span+w*edge)+vec2(0.,lift*env*.33);
    y=1.12+section.y;
    p=vec2(-forward.y,forward.x)*section.x-forward*lengthAlong;
    alpha*=.72*(1.-u*u);
  }else{
    float d=r*(.7+.18*u);
    float open=1.-pow(1.-age,3.);
    if(motion.x>0.){ // brief radial contact, never a second field
      d=(.25+1.06*open)*(.26+.74*u)*(.75+.35*h);
      y=1.04+open*(h-.3)*u*1.8-.85*age*age+.48*lift;
      a+=curl+.35*age;
      w*=1.55;
    }else if(form==9){ // rain falls in staggered volleys
      float drop=fract(h+age*1.75);
      d=r*(.22+.56*h);
      y=.08+(1.-drop)*(2.2+1.1*u)+.71*u;
      alpha*=sin(drop*PI);
    }else if(form==10){ // shear upward
      d=r*(.25+.4*u);
      y+=u*open*(1.3+h);
      w*=2.;
    }else if(form==11){
      d=r*(.77+.16*u);
      a+=.93*u+.35*t;
      y+=(.48+.38*h)*env;
    }else if(form==12){
      d=r*(.84-.27*u*u);
      y+=u*(.87+.87*h);
      a+=.36*signum*u+.12*t;
      w*=1.65;
    }else if(form==13){
      d=r*(.42+.5*u);
      y+=.44*env;
      a+=1.4*u-.46*t;
    }else if(form==14){
      d=.86-.4*u;
      a+=1.8*u+t;
      y+=2.3*u;
    }else if(form==15){
      d=1.17*sqrt(max(0.,1.-u*u));
      a+=.4*t;
      y+=2.42*u;
      w*=1.74;
    }else if(form==16){
      d=r*mix(.24,1.,1.-open)*(.63+.37*u);
      y+=1.6*env;
      a-=.8*t+.61*u;
    }else if(form==17){
      d=r*sqrt(max(0.,1.-u*u));
      y+=2.56*u;
      a+=.5*t;
    }else{
      d=r*(.29+.61*env);
      y+=u*2.4;
      a+=2.*u-t;
    }
    a+=curl+sweep;
    d*=clamp(.46+.31*reach+.23*spanScale,.48,1.08);
    y*=reach;
    y+=.54*lift;
    vec2 axis=angle(a);
    p=axis*(d+w*ridge*.58)+vec2(-axis.y,axis.x)*edge*w;
  }
  float pulse=pow(max(0.,cos(6.28*u-2.*t+i)),6.);
  enamel=vec4(dye*(.52+ridge*.71+.29*edge)+ridge*(.11+.34*pulse),
              alpha*(.28+.56*ridge)*smoothstep(0.,.34,env));
  gl_Position=projectionMatrix*modelViewMatrix*vec4(anchor.x+p.x,max(.04,y),anchor.y+p.y,1.);
}`;

export function castRibbons(scene) {
  const capacity = 64;
  const geometry = new T.InstancedBufferGeometry(),
    vertices = [],
    indices = [];
  for (let blade = 0; blade < 6; blade++) {
    for (let j = 0; j <= 16; j++) {
      const n = vertices.length / 3;
      for (let side = -1; side <= 1; side++) vertices.push(j / 16, side, blade);
      if (j)
        for (let i = n; i < n + 2; i++)
          indices.push(i - 3, i, i + 1, i - 3, i + 1, i - 2);
    }
  }
  geometry.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  function stream(name, size = 4) {
    const a = new T.InstancedBufferAttribute(
      new Float32Array(capacity * size),
      size,
    );
    geometry.setAttribute(name, a.setUsage(T.DynamicDrawUsage));
    return a;
  }
  const anchor = stream("anchor"),
    design = stream("design"),
    score = stream("score"),
    motion = stream("motion"),
    dye = stream("dye", 3);
  const mesh = new T.Mesh(
    geometry,
    new T.ShaderMaterial({
      vertexShader,
      fragmentShader: "varying vec4 enamel; void main(){gl_FragColor=enamel;}",
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      side: T.DoubleSide,
      forceSinglePass: true,
    }),
  );
  mesh.name = "Inscription ribbons";
  mesh.frustumCulled = false;
  mesh.renderOrder = 25;
  scene.add(mesh);
  // Room snapshots replace projectile objects but preserve their IDs.
  const launched = new Map();
  let priorTime = -1;
  return (match, compact, reduced) => {
    if (match.time < priorTime) launched.clear();
    priorTime = match.time;
    for (const [id, launch] of launched) {
      if (launch.seen < match.time - 0.25) launched.delete(id);
    }
    let n = 0;
    const limit = compact ? 24 : capacity;
    const put = (e, r, age, x, z, alpha) => {
      if (!e.sigil || n >= limit) return;
      const s = signature(e.sigil);
      if (!s) return;
      anchor.setXYZW(n, e.x, e.z, r, Math.min(1, Math.max(0, age)));
      design.setXYZW(n, s.form, s.family, s.phase, s.tempo);
      score.setXYZW(n, ...s.score);
      dye.setXYZ(n, s.ink.r, s.ink.g, s.ink.b);
      let elapsed = e.age;
      if (r < 0) {
        let launch = launched.get(e.id);
        if (!launch || launch.sigil !== e.sigil) {
          launch = { at: match.time, sigil: e.sigil };
          launched.set(e.id, launch);
        }
        launch.seen = match.time;
        elapsed = match.time - launch.at;
      }
      motion.setXYZW(
        n++,
        x,
        z,
        reduced ? alpha * 0.62 : alpha,
        reduced ? 0 : elapsed,
      );
    };
    for (const f of match.fields) {
      put(
        f,
        f.radius,
        f.age / (f.age + f.left),
        0,
        0,
        Math.min(1, 12 * f.age, 7 * f.left),
      );
    }
    for (const s of match.shots) put(s, -1, 0, s.ax, s.az, 1);
    for (const e of match.fx) {
      if (e.kind === "nova")
        put(e, e.size, e.age / e.life, 0, 0, 1 - (e.age / e.life) ** 2);
      if (!reduced && e.kind === "impact" && e.age < 0.37)
        put(e, 1, e.age / 0.37, 1, 0, 1 - e.age / 0.37);
    }
    geometry.instanceCount = n;
    mesh.visible = !!n;
    if (n)
      anchor.needsUpdate =
        design.needsUpdate =
        score.needsUpdate =
        motion.needsUpdate =
        dye.needsUpdate =
          true;
    return n;
  };
}
