/**
 * Moonfall's Ability Matrix layer.
 *
 * Moonfall loads this page in a transparent, same-origin iframe stacked over
 * its arena canvas. The page boots the Ability Matrix sandbox unchanged (every
 * ability runs its own code from the Matrix) and then turns the sandbox into a
 * spell layer:
 *
 *  - its arena, sky, fog, aim arrows, caster and target dummies are not drawn
 *    (the caster and dummies still write depth, so spells pass behind bodies);
 *  - the frame is rendered with a transparent clear, and the post chain keeps
 *    alpha, so solid spell meshes cover Moonfall and additive light adds to it;
 *  - the camera is Moonfall's camera, every frame;
 *  - the caster stands where the casting mage stands, and the dummies stand
 *    where the rival mages stand, so a spell that looks for targets finds them.
 *
 * Moonfall owns the fight: damage, hits and statuses stay in Moonfall's
 * simulation. This layer only draws.
 *
 * API (window.moonfall, read directly by the parent page):
 *   ready                    true once the sandbox has booted
 *   lost                     true while this page has lost its WebGL context
 *   frame(state)             camera, caster and rivals for this frame
 *   cast(uid, family, x, z)  play the Matrix ability for a Moonfall move
 *   warm(uids)               load the engines these abilities need
 */
import { CustomBlending, NormalBlending, AddEquation, OneFactor, ZeroFactor, Object3D, Vector2, Vector3 } from 'three';
import { GradeShader } from './postprocessing/GradeShader.js';
import { DistortionShader } from './postprocessing/DistortionShader.js';
import { settings } from './config/settings.js';
import { AbilityManager } from './abilities/AbilityManager.js';
import { classifyCastable } from './combat/duel/DuelLoadout.js';

/* ---- units ---------------------------------------------------------- */
// Moonfall's mages stand 2.74 units tall; the Matrix caster is 1.78 m.
const SCALE = 2.74 / 1.78;
// Moonfall draws with an orthographic camera. The Matrix's shaders assume a
// perspective one (depth unpacking, soft particles), so the layer uses a very
// long lens pushed far back along Moonfall's view axis: nearly orthographic,
// and the same framing.
const FOV = 3;
const TAN = Math.tan((FOV * Math.PI) / 360);
// Point sprites sized by 1 / distance (with no lens term) shrink under a long
// lens. Scale them back to the size they have on the Matrix's own 46° camera.
const POINT_SCALE = Math.tan((46 * Math.PI) / 360) / TAN;

/* ---- transparent output ----------------------------------------------- */
const getContext = HTMLCanvasElement.prototype.getContext;
HTMLCanvasElement.prototype.getContext = function (type, options) {
  if (type === 'webgl2' || type === 'webgl')
    options = { ...(options || {}), alpha: true, premultipliedAlpha: true };
  return getContext.call(this, type, options);
};
for (const Context of [globalThis.WebGL2RenderingContext, globalThis.WebGLRenderingContext]) {
  if (!Context) continue;
  const shaderSource = Context.prototype.shaderSource;
  Context.prototype.shaderSource = function (shader, source) {
    if (source.includes('gl_PointSize')) {
      source = source.replace(/gl_PointSize\s*=\s*([^;]+);/g, `gl_PointSize = ($1) * ${POINT_SCALE.toFixed(3)};`);
    }
    return shaderSource.call(this, shader, source);
  };
}
// The grade and refraction passes write opaque pixels; keep the scene's alpha.
GradeShader.fragmentShader = GradeShader.fragmentShader.replace(
  'gl_FragColor = vec4(max(color, 0.0), 1.0);',
  'gl_FragColor = vec4(max(color, 0.0), texture2D(tDiffuse, vUv).a);'
);
DistortionShader.fragmentShader = DistortionShader.fragmentShader.replace(
  'gl_FragColor = vec4(hdr, 1.0);',
  'gl_FragColor = vec4(hdr, isnan(source.a) ? 0.0 : clamp(source.a, 0.0, 1.0));'
);

/* ---- boot the sandbox ---------------------------------------------------- */
const api = (window.moonfall = { ready: false, error: null, frame, cast, warm, supports, supportsRival, castRival, casts: 0, rivalCasts: 0,
  // True while the browser holds this page's WebGL context.
  get lost() { return !!app?.renderer.contextLost; } });
const waitFor = async (test, ms = 300000) => {
  const end = performance.now() + ms;
  while (!test()) {
    if (performance.now() > end) throw new Error('Ability Matrix did not start');
    await new Promise((r) => setTimeout(r, 50));
  }
};

