import { atelier } from "./atelier.js";
import { dressWarden } from "./wardens.js";
import { equipArmor } from "./armor.js";
import { embroideredMantle, detail, wardrobe } from "./regalia.js";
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
import { makeVFX } from "./vfx.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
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
  let [seal, tree, lantern, phoenix, shrimp, gate, fern, moss] =
    await Promise.all([
      model("seal", 1.19),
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
  const sky = new T.HemisphereLight(0xc4e4ff, 0x785980, 1.08);
  scene.add(sky);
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
  seal.traverse((o) => {
    if (o.isMesh) o.material = brass;
  });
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
    bloom = null;
  function post(W, H) {
    if (!composer) {
      // Keep hardware MSAA through the bloom chain; software rasterisers
      // (SwiftShader, llvmpipe) stall on multisampled float targets.
      const gl = renderer.getContext(),
        info = gl.getExtension("WEBGL_debug_renderer_info"),
        name = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
      composer = new EffectComposer(
        renderer,
        new T.WebGLRenderTarget(W, H, {
          type: T.HalfFloatType,
          samples: /swiftshader|llvmpipe|software/i.test(name) ? 0 : 4,
        }),
      );
      composer.addPass(new RenderPass(scene, camera));
      bloom = new UnrealBloomPass(new T.Vector2(W, H), 0.38, 0.32, 0.9);
      composer.addPass(bloom);
      composer.addPass(new OutputPass());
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
    blood = new T.Color("#ff8f86");
  let eclipseFlash = 0,
    eclipseSeen = false;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let framing = 0,
    framingSpeed = 0;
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
      let biome = arenas[match.arena];
      ocean.material.uniforms.biome.value = match.arena;
      reef.color.set(["#78859c", "#d6edff", "#6f4245"][match.arena]);
      inlay(ground.material, match);
      ground.material.color.set(biome.tint);
      rim.color.set(biome.sky);
      scene.fog.color.set(["#235170", "#32617a", "#83343c"][match.arena]);
      sun.color.set(["#ffe1b1", "#ccefff", "#ffb460"][match.arena]);
      baseFog.copy(scene.fog.color);
      baseSun.copy(sun.color);
      eclipseSeen = false;
      eclipseFlash = 0;
      pillars.forEach((p, i) =>
        p.position.set(match.walls[i].x, 0, match.walls[i].z),
      );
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
    const view = baseView * (1 - (cine.win ? 0.3 : 0.18) * lean);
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
    const quake = reduceMotion.matches ? 0 : vfx.shake(match, compact);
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
      3.15 * (1 - 0.34 * ec) * (1 - 0.45 * spot) * (1 - 0.3 * Math.min(1, phase * 2) * !cine.win) +
      2.2 * eclipseFlash * eclipseFlash;
    sun.color.copy(baseSun).lerp(blood, 0.38 * ec + 0.4 * eclipseFlash);
    sky.intensity = 1.08 * (1 - 0.28 * ec) * (1 - 0.35 * spot);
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
      o.position.set(seal.x, 0.09 + seal.progress * 0.45, seal.z);
      o.rotation.y = t * 0.52;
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
    dust.material.uniforms.time.value = t;
    dust.material.uniforms.realm.value = match.arena;
    dust.position.set(focus.x * 0.45, 0, focus.z * 0.45);
    if (compact) renderer.render(scene, camera);
    else {
      const fx = post(W, H);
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
