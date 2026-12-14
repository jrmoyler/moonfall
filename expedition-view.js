import * as T from "three";
import { groupOf, beast } from "./expedition.js";
import { bossModel } from "./boss-models.js";
import { creatureModel } from "./creature-models.js";
import { equipmentModel } from "./equipment-models.js";
import { structureModel } from "./structure-models.js";
import { totemModel } from "./totem-models.js";

export function instantiate(id) {
  const g = groupOf(id);
  const build = beast(id)
    ? g === 3
      ? bossModel
      : creatureModel
    : [6, 10, 13].includes(g)
      ? equipmentModel
      : [1, 2, 7, 11, 18].includes(g)
        ? structureModel
        : totemModel;
  const root = build(id);
  root.name = id;
  root.traverse((o) => {
    if (o.isMesh && !o.material.transparent) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });
  return root;
}
function release(root) {
  root.removeFromParent();
  const resources = new Set();
  root.traverse((o) => {
    if (o.geometry) resources.add(o.geometry);
    if (o.material)
      for (const m of [o.material].flat()) {
        resources.add(m);
        if (m.map) resources.add(m.map);
      }
  });
  for (const r of resources) r.dispose();
}
function signal(parent, r, color) {
  const ring = new T.Mesh(
    new T.RingGeometry(r - 0.04, r, 48),
    new T.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
    }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.045;
  parent.add(ring);
  return ring;
}
export function creatureActor(scene, m) {
  const base = new T.Group(),
    body = instantiate(m.form);
  scene.add(base);
  base.add(body);
  const ring = signal(
    base,
    m.patterns ? 1.24 : 0.76,
    m.human ? 0x73ffe8 : 0xff725e,
  );
  const scale = body.scale.x * (m.patterns ? 1 : 1.45);
  let fallen = 0;
  return {
    base,
    body,
    dispose: () => release(base),
    animate(a, t, dt) {
      if (!a.hp) fallen += dt;
      base.visible = fallen < 0.55;
      base.position.set(a.x, 0, a.z);
      body.rotation.y = a.yaw;
      body.rotation.z = fallen * 2 + a.hit * 0.6;
      body.scale.setScalar(scale * Math.max(0.01, 1 - fallen * 1.65));
      body.userData.tick(t, +a.moving, a.windup ? 1 : Math.min(1, a.cast * 5));
      ring.material.color.setHex(
        a.guard
          ? 0x9adfff
          : a.human
            ? 0x73ffe8
            : a.enraged
              ? 0xff3700
              : 0xff725e,
      );
    },
  };
}
// One ground pass for casts, oath completion and familiar attacks. The outer
// band expands first, leaving the inner compass legible during the fade.
function resonance(layer) {
  const uniforms = {
    phase: { value: 0 },
    tone: { value: new T.Color() },
    teeth: { value: 8 },
  };
  const seal = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms,
      depthWrite: false,
      transparent: true,
      blending: T.AdditiveBlending,
      vertexShader: `
      varying vec2 point;
      void main(){
        point=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
      fragmentShader: `
      varying vec2 point;
      uniform float phase, teeth;
      uniform vec3 tone;
      float stroke(float d,float w){return 1.-smoothstep(w,w+max(fwidth(d),.002),abs(d));}
      void main(){
        float r=length(point), a=atan(point.y,point.x)+phase*.43;
        float radius=.96-.61*pow(1.-phase,3.);
        float spoke=abs(sin(a*teeth));
        float glyph=abs(r-radius*.76)+.13*spoke;
        float rim=stroke(r-radius,.006)+.42*stroke(r-radius+.042,.003);
        float compass=stroke(glyph-.103,.006)+stroke(r-radius*.55,.005)*smoothstep(.2,.6,spoke);
        float wake=exp(-18.*abs(r-radius))*.45;
        gl_FragColor=vec4(tone*(rim+compass+wake),(1.-smoothstep(.35,1.,phase)));
      }`,
    }),
  );
  seal.rotation.x = -Math.PI / 2;
  layer.add(seal);
  return (M, t) => {
    const oath = M.lessons?.at,
      cast = M.flare,
      pet = M.pet;
    const paid = oath != null && t - oath < 1;
    const effect = cast && t - cast.at < 0.75;
    const origin = paid ? M.me : effect ? cast : pet;
    const age = paid
      ? t - oath
      : effect
        ? (t - cast.at) / 0.75
        : (t - (pet.activated ?? -1)) / 0.48;
    seal.visible = age >= 0 && age < 1;
    if (!seal.visible) return;
    seal.position.set(origin.x, 0.085, origin.z);
    seal.scale.setScalar(paid ? 3.3 : effect ? 2.25 : 1.08);
    uniforms.phase.value = age;
    uniforms.teeth.value = paid
      ? 5
      : effect
        ? Number(cast.id.slice(-2)) + 3
        : 4;
    uniforms.tone.value.setHex(
      paid
        ? 0xffcd68
        : effect
          ? [
              0xff7139, 0x72dfff, 0xc996ff, 0xad96ff, 0x8176ec, 0x71df82,
              0xffe593, 0xbada51, 0x79ffe3,
            ][Number(cast.id.slice(-2)) - 1]
          : 0x55f9d5,
    );
  };
}
export function scenery(scene, M) {
  if (!M.pet) return;
  const layer = new T.Group();
  scene.add(layer);
  const resonate = resonance(layer);
  const p = M.me,
    f = M.pet,
    pet = instantiate(f.id),
    focus = instantiate(p.focusId),
    wing = instantiate(p.gliderId);
  layer.add(pet, focus, wing);
  const marks = M.sites.map((s) => {
    const root = new T.Group(),
      model = instantiate(s.id);
    layer.add(root);
    root.add(model);
    root.position.set(s.x, 0, s.z);
    const ring = signal(
      root,
      1.13,
      [2, 3].includes(groupOf(s.id)) ? 0xff7a54 : 0xffd786,
    );
    return { s, root, model, ring };
  });
  return {
    dispose: () => release(layer),
    update(t, w, h) {
      resonate(M, t);
      const bob = Math.sin(t * 2.6);
      pet.visible = focus.visible = !!p.hp;
      pet.position.set(f.x, 0.04, f.z);
      pet.rotation.y = f.yaw;
      pet.userData.tick(
        t,
        +p.moving,
        Math.max(0, 1 - (t - (f.activated ?? -1)) * 3),
      );
      const a = p.yaw;
      focus.position.set(
        p.x + 1.2 * Math.cos(a),
        1.18 + 0.14 * bob,
        p.z - 1.2 * Math.sin(a),
      );
      focus.rotation.y = t * 1.3;
      focus.userData.tick(t, +p.moving, Math.min(1, p.cast * 5));
      wing.visible = !!p.hp && p.glideUntil > t;
      if (wing.visible) {
        wing.position.set(p.x, 0.04, p.z);
        wing.rotation.y = a;
        wing.userData.tick(t, 1, 0);
      }
      for (const { s, root, model, ring } of marks) {
        root.visible =
          s.hp > 0 &&
          Math.abs(p.x - s.x) < w * 0.6 + 4 &&
          Math.abs(p.z - s.z) < h * 0.8 + 5;
        if (!root.visible) continue;
        const pulse = Math.max(0, 1 - (t - (s.activated ?? -1)) * 2);
        ring.material.opacity = s.ready > t ? 0.18 : 0.68 + 0.17 * bob;
        ring.scale.setScalar(1 + 0.34 * pulse);
        model.userData.tick(t, 0, pulse);
        root.scale.y =
          Math.abs(s.x - p.x) < 1.45 && s.z - p.z > 0 && s.z - p.z < 3.3
            ? 0.35
            : 1;
      }
    },
  };
}