let app = null;
let practice = null;
let mechanics = new Set();
let abilities = new Set();

/** Whether this layer can play a Moonfall move (family: ability | mechanic | lab). */
function supports(uid, family) {
  if (!api.ready) return false;
  if (family === 'mechanic') return mechanics.has(uid);
  if (family === 'lab') return !!labEntry(uid);
  return abilities.has(uid);
}

function labEntry(uid) {
  const entries = practice?.practiceEntries ?? [];
  return entries.find((e) => e.uid === uid || e.id === uid) ?? null;
}
const state = { cam: null, caster: null, rivals: [] };
const scratch = { v: new Vector3(), n: new Vector2() };

import('./main.js')
  // The labs (Foundry casts, mutations, domains) finish installing after the
  // bridge appears; the last of them sets matrix.metamorphosis.
  .then(() => waitFor(() => window.app?.openFoundry && window.matrix?.metamorphosis))
  .then(async () => {
    app = window.app;
    practice = await import('./ui/practiceCatalog.js');
    const presets = await import('./combat/ucsm/mechanics/presets.js');
    mechanics = new Set([
      ...(presets.PLAYABLE_MECHANICS ?? []),
      ...Object.keys(presets.MECHANIC_VARIANTS ?? {}),
      ...Object.values(presets.MECHANIC_PRESETS ?? {}).map((p) => p.uid),
    ]);
    abilities = new Set(window.matrix.list().abilities);
    adapt();
    api.ready = true;
    parent.postMessage({ moonfall: 'matrix-ready' }, location.origin);
  })
  .catch((error) => {
    api.error = String(error?.message ?? error);
    parent.postMessage({ moonfall: 'matrix-error', message: api.error }, location.origin);
  });

function adapt() {
  const env = app.environment;
  const post = app.post;

  // Nothing of the Matrix's own stage is drawn.
  const hide = (o) => {
    o.traverse?.((c) => {
      if (!c.material) return;
      for (const m of [].concat(c.material)) m.colorWrite = false;
    });
  };
  hide(app.ground.mesh);
  app.dust.points.visible = false;
  app.contactShadows.group.visible = false;
  const update = env.update.bind(env);
  env.update = () => {
    update();
    env.scene.background = null;
    env.scene.fog = null;
    // Every frame: three goes back to an opaque black clear when it rebuilds
    // itself after a lost WebGL context, which would black out the arena.
    app.renderer.gl.setClearColor(0x000000, 0);
  };
  keepLightClear(post.renderPass, app.renderer.gl);

  // Post: keep alpha through bloom, and nothing that tints empty pixels.
  const bloom = post.bloomPass.blendMaterial;
  Object.assign(bloom, {
    blending: CustomBlending,
    blendEquation: AddEquation,
    blendSrc: OneFactor,
    blendDst: OneFactor,
    blendEquationAlpha: AddEquation,
    blendSrcAlpha: ZeroFactor,
    blendDstAlpha: OneFactor,
  });
  const sync = post.sync.bind(post);
  post.sync = (elapsed, flash) => {
    sync(elapsed, flash);
    const u = post.gradePass.uniforms;
    u.uGrain.value = 0;
    u.uVignette.value = 0;
    u.uAberration.value = 0;
    u.uLift.value = 0;
    u.uTemperature.value = 0;
  };

  // The caster: invisible, depth only, and placed by Moonfall.
  app.locomotion.update = () => {};
  const keep = app._keepBodyVisible.bind(app);
  app._keepBodyVisible = () => {
    keep();
    placeCaster();
    hide(app.character.root);
  };

  // The dummies stand in for Moonfall's rivals.
  const dummies = app.dummies;
  const dummyUpdate = dummies.update.bind(dummies);
  dummies.update = (dt, anchor, terrain) => {
    settings.dummies.enabled = true;
    settings.dummies.count = Math.min(8, state.rivals.length);
    dummyUpdate(dt, anchor, terrain);
    const own = dummies.ownSlots;
    bodyOf.clear();
    own.forEach((slot, i) => {
      const r = state.rivals[i];
      const d = slot.dummy;
      if (!r || !d.alive || !d.root) return;
      if (r.id != null) bodyOf.set(r.id, d);
      // Moonfall owns health: a stand-in body takes every blow and stays up,
      // so the Matrix's targeted casts always find the rival it stands for.
      if (!d.__moonfall) {
        d.__moonfall = true;
        d.kill = () => false;
        d.freeze = () => false;
      }
      d.root.position.set(r.x / SCALE, 0, r.z / SCALE);
      d.position?.set?.(r.x / SCALE, 0, r.z / SCALE);
    });
    // The group stays "on" (catalyst reactions need a visible practice
    // target); each body inside it is simply not drawn.
    dummies.group.visible = true;
    hide(dummies.group);
    stepRivals(dt);
  };

  // The camera is Moonfall's.
  app.rig.update = () => applyCamera();
  app.rig.lookAt = () => {};
  app.rig.clearImpulse = () => {};
  for (const aim of [app.aim]) aim.object3D.visible = false;
}

