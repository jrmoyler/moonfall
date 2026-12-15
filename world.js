import { displayCase } from "./display-case.js";
import {heroActor,creatureActor,scenery} from "./expedition-view.js";
import { spriteHeroActor, hasPaintedSprite, paintedArt, setSpriteFiles, rivalHero, disasterLayer } from "./painted-sprite.js";
import {prepareFaces,replaceHead} from "./faces.js";
import {sculptBody} from "./anatomy.js";
import { identities, signature } from "./identities.js";
import { cutMantle } from "./cloak.js";
import { skirts } from "./skirts.js";
import { focus as dressFocus } from "./focus.js";
import { visage } from "./visage.js";
import { castLayer } from "./motion.js";
import { atelier } from "./atelier.js";
import { dressWarden } from "./wardens.js";
import { tailor } from "./vesture.js";
import { schools, schoolForRig } from "./schools.js";
import { equipArmor } from "./armor.js";
import { embroideredMantle } from "./regalia.js";
import { observatoryLight } from "./lighting.js";
import { magic, mantle, wardGlass } from "./arcana.js";
import { variation, pose, spring, union } from "./adapt.js";
import brick from "./bricks.json" with { type: "json" };
import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import baked from "./baked.json" with { type: "json" };
import { colors, rad, dist, arenas } from "./sim.js";
import { clone } from "three/addons/utils/SkeletonUtils.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { jonswapParams } from "./water.js";
import { frameAt } from "./sakuga.js";
import { files, noise, lut } from "./resources.js";
setSpriteFiles(files);
import { makeVFX } from "./vfx.js";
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
function stone(root, x, y, z, r, c) {
  let o = mesh(
    root,
    geo("stone", () => new T.DodecahedronGeometry(1)),
    c,
    x,
    y,
    z,
  );
  o.scale.setScalar(r);
  return o;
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
function batch(root) {
  root.updateWorldMatrix(true, true);
  let m = new Map(),
    inv = root.matrixWorld.clone().invert();
  root.traverse((o) => {
    if (!o.isMesh) return;
    let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv, o.matrixWorld));
    if (!m.has(o.material)) m.set(o.material, []);
    m.get(o.material).push(g);
  });
  root.clear();
  for (let [c, gs] of m) {
    let g = mergeGeometries(gs);
    mesh(root, g, c);
    gs.forEach((x) => x.dispose());
  }
}
function floor(cliff, atlas) {
  let canvas = document.createElement("canvas");
  canvas.width = canvas.height = 2048;
  let ctx = canvas.getContext("2d");
  ctx.translate(1024, 1024);
  ctx.fillStyle = "#102034";
  ctx.fillRect(-1024, -1024, 2048, 2048);
  for (let i = 0; i < 34; i++) {
    let r = i * 31,
      n = 6 * i + 4;
    ctx.rotate((tau * brick.row_offset) / n);
    for (let j = 0; j < n; j++) {
      let a = (tau * j) / n,
        b = a + tau / n,
        p = 128 + ((((r + 12) * cos(a)) / 8) | 0),
        q = 128 + ((((r + 12) * sin(a)) / 8) | 0),
        l = 0.33 + 0.18 * (noise[p + q * 256] || 0) + rng() * 0.08;
      l = Math.min(0.8, Math.max(0.05, l));
      let grade =
        lut[
          Math.round(l * 8) +
            9 * Math.round((l + 0.08) * 8) +
            81 * Math.round((l + 0.13) * 8)
        ];
      ctx.fillStyle =
        "rgb(" +
        grade
          .map((v, k) =>
            Math.floor(v * 195 * variation(p, q, noise) + [3, 20, 25][k]),
          )
          .join(",") +
        ")";
      ctx.beginPath();
      ctx.arc(0, 0, r + 31, a, b);
      ctx.arc(0, 0, r, b, a, true);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#101c30";
      ctx.lineWidth = brick.mortar * 18;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, r + 29, a, b);
      ctx.strokeStyle = "#a7cfe837";
      ctx.lineWidth = brick.bevel * 18;
      ctx.stroke();
    }
  }
  ctx.setTransform(1, 0, 0, 1, 1024, 1024);
  // Blend the radial stone samples into continuous veining before the
  // fine grain and astronomical inlays are painted over the surface.
  ctx.filter = "blur(16px)";
  ctx.drawImage(canvas,-1040,-1040,2080,2080);
  ctx.filter = "none";
  ctx.globalCompositeOperation = "overlay";
  ctx.globalAlpha = 0.86;
  for (let a = -1; a <= 0; a++)
    for (let b = -1; b <= 0; b++)
      ctx.drawImage(cliff, 1024 * a, 1024 * b, 1024, 1024);
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
  for (let i = 0; i < 105000; i++) {
    let x = rng() * 2048 - 1024,
      y = rng() * 2048 - 1024;
    ctx.fillStyle = rng() < 0.45 ? "#b4d1bd13" : "#02081820";
    ctx.fillRect(x, y, rng() * 6, rng() * 4);
  }
  for (let r of [158, 505, 782, 990]) {
    ctx.strokeStyle = "#dfbe7a98";
    for (let w of [0, 6, 24]) {
      ctx.beginPath();
      ctx.arc(0, 0, r - w, 0, tau);
      ctx.lineWidth = w ? 1 : 3;
      ctx.stroke();
    }
    for (let j = 0; j < 96; j++) {
      ctx.rotate(tau / 96);
      ctx.fillStyle = "#ffdd957f";
      ctx.fillRect(-1, r - 22, 2, j % 4 ? 6 : 15);
    }
  }
  for (let i = 0; i < 12; i++) {
    ctx.rotate(tau / 12);
    ctx.beginPath();
    ctx.moveTo(0, 210);
    ctx.lineTo(28, 53);
    ctx.lineTo(0, 15);
    ctx.lineTo(-28, 53);
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = "#e1b75729";
    ctx.fill();
  }
  for (let i = 0; i < 480; i++) {
    let x = rng() * 2048 - 1024,
      y = rng() * 2048 - 1024,
      d = union(Math.hypot(x, y) - 880, Math.hypot(x - 440, y - 390) - 124, 90);
    if (d > 0) {
      ctx.fillStyle = rng() < 0.5 ? "#7fbe9790" : "#f8bd7280";
      ctx.beginPath();
      ctx.ellipse(x, y, 2 + rng() * 6, 2, 6 * rng(), 0, tau);
      ctx.fill();
    }
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 0.24;
  ctx.drawImage(atlas, 0, 0, 2048, 2048);
  let map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return new T.MeshStandardMaterial({
    map,
    bumpMap: map,
    bumpScale: 0.21,
    roughness: 0.72,
  });
}
// Inlaid stonework is baked once per arena transition. Preserve the original
// relief separately so painted veins never distort the tile normals.
function inlay(material, match) {
  if (material.userData.realm === match.arena) return;
  material.userData.realm = match.arena;
  const realm = match.arena,
    ice = realm === 1,
    fire = realm === 2;
  if (material.map === material.bumpMap) {
    const layer = document.createElement("canvas");
    layer.width = layer.height = 2048;
    material.map = new T.CanvasTexture(layer);
    material.map.colorSpace = T.SRGBColorSpace;
    material.map.anisotropy = 4;
  }
  const c = material.map.image.getContext("2d");
  c.save();
  c.drawImage(material.bumpMap.image, 0, 0);
  c.translate(1024, 1024);
  c.fillStyle = ["#0a235969", "#102e54a8", "#270e22a0"][realm];
  c.fillRect(-1024, -1024, 2048, 2048);
  let state = 579;
  const random = () => (state = (state * 16807) % 2147483647) / 2147483647;
  const metal = ["#f2c7828c", "#bcf4ff8c", "#ff934577"][realm];
  function gild(width, color = metal) {
    c.lineWidth = width;
    c.strokeStyle = color;
    c.stroke();
  }
  function wash(x, y, r, tint) {
    const grad = c.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, tint);
    grad.addColorStop(1, tint.slice(0, 7) + "00");
    c.fillStyle = grad;
    c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // Sixteen pointed lancets enclose the moon dial. Etched channels
  // intersect the outer gallery where the lanterns meet the stone.
  c.save();
  for (let i = 0; i < 16; i++) {
    c.rotate(tau / 16);
    c.beginPath();
    c.moveTo(0, 112);
    c.bezierCurveTo(23, 265, 168, 395, 0, 545);
    c.bezierCurveTo(-168, 395, -23, 265, 0, 112);
    c.fillStyle = i % 2 ? "#00152a31" : "#377dc51a";
    c.fill();
    gild(6, "#040b1b66");
    gild(1.4);
    c.beginPath();
    c.moveTo(-90, 500);
    c.quadraticCurveTo(-95, 633, 0, 763);
    c.quadraticCurveTo(95, 633, 90, 500);
    gild(1.6);
    c.beginPath();
    c.moveTo(0, 623);
    c.lineTo(-15, 665);
    c.lineTo(0, 711);
    c.lineTo(15, 665);
    c.closePath();
    gild(2);
    c.fillStyle = metal;
    c.fillRect(-3, 657, 6, 16);
  }
  c.restore();
  function fracture(x, y, angle, n, width) {
    const path = new Path2D();
    path.moveTo(x, y);
    for (let i = 0; i < n; i++) {
      const a = angle + (random() - 0.5) * 1.85;
      x += 13 * sin(a);
      y += 13 * cos(a);
      path.lineTo(x, y);
      if (width > 1 && random() < 0.16)
        fracture(x, y, a + 1.1, Math.ceil(random() * 8), 0.85);
    }
    for (const [size, color] of [
      [width * 6, fire ? "#ff490819" : "#66bdff16"],
      [width * 2, fire ? "#e5440e80" : "#0923378c"],
      [width, fire ? "#ffba5299" : "#b4efff77"],
    ]) {
      c.strokeStyle = color;
      c.lineWidth = size;
      c.stroke(path);
    }
  }
  if (fire) {
    for (let i = 0; i < 28; i++) {
      const a = (tau * i) / 28;
      wash(880 * sin(a), 880 * cos(a), 170, "#ee3d094e");
      fracture(
        1010 * sin(a),
        1010 * cos(a),
        a + Math.PI,
        15 + random() * 64,
        1 + random() * 2,
      );
    }
  }
  if (ice)
    for (const p of match.pools) {
      c.save();
      c.translate(p.x * 32, p.z * 32);
      c.beginPath();
      c.arc(0, 0, 112, 0, tau);
      gild(3, "#92f7ffbb");
      c.clip();
      c.fillStyle = "#0c51799c";
      c.fill();
      wash(-25, -15, 130, "#61ecff66");
      for (let j = 0; j < 23; j++) {
        const a = random() * tau;
        fracture(
          112 * sin(a),
          112 * cos(a),
          a + Math.PI,
          2 + random() * 9,
          1.35,
        );
      }
      c.restore();
    }
  for (const { x, z } of match.walls) {
    c.save();
    c.translate(x * 32, z * 32);
    wash(0, -32, 145, fire ? "#ff781838" : "#45beeb3b");
    wash(0, 0, 68, "#010718fa");
    for (const r of [40, 44, 55]) {
      c.beginPath();
      c.arc(0, 0, r, 0, tau);
      gild(r === 44 ? 2 : 1);
    }
    c.fillStyle = metal;
    for (let j = 0; j < 24; j++) {
      c.rotate(tau / 24);
      c.fillRect(-1, 45, 2, j % 3 ? 4 : 12);
    }
    c.restore();
  }
  for (let i = 0; i < 24; i++) {
    const a = (tau * i) / 24;
    wash(993 * sin(a), 993 * cos(a), 110, ice ? "#7be0ff75" : "#ff9b3275");
  }
  c.restore();
  material.map.needsUpdate = true;
}
const gold = "#da9950",
  dark = "#192039",
  trim = "#ffe199";
