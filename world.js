import { variation, pose, spring, union } from "./adapt.js";
import brick from "./bricks.json" with { type: "json" };
import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import baked from "./baked.json" with { type: "json" };
import { colors, rad, dist, arenas } from "./sim.js";
import { sampleKeys } from "./combat.js";
import { jonswapParams } from "./water.js";
import { frameAt } from "./sakuga.js";
import { files, noise, lut } from "./resources.js";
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
  ctx.globalAlpha = 0.52;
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
  ctx.globalAlpha = 0.86;
  ctx.drawImage(atlas, 0, 0, 2048, 2048);
  let map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return new T.MeshStandardMaterial({
    map,
    bumpMap: map,
    bumpScale: 0.035,
    roughness: 0.72,
  });
}
const gold = "#da9950",
  dark = "#192039",
  trim = "#ffe199";
function wizard(root, m, staff) {
  let base = group(root),
    body = group(base),
    robe = group(body),
    cloth = m.i ? ["#293fad", "#a92820", "#70278f"][m.type] : "#143456",
    scarf = m.i ? colors[m.type] : "#fb3722";
  let shadow = mesh(
    base,
    geo("shadow", () => new T.CircleGeometry(0.71, 30)),
    new T.MeshBasicMaterial({
      color: 0x020716,
      transparent: true,
      opacity: 0.55,
    }),
    0,
    0.023,
    0.06,
  );
  shadow.rotation.x = -Math.PI / 2;
  cyl(robe, 0.28, 0.58, 1.14, cloth, 0.74);
  cyl(robe, 0.56, 0.59, 0.09, gold, 0.19);
  cyl(robe, 0.36, 0.4, 0.15, gold, 0.96);
  for (let i = 0; i < 10; i++) {
    let q = (tau * i) / 10;
    cyl(
      robe,
      0.058,
      0.14,
      1,
      cloth,
      0.685,
      0.4 * sin(q),
      0.4 * cos(q),
      5,
    ).rotation.set(-0.26 * cos(q), 0, 0.26 * sin(q));
  }
  stone(robe, 0, 1.54, 0, 0.38, "#101327");
  for (let x of [-0.11, 0.11]) stone(robe, x, 1.55, 0.34, 0.043, "!#fff5a1");
  cyl(robe, 0.43, 0.49, 0.21, scarf, 1.32);
  cyl(robe, 0.72, 0.81, 0.1, dark, 1.8);
  cyl(robe, 0.8, 0.81, 0.025, gold, 1.76);
  cyl(robe, 0.22, 0.49, 0.55, cloth, 2.08);
  cyl(robe, 0.4, 0.46, 0.095, gold, 1.94);
  cyl(robe, 0.09, 0.235, 0.38, cloth, 2.49, -0.09).rotation.z = 0.49;
  cyl(robe, 0, 0.105, 0.31, cloth, 2.68, -0.31).rotation.z = 1.15;
  stone(robe, 0, 1.31, 0.45, 0.115, "!" + colors[m.type]);
  let arm = group(body, 0.4, 1.27, 0.04);
  cyl(arm, 0.19, 0.23, 0.54, cloth, -0.09, 0.1).rotation.z = 0.51;
  cyl(robe, 0.18, 0.24, 0.62, cloth, 1.08, -0.43).rotation.z = -0.5;
  let wand = staff.clone();
  wand.scale.x *= 1.55;
  wand.scale.z *= 1.55;
  wand.position.set(0.47, -0.96, 0.14);
  arm.add(wand);
  const spark = stone(arm, 0.47, 1.18, 0.14, 0.138, "!" + colors[m.type]);
  let tail = cyl(body, 0.15, 0.06, 1.28, scarf, 1.15, -0.24, -0.87, 5);
  tail.rotation.x = 1.28;
  for (let i = 0; i < 14; i++) {
    const a = (tau * i) / 14;
    stone(
      robe,
      0.673 * Math.sin(a),
      1.845,
      0.673 * Math.cos(a),
      i % 2 ? 0.031 : 0.052,
      gold,
    );
    const edge = cyl(
      robe,
      0.012,
      0.019,
      0.72,
      gold,
      0.57,
      0.5 * Math.sin(a),
      0.5 * Math.cos(a),
      4,
    );
    edge.rotation.set(-0.26 * Math.cos(a), 0, 0.26 * Math.sin(a));
  }
  const band = cyl(robe, 0.232, 0.258, 0.05, gold, 2.32);
  const halo = mesh(
    arm,
    geo("wandhalo", () => new T.TorusGeometry(0.267, 0.028, 6, 26)),
    gold,
    0.47,
    1.18,
    0.14,
  );
  batch(robe);
  let ward = mesh(
    base,
    geo("bubble", () => new T.IcosahedronGeometry(1.44, 1)),
    new T.MeshBasicMaterial({
      wireframe: true,
      color: colors[m.type],
      transparent: true,
      opacity: 0.35,
    }),
    0,
    1.16,
  );
  let mark = ring(base, 0.86, 0.056, "!" + (m.i ? "#ff725e" : "#73ffe8"));
  body.scale.setScalar(m.i ? Math.min(1, m.height / 1.97) : 1.08);
  body.traverse((o) => {
    if (o.isMesh) o.castShadow = true;
  });
  return { base, body, tail, arm, ward, mark, spark, halo };
}
function portal(root, x, z, i) {
  let g = group(root, x, 0, z);
  cyl(g, 1.14, 1.22, 0.35, dark, 0.17);
  cyl(g, 0.92, 1.1, 0.2, gold, 0.4);
  cyl(g, 0.75, 0.9, 1.72, "#45506b", 1.35, 0, 0, 8);
  cyl(g, 0.87, 0.77, 0.17, gold, 2.17);
  cyl(g, 0.99, 0.85, 0.24, dark, 2.36);
  for (let j = 0; j < 8; j++) {
    let a = (tau * (j + 0.5)) / 8;
    let o = cyl(
      g,
      0.055,
      0.055,
      1.32,
      "!#f4b857",
      1.36,
      0.77 * sin(a),
      0.77 * cos(a),
      4,
    );
  }
  let crystal = mesh(
    g,
    geo("spire", () => new T.OctahedronGeometry(0.4)),
    "!#8cf9ff",
    0,
    2.95,
  );
  crystal.scale.y = 1.55;
  batch(g);
  return g;
}
export async function makeWorld(canvas) {
  let renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
  });
  const loader = new GLTFLoader();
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
  let [staff, tree, lantern, phoenix, shrimp, gate, seal, fern, moss] =
    await Promise.all([
      model("staff", 2.18),
      model("tree", 6),
      model("light", 1.04),
      model("phoenix", 4.5),
      model("shrimp", 1.9),
      model("gate", 5.7),
      model("seal", 2.05),
      model("fern", 1.72),
      model("moss", 2.5),
    ]);
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-16, 16, 10, -10, 0.1, 160);
  scene.background = new T.Color("#122437");
  scene.fog = new T.FogExp2("#235170", 0.009);
  scene.add(new T.HemisphereLight(0xd4efff, 0x7872ac, 1.4));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  let sun = new T.DirectionalLight(0xffe1b1, 2.3);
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
      fragmentShader: `varying vec2 p; uniform float t;uniform float biome;void main(){float r=length(p);float f=sin(p.x*2.+t)+cos(p.y*3.+sin(p.x*3.+t)+t*.8)+sin(r*2.-2.*t);float a=exp(-abs(r-33.)*.19);vec3 shallow=biome>1.5?vec3(1.,.28,.02):biome>.5?vec3(.42,.89,1.):vec3(.05,.61,.64);
vec3 deep=biome>1.5?vec3(.22,.011,.02):vec3(.035,.085,.16);
gl_FragColor=vec4(mix(deep,shallow,a*(.62+.12*f))+smoothstep(2.6,3.,f)*.32,1.);}`,
    }),
    0,
    -1.16,
  );
  ocean.rotation.x = -Math.PI / 2;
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
  seal.traverse((o) => {
    if (o.isMesh)
      o.material = new T.MeshStandardMaterial({
        color: 0xffba55,
        metalness: 0.34,
        roughness: 0.4,
      });
  });

  for (let i = 0; i < 144; i++) {
    let a = (i * tau) / 144,
      x = 32.3 * sin(a),
      z = 32.3 * cos(a);
    let o = stone(decor, x, -1.18, z, 1.25 + rng() * 0.62, "#31405a");
    o.rotation.x = a;
    if (i % 6 === 0) {
      let l = lantern.clone();
      l.position.set(x * 0.98, 0.35, z * 0.98);
      scene.add(l);
      stone(decor, x * 0.98, 1.04, z * 0.98, 0.19, "!#ffd16f");
    }
    if (i % 4 === 0) {
      let t = tree.clone();
      t.position.set(x * 1.08, -1, z * 1.08);
      t.rotation.y = a;
      t.scale.multiplyScalar(z > 10 ? 0.48 : 0.6 + rng() * 0.7);
      stone(decor, t.position.x, -1.55, t.position.z, 1.38, "#304461");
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
  let pillars = baked.pillars.map(([x, z], i) => portal(scene, x, z, i));
  for (let o of pillars) {
    let p = seal.clone();
    p.position.y = 2.54;
    p.rotation.y = 0.78;
    o.add(p);
  }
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
  cyl(ghost, 0.24, 0.54, 1.4, mist, 0.85);
  cyl(ghost, 0.75, 0.8, 0.1, mist, 1.72);
  cyl(ghost, 0.04, 0.46, 0.9, mist, 2.18);
  ring(ghost, 0.85, 0.04, "!#96fff4");
  let light = new T.PointLight(0x62caff, 10, 6, 2);
  scene.add(light);
  const rim = new T.DirectionalLight(0x93e8ff, 1.5);
  rim.position.set(4, 7, 12);
  scene.add(rim);
  let actors = [],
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
      ground.material.color.set(biome.tint);
      rim.color.set(biome.sky);
      scene.fog.color.set(["#235170", "#32617a", "#83343c"][match.arena]);
      sun.color.set(["#ffe1b1", "#ccefff", "#ffb460"][match.arena]);
      pillars.forEach((p, i) =>
        p.position.set(match.walls[i].x, 0, match.walls[i].z),
      );
      renderer.shadowMap.enabled = !compact;
      light.visible = !compact;

      actors.forEach((o) => {
        scene.remove(o.base);
        o.body.children[0].traverse((part) => {
          if (part.isMesh) part.geometry.dispose();
        });
        o.ward.material.dispose();
        o.base.children[1].material.dispose();
      });
      actors = match.mages.map((a) =>
        wizard(scene, { ...a, i: a.i === m.i ? 0 : 1 }, staff),
      );
      vel.set(0, 0, 0);
      focus.set(m.x, 0, m.z);
    }
    let view =
        Math.max(
          17,
          (Math.min(32, 25 + Math.max(0, 1.4 - W / H) * 5) * H) / W,
        ) +
        Math.max(0, m.guard) * 0.6,
      w = (view * W) / H;
    if (canvas.width !== W || canvas.height !== H)
      renderer.setSize(W, H, false);
    Object.assign(camera, {
      left: -w / 2,
      right: w / 2,
      top: view / 2,
      bottom: -view / 2,
    });
    camera.updateProjectionMatrix();
    for (let k of ["x", "z"]) {
      [focus[k], vel[k]] = spring(focus[k], vel[k], m[k], 0.062, dt);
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
      12 * sin(t * 0.21),
      5 + sin(t * 2),
      12 * cos(t * 0.21),
    );
    phoenix.rotation.y = Math.PI / 2 + t * 0.21;
    phoenix.rotation.z = 0.2 * sin(t * 2);
    shrimp.position.set(34 * sin(t * 0.24), -0.88, 34 * cos(t * 0.24));
    shrimp.rotation.y = t * 0.24;
    shrimp.rotation.z = 0.1 * sin(t * 4);
    pillars.forEach((o, i) => {
      o.visible = match.walls[i].hp > 0;
      o.scale.y =
        clampWall(match.walls[i].hp) *
        (Math.abs(o.position.x - m.x) < 1.55 &&
        o.position.z - m.z > 0.2 &&
        o.position.z - m.z < 4
          ? 0.32
          : 1);
    });
    for (let a of match.mages) {
      let { base, body, tail, arm, ward, mark, spark, halo } = actors[a.i];
      ward.material.color.set(colors[a.type]);
      halo.rotation.y = t * 2;
      halo.rotation.z = t * 3;
      spark.material = geo(
        "spark" + a.type,
        () => new T.MeshBasicMaterial({ color: colors[a.type] }),
      );
      spark.scale.setScalar(0.135 + 0.03 * sin(5 * t) + 0.25 * a.cast);

      base.visible = a.hp > 0;
      base.position.set(a.x, 0, a.z);
      body.rotation.y +=
        Math.atan2(
          Math.sin(a.yaw - body.rotation.y),
          Math.cos(a.yaw - body.rotation.y),
        ) *
        (1 - Math.exp(-dt * 26));
      body.rotation.z = a.stun ? 0.14 * sin(t * 40) : 0.024 * sin(t * 3 + a.i);
      body.position.y = 0.07 + 0.065 * sin(t * (a.moving ? 10 : 3) + a.i);
      body.rotation.x = pose(a.moving ? 0.14 : 0, -0.16, a.cast * 4);
      tail.rotation.z = 0.26 * sin(t * 6);
      arm.rotation.x = sampleKeys(
        [
          [0, [0]],
          [0.07, [1.03]],
          [0.21, [-0.36]],
        ],
        a.cast,
      )[0];
      ward.visible = a.guard > 0;
      mark.scale.setScalar(1 + 0.04 * sin(t * 5));
    }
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
    for (let f of match.fields) {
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
          colors[f.type],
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
      let o = get(orb, colors[a.type], a.x, 1.12, a.z);
      if (a.type === 1) o.scale.set(0.71, 0.71, 1.15);
      else if (a.type === 2) o.scale.set(0.26, 0.27, 2);
      else o.scale.set(0.34, 0.34, 1.6);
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
    renderer.render(scene, camera);
  }
  return {
    render,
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