/**
 * Additive light must not write alpha. three adds a glow's alpha to the canvas
 * as well as its colour, so the dark part of a large glow would cover Moonfall
 * in black. While the scene is drawn, blends that keep all of the destination
 * colour keep its alpha too. (The Matrix's WebGPU layer does the same.)
 */
function keepLightClear(pass, renderer) {
  const gl = renderer.getContext();
  const separate = gl.blendFuncSeparate.bind(gl);
  const plain = gl.blendFunc.bind(gl);
  let scene = false;
  gl.blendFuncSeparate = (src, dst, srcAlpha, dstAlpha) =>
    scene && dst === gl.ONE ? separate(src, dst, gl.ZERO, gl.ONE) : separate(src, dst, srcAlpha, dstAlpha);
  gl.blendFunc = (src, dst) =>
    scene && dst === gl.ONE ? separate(src, dst, gl.ZERO, gl.ONE) : plain(src, dst);
  const render = pass.render.bind(pass);
  pass.render = (...args) => {
    // three skips a blend it believes is already set; a change of blend on each
    // side of the pass makes it send the functions again.
    renderer.state.setBlending(NormalBlending);
    scene = true;
    try {
      render(...args);
    } finally {
      scene = false;
      renderer.state.setBlending(NormalBlending);
    }
  };
}

/* ---- per frame ------------------------------------------------------- */
function frame(next) {
  if (next.cam) state.cam = next.cam;
  if (next.caster) state.caster = next.caster;
  if (next.rivals) state.rivals = next.rivals;
  for (const runtime of app?.runtimes?.values?.() ?? []) if (runtime.aim?.object3D) runtime.aim.object3D.visible = false;
}

function placeCaster() {
  const c = state.caster;
  if (!c || !app) return;
  const p = app.character.position;
  p.x = c.x / SCALE;
  p.z = c.z / SCALE;
  if (!app.activeAim.isArmed && !casting) app.character.setFacing(c.yaw);
}

function applyCamera() {
  const s = state.cam;
  const cam = app.camera;
  if (!s) return;
  // s.p: Moonfall camera position, s.q: its orientation, s.d: distance to the
  // focus along the view, s.view: orthographic height, s.aspect.
  cam.quaternion.set(s.q[0], s.q[1], s.q[2], s.q[3]);
  const half = s.view / 2 / SCALE;
  const D = half / TAN;
  const back = scratch.v.set(0, 0, 1).applyQuaternion(cam.quaternion);
  cam.position.set(s.p[0] / SCALE, s.p[1] / SCALE, s.p[2] / SCALE).addScaledVector(back, D - s.d / SCALE);
  cam.fov = FOV;
  cam.aspect = s.aspect;
  cam.near = Math.max(1, D - 90);
  cam.far = D + 90;
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld(true);
}

/* ---- casting ------------------------------------------------------------- */
let casting = false;
let queue = Promise.resolve();
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r()));

// Casts run one at a time. One that has not fired within CAST_WAIT (a
// mechanic staging its terrain, say) stops holding up the next; it reports
// false, so Moonfall shows that move's own effects instead.
const CAST_WAIT = 6000;
function cast(uid, family, x, z) {
  const run = () =>
    Promise.race([
      castNow(uid, family, x, z),
      new Promise((r) => setTimeout(() => r(false), CAST_WAIT)),
    ]);
  queue = queue.then(run).catch((error) => {
    console.warn('[moonfall] cast failed', uid, error);
    return false;
  });
  return queue;
}

