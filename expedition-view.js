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
export function scenery(scene, M) {
  if (!M.pet) return;
  const layer = new T.Group();
  scene.add(layer);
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
