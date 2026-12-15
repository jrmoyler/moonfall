// Painted heroes: the nine B14 plates drawn straight into the arena.
// Each hero is a camera-facing card cut from its own 16-frame sheet, so the
// figure, costume, staff and spell flourishes are the illustration itself.
// The card is driven by the same simulation fields as the 3D rig: idle,
// moving, bolt casts, Nova/Crown wind-ups, blink, hits, guard and death.
import * as T from "three";
import { files } from "./resources.js";
import { heroById } from "./painted-roster.js";
import { spriteSheets } from "./painted-sprite-data.js";
import { SPRITE, spriteFrame } from "./painted-sprite-timing.js";
export { SPRITE, spriteFrame };

const sheetTextures = new Map();
function sheetTexture(id) {
  let tex = sheetTextures.get(id);
  if (tex) return tex;
  const image = new Image();
  tex = new T.Texture(image);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.minFilter = T.LinearMipmapLinearFilter;
  tex.magFilter = T.LinearFilter;
  tex.userData.ready = false;
  image.onload = () => {
    tex.needsUpdate = true;
    tex.userData.ready = true;
  };
  const data = files["sprite-" + id];
  if (data) image.src = "data:image/webp;base64," + data;
  sheetTextures.set(id, tex);
  return tex;
}
export function hasPaintedSprite(id) {
  return !!(spriteSheets[id] && files["sprite-" + id]);
}
// Player preference: painted cards by default, ?art=3d or the saved
// "moonfall.heroArt" = "3d" keeps the articulated reconstructions.
export function paintedArt() {
  try {
    const q = new URLSearchParams(globalThis.location?.search ?? "").get("art");
    if (q) return q !== "3d";
    return globalThis.localStorage?.getItem("moonfall.heroArt") !== "3d";
  } catch {
    return true;
  }
}

const camQ = new T.Quaternion(),
  camDir = new T.Vector3(),
  wp = new T.Vector3(),
  ws = new T.Vector3(),
  wq = new T.Quaternion(),
  lean = new T.Quaternion(),
  zAxis = new T.Vector3(0, 0, 1);
function billboard(mesh) {
  mesh.onBeforeRender = (renderer, scene, camera) => {
    camera.getWorldQuaternion(camQ);
    camera.getWorldDirection(camDir);
    mesh.matrixWorld.decompose(wp, wq, ws);
    wp.addScaledVector(camDir, -SPRITE.lift);
    lean.setFromAxisAngle(zAxis, mesh.userData.lean || 0);
    mesh.matrixWorld.compose(wp, camQ.multiply(lean), ws);
    mesh.modelViewMatrix.multiplyMatrices(
      camera.matrixWorldInverse,
      mesh.matrixWorld,
    );
    mesh.normalMatrix.getNormalMatrix(mesh.modelViewMatrix);
  };
}

function cardMaterial(texture, tint = 0xffffff) {
  const m = new T.MeshBasicMaterial({
    map: texture,
    color: tint,
    transparent: true,
    depthWrite: false,
    alphaTest: 0.02,
    toneMapped: false,
    side: T.DoubleSide,
  });
  const flash = { value: new T.Vector4(1, 1, 1, 0) };
  m.userData.flash = flash;
  m.onBeforeCompile = (shader) => {
    shader.uniforms.flash = flash;
    shader.fragmentShader = shader.fragmentShader
      .replace("void main() {", "uniform vec4 flash;\nvoid main() {")
      .replace(
        "#include <map_fragment>",
        "#include <map_fragment>\n diffuseColor.rgb = mix(diffuseColor.rgb, flash.rgb, flash.a * diffuseColor.a);",
      );
  };
  m.customProgramCacheKey = () => "painted-card";
  return m;
}

