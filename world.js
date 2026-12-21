import { atelier } from "./atelier.js";
import { dressWarden } from "./wardens.js";
import { equipArmor } from "./armor.js";
import { embroideredMantle, detail, wardrobe } from "./regalia.js";
import { observatoryLight, looks } from "./lighting.js";
import { makeGround, gritMap, rendererName } from "./arena-ground.js";
import { crown, makeProps } from "./arena-props.js";
import {
  makeOcean,
  makeStorm,
  makeMotes,
  makeFooting,
  gradePass,
} from "./arena-sky.js";
import { settings } from "./settings.js";
import { magic, mantle, wardGlass } from "./arcana.js";
import { pose, spring } from "./adapt.js";
import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import baked from "./baked.json" with { type: "json" };
import { colors, rad } from "./sim.js";
import { clone } from "three/addons/utils/SkeletonUtils.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { jonswapParams } from "./water.js";
import { frameAt } from "./sakuga.js";
import { files } from "./resources.js";
import { makeVFX } from "./vfx.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
const tau = Math.PI * 2,
  { sin, cos } = Math,
  V = T.Vector3;
let seed = 72;
function rng() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
const mats = new Map(),
  geos = new Map();
function geo(key, make) {
  if (!geos.has(key)) geos.set(key, make());
  return geos.get(key);
}
function mesh(root, g, c, x = 0, y = 0, z = 0) {
  if (typeof c === "string") {
    if (!mats.has(c))
      mats.set(
        c,
        c.startsWith("!")
          ? new T.MeshBasicMaterial({ color: c.slice(1) })
          : new T.MeshStandardMaterial({ color: c, roughness: 0.78 }),
      );
    c = mats.get(c);
  }
  let o = new T.Mesh(g, c);
  o.position.set(x, y, z);
  root.add(o);
  return o;
}
function group(root, x = 0, y = 0, z = 0) {
  let o = new T.Group();
  o.position.set(x, y, z);
  root.add(o);
  return o;
}
function cyl(root, a, b, h, c, y, x = 0, z = 0, n = 10) {
  return mesh(
    root,
    geo([a, b, h, n].join(), () => new T.CylinderGeometry(a, b, h, n)),
    c,
    x,
    y,
    z,
  );
}
function ring(root, r, w, color) {
  let o = mesh(
    root,
    geo("ring" + r + w, () => new T.RingGeometry(r - w, r, 96)),
    color,
    0,
    0.052,
  );
  o.rotation.x = -Math.PI / 2;
  return o;
}
// Local metre units. The hood follows the head joint and the mantle trails turns.
function vestments(body, rig, scale, m, local, hat, tier) {
  const head = rig.getObjectByName("head"),
    hood = group(body),
    cloak = group(body);
  hood.scale.setScalar(1 / scale);
  cloak.scale.setScalar(1 / scale);
  const embroidery = embroideredMantle(),
    cloth = embroidery.material;
  const neck = rig.getObjectByName("neck");
  const spine = rig.getObjectByName("spine2"),
    hips = rig.getObjectByName("hips");
  const proportion = local ? 1 : 2.74 / 3.15;
  // Baskets and tool belts push the hanging part of the cloth outward.
  const push = T.MathUtils.clamp(
    ((rig.userData.back ?? 0) * scale) / proportion - 0.32,
    0,
    0.4,
  );
  hood.scale.multiplyScalar(0.8 * proportion);
  cloak.scale.multiplyScalar(proportion);
  const hatMesh = detail(hat.clone(), tier);
  hatMesh.traverse((o) => {
    if (o.isMesh) o.castShadow = true;
  });
  hood.add(hatMesh);
  hood.position.y = 2.22 / scale;
  const cols = [16, 10, 8][tier],
    rows = [14, 10, 8][tier],
    fabric = new T.PlaneGeometry(1, 1, cols, rows);
  const pos = fabric.attributes.position.array,
    nor = fabric.attributes.normal.array;
  const cape = mesh(cloak, fabric, cloth);
  cape.frustumCulled = false;
  cape.castShadow = true;
  // One damped spring per row. Lower rows answer later, so a stop or a turn
  // travels down the cloth instead of swinging it like a board.
  const sway = new Float32Array(rows + 1),
    swayV = new Float32Array(rows + 1),
    lift = new Float32Array(rows + 1),
    liftV = new Float32Array(rows + 1);
  let drag = 0,
    speed = 0,
    prev = m.yaw,
    length = 0,
    twist = 0,
    nod = 0,
    tip = 0;
  const waist = new V();
  function update(a, t, dt) {
    if (head) {
      head.getWorldPosition(hood.position);
      body.worldToLocal(hood.position);
      // The hat rides the crown: it nods and tips with the skull's own axis.
      const h = head.matrixWorld.elements,
        b = body.matrixWorld.elements,
        up = h[4] * b[4] + h[5] * b[5] + h[6] * b[6],
        fore = h[4] * b[8] + h[5] * b[9] + h[6] * b[10],
        side = h[4] * b[0] + h[5] * b[1] + h[6] * b[2];
      nod = Math.atan2(fore, up);
      tip = Math.atan2(side, up);
      hood.position.z += (0.1 * sin(nod) * proportion) / scale;
      hood.position.x += (0.1 * sin(tip) * proportion) / scale;
      hood.position.y += ((m.baseType === 1 ? 0.085 : 0.118) * proportion) / scale;
    }
    if (neck) {
      neck.getWorldPosition(cloak.position);
      body.worldToLocal(cloak.position);
    }
    if (spine) {
      // Hang from the shoulders, so a wound-up cast carries the cloth round.
      const s = spine.matrixWorld.elements,
        b = body.matrixWorld.elements,
        want = Math.atan2(
          s[8] * b[10] - s[10] * b[8],
          s[8] * b[8] + s[10] * b[10],
        );
      twist += (want - twist) * (1 - Math.exp(-dt * 16));
      cloak.rotation.y = T.MathUtils.clamp(twist, -1.2, 1.2);
    }
    // A bow leaves the hips behind the neck. The cloth lies along that slope.
    let bow = 0,
      fall = 1;
    if (hips) {
      hips.getWorldPosition(waist);
      cloak.updateWorldMatrix(true, false);
      cloak.worldToLocal(waist);
      bow = Math.min(0, waist.z + 0.1) * 1.12;
      fall = Math.max(0.3, -waist.y);
    }
    embroidery.animate(a.type, a.cast * 4.7);
    speed += ((a.moving ? 1 : 0) - speed) * (1 - Math.exp(-dt * 8));
    const turn = Math.atan2(sin(a.yaw - prev), cos(a.yaw - prev));
    prev = a.yaw;
    drag = T.MathUtils.clamp(
      drag * Math.exp(-dt * 6) + turn * 0.38,
      -0.62,
      0.62,
    );
    hood.rotation.z = -0.045 - drag * 0.2 - tip * 0.8;
    hood.rotation.x = nod * 0.8 - 0.1 - 0.06 * speed - 0.065 * a.cast * 4;
    // Cloth length is set by the standing neck height, not by each step.
    const reach = Math.max(
      0.4,
      (cloak.position.y * scale) / proportion - 0.3,
    );
    length = length ? length + (reach - length) * Math.min(1, dt * 2) : reach;
    const step = Math.min(dt, 0.033),
      seg = length / rows,
      house = a.baseType;
    let y = 0,
      z = -0.17;
    for (let j = 0; j <= rows; j++) {
      const v = j / rows,
        stiff = 150 - 95 * v,
        damp = 15 - 5 * v;
      swayV[j] += ((drag * v * v - sway[j]) * stiff - swayV[j] * damp) * step;
      sway[j] += swayV[j] * step;
      liftV[j] += ((speed - lift[j]) * stiff - liftV[j] * damp) * step;
      lift[j] += liftV[j] * step;
      const wave = sin((3.1 + 2.6 * lift[j] + 0.17 * m.i) * t - 5 * v + m.i),
        // Falls off the shoulder blades, clears the robe, then hangs.
        lean =
          0.62 * (1 - v) ** 3 +
          0.23 +
          0.62 * lift[j] * sin(2.5 * v + 0.25) +
          (0.07 + 0.16 * lift[j]) * wave * (0.25 + v);
      if (j) {
        y -= seg * cos(lean);
        z -= seg * sin(lean);
      }
      const out =
        push * T.MathUtils.smoothstep(v, 0, 0.32) -
        bow * T.MathUtils.smoothstep(-y, 0, fall * 0.85);
      const half = 0.27 + 0.33 * v ** 0.8,
        depth = 0.02 + 0.045 * v;
      for (let i = 0; i <= cols; i++) {
        const x = (2 * i) / cols - 1,
          edge = Math.abs(x),
          fold = cos(x * 11.5 + 0.9 * v) + 0.45 * cos(x * 19 - 2 * v + m.i),
          hem =
            house === 0
              ? 0.2 * edge
              : house === 1
                ? 0.22 * (1 - edge)
                : 0.13 * x * x,
          k = (j * (cols + 1) + i) * 3;
        pos[k] = x * half + sway[j] * 0.9 + v * v * wave * 0.05;
        pos[k + 1] = y + hem * v * v * v - 0.03 * edge * (1 - v);
        // The sides wrap forward around the arms.
        pos[k + 2] = z - out + x * x * (0.19 - 0.05 * v) + fold * depth;
      }
    }
    // Central differences over the grid. No temporaries, unlike
    // computeVertexNormals.
    const w = cols + 1;
    for (let j = 0; j <= rows; j++)
      for (let i = 0; i <= cols; i++) {
        const o = j * w + i,
          l = (i ? o - 1 : o) * 3,
          r = (i < cols ? o + 1 : o) * 3,
          u = (j ? o - w : o) * 3,
          d = (j < rows ? o + w : o) * 3,
          ax = pos[r] - pos[l],
          ay = pos[r + 1] - pos[l + 1],
          az = pos[r + 2] - pos[l + 2],
          bx = pos[u] - pos[d],
          by = pos[u + 1] - pos[d + 1],
          bz = pos[u + 2] - pos[d + 2],
          nx = ay * bz - az * by,
          ny = az * bx - ax * bz,
          nz = ax * by - ay * bx,
          n = 1 / (Math.sqrt(nx * nx + ny * ny + nz * nz) || 1);
        nor[o * 3] = nx * n;
        nor[o * 3 + 1] = ny * n;
        nor[o * 3 + 2] = nz * n;
      }
    fabric.attributes.position.needsUpdate = true;
    fabric.attributes.normal.needsUpdate = true;
  }
  return {
    update,
    dispose() {
      for (const x of [cloth, fabric]) x.dispose();
    },
  };
}
// Level of detail is fixed for the match: full for the player and the book,
// half for everyone else, one step lower on Deck. No switching, so no popping
// and no per-frame cost. source.deck is set beside the rig loader.
function wizard(
  root,
  m,
  source,
  local,
  hat,
  raiment,
  tier = (local || m.warden ? 0 : 1) + (source.deck?.() ? 1 : 0),
) {
  const base = group(root),
    body = group(base),
    rig = clone(((source.tiers ??= [])[tier] ??= detail(clone(source.scene), tier)));
  // Every skinned part follows one skeleton, hence one bone texture upload.
  let bones;
  rig.traverse((o) => {
    if (!o.isSkinnedMesh) return;
    if (bones) {
      o.skeleton.dispose();
      o.bind(bones, o.bindMatrix);
    } else bones = o.skeleton;
  });
  body.add(rig);
  const mixer = new T.AnimationMixer(rig);
  const clips = Object.fromEntries(
    source.animations.map((clip) => [clip.name, mixer.clipAction(clip)]),
  );
  let active,
    restart = false;
  function play(name, duration) {
    if (m.warden)
      name =
        {
          idle_combat: "idle",
          cast_aoe: "roar",
          cast_projectile: "attack",
          strafe_l: "run",
          strafe_r: "run",
          backpedal: "walk",
        }[name] || name;
    const next = clips[name];
    if (next === active && !restart) return;
    if (next === active) next.reset().play();
    else {
      if (active) active.fadeOut(0.085);
      next.reset().fadeIn(0.085).play();
    }
    restart = false;
    if (duration) {
      next.setLoop(T.LoopOnce, 1);
      next.clampWhenFinished = true;
      next.setDuration(duration);
    }
    active = next;
  }
  play("idle_combat");
  mixer.update(0);
  rig.updateMatrixWorld(true);
  if (m.warden) dressWarden(rig, m.warden, source.loom);
  const charge = { value: 0 },
    skins = new Map();
  rig.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = true;
      o.frustumCulled = false;
      if (m.warden) {
        if (!skins.has(o.material))
          skins.set(o.material, mantle(o.material, m.warden, charge));
        o.material = skins.get(o.material);
      }
    }
  });
  const box = (source.bounds ??= new T.Box3().setFromObject(rig, true));
  const scale = m.warden
    ? 4.65 / Math.max(...box.getSize(new V()).toArray())
    : (local ? 3.15 : 2.74) / (box.max.y - box.min.y);
  body.scale.setScalar(scale);
  rig.position.y -= box.min.y;
  if (!m.warden) equipArmor(rig, raiment, m.baseType, tier);
  const outfit = m.warden ? null : vestments(body, rig, scale, m, local, hat, tier);
  const ward = mesh(
    base,
    geo("bubble", () => new T.IcosahedronGeometry(1.55, 2)),
    wardGlass(new T.Color(colors[m.type])),
    0,
    1.28,
  );
  let lastX = m.x,
    lastZ = m.z,
    fallen = 0,
    casting = null,
    castLength = 0.5,
    castClip = "cast_projectile";
  function animate(a, t, dt) {
    if (!a.hp) fallen += dt;
    base.visible = fallen < 0.68;
    if (!base.visible) return;
    base.position.set(a.x, -Math.max(0, fallen - 0.4) * 4, a.z);
    body.rotation.y +=
      Math.atan2(sin(a.yaw - body.rotation.y), cos(a.yaw - body.rotation.y)) *
      (1 - Math.exp(-dt * 26));
    const dx = a.x - lastX,
      dz = a.z - lastZ,
      side = dx * cos(a.yaw) - dz * sin(a.yaw),
      along = dx * sin(a.yaw) + dz * cos(a.yaw);
    lastX = a.x;
    lastZ = a.z;
    const spell = a.casting && a.casting.until > t ? a.casting : null;
    if (spell && spell !== casting) {
      // A fresh move restarts its pose even when the clip repeats.
      casting = spell;
      castLength = Math.min(1.1, Math.max(0.26, spell.until - t));
      castClip = clips[spell.clip] || m.warden ? spell.clip : "cast_aoe";
      restart = true;
    }
    if (!spell) casting = null;
    if (!a.hp) play("death", 0.65);
    else if (spell && a.hit > 0.06) play("hit", 0.16);
    else if (spell) play(castClip, castLength);
    else if (a.windup) play("roar", 0.95);
    else if (a.nova > (a.human ? 6.63 : 10.63)) play("cast_aoe", 0.37);
    else if (a.cast > 0) play("cast_projectile", 0.23);
    else if (a.hit > 0.06) play("hit", 0.16);
    else if (!a.moving) play("idle_combat");
    else if (dx || dz)
      play(
        Math.abs(side) > Math.abs(along)
          ? side > 0
            ? "strafe_r"
            : "strafe_l"
          : along < 0
            ? "backpedal"
            : "run",
      );
    mixer.update(dt);
    body.rotation.x = pose(a.moving ? 0.07 : 0, -0.08, a.cast * 4);
    body.scale.setScalar(scale);
    if (spell && a.hp) {
      // Upper-body accent over the clip: lunge for bolts, sink-and-lift for
      // areas, a rising flare for roars. Weight follows a half-sine.
      const phase = 1 - (spell.until - t) / castLength,
        w = sin(Math.PI * Math.min(1, Math.max(0, phase)));
      const clip = castClip;
      if (clip === "roar") {
        base.position.y += 0.34 * w;
        body.rotation.x -= 0.16 * w;
        body.scale.setScalar(scale * (1 + 0.07 * w));
      } else if (clip === "cast_aoe") {
        base.position.y += 0.18 * Math.max(0, sin(Math.PI * (phase * 1.4 - 0.3)));
        body.rotation.x += 0.1 * w * (phase < 0.35 ? 1 : -0.6);
      } else body.rotation.x += 0.15 * w;
    }
    outfit?.update(a, t, dt);
    ward.material.uniforms.ink.value.set(colors[a.type]);
    charge.value = a.windup ? Math.max(0, 1 - (a.windup - t)) : 0;

    ward.material.uniforms.clock.value = t;
    ward.visible = a.guard > 0;
  }
  return {
    base,
    body,
    animate,
    dispose() {
      root.remove(base);
      mixer.stopAllAction();
      mixer.uncacheRoot(rig);
      rig.traverse((o) => o.skeleton?.dispose());
      ward.material.dispose();
      for (const mat of skins.values()) mat.dispose();
      outfit?.dispose();
    },
  };
}
export async function makeWorld(canvas) {
  let renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
  });
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const effects = magic();
  const rigs = await Promise.all(
    [
      ...Array.from(
        { length: 15 },
        (_, i) => "mage" + String(i + 1).padStart(2, "0"),
      ),
      "drake-oath-01",
      "spider",
      "wraith-oath-09",
      "cowl0",
      "cowl1",
      "cowl2",
      "raiment",
    ].map((id) =>
      loader.parseAsync(
        Uint8Array.from(atob(files[id]), (c) => c.charCodeAt(0)).buffer,
        "",
      ),
    ),
  );
  wardrobe(rigs, () => !renderer.shadowMap.enabled);
  async function model(name, size) {
    let { scene } = await loader.parseAsync(
      Uint8Array.from(atob(files[name]), (c) => c.charCodeAt(0)).buffer,
      "",
    );
    let box = new T.Box3().setFromObject(scene),
      dim = box.getSize(new V()),
      center = box.getCenter(new V());
    let g = new T.Group();
    g.add(scene);
    scene.position.sub(new V(center.x, box.min.y, center.z));
    g.scale.setScalar(size / Math.max(dim.x, dim.y, dim.z));
    return g;
  }
  let cliff = new Image();
  cliff.src = "data:image/jpeg;base64," + files.cliff;
  let atlas = new Image();
  atlas.src = "data:image/jpeg;base64," + files.astrolabe;
  await Promise.all([atlas.decode(), cliff.decode()]);
  let [lantern, phoenix, shrimp, gate, fern] =
    await Promise.all([
      model("light", 1.04),
      model("phoenix", 4.5),
      model("shrimp", 1.9),
      model("gate", 5.7),

      model("fern", 1.72),
    ]);
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-16, 16, 10, -10, 0.1, 160);
  scene.background = new T.Color("#0a1322");
  scene.fog = new T.FogExp2("#235170", 0.004);
  observatoryLight(scene, renderer);
  const sky = new T.HemisphereLight(0xffffff, 0xffffff, 1);
  scene.add(sky);
  // PBR Neutral keeps base colours 1:1 and only rolls off highlights. Deck
  // applies it in each material; High applies it once, in the grade.
  renderer.toneMapping = T.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  let sun = new T.DirectionalLight(0xffffff, 3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 0.5;
  sun.shadow.camera.far = 90;
  sun.shadow.normalBias = 0.045;
  scene.add(sun, sun.target);
  const grit = gritMap(),
    floor = makeGround(renderer, cliff, atlas, grit),
    look = { ...looks[0] };
  const island = group(scene);
  let ground = mesh(island, new T.CircleGeometry(32, 160), floor.material);
  ground.receiveShadow = true;
  ground.rotation.x = -Math.PI / 2;
  const ocean = makeOcean(grit);
  ocean.position.y = -2.4;
  scene.add(ocean);
  const props = makeProps(scene, {
    stone: floor.uniforms.grain.value,
    gate,
    lantern,
    fern,
  });
  const skirt = props.rockface("#ffffff");
  cyl(island, 32, 30.5, 5, skirt, -2.53, 0, 0, 128);
  const prize = crown(),
    gilt = new T.MeshStandardMaterial({ vertexColors: true, metalness: 0.8, roughness: 0.3 }),
    gem = new T.MeshBasicMaterial({ vertexColors: true });
  const shrines = Array.from({ length: 4 }, () => {
    const o = group(scene);
    o.add(new T.Mesh(prize.trim, gilt), new T.Mesh(prize.glow, gem));
    o.children[0].castShadow = true;
    return o;
  });
  const storm = makeStorm(grit),
    motes = makeMotes(rng),
    footing = makeFooting();
  scene.add(storm.mesh, motes.mesh, footing.mesh);
  scene.add(phoenix, shrimp);
  let ghost = group(scene),
    mist = new T.MeshBasicMaterial({
      color: 0x84ffef,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
    });
  let double;
  ring(ghost, 0.85, 0.04, "!#96fff4");
  let light = new T.PointLight(0x62caff, 10, 6, 2);
  scene.add(light);
  // Separation light: behind the mages, across from the lens.
  const rim = new T.DirectionalLight(0xffffff, 2);
  scene.add(rim, rim.target);
  const vfx = makeVFX(scene, effects);
  // The moon answers the last mage standing: a pale shaft of light with
  // motes rising through it. Hidden until the victory outro.
  const beam = new T.Mesh(
    new T.CylinderGeometry(1.4, 2.2, 30, 48, 1, true),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending,
      uniforms: { time: { value: 0 }, power: { value: 0 }, tint: { value: new T.Color("#cfe8ff") } },
      vertexShader: `varying vec2 v;varying float rim;void main(){v=uv;
 vec3 n=normalize(normalMatrix*normal);
 rim=abs(n.z);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 v;varying float rim;uniform float time,power;uniform vec3 tint;
 float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
 void main(){
  float soft=pow(rim,3.);
  float rise=smoothstep(0.,.05,v.y)*pow(1.-v.y,1.6);
  float ray=.75+.25*sin(v.x*37.7+time*.6)*sin(v.x*12.6-time*.4);
  vec2 g=vec2(floor(v.x*120.),floor((v.y-time*.08)*70.));
  float mote=step(.988,h(g))*(1.-v.y)*rim;
  float a=(pow(rim,1.5)*rise*ray*.5+mote*.9)*power;
  gl_FragColor=vec4(tint*(1.+mote*1.5),a);}`,
    }),
  );
  beam.position.y = 15;
  beam.visible = false;
  beam.frustumCulled = false;
  // A soft pool of moonlight where the beam meets the floor.
  const halo = new T.Mesh(
    new T.PlaneGeometry(1, 1),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      uniforms: { power: { value: 0 }, tint: beam.material.uniforms.tint },
      vertexShader:
        "varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `varying vec2 v;uniform float power;uniform vec3 tint;void main(){
 float r=length(v)*2.;
 float a=(exp(-r*r*3.)*.55+exp(-pow((r-.72)*14.,2.))*.5)*power*(1.-smoothstep(.9,1.,r));
 gl_FragColor=vec4(tint,a);}`,
    }),
  );
  halo.rotation.x = -Math.PI / 2;
  halo.visible = false;
  // Bloom is reserved for the High preset; Deck renders straight to screen.
  let composer = null,
    bloom = null,
    grade = null;
  function post(W, H) {
    if (!composer) {
      // Keep hardware MSAA through the bloom chain; software rasterisers
      // (SwiftShader, llvmpipe) stall on multisampled float targets.
      composer = new EffectComposer(
        renderer,
        new T.WebGLRenderTarget(W, H, {
          type: T.HalfFloatType,
          samples: /swiftshader|llvmpipe|software/i.test(rendererName(renderer)) ? 0 : 4,
        }),
      );
      composer.addPass(new RenderPass(scene, camera));
      bloom = new UnrealBloomPass(new T.Vector2(W, H), 0.38, 0.32, 0.9);
      composer.addPass(bloom);
      // Grade, tone curve, vignette and encoding share the last pass.
      composer.addPass((grade = gradePass()));
    }
    if (composer._w !== W || composer._h !== H) {
      composer.setSize(W, H);
      composer._w = W;
      composer._h = H;
    }
    return composer;
  }
  const baseFog = new T.Color(),
    baseSun = new T.Color(),
    dusk = new T.Color("#3b1534"),
    blood = new T.Color("#ff6f66");
  let eclipseFlash = 0,
    eclipseSeen = false;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let framing = 0,
    framingSpeed = 0;
  // A short lens lean on the player's own Nova and kills.
  let kick = 0,
    lastNova = 0,
    lastKills = 0;
  const snap = new V(),
    sunTurn = new T.Quaternion(),
    sunFrame = new T.Matrix4();
  let shakeClock = 0;
  const shakeOffset = new V();
  let actors = [],
    pool = [],
    vel = new V(),
    focus = new V(),
    current;
  let rock = geo("rock", () => new T.BoxGeometry(0.59, 0.59, 0.59)),
    orb = geo("orb", () => new T.OctahedronGeometry(0.34));
  function render(match, W, H, dt, compact = false, cine = {}) {
    let m = match.me,
      t = match.time;
    if (current !== match) {
      current = match;
      Object.assign(look, looks[match.arena]);
      ocean.material.uniforms.biome.value = match.arena;
      floor.enter(match, compact, look);
      props.enter(match);
      skirt.color.set(look.skirt);
      scene.environmentIntensity = look.env;
      scene.fog.color.set(look.fog);
      sky.color.set(look.sky);
      sky.groundColor.set(look.earth);
      sun.color.setRGB(...look.sun);
      rim.color.setRGB(...look.rim);
      rim.intensity = look.rimPower;
      baseFog.copy(scene.fog.color);
      baseSun.copy(sun.color);
      eclipseSeen = false;
      eclipseFlash = kick = 0;
      lastNova = m.nova;
      lastKills = m.kills;
      renderer.shadowMap.enabled = !compact;
      light.visible = !compact;

      actors.forEach((o) => o.dispose());
      actors = match.mages.map((a) =>
        wizard(
          scene,
          a,
          rigs[
            a.warden
              ? 14 + a.warden
              : a.human
                ? (a.rig ?? [1, 0, 2][a.baseType])
                : Math.max(0, a.i - 1)
          ],
          a.i === m.i,
          rigs[18 + a.baseType].scene,
          rigs[21],
        ),
      );
      if (double) {
        ghost.remove(double);
        double.traverse((o) => o.skeleton?.dispose());
      }
      double = clone(actors[m.i].body);
      double.traverse((o) => {
        if (o.isMesh) o.material = mist;
      });
      ghost.add(double);
      vfx.reset(match, actors[m.i].body, compact);
      vel.set(0, 0, 0);
      focus.set(m.x * 0.94, 0, m.z * 0.94);
      framing = framingSpeed = 0;
    }
    // Preserve the aiming plane. Widen for incoming fire and close combat
    // without snapping the lens when a guard expires or the player blinks.
    const aspect = W / H;
    const danger = match.shots.some(
      (s) =>
        s.owner !== m &&
        s.owner !== m.i &&
        (s.x - m.x) ** 2 + (s.z - m.z) ** 2 < 100,
    );
    [framing, framingSpeed] = spring(
      framing,
      framingSpeed,
      reduceMotion.matches ? 1 : danger ? 1 : 0,
      danger ? 0.14 : 0.48,
      dt,
    );
    const baseView = Math.max(
      12.3 + framing * 2.5,
      Math.min(21.4 + framing * 1.6, 14.4 + 5 * aspect) / aspect,
    );
    // Outro: ease the lens toward the player.
    const phase = cine.phase || 0,
      lean = reduceMotion.matches ? 0 : 1 - (1 - Math.min(1, phase * 1.6)) ** 3;
    if (m.nova > lastNova + 1 || m.kills > lastKills) kick = 1;
    lastNova = m.nova;
    lastKills = m.kills;
    kick *= Math.exp(-dt * 7);
    const punch =
      reduceMotion.matches || phase ? 0 : 0.03 * settings.shake * kick * kick;
    const view = baseView * (1 - (cine.win ? 0.3 : 0.18) * lean) * (1 - punch);
    const w = view * aspect;
    if (canvas.width !== W || canvas.height !== H)
      renderer.setSize(W, H, false);
    Object.assign(camera, {
      left: -w / 2,
      right: w / 2,
      top: view / 2,
      bottom: -view / 2,
    });
    camera.updateProjectionMatrix();
    const pull = Math.min(0.068, Math.max(0, (rad(m) - 18) * 0.01));
    for (let k of ["x", "z"]) {
      [focus[k], vel[k]] = spring(
        focus[k],
        vel[k],
        m[k] * (1 - pull) +
          (k === "x" ? sin(m.yaw) : cos(m.yaw)) *
            (reduceMotion.matches ? 0 : 1.25),
        0.115,
        dt,
      );
    }
    camera.position.set(focus.x, 26, focus.z + 29);
    camera.lookAt(focus);
    shakeClock += dt;
    const quake = reduceMotion.matches
      ? 0
      : vfx.shake(match, compact) * settings.shake;
    if (quake)
      camera.position.add(
        shakeOffset.set(
          quake * (sin(shakeClock * 71.3) + 0.5 * sin(shakeClock * 133.7)),
          quake * 0.6 * sin(shakeClock * 57.1 + 1.3),
          quake * (cos(shakeClock * 63.9) + 0.5 * sin(shakeClock * 117.2)),
        ),
      );
    // The world darkens and reddens as the eclipse swallows the arena.
    const ec =
      match.eclipse === false ? 0 : Math.min(1, Math.max(0, (32 - match.radius) / 30));
    if (cine.eclipse && !eclipseSeen) {
      eclipseSeen = true;
      eclipseFlash = 1;
    }
    eclipseFlash = Math.max(0, eclipseFlash - dt * 0.7);
    const spot = cine.win ? Math.min(1, phase * 2.2) : 0;
    sun.intensity =
      look.power *
        (1 - 0.42 * ec) *
        (1 - 0.45 * spot) *
        (1 - 0.3 * Math.min(1, phase * 2) * !cine.win) +
      2.2 * eclipseFlash * eclipseFlash;
    sun.color.copy(baseSun).lerp(blood, 0.5 * ec + 0.4 * eclipseFlash);
    // The shadow frustum follows the lens in whole texels, so edges stay
    // sharp and never crawl.
    const reach = Math.ceil(Math.max(w * 0.5, view * 0.75) / 2) * 2 + 5,
      cell = (reach * 2) / 2048;
    if (sun.shadow.camera.right !== reach) {
      Object.assign(sun.shadow.camera, {
        left: -reach,
        right: reach,
        top: reach,
        bottom: -reach,
      });
      sun.shadow.camera.updateProjectionMatrix();
    }
    sun.position.set(...look.from);
    sun.target.position.set(0, 0, 0);
    sun.updateMatrixWorld();
    snap.copy(focus).applyQuaternion(
      sunTurn.setFromRotationMatrix(
        sunFrame.lookAt(sun.position, sun.target.position, sun.up),
      ).conjugate(),
    );
    snap.x = Math.round(snap.x / cell) * cell;
    snap.y = Math.round(snap.y / cell) * cell;
    snap.applyQuaternion(sunTurn.conjugate());
    sun.target.position.copy(snap);
    sun.position.add(snap);
    rim.target.position.copy(focus);
    rim.position.set(...look.rimFrom).add(focus);
    sky.intensity = look.fill * (1 - 0.25 * ec) * (1 - 0.35 * spot);
    scene.fog.color.copy(baseFog).lerp(dusk, 0.5 * ec);
    beam.visible = halo.visible = spot > 0;
    if (spot > 0) {
      // Added on first use so room warm-up compiles nothing extra.
      if (!beam.parent) scene.add(beam, halo);
      beam.position.set(m.x, 15, m.z);
      beam.material.uniforms.power.value = spot;
      beam.material.uniforms.time.value = t;
      beam.material.uniforms.tint.value.set(colors[m.type]).lerp(new T.Color("#ffffff"), 0.6);
      halo.position.set(m.x, 0.06, m.z);
      halo.material.uniforms.power.value = spot;
      halo.scale.setScalar(5.2 + 0.3 * sin(t * 3) + 4 * (1 - spot));
    }
    light.color.set(colors[m.type]);
    light.position.set(m.x, 2.95, m.z);
    light.intensity = 6 + m.cast * 38 + m.guard * 6;
    const omega = jonswapParams(7, 17).peakOmega;
    ocean.material.uniforms.t.value = t * omega;
    ocean.material.uniforms.decay.value = ec;
    // The storm gathers before the ring starts to close.
    const peril =
      match.eclipse === false
        ? 0
        : Math.min(
            1,
            Math.max(0, t - (match.eclipseDelay ?? 9) + 4) / 4,
          );
    floor.uniforms.clock.value = t;
    floor.uniforms.ring.value = match.radius;
    floor.uniforms.eclipse.value = peril;
    storm.update(reduceMotion.matches ? t * 0.3 : t, match.radius, peril, compact);
    footing.update(match, t, compact, look.from);
    phoenix.position.set(
      44 * sin(t * 0.21),
      5 + sin(t * 2),
      44 * cos(t * 0.21),
    );
    phoenix.rotation.y = Math.PI / 2 + t * 0.21;
    phoenix.rotation.z = 0.2 * sin(t * 2);
    shrimp.position.set(34 * sin(t * 0.24), -0.88, 34 * cos(t * 0.24));
    shrimp.rotation.y = t * 0.24;
    shrimp.rotation.z = 0.1 * sin(t * 4);
    shrines.forEach((o, i) => {
      const seal = match.seals[i];
      o.visible = !seal.cooldown;
      o.position.set(seal.x, 0.09 + seal.progress * 0.45, seal.z);
      o.rotation.y = t * 0.52;
    });
    // A tall pillar still throws its shadow in from just outside the frame.
    props.update(match, t, dt, clampWall, focus, w * 0.5 + 6, view * 0.75 + 7);
    for (const a of match.mages) {
      const actor = actors[a.i];
      if (
        a.absent ||
        Math.abs(a.x - focus.x) > w * 0.5 + 3 ||
        Math.abs(a.z - focus.z) > view * 0.76 + 5
      ) {
        actor.base.visible = false;
        continue;
      }
      actor.animate(a, t, dt);
    }
    double.rotation.y = m.yaw;
    let n = 0;
    function get(g, c, x, y, z) {
      if (!mats.has(c)) mats.set(c, new T.MeshBasicMaterial({ color: c }));
      let o = pool[n++] ?? (pool[n - 1] = mesh(scene, g, c));
      o.geometry = g;
      o.material = mats.get(c);
      o.position.set(x, y, z);
      o.visible = true;
      o.rotation.set(0, 0, 0);
      o.scale.setScalar(1);
      return o;
    }
    ghost.visible = !!match.echo && !match.echo.veiled;
    if (match.echo)
      ghost.position.set(match.echo.x, 0.04 + 0.04 * sin(9 * t), match.echo.z);
    for (let a of match.mages)
      if (a !== m && !a.absent && a.echo && a.echo.until > t && !a.echo.veiled) {
        let orbGhost = get(orb, "#c4a2ff", a.echo.x, 1, a.echo.z);
        orbGhost.scale.set(1, 2.6, 1);
      }
    effects.clock.value = t;
    function sealFX(x, z, type, radius, color, element, mark) {
      const rune = get(effects.plane, colors[type], x, 0.08, z);
      rune.material = effects.material(
        type,
        color || colors[type],
        true,
        element,
        mark,
      );
      rune.scale.setScalar(2 * radius);
    }
    for (const e of match.fx)
      if ((e.kind === "nova" || e.kind === "reaction") && !e.veiled)
        sealFX(
          e.x,
          e.z,
          e.type,
          e.size * Math.min(1, e.age * (e.engraving >= 10 ? 5 : 3)),
          e.tint,
          e.element,
          e.engraving,
        );
    // A short contact burst at the simulation hit point. Avoid creating
    // a lingering circle, which would imply a damaging zone.
    for (const e of match.fx) {
      if (e.kind !== "impact" || !e.element || e.age >= 0.34) continue;
      const phase = e.age / 0.34;
      for (let i = 0; i < 6; i++) {
        const a = (tau * i) / 6 + (e.engraving || 0) * 0.31;
        const r = (0.13 + 1.18 * Math.sqrt(phase)) * (i % 2 ? 0.72 : 1);
        const tip = get(
          orb,
          e.tint,
          e.x + sin(a) * r,
          1.1 + cos(a) * r - 0.44 * phase * phase,
          e.z,
        );
        tip.rotation.z = -a;
        tip.scale.set(0.14, 1.24, 0.14).multiplyScalar(1 - phase);
      }
    }
    for (let f of match.fields) {
      if (f.veiled) continue;
      sealFX(f.x, f.z, f.type, f.radius, f.tint, f.element, f.engraving);
      for (let j = 0; j < (compact ? 8 : 16); j++) {
        let angle =
            (j * tau) / (compact ? 8 : 16) +
            f.age * (f.type === 2 ? 1.8 : 0.28),
          r = f.radius;
        let x = f.x + r * sin(angle),
          z = f.z + r * cos(angle);
        const h =
          (0.6 + 0.35 * sin(j * 23 + f.age * 6)) *
          Math.min(1, f.age * 6, f.left * 5);
        let o = get(
          orb,
          f.tint || colors[f.type],
          x,
          0.12 + h * (f.type === 1 ? 1.9 : 0.67),
          z,
        );
        o.scale.set(0.36, h * (f.type === 1 ? 1.1 : 2.6), 0.35);
        o.rotation.z = sin(angle) * 0.38;
      }
    }
    for (let h of match.hazards) {
      let o = get(orb, "#ff6538", h.x, h.left * 7, h.z);
      o.scale.set(1, 2.2, 1);
      o.rotation.z = t * 5;
    }
    for (let a of match.shots) {
      if (a.veiled) continue;
      const o = get(
        effects.plane,
        colors[a.type],
        a.x - a.ax * 0.93,
        1.12,
        a.z - a.az * 0.93,
      );
      o.material = effects.material(
        a.type,
        a.tint || colors[a.type],
        false,
        a.element,
        a.engraving,
      );
      // Let the inscription wrap its primary with both tips at the hit point.
      const length = a.element ? 4.35 : 3.2;
      o.position.x = a.x - a.ax * 0.29 * length;
      o.position.z = a.z - a.az * 0.29 * length;
      o.scale.set(a.element ? 2.55 : a.type === 1 ? 1.75 : 1.44, 1, length);
      o.rotation.y = Math.atan2(a.ax, a.az);
    }
    for (let a of match.loot)
      if (!a.used) {
        let o = get(
          orb,
          a.kind === "heal" ? "#47ffab" : "#ffd471",
          a.x,
          0.77 + 0.15 * sin(t * 4 + a.x),
          a.z,
        );
        o.rotation.y = t * 2;
        o.scale.y = 1.55;
      }
    for (let e of match.fx)
      if (e.kind === "break") {
        let j = frameAt(e.age, 30, 54, false);
        if (j < 54)
          for (let [x, y, z, ...q] of baked.frames[j]) {
            let o = get(rock, "#45506b", e.x + x, y, e.z + z);
            o.quaternion.fromArray(q);
            o.scale.setScalar(Math.min(1, (1.8 - e.age) * 2));
          }
      }
    for (let i = n; i < pool.length; i++) pool[i].visible = false;
    vfx.update(match, dt, H / view);
    motes.update(
      t,
      match.arena,
      focus,
      H / view,
      w,
      view,
      match.radius,
      peril,
      compact,
      reduceMotion.matches,
    );
    if (compact) renderer.render(scene, camera);
    else {
      const fx = post(W, H);
      const g = grade.uniforms;
      g.cold.value.fromArray(look.grade.cold);
      g.warm.value.fromArray(look.grade.warm);
      g.sat.value = look.grade.sat;
      g.vignette.value = look.grade.vignette;
      g.heat.value = reduceMotion.matches ? 0 : look.grade.heat;
      g.eclipse.value = ec;
      g.time.value = t;
      bloom.strength = 0.38 + 0.15 * spot + 0.3 * eclipseFlash;
      fx.render(dt);
    }
  }
  return {
    render,
    portrait: atelier(renderer, scene.environment, (stage, index, type) => {
      const mage = {
        i: 0,
        x: 0,
        z: 0,
        yaw: 0,
        type,
        baseType: type,
        hp: 110,
        cast: 0,
        moving: false,
      };
      const actor = wizard(
        stage,
        mage,
        rigs[index < 0 ? [1, 0, 2][type] : index],
        true,
        rigs[18 + type].scene,
        rigs[21],
      );
      actor.animate(mage, 0.5, 0.35);
      return actor;
    }),
    async warm(match, compact) {
      // Force the first shader and texture work before the room clock starts.
      vfx.prime();
      render(match, 320, 180, 0, compact);
      await renderer.compileAsync(scene, camera);
    },
    capture(x, y, z) {
      const cam = new T.PerspectiveCamera(60, 832 / 480, 0.1, 160);
      cam.position.set(x, y, z);
      cam.lookAt(x, y - 6, z - 9);
      cam.updateMatrixWorld();
      renderer.render(scene, cam);
      return {
        png: canvas.toDataURL("image/jpeg", 0.94),
        matrix: cam.matrixWorld.toArray(),
      };
    },
    // The live lens, for layers drawn over the world (matrix.js).
    lens() {
      return {
        p: camera.position.toArray(),
        q: camera.quaternion.toArray(),
        d: camera.position.distanceTo(focus),
        view: camera.top - camera.bottom,
        aspect: (camera.right - camera.left) / (camera.top - camera.bottom),
      };
    },
    project(x, y, z) {
      let p = new V(x, y, z).project(camera);
      return [((1 + p.x) * canvas.width) / 2, ((1 - p.y) * canvas.height) / 2];
    },
  };
}
function clampWall(hp) {
  return 0.68 + 0.32 * Math.max(0, hp / 60);
}
