// Painted cards: heroes, rivals, creatures, bosses and familiars drawn straight
// from their own 16-frame plates. Each card faces the camera, stands on the
// figure's boots, turns with a quick card flip, strides when it moves and is
// driven by the same simulation fields as the 3D rigs it replaces.
import * as T from "three";
import { heroById, heroes } from "./painted-roster.js";
import { spriteSheets } from "./painted-sprite-data.js";
import { SPRITE, spriteFrame, creatureFrame } from "./painted-sprite-timing.js";
export { SPRITE, spriteFrame, creatureFrame };

// The browser registers the packed sheets; node tests never do, so every
// caller falls back to the 3D models there.
let files = null;
export function setSpriteFiles(f) {
  files = f;
}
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
  image.src = "data:image/webp;base64," + files["sprite-" + id];
  sheetTextures.set(id, tex);
  return tex;
}
export function hasPaintedSprite(id) {
  return !!(files && spriteSheets[id] && files["sprite-" + id]);
}
// Painted cards by default; ?art=3d or localStorage "moonfall.heroArt" = "3d"
// keeps the articulated reconstructions.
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

// One program for every card: atlas lookup, hit/guard flash and a stride
// that scissors the legs about the boots while the upper body sways.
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
  const flash = { value: new T.Vector4(1, 1, 1, 0) },
    stride = { value: new T.Vector4(0, 0, 1, 1) };
  m.userData.flash = flash;
  m.userData.stride = stride;
  m.onBeforeCompile = (shader) => {
    shader.uniforms.flash = flash;
    shader.uniforms.stride = stride;
    shader.vertexShader = shader.vertexShader
      .replace("void main() {", "uniform vec4 stride;\nvoid main() {")
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        // stride = (amplitude, phase, leg height, body half-width)
        float legs = clamp(1.0 - transformed.y / stride.z, 0.0, 1.0);
        legs = legs * legs;
        float side = clamp(transformed.x / stride.w, -1.0, 1.0);
        transformed.x += stride.x * sin(stride.y) * side * legs;
        transformed.y += stride.x * 0.35 * max(0.0, -cos(stride.y) * side) * legs;
        float torso = clamp((transformed.y - stride.z) / stride.z, 0.0, 1.0);
        transformed.x += stride.x * 0.25 * cos(stride.y * 2.0) * torso;`,
      );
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

// A card whose boots sit on the local origin, sized to a world height.
function makeCard(id, worldHeight) {
  const { cell, feet, height } = spriteSheets[id];
  const upp = worldHeight / height,
    w = cell[0] * upp,
    h = cell[1] * upp;
  const geo = new T.PlaneGeometry(w, h, 8, 24);
  geo.translate((cell[0] / 2 - feet[0]) * upp, (feet[1] - cell[1] / 2) * upp, 0);
  const texture = sheetTexture(id).clone();
  texture.userData = sheetTextures.get(id).userData;
  texture.repeat.set(1 / 4, 1 / 4);
  const material = cardMaterial(texture);
  material.userData.stride.value.set(0, 0, worldHeight * 0.36, worldHeight * 0.2);
  const mesh = new T.Mesh(geo, material);
  mesh.name = "PaintedCard";
  mesh.renderOrder = 3;
  mesh.frustumCulled = false;
  billboard(mesh);
  const root = new T.Group();
  root.name = id;
  root.add(mesh);
  function show(frame, flip) {
    const f = Math.max(0, Math.min(15, frame | 0)),
      col = f % 4,
      row = (f / 4) | 0;
    texture.repeat.set(flip ? -0.25 : 0.25, 0.25);
    texture.offset.set(flip ? (col + 1) / 4 : col / 4, 1 - (row + 1) / 4);
    mesh.visible = !!texture.userData.ready;
  }
  show(0, false);
  const turn = { face: 1, shown: 1, t: 1 };
  Object.assign(root.userData, {
    painted: true,
    card: mesh,
    material,
    show,
    frame: (frame) => show(frame, false),
    // Turning is a card flip: squeeze to an edge, swap the mirror, open again.
    face(target, dt, frame) {
      if (target !== turn.face) {
        turn.face = target;
        turn.t = turn.shown === target ? 1 : 0;
      }
      turn.t = Math.min(1, turn.t + dt / SPRITE.turnSeconds);
      if (turn.t >= 0.5) turn.shown = turn.face;
      mesh.scale.x = Math.max(0.06, Math.abs(Math.cos(Math.PI * turn.t)));
      show(frame, turn.shown < 0);
      return turn.shown;
    },
    walk(t, moving) {
      const s = material.userData.stride.value;
      s.x += ((moving ? SPRITE.strideAmp * worldHeight : 0) - s.x) * 0.25;
      s.y = t * SPRITE.strideRate;
      return Math.abs(Math.sin(s.y)) * s.x * 0.18;
    },
    ghost(tint = 0x84ffef) {
      const m = cardMaterial(texture, tint);
      m.opacity = 0.42;
      m.userData.stride.value.copy(material.userData.stride.value);
      const ghost = new T.Mesh(geo, m);
      ghost.frustumCulled = false;
      billboard(ghost);
      return ghost;
    },
    dispose() {
      texture.dispose();
      material.dispose();
      geo.dispose();
    },
  });
  return root;
}

export function paintedSprite(id, worldHeight = SPRITE.height) {
  return makeCard(id, worldHeight);
}

// Rivals take the painted hero of their own school, varied by seat.
export function rivalHero(house, variant = 0) {
  const own = heroes.filter((h) => h.school === house);
  const pool = own.length ? own : heroes;
  return pool[variant % pool.length].id;
}

export function spriteHeroActor(scene, m, opts = {}) {
  const heroId = opts.heroId ?? m.heroId;
  const hero = heroById.get(heroId);
  const base = new T.Group(),
    body = paintedSprite(heroId);
  base.add(body);
  scene.add(base);
  const tone = opts.ring ?? 0x71e9dd;
  const ringMat = new T.MeshBasicMaterial({
    color: tone,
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
  const { material } = body.userData;
  // Traversal cards, one per dash sheet this hero uses, created on first blink.
  const dashes = new Map();
  let dash = null,
    blinks = 0,
    lastBlink = -1;
  const flash = material.userData.flash;
  return {
    base,
    body,
    painted: true,
    dispose() {
      base.removeFromParent();
      body.userData.dispose();
      for (const card of dashes.values()) card.userData.dispose();
      ring.geometry.dispose();
      ringMat.dispose();
      shadow.geometry.dispose();
      shadow.material.dispose();
    },
    animate(a, t, dt) {
      if (!a.hp) dead += dt;
      base.visible = dead < 0.8;
      base.position.set(a.x, 0, a.z);
      ring.visible = !opts.portrait && !!a.hp;
      ringMat.color.set(a.guard ? 0xffde84 : tone);
      // Face the aim, with a dead zone so straight-up aims do not flicker.
      const sx = Math.sin(a.yaw ?? 0);
      if (Math.abs(sx) > SPRITE.turnDeadzone) state.face = sx > 0 ? 1 : -1;
      const g = a.gesture;
      if (g?.shape === "blink" && g.at !== lastBlink) {
        lastBlink = g.at;
        const id = dashFor(heroId, blinks++);
        if (hasPaintedSprite(id)) {
          if (!dashes.has(id)) {
            const card = paintedSprite(id);
            base.add(card);
            dashes.set(id, card);
          }
          dash = { card: dashes.get(id), at: g.at };
        }
      }
      for (const card of dashes.values()) card.visible = false;
      const dashing = dash && t - dash.at < SPRITE.dashSeconds && !dead;
      body.visible = !dashing;
      if (dashing) {
        // the dematerialise-to-arrival stretch of the traversal sheet
        const u = (t - dash.at) / SPRITE.dashSeconds;
        dash.card.visible = true;
        dash.card.userData.face(state.face, dt, 3 + u * 12.99);
      }
      const frame = spriteFrame(state, hero, a, t, dt);
      body.userData.face(state.face, dt, frame);
      const casting = frame >= 2 && frame <= 11;
      body.position.y = body.userData.walk(t, a.moving && !casting && !dead);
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
      else if (a.guard)
        flash.value.set(1, 0.86, 0.45, 0.18 + 0.08 * Math.sin(t * 12));
      else if (dead) flash.value.set(0.55, 0.85, 1, Math.min(0.8, dead * 1.6));
      else flash.value.w = 0;
      material.opacity = Math.max(0, 1 - dead * 1.3);
      body.userData.card.userData.lean =
        -state.face * (a.moving && !casting ? 1 : 0) * 0.06;
    },
  };
}

// Creatures, bosses and familiars: a card sized to the 3D model it replaces,
// with the same tick(t, moving, attack, frame) contract. The sheet frame the
// simulation asks for (attack, defeat) is drawn as is.
const heights = new Map();
const box = new T.Box3(),
  size = new T.Vector3();
export function paintedCreature(id, reference) {
  if (!heights.has(id)) {
    const model = reference();
    model.updateMatrixWorld(true);
    box.setFromObject(model).getSize(size);
    const s = model.scale.y || 1;
    heights.set(id, [Math.max(0.4, size.y / s), s]);
  }
  const [h, scale] = heights.get(id);
  const root = makeCard(id, h);
  root.scale.setScalar(scale);
  const state = { idle: Math.random() * 8, face: 1 };
  let last = 0;
  root.userData.tick = (t, moving = 0, attack = 0, frame) => {
    const dt = Math.max(0, Math.min(0.1, t - last));
    last = t;
    const f = creatureFrame(state, id, moving, attack, frame, dt);
    const sx = Math.sin(root.rotation.y);
    if (Math.abs(sx) > SPRITE.turnDeadzone) state.face = sx > 0 ? 1 : -1;
    root.userData.face(state.face, dt, f);
    // Falls and hit tilts set on the root become the card's lean.
    root.userData.card.userData.lean = -root.rotation.z;
    root.userData.card.position.y = root.userData.walk(t, moving && frame == null);
  };
  return root;
}

// Card sized so the painted footprint spans a given world width (disasters).
export function paintedSpan(id, worldWidth) {
  const { span, height, cell } = spriteSheets[id];
  return makeCard(id, height * (worldWidth / (span || cell[0] * 0.45)));
}

// Siege engines are arena sites: idle on their calm frames and play the
// load, fire and recoil sequence each time the engine is triggered.
export function paintedSite(id, worldHeight = SPRITE.siegeHeight) {
  const root = makeCard(id, worldHeight);
  let last = 0;
  root.userData.tick = (t, moving = 0, pulse = 0, age = Infinity) => {
    const dt = Math.max(0, Math.min(0.1, t - last));
    last = t;
    const firing = Number.isFinite(age) && age >= 0 && age < SPRITE.siegeSeconds;
    const f = firing
      ? 2 + (age / SPRITE.siegeSeconds) * 13
      : [0, 1, 0, 15][((t * 2) | 0) % 4];
    root.userData.face(1, dt, f);
  };
  root.userData.frame = (f) => root.userData.face(1, 1, f);
  return root;
}

// Blink dash: the traversal sheet of the hero's element, played where the
// hero lands while the hero card steps aside.
const DASH = ["B20_02", "B20_03", "B20_04", "B20_05", ["B20_09", "B20_07"], "B20_08", "B20_05", "B20_06", "B20_01"];
export function dashFor(heroId, n = 0) {
  const d = DASH[heroById.get(heroId)?.index ?? 8];
  return Array.isArray(d) ? d[n % d.length] : d;
}

// Arena disasters drawn on the hazards the simulation already telegraphs:
// meteors, storms and warden or Nova strikes. Render-only, so rooms and
// replays stay identical.
const DISASTER = {
  storm: "B21_03",
  meteor: ["B21_01", "B21_01", "B21_05"],
  // by caster school: frost, ember, storm, tide, earth, nature, light, void
  element: ["B21_02", "B21_05", "B21_03", "B21_08", "B21_07", "B21_06", "B21_09", "B21_04"],
  realm: ["B21_09", "B21_02", "B21_01"],
};
export function disasterFor(h, match, n = 0) {
  const owner = h.owner != null ? match.mages?.[h.owner] : null;
  if (h.storm) return DISASTER.storm;
  if (owner?.warden) return "B21_04";
  if (owner) return DISASTER.element[(owner.schoolId ?? owner.type ?? 0) % 8];
  if (match.arena === 2) return DISASTER.meteor[n % 3];
  return DISASTER.realm[match.arena ?? 0] ?? DISASTER.meteor[0];
}
export function disasterLayer(scene) {
  const live = new Map(),
    pool = new Map();
  let n = 0;
  const take = (id) => {
    const list = pool.get(id) ?? [];
    let card = list.pop();
    if (!card) {
      card = paintedSpan(id, SPRITE.disasterSpan);
      // drawn under the fighters so the dais never hides who is standing in it
      card.userData.card.renderOrder = 1;
    }
    scene.add(card);
    card.visible = true;
    return card;
  };
  const give = (id, card) => {
    card.removeFromParent();
    if (!pool.has(id)) pool.set(id, []);
    pool.get(id).push(card);
  };
  return {
    update(match, t, dt) {
      const seen = new Set(match.hazards || []);
      for (const h of seen)
        if (!live.has(h)) {
          const id = disasterFor(h, match, n++);
          if (!hasPaintedSprite(id)) continue;
          live.set(h, { id, card: take(id), x: h.x, z: h.z, total: Math.max(0.3, h.left), after: 0 });
        }
      for (const [h, e] of live) {
        const telegraph = seen.has(h);
        if (!telegraph) e.after += dt;
        const u = telegraph ? 1 - Math.max(0, h.left) / e.total : 1;
        // telegraph builds to the strike (frames 0-8), aftermath settles (9-15)
        const f = telegraph ? u * 8 : 8 + (e.after / SPRITE.disasterAfter) * 7.99;
        e.card.position.set(e.x, 0, e.z);
        e.card.userData.face(1, 1, f);
        const m = e.card.userData.material;
        m.opacity = SPRITE.disasterOpacity * Math.min(1, telegraph ? u * 4 : 1 - Math.max(0, e.after / SPRITE.disasterAfter - 0.7) / 0.3);
        if (e.after >= SPRITE.disasterAfter) {
          give(e.id, e.card);
          live.delete(h);
        }
      }
    },
    dispose() {
      for (const [, e] of live) e.card.userData.dispose();
      for (const list of pool.values()) list.forEach((c) => c.userData.dispose());
      live.clear();
      pool.clear();
    },
  };
}