// Local metre units. The hood follows the head joint and the mantle trails turns.
function vestments(body, rig, scale, m, local, house, variant) {
  const head = rig.getObjectByName("head"),
    hood = group(body),
    cloak = group(body);
  hood.scale.setScalar(1 / scale);
  cloak.scale.setScalar(1 / scale);
  const embroidery = embroideredMantle(),
    cloth = embroidery.material;
  const neck = rig.getObjectByName("neck");
  const proportion = local ? 1 : 2.74 / 3.15;
  hood.scale.multiplyScalar(0.85 * proportion);
  cloak.scale.multiplyScalar(proportion);

  const brow = [0.113, 0.161, 0.155, 0.157, 0.122, 0.13, 0.136, 0.089][house];
  const gem = tailor(rig, hood, null, house, variant);
  hood.position.y = 2.22 / scale;
  const { fabric, drape } = cutMantle(house, variant, local);
  const cape = mesh(cloak, fabric, cloth);
  cape.frustumCulled = false;
  cape.castShadow = true;
  let drag = 0,
    speed = 0,
    prev = m.yaw;
  function update(a, t, dt) {
    if (head) {
      head.getWorldPosition(hood.position);
      body.worldToLocal(hood.position);
      hood.position.y += (brow * proportion) / scale;
    }
    if (neck) {
      neck.getWorldPosition(cloak.position);
      body.worldToLocal(cloak.position);
    }
    const power = Math.min(1, a.cast * 4.7);
    embroidery.animate(house, power);
    gem.emissiveIntensity = 0.44 + 0.11 * sin(t * 2.8 + m.i) + 1.8 * power;
    speed += ((a.moving ? 1 : 0) - speed) * (1 - Math.exp(-dt * 8));
    const turn = Math.atan2(sin(a.yaw - prev), cos(a.yaw - prev));
    prev = a.yaw;
    drag = T.MathUtils.clamp(
      drag * Math.exp(-dt * 6) + turn * 0.38,
      -0.62,
      0.62,
    );
    hood.rotation.z = -0.055 - drag * 0.23;
    hood.rotation.x = -0.09 + 0.095 * speed - 0.065 * a.cast * 4;
    const length = Math.max(
      0.2,
      (cloak.position.y * scale) / proportion - 0.36,
    );
    drape(length, t, m.i, drag, speed);
  }
  return {
    update,
    dispose() {
      for (const x of [cloth, fabric, gem]) x.dispose();
    },
  };
}
function wizard(root, m, source, local, look) {
  const base = group(root),
    body = group(base),
    rig = clone(source.scene);
  body.add(rig);
  if (!m.warden) sculptBody(rig,look.rig);
  const layer = m.warden ? null : castLayer(rig);
  const mixer = new T.AnimationMixer(rig);
  const clips = Object.fromEntries(
    source.animations.map((clip) => [clip.name, mixer.clipAction(clip)]),
  );
  const strides = new Set([clips.run, clips.strafe_l, clips.strafe_r, clips.backpedal]);
  let active;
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
    if (next === active) return;
    // Preserve the planted foot through a strafe or reversal.
    const stepping = layer && strides.has(active) && strides.has(next);
    const blend = stepping ? 0.14 : 0.085;
    if (active) active.fadeOut(blend);
    next.reset().play();
    if (stepping)
      next.time = (active.time / active.getClip().duration) * next.getClip().duration;
    if (active) next.fadeIn(blend);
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
  if (m.warden) dressWarden(rig, m.warden);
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
  let outfit;
  if (!m.warden) {
    const {house,variant} = look;
    skirts(rig, house, variant);
    dressFocus(rig, house, variant);
    equipArmor(rig, null, m.baseType, house, variant);
    replaceHead(rig,look.rig);
    visage(rig, house, variant);
    outfit = vestments(body, rig, scale, m, local, house, variant);
  }
  const shadow = mesh(
    base,
    geo("shadow", () => new T.PlaneGeometry(2.15, 1.75)),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: `
        varying vec2 foot;
        void main(){
          foot=uv*2.-1.;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
      fragmentShader: `
        varying vec2 foot;
        void main(){
          float contact=1.-smoothstep(.02,1.,length(foot));
          gl_FragColor=vec4(.008,.013,.035,.74*contact);
        }`,
    }),
    0,
    0.023,
    0.06,
  );
  shadow.rotation.x = -Math.PI / 2;
  if (m.warden) shadow.scale.setScalar(1.8);
  const mark = ring(
    base,
    local ? 0.94 : 0.79,
    local ? 0.054 : 0.024,
    local ? "!#73ffe8" : "!#ff725e",
  );
  const ward = mesh(
    base,
    geo("bubble", () => new T.IcosahedronGeometry(1.55, 2)),
    wardGlass(new T.Color(colors[m.type])),
    0,
    1.28,
  );
  let lean = 0,
    lastX = m.x,
    lastZ = m.z,
    fallen = 0;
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
    if (!a.hp) play("death", 0.65);
    else if (a.windup) play("roar", 0.95);
    else if (!layer && a.nova > (a.human ? 6.63 : 10.63)) play("cast_aoe", 0.37);
    else if (!layer && a.cast > 0) play("cast_projectile", 0.23);
    else if (a.hit > 0.06) play("hit", 0.16);
    else if (!a.moving) play("idle_combat");
    else if (dx || dz)
      play(
        Math.abs(side) > Math.abs(along) *
          (active === clips.strafe_r || active === clips.strafe_l ? 0.86 : 1.14)
          ? side > 0
            ? "strafe_r"
            : "strafe_l"
          : along < 0
            ? "backpedal"
            : "run",
      );
    layer?.reset();
    if (layer && strides.has(active) && dt > 0 && (dx || dz)) {
      const speed = Math.hypot(dx, dz) / dt;
      // Ignore blink displacement and smooth remote snapshot jitter.
      if (speed < 14) {
        const cadence = T.MathUtils.clamp(speed / 5.9, 0.56, 1.55);
        active.timeScale += (cadence - active.timeScale) * (1 - Math.exp(-dt * 9));
      }
    }
    mixer.update(dt);
    if (layer) {
      const speed = Math.hypot(side, along);
      const bank = a.moving && speed > 0.0001 ? -0.16 * side / speed : 0;
      lean += (bank - lean) * (1 - Math.exp(-dt * 13));
      layer.apply(a, t, lean);
    }
    body.rotation.x = pose(a.moving ? 0.07 : 0, -0.08, a.cast * 4);
    outfit?.update(a, t, dt);
    ward.material.uniforms.ink.value.set(colors[a.type]);
    charge.value = a.windup ? Math.max(0, 1 - (a.windup - t)) : 0;

    ward.material.uniforms.clock.value = t;
    ward.visible = a.guard > 0;
    mark.visible = !!a.hp;
    mark.scale.setScalar(1 + 0.035 * sin(t * 5));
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
      for (const mesh of [ward, shadow]) mesh.material.dispose();
      for (const mat of skins.values()) mat.dispose();
      outfit?.dispose();
    },
  };
}
function portal(root, x, z, stoneMat, brass) {
  const g = group(root, x, 0, z);
  const profile = [
    [1.18, 0],
    [1.18, 0.12],
    [1.04, 0.19],
    [1.04, 0.28],
    [0.86, 0.4],
    [0.7, 0.48],
    [0.59, 1.65],
    [0.76, 1.78],
    [0.76, 1.89],
    [0.57, 2.01],
    [0.01, 2.01],
  ];
  mesh(
    g,
    geo(
      "fluted",
      () =>
        new T.LatheGeometry(
          profile.map((p) => new T.Vector2(...p)),
          12,
        ),
    ),
    stoneMat,
  );
  for (const [r, y] of [
    [1.04, 0.24],
    [0.77, 0.46],
    [0.69, 1.62],
    [0.8, 1.81],
    [0.55, 2],
  ])
    cyl(g, r, r, 0.048, brass, y, 0, 0, 24);
  for (let i = 0; i < 12; i++) {
    const a = (tau * i) / 12,
      x = sin(a),
      z = cos(a);
    cyl(g, 0.055, 0.107, 1.32, brass, 1.05, 0.65 * x, 0.65 * z, 6);
    if (i % 2 === 0) {
      const spire = mesh(
        g,
        geo("fin", () => new T.OctahedronGeometry(0.15)),
        brass,
        0.73 * x,
        2,
        0.73 * z,
      );
      spire.scale.y = 3.7;
      spire.rotation.y = a;
    }
  }
  batch(g);
  const dial = group(g, 0, 2.53, 0);
  for (const angle of [-0.75, 0.75]) {
    const band = mesh(
      dial,
      geo("hoop", () => new T.TorusGeometry(0.56, 0.028, 6, 36)),
      brass,
    );
    band.rotation.x = angle;
  }
  mesh(
    dial,
    geo("spire", () => new T.OctahedronGeometry(0.24)),
    "!#8cf9ff",
  ).scale.y = 1.8;
  g.userData.dial = dial;
  return g;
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
    ].map((id) =>
      loader.parseAsync(
        Uint8Array.from(atob(files[id]), (c) => c.charCodeAt(0)).buffer,
        "",
      ),
    ),
  );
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
  await Promise.all([prepareFaces(files),atlas.decode(), cliff.decode()]);
  let [seal, tree, lantern, phoenix, shrimp, gate, fern, moss] =
    await Promise.all([
      model("luna", 1.65),
      model("tree", 6),
      model("light", 1.04),
      model("phoenix", 4.5),
      model("shrimp", 1.9),
      model("gate", 5.7),

      model("fern", 1.72),
      model("moss", 2.5),
    ]);
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-16, 16, 10, -10, 0.1, 160);
  scene.background = new T.Color("#122437");
  scene.fog = new T.FogExp2("#235170", 0.004);
  observatoryLight(scene, renderer);
  scene.add(new T.HemisphereLight(0xc4e4ff, 0x785980, 1.08));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  let sun = new T.DirectionalLight(0xffe1b1, 3.15);
  sun.position.set(-18, 30, -15);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, {
    left: -37,
    right: 37,
    top: 37,
    bottom: -37,
    near: 0.5,
    far: 106,
  });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.normalBias = 0.045;
  scene.add(sun);
  const island = group(scene);
  cyl(island, 32, 30, 4, "#16283e", -2.03, 0, 0, 128);
  let ground = mesh(island, new T.CircleGeometry(32, 160), floor(cliff, atlas));
  ground.receiveShadow = true;
  ground.rotation.x = -Math.PI / 2;
  let ocean = mesh(
    scene,
    new T.PlaneGeometry(210, 210),
    new T.ShaderMaterial({
      uniforms: { t: { value: 0 }, biome: { value: 0 } },
      vertexShader:
        "varying vec2 p; void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `
        varying vec2 p;
        uniform float t, biome;
        void main(){
          float r = length(p);
          vec2 q = p + .34*sin(p.yx*1.9+t*.52) + .13*sin(p.xy*4.-t*.64);
          vec2 drift = vec2(t*.44,-t*.38);
          vec2 ripple = sin(q*3.1+drift) + .54*sin(q.yx*5.3-drift);
          float shoal = exp(-abs(r-33.+.45*ripple.x)*.17);
          float crest = sin(r*4.-t*1.6+ripple.y+.7*ripple.x);
          float foam = smoothstep(.7,1.28,crest+.26*ripple.x);
          float web = pow(clamp(1.-abs(ripple.x+ripple.y)*.5,0.,1.),5.);
          vec3 shallow = biome>1.5 ? vec3(.94,.21,.035) : biome>.5 ? vec3(.28,.69,.85) : vec3(.024,.44,.51);
          vec3 deep = biome>1.5 ? vec3(.15,.021,.064) : vec3(.018,.044,.119);
          vec3 glint = biome>1.5 ? vec3(1.,.53,.08) : vec3(.51,.92,1.);
          vec3 color = mix(deep,shallow,shoal*(.61+.14*ripple.y+.09*crest));
          color += glint*(.3*foam*shoal*shoal + .19*web*shoal);
          gl_FragColor=vec4(color,1.);
        }`,
    }),
    0,
    -1.16,
  );
  ocean.rotation.x = -Math.PI / 2;
  const granite = new T.Texture(cliff);
  granite.colorSpace = T.SRGBColorSpace;
  granite.needsUpdate = true;
  const stoneMat = new T.MeshStandardMaterial({
    map: granite,
    bumpMap: granite,
    bumpScale: 0.14,
    color: 0x838fa9,
  });
  const reef = stoneMat.clone();
  gate.traverse((o) => {
    if (o.isMesh) {
      o.material = stoneMat;
      o.receiveShadow = true;
    }
  });

  let decor = group(scene);
  for (let i = 0; i < 4; i++) {
    let a = (i * tau) / 4,
      arch = gate.clone();
    arch.position.set(34.5 * sin(a), -0.28, 34.5 * cos(a));
    arch.rotation.y = a;
    cyl(
      decor,
      3.1,
      3.9,
      1.8,
      "#293b53",
      -1.13,
      arch.position.x,
      arch.position.z,
      10,
    );
    scene.add(arch);
  }
  for (let i = 0; i < 144; i++) {
    let a = (i * tau) / 144,
      x = 32.3 * sin(a),
      z = 32.3 * cos(a);
    let o = stone(decor, x, -1.18, z, 1.25 + rng() * 0.62, reef);
    o.rotation.x = a;
    o.rotation.y = 1.2 * sin(i * 12);
    o.scale.x *= 1.05 + 0.26 * cos(i * 7);
    o.scale.y *= 0.83 + 0.24 * sin(i * 4);
    if (i % 6 === 0) {
      let l = lantern.clone();
      l.position.set(x * 0.98, 0.35, z * 0.98);
      scene.add(l);
      stone(decor, x * 0.98, 1.04, z * 0.98, 0.19, "!#ffd16f");
    }
    if (i % 4 === 0) {
      let t = tree.clone();
      t.position.set(x * 1.08, -1, z * 1.08);
      t.rotation.y = a + sin(i * 3.4);
      t.scale.multiplyScalar(z > 10 ? 0.48 : 0.6 + rng() * 0.7);
      stone(decor, t.position.x, -1.55, t.position.z, 1.38, reef);
      t.position.y = -0.5;
      scene.add(t);
    }
    if (i % 12 === 0 && z < 12) {
      for (let k = -1; k <= 1; k++) {
        let h = 5 + rng() * 8,
          X = x * 1.37 + k * 3,
          Z = z * 1.37;
        cyl(decor, 2.4, 3.5, h + 5, "#27364c", h / 2 - 2.5, X, Z, 8);
        for (let j = 0; j < 3; j++) {
          cyl(
            decor,
            2.85 - j * 0.42,
            2.94 - j * 0.42,
            0.19,
            gold,
            h + j * 1.42,
            X,
            Z,
            8,
          );
          cyl(
            decor,
            1.9 - j * 0.6,
            3 - j * 0.42,
            1.43,
            dark,
            h + 0.8 + j * 1.42,
            X,
            Z,
            8,
          );
        }
        cyl(decor, 0.01, 1.12, 3, dark, h + 5.55, X, Z, 8);
        for (let j = 0; j < 8; j++)
          cyl(
            decor,
            0.13,
            0.13,
            1.1,
            "!#ffbf56",
            h - 1.52,
            X + 2.33 * sin((j * tau) / 8 + 0.39),
            Z + 2.33 * cos((j * tau) / 8 + 0.39),
            5,
          );
      }
    }
  }
  for (let i = 0; i < 540; i++) {
    let a = rng() * tau,
      d = 29 + rng() * 3;
    let o = cyl(
      decor,
      0,
      0.09,
      0.25 + rng() * 0.55,
      i % 3 ? "#439a89" : "#dd8943",
      0.15,
      d * sin(a),
      d * cos(a),
      4,
    );
    o.rotation.z = rng() - 0.5;
  }
  batch(decor);
  for (let i = 0; i < 24; i++) {
    let a = (tau * i) / 24 + 0.12,
      f = fern.clone();
    f.position.set(30.45 * sin(a), 0, 30.45 * cos(a));
    f.rotation.y = a;
    scene.add(f);
  }
  for (let i = 0; i < 17; i++) {
    let a = (tau * i) / 17,
      b = moss.clone();
    b.position.set(31.95 * sin(a), -0.54, 31.95 * cos(a));
    b.rotation.y = a;
    scene.add(b);
  }
  const brass = new T.MeshStandardMaterial({
    color: 0xc6934b,
    roughness: 0.34,
    metalness: 0.45,
  });
  // Blender's XY face exports upward. Tip it toward the fixed camera.
  seal.rotation.x = .74;
  const shrines = Array.from({ length: 4 }, () => {
    const o = seal.clone();
    scene.add(o);
    return o;
  });
  const pillars = baked.pillars.map(([x, z]) =>
    portal(scene, x, z, stoneMat, brass),
  );
  for (let p of pillars)
    p.traverse((o) => {
      if (o.isMesh) o.castShadow = true;
    });
  let circle = ring(scene, 1, 0.006, "!#ff648c");
  let veil = mesh(
    scene,
    new T.CylinderGeometry(1, 1, 3, 160, 1, true),
    new T.ShaderMaterial({
      transparent: true,
      side: T.DoubleSide,
      depthWrite: false,
      uniforms: { time: { value: 0 } },
      vertexShader:
        "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader:
        "varying vec2 v;uniform float time;void main(){gl_FragColor=vec4(1.,.07,.29,pow(1.-v.y,3.)*(.47+.24*sin(v.x*810.+time)));}",
    }),
    0,
    1.5,
  );
  scene.add(phoenix, shrimp);
  const disasters = disasterLayer(scene);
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
  // Drifting snow, cinders or star dust. One draw call for the whole arena.
  const motes = new T.BufferGeometry();
  motes.setAttribute(
    "position",
    new T.Float32BufferAttribute(
      Array.from({ length: 1800 }, () => rng()),
      3,
    ),
  );
  const dust = new T.Points(
    motes,
    new T.ShaderMaterial({
      uniforms: { time: { value: 0 }, realm: { value: 0 } },
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader: `uniform float time,realm;varying float fade;void main(){
 float u=fract(position.y+time*(realm==1.?-.18:.11));
 vec3 p=vec3((position.x-.5)*42.+sin(time+position.z*128.)*1.4,u*6.,(position.z-.5)*42.);
 fade=sin(3.14159*u)*.68;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 gl_PointSize=2.+4.*position.x;}`,
      fragmentShader: `uniform float realm;varying float fade;void main(){
 vec3 color=realm>1.5?vec3(1.,.28,.04):realm>.5?vec3(.7,.92,1.):vec3(1.,.78,.38);
 gl_FragColor=vec4(color,fade*(1.-smoothstep(.0,.5,length(gl_PointCoord-.5))));}`,
    }),
  );
  dust.frustumCulled = false;
  scene.add(dust);
  const rim = new T.DirectionalLight(0x93e8ff, 1.84);
  rim.position.set(9, 3, 10);
  scene.add(rim);
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const vfx = makeVFX(scene, renderer, camera, reduceMotion);
  let framing = 0,
    framingSpeed = 0;
  let terrainEntities, actors = [],
    pool = [],
    vel = new V(),
    focus = new V(),
    current;
  let rock = geo("rock", () => new T.BoxGeometry(0.59, 0.59, 0.59)),
    orb = geo("orb", () => new T.OctahedronGeometry(0.34));
  function render(match, W, H, dt, compact = false) {
    let m = match.me,
      t = match.time;
    if (current !== match) {
      current = match;
      let biome = arenas[match.arena];
      ocean.material.uniforms.biome.value = match.arena;
      reef.color.set(["#78859c", "#d6edff", "#6f4245"][match.arena]);
      inlay(ground.material, match);
      ground.material.color.set(biome.tint);
      rim.color.set(biome.sky);
      scene.fog.color.set(["#235170", "#32617a", "#83343c"][match.arena]);
      sun.color.set(["#ffe1b1", "#ccefff", "#ffb460"][match.arena]);
      pillars.forEach((p, i) =>
        p.position.set(match.walls[i].x, 0, match.walls[i].z),
      );
      renderer.shadowMap.enabled = !compact;
      light.visible = !compact;

      actors.forEach((o) => o.dispose());
      terrainEntities?.dispose();
      terrainEntities=scenery(scene,match);
      const looks = identities(match.mages);
      const painted = paintedArt();
      // Rivals without a hero of their own fight as the painted hero of their school.
      const tone = (a) => a.i === m.i ? 0x71e9dd : match.size && a.side === m.side ? 0x8fe8ff : 0xff725e;
      actors = match.mages.map((a,i) => a.form ? creatureActor(scene,a) :
        a.heroId ? (painted && hasPaintedSprite(a.heroId) ? spriteHeroActor(scene,a,{ring:tone(a)}) : heroActor(scene,a)) :
        painted && !a.warden && looks[i] && hasPaintedSprite(rivalHero(looks[i].house, looks[i].variant)) ?
          spriteHeroActor(scene,a,{heroId:rivalHero(looks[i].house, looks[i].variant),ring:tone(a)}) :
        wizard(
          scene, a, rigs[a.warden ? 14 + a.warden : looks[i].rig],
          a.i === m.i, looks[i],
        ),
      );
      if (double) {
        ghost.remove(double);
        double.traverse((o) => o.skeleton?.dispose());
        if (double.userData.paintedGhost) double.material.dispose();
      }
      if (actors[m.i].painted) {
        double = actors[m.i].body.userData.ghost();
        double.userData.paintedGhost = true;
      }
      else {
        double = clone(actors[m.i].body);
        double.traverse((o) => {
          if (o.isMesh) o.material = mist;
        });
      }
      ghost.add(double);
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
    const view = Math.max(
      12.3 + framing * 2.5,
      Math.min(21.4 + framing * 1.6, 14.4 + 5 * aspect) / aspect,
    );
    vfx.update(match, dt, compact);
    const feel = vfx.camera(vfx.stats.now),
      zoomed = view * feel.zoom;
    const w = zoomed * aspect;
    if (canvas.width !== W || canvas.height !== H)
      renderer.setSize(W, H, false);
    Object.assign(camera, {
      left: -w / 2 + feel.x,
      right: w / 2 + feel.x,
      top: zoomed / 2 + feel.y,
      bottom: -zoomed / 2 + feel.y,
    });
    camera.updateProjectionMatrix();
    const follow=match.size && !m.hp ? match.mages.find(a=>a.hp&&a.side===m.side)??m : m;
    const pull = Math.min(0.068, Math.max(0, (rad(m) - 18) * 0.01));
    for (let k of ["x", "z"]) {
      [focus[k], vel[k]] = spring(
        focus[k],
        vel[k],
        follow[k] * (1 - pull) +
          (k === "x" ? sin(m.yaw) : cos(m.yaw)) *
            (reduceMotion.matches ? 0 : 1.25),
        0.115,
        dt,
      );
    }
    camera.position.set(focus.x, 26, focus.z + 29);
    camera.lookAt(focus);
    light.color.set(colors[m.type]);
    light.position.set(m.x, 2.95, m.z);
    light.intensity = 6 + m.cast * 38 + m.guard * 6;
    const omega = jonswapParams(7, 17).peakOmega;
    ocean.material.uniforms.t.value = t * omega;
    circle.scale.setScalar(match.radius);
    veil.scale.set(match.radius, 1, match.radius);
    veil.material.uniforms.time.value = t * 1.8;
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
      o.position.set(seal.x, .73 + .08*sin(t*2+i) + seal.progress * .45, seal.z);
      o.rotation.y = .24*sin(t*1.7+i) + seal.progress*5;
    });
    pillars.forEach((o, i) => {
      o.visible = match.walls[i].hp > 0;
      o.userData.dial.rotation.y = t * (1 + (i % 3) * 0.3);
      o.userData.dial.position.y = 2.55 + 0.1 * sin(t * 2 + i);

      o.scale.y =
        clampWall(match.walls[i].hp) *
        (Math.abs(o.position.x - m.x) < 1.55 &&
        o.position.z - m.z > 0.2 &&
        o.position.z - m.z < 4
          ? 0.32
          : 1);
    });
    for (const a of match.mages) {
      const actor = actors[a.i];
      if (
        Math.abs(a.x - focus.x) > w * 0.5 + 3 ||
        Math.abs(a.z - focus.z) > view * 0.76 + 5
      ) {
        actor.base.visible = false;
        continue;
      }
      actor.animate(a, t, dt);
    }
    double.rotation.y = m.yaw;
    terrainEntities?.update(t,w,view);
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
    ghost.visible = !!match.echo;
    if (match.echo)
      ghost.position.set(match.echo.x, 0.04 + 0.04 * sin(9 * t), match.echo.z);
    for (let a of match.mages)
      if (a !== m && a.echo && a.echo.until > t) {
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
      if (e.kind === "nova" || e.kind === "reaction")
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
    disasters.update(match, t, dt);
    for (let h of match.hazards) {
      let o = get(orb, "#ff6538", h.x, h.left * 7, h.z);
      o.scale.set(1, 2.2, 1);
      o.rotation.z = t * 5;
    }
    for (let a of match.shots) {
      if(a.flightArt) continue;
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
    dust.material.uniforms.time.value = t;
    dust.material.uniforms.realm.value = match.arena;
    dust.position.set(focus.x * 0.45, 0, focus.z * 0.45);
    vfx.render(scene, camera, W, H, compact);
  }
  return {
    render,
    timeScale: (dt) => vfx.timeScale(dt),
    get feel() {
      return vfx.stats;
    },
    inspect3D: displayCase(renderer,scene.environment),
    portrait: atelier(renderer, scene.environment, (stage, index, type, schoolId = schoolForRig(index) ?? type,heroId) => {
      const mage = {
        i: 0,
        x: 0,
        z: 0,
        yaw: 0,
        type,
        baseType: type,
        schoolId,
        hp: 110,
        cast: 0,
        moving: false,
      };
      if(heroId) {
        mage.heroId=heroId;
        const actor=heroActor(stage,mage,true);
        actor.animate(mage,0.5,0);
        return actor;
      }
      const actor = wizard(
        stage,
        mage,
        rigs[index < 0 ? schools[schoolId].rig : index],
        true,
        { rig: index < 0 ? schools[schoolId].rig : index, house: schoolId, variant: signature(index) },
      );
      actor.animate(mage, 0.5, 0.35);
      return actor;
    }),
    async warm(match, compact) {
      // Force the first shader and texture work before the room clock starts.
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
    project(x, y, z) {
      let p = new V(x, y, z).project(camera);
      return [((1 + p.x) * canvas.width) / 2, ((1 - p.y) * canvas.height) / 2];
    },
  };
}
function clampWall(hp) {
  return 0.68 + 0.32 * Math.max(0, hp / 60);
}