async function castNow(uid, family, x, z) {
  if (!app) return false;
  casting = true;
  try {
    placeCaster();
    const c = state.caster;
    if (c) {
      const yaw = Math.atan2(x - c.x, z - c.z);
      app.character.setFacing(yaw);
    }
    let fired = false;
    if (family === 'mechanic') {
      // A mechanic is a performance of several seconds that reports at its
      // end. It counts as cast once it has run a few frames unrefused.
      const performance = window.matrix.castMechanic(uid).then((result) => {
        api.last = { uid, result };
        return result;
      });
      const started = Symbol();
      let wait = Promise.resolve();
      for (let i = 0; i < 10; i++) wait = wait.then(nextFrame);
      const early = await Promise.race([performance, wait.then(() => started)]);
      fired = early === started || !!early?.ok;
    }
    else if (family === 'lab') fired = await castLab(uid, x, z);
    else fired = await castAbility(uid, x, z);
    if (fired) api.casts += 1;
    return fired;
  } finally {
    casting = false;
  }
}

async function castLab(uid, x, z) {
  const entry = labEntry(uid);
  if (!entry) return false;
  const result = await practice.castPractice(app, entry);
  api.last = { uid, kind: entry.kind, id: entry.id, result };
  if (!result?.ok) return false;
  // A mutation is equipped on a carrier ability; casting the carrier shows it.
  if (entry.kind === 'mutation' || practice.entryKind(entry) === "mutation") {
    const carrier = app.slot?.uid;
    return !!carrier && (await castAbility(carrier, x, z));
  }
  return true;
}

async function castAbility(uid, x, z) {
  await app.select(uid);
  if (app.slot?.uid !== uid) return false;
  const runtime = app.slot.runtime;
  if (runtime?.isSummon?.(app.slot.id)) return app.arm(uid);
  app.cooldowns.set(uid, 0);
  if (!app.activeAim.isArmed && !(await app.arm(uid))) return false;
  const aim = app.activeAim;
  const point = aimNdc(aim, x, z);
  aim.setOrigin(app.character.position);
  aim.point(point);
  aim.update?.(0);
  if (aim.confirm()) return true;
  // Drawn or snapped aims need real frames to settle.
  for (let i = 0; i < 4; i++) {
    await nextFrame();
    if (!aim.isArmed && !(await app.arm(uid))) return false;
    aim.setOrigin(app.character.position);
    aim.point(aimNdc(aim, x, z));
  }
  return aim.confirm();
}

function aimNdc(aim, x, z) {
  const o = app.character.position;
  const t = scratch.v.set(x / SCALE, 0, z / SCALE);
  const dx = t.x - o.x;
  const dz = t.z - o.z;
  const len = Math.hypot(dx, dz) || 1;
  const min = (aim.config?.minRange ?? 0.5) + 0.15;
  if (len < min) t.set(o.x + (dx / len) * min, 0, o.z + (dz / len) * min);
  t.project(app.camera);
  return scratch.n.set(t.x, t.y).clone();
}

/* ---- rival casts ---------------------------------------------------------
 * A rival casts as the Arch-Wizard duel's CPU does (combat/duel/Duel.js): a
 * native cast goes through a second AbilityManager whose context is the
 * player's with `character` swapped for a stand-in at the rival's feet; a
 * hosted pack's cast goes through that pack's own manager. Each rival keeps its
 * own stand-in, so a cast that follows its caster follows that rival. While a
 * rival's casts step, the dummy standing for that rival is left out of their
 * searches, so nothing homes on its own caster.
 */
const MAX_RIVAL_CASTERS = 12;
const bodyOf = new Map(); // rival id -> the dummy standing for it this frame
const casters = new Map(); // rival id -> { proxy, manager }
const hostedOwner = new Map(); // hosted ability -> { id, runtime }

function standIn() {
  const root = new Object3D();
  root.name = 'Moonfall rival';
  app.scene.add(root);
  const body = app.character;
  return {
    root,
    position: root.position,
    model: body.model,
    height: body.height ?? 1.78,
    forwardYaw: body.forwardYaw ?? 0,
    facing: 0,
    alive: true,
    get idle() {
      return body.idle;
    },
    setFacing(yaw) {
      this.facing = yaw;
      root.rotation.y = yaw - this.forwardYaw;
    },
    turnToward(yaw) {
      this.setFacing(yaw);
    },
    castLunge() {},
    playCast() {},
    writeBoneSegments() {
      return 0;
    },
    handsPoint(out) {
      return out.copy(root.position).setY(this.height * 0.6);
    },
    update() {},
    load() {},
    dispose() {},
  };
}