export function paintedSprite(id) {
  const sheet = spriteSheets[id];
  const root = new T.Group();
  root.name = id;
  const texture = sheetTexture(id).clone();
  texture.userData = sheetTextures.get(id).userData;
  texture.repeat.set(1 / 4, 1 / 4);
  const material = cardMaterial(texture);
  const geo = new T.PlaneGeometry(1, 1);
  const { cell, feet, height } = sheet;
  const upp = SPRITE.height / height,
    w = cell[0] * upp,
    h = cell[1] * upp;
  geo.scale(w, h, 1);
  // place the boots pixel at the local origin
  geo.translate((cell[0] / 2 - feet[0]) * upp, (feet[1] - cell[1] / 2) * upp, 0);
  const mesh = new T.Mesh(geo, material);
  mesh.name = "PaintedCard";
  mesh.renderOrder = 3;
  mesh.frustumCulled = false;
  billboard(mesh);
  root.add(mesh);
  let face = 1;
  function show(frame, flip) {
    const f = Math.max(0, Math.min(15, frame | 0)),
      col = f % 4,
      row = (f / 4) | 0;
    texture.repeat.set(flip ? -0.25 : 0.25, 0.25);
    texture.offset.set(flip ? (col + 1) / 4 : col / 4, 1 - (row + 1) / 4);
    mesh.visible = !!texture.userData.ready;
  }
  show(0, false);
  root.userData.card = mesh;
  root.userData.material = material;
  root.userData.show = show;
  root.userData.frame = (frame) => show(frame, false);
  root.userData.face = () => face;
  root.userData.setFace = (f) => (face = f);
  root.userData.ghost = (tint = 0x84ffef) => {
    const m = cardMaterial(texture, tint);
    m.opacity = 0.42;
    const ghost = new T.Mesh(geo, m);
    ghost.frustumCulled = false;
    billboard(ghost);
    return ghost;
  };
  root.userData.dispose = () => {
    texture.dispose();
    material.dispose();
    geo.dispose();
  };
  return root;
}

export function spriteHeroActor(scene, m, portrait = false) {
  const hero = heroById.get(m.heroId);
  const base = new T.Group(),
    body = paintedSprite(m.heroId);
  base.add(body);
  scene.add(base);
  const ringMat = new T.MeshBasicMaterial({
    color: 0x71e9dd,
    transparent: true,
    opacity: 0.8,
    depthWrite: false,
  });
  const ring = new T.Mesh(new T.RingGeometry(0.7, 0.74, 48), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.045;
  base.add(ring);
  const shadow = new T.Mesh(
    new T.CircleGeometry(0.62, 28),
    new T.MeshBasicMaterial({
      color: 0x060612,
      opacity: 0.42,
      transparent: true,
      depthWrite: false,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.scale.set(1.15, 0.7, 1);
  shadow.position.y = 0.022;
  base.add(shadow);
  const state = { idle: Math.random() * 8, face: 1, flash: 0, lastHit: 0 };
  let dead = 0;
  const flash = body.userData.material.userData.flash;
  return {
    base,
    body,
    painted: true,
    dispose() {
      base.removeFromParent();
      body.userData.dispose();
      ring.geometry.dispose();
      ringMat.dispose();
      shadow.geometry.dispose();
      shadow.material.dispose();
    },
    animate(a, t, dt) {
      if (!a.hp) dead += dt;
      base.visible = dead < 0.8;
      base.position.set(a.x, 0, a.z);
      ring.visible = !portrait && !!a.hp;
      ringMat.color.set(a.guard ? 0xffde84 : 0x71e9dd);
      // Mirror toward the aim with a small dead zone so the card does not flicker.
      const sx = Math.sin(a.yaw ?? 0);
      if (Math.abs(sx) > SPRITE.turnDeadzone) state.face = sx > 0 ? 1 : -1;
      const frame = spriteFrame(state, hero, a, t, dt);
      body.userData.show(frame, state.face < 0);
      // Locomotion: bob and lean in the direction of travel; squash on hits.
      const mv = a.moving ? 1 : 0;
      const bob = mv * Math.abs(Math.sin(t * 10)) * 0.07;
      body.position.y = bob;
      const hit = a.hit || 0;
      if (hit > state.lastHit + 0.05) state.flash = SPRITE.flashSeconds;
      state.lastHit = hit;
      state.flash = Math.max(0, state.flash - dt);
      const k = state.flash / SPRITE.flashSeconds;
      body.scale.set(
        (1 + 0.06 * k) * (1 - dead * 0.6),
        (1 - 0.06 * k) * Math.max(0, 1 - dead * 1.25),
        1,
      );
      if (k > 0) flash.value.set(1, 0.32, 0.25, 0.55 * k);
      else if (a.guard) flash.value.set(1, 0.86, 0.45, 0.18 + 0.08 * Math.sin(t * 12));
      else if (dead) flash.value.set(0.55, 0.85, 1, Math.min(0.8, dead * 1.6));
      else flash.value.w = 0;
      body.userData.material.opacity = Math.max(0, 1 - dead * 1.3);
      body.userData.card.userData.lean = -state.face * mv * 0.06;
    },
  };
}