function casterFor(id) {
  let c = casters.get(id);
  if (c) return c;
  if (casters.size >= MAX_RIVAL_CASTERS) {
    // Reuse the stand-in of a rival that has nothing in flight.
    for (const [other, entry] of casters) {
      if (entry.manager.active.length) continue;
      casters.delete(other);
      casters.set(id, entry);
      return entry;
    }
    return null;
  }
  const proxy = standIn();
  const ctx = Object.create(app.abilities.ctx);
  ctx.character = proxy;
  c = { proxy, manager: new AbilityManager(ctx) };
  casters.set(id, c);
  return c;
}

function withExcluded(id, fn) {
  const field = app.dummies;
  const before = field.exclude;
  field.exclude = bodyOf.get(id) ?? null;
  try {
    return fn();
  } finally {
    field.exclude = before;
  }
}

function stepRivals(dt) {
  for (const [id, c] of casters) {
    const r = state.rivals.find((x) => x.id === id);
    if (r) c.proxy.position.set(r.x / SCALE, 0, r.z / SCALE);
    if (c.manager.active.length) withExcluded(id, () => c.manager.update(dt));
  }
  for (const [ability, own] of hostedOwner) if (!own.runtime.active?.includes(ability)) hostedOwner.delete(ability);
}

function guardHosted(ability) {
  if (ability.__moonfallGuard) return;
  ability.__moonfallGuard = true;
  const update = ability.update.bind(ability);
  ability.update = function (dt) {
    const own = hostedOwner.get(this);
    return own ? withExcluded(own.id, () => update(dt)) : update(dt);
  };
}

/** Whether a rival's cast of `uid` can be drawn right now (sync). */
function supportsRival(uid) {
  if (!api.ready || !abilities.has(uid)) return false;
  const ref = app.parse(uid);
  if (ref.native) {
    if (!classifyCastable(uid).ok) return false;
    return app.abilities.pools.has(ref.id) || !!app.expansionLive?.byId.get(ref.id);
  }
  const runtime = app.runtimes.get(ref.pack);
  if (!runtime) {
    app.loadRuntime(ref.pack, { quiet: true }).catch(() => {});
    return false;
  }
  if (!runtime.ids.includes(ref.id)) return false;
  return classifyCastable(uid, { cast: runtime.meta(ref.id)?.cast }).ok;
}

const _origin = new Vector3();
const _dir = new Vector3();

/** A rival `id` casts `uid` from (fromX, fromZ) toward (x, z), Moonfall units. */
function castRival(id, uid, fromX, fromZ, x, z) {
  if (!supportsRival(uid)) return false;
  const ref = app.parse(uid);
  _origin.set(fromX / SCALE, 0, fromZ / SCALE);
  _dir.set(x - fromX, 0, z - fromZ);
  const reach = _dir.length() / SCALE;
  if (reach < 1e-3) _dir.set(0, 0, 1);
  _dir.normalize();
  const meta = ref.native ? settings[ref.id] ?? {} : app.runtimes.get(ref.pack).meta(ref.id) ?? {};
  const range = meta.range ?? 16;
  const distance = Math.min(range, Math.max(meta.minRange ?? 1, reach));
  let ability = null;
  try {
    if (ref.native) {
      const c = casterFor(id);
      if (!c) return false;
      if (!c.manager.pools.has(ref.id)) {
        const expansion = app.expansionLive?.byId.get(ref.id);
        if (!expansion) return false;
        c.manager.register(ref.id, expansion.Ability);
      }
      c.proxy.position.copy(_origin);
      c.proxy.setFacing(Math.atan2(_dir.x, _dir.z));
      ability = withExcluded(id, () => c.manager.cast(_origin, _dir, distance, ref.id));
    } else {
      const runtime = app.runtimes.get(ref.pack);
      ability = withExcluded(id, () => runtime.manager.cast(_origin, _dir, distance, ref.id));
      if (ability) {
        hostedOwner.set(ability, { id, runtime });
        guardHosted(ability);
      }
    }
  } catch (error) {
    console.warn('[moonfall] rival cast failed', uid, error);
    return false;
  }
  if (ability) api.rivalCasts += 1;
  return !!ability;
}

async function warm(uids) {
  if (!app) return;
  for (const uid of uids) {
    try {
      const ref = app.parse(uid);
      if (!ref.native && ref.pack) await app.loadRuntime(ref.pack, { quiet: true });
    } catch {
      /* lab and mechanic entries have no engine of their own to load */
    }
  }
}
