// node tailor.mjs   Rebuilds assets/mage01-15.glb.
// Sculpts (head, coat, arms, props, skeleton, clips) come from SOURCE, the
// last commit that shipped the unmerged meshes. The lower body is authored
// here in metres against each skeleton; its cloth and metal use the Moonloom
// sheet baked by forge-sheet.py. Every mage ends as two draw calls.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import sharp from "sharp";
import * as T from "three";
import { EXTTextureWebP } from "@gltf-transform/extensions";
import { prune, dedup } from "@gltf-transform/functions";
import {
  io,
  lift,
  merge,
  reduce,
  cleanFaces,
  addPiece,
  finish,
  calibrate,
  project,
  sheet,
} from "./loom.mjs";
const SOURCE = "35bfe32";
const strips = (key) => sheet.strips[key];
const V = T.Vector3,
  { sin, cos, abs, min, max, PI, hypot } = Math,
  tau = PI * 2;
const clamp = T.MathUtils.clamp,
  smooth = T.MathUtils.smoothstep;
const metals = {
  gold: "f6cf98",
  silver: "e2ebf4",
  copper: "f5c4a8",
  bronze: "eccb9f",
  steel: "d3dbe6",
};
// cloth and lining follow each sculpt's own coat. cut picks the overcoat.
// prettier-ignore
const looks = [
  { cloth: "6a5f5c", lining: "b0603f", metal: "copper", gem: "ember", cut: "apron", hem: 0.2, folds: 9, dusk: 1 },
  { cloth: "59677e", lining: "86a9c4", metal: "silver", gem: "frost", cut: "coat", hem: 0.13, folds: 11, dusk: 1 },
  { cloth: "4c659c", lining: "b87a52", metal: "copper", gem: "storm", cut: "tails", hem: 0.3, folds: 10, dusk: 0.7 },
  { cloth: "456a9e", lining: "cfd6da", metal: "gold", gem: "frost", cut: "tiers", hem: 0.15, folds: 12, dusk: 0.44 },
  { cloth: "80644c", lining: "77649c", metal: "bronze", gem: "storm", cut: "petals", hem: 0.33, folds: 7, dusk: 0.42 },
  { cloth: "b5a78e", lining: "9c4c40", metal: "bronze", gem: "ember", cut: "train", hem: 0.24, folds: 9, dusk: 1 },
  { cloth: "6f6a48", lining: "8f9a5c", metal: "bronze", gem: "frost", cut: "petals", hem: 0.18, folds: 11, dusk: 0.68 },
  { cloth: "565b66", lining: "a0ab4c", metal: "gold", gem: "ember", cut: "tails", hem: 0.18, folds: 13, dusk: 1 },
  { cloth: "c4beb2", lining: "c9a052", metal: "gold", gem: "ember", cut: "coat", hem: 0.24, folds: 8, dusk: 1 },
  { cloth: "50588f", lining: "8f84c0", metal: "silver", gem: "storm", cut: "train", hem: 0.14, folds: 12, dusk: 1 },
  { cloth: "5a5b66", lining: "7c5c98", metal: "silver", gem: "storm", cut: "apron", hem: 0.13, folds: 13, dusk: 0.76 },
  { cloth: "8c3a48", lining: "5b5260", metal: "copper", gem: "ember", cut: "tiers", hem: 0.28, folds: 9, dusk: 0.28 },
  { cloth: "7c4a70", lining: "bd98ae", metal: "silver", gem: "storm", cut: "petals", hem: 0.26, folds: 14, dusk: 0.62 },
  { cloth: "42808a", lining: "c7a65c", metal: "gold", gem: "frost", cut: "coat", hem: 0.32, folds: 10, dusk: 0.7 },
  { cloth: "5d646e", lining: "c8743e", metal: "steel", gem: "ember", cut: "tails", hem: 0.24, folds: 8, dusk: 0.46 },
];
const raw = (image, w = 512, h = w) =>
  sharp(image)
    .resize(w, h, { fit: "fill" })
    .ensureAlpha()
    .raw()
    .toBuffer();
const pack = (data, size, channels, quality) =>
  sharp(data, { raw: { width: size, height: size, channels } })
    .webp({ quality, alphaQuality: 90, effort: 6 })
    .toBuffer();

// The Rime Sorcerer's alpha-cut beard cards and prop ribbons reused entire
// texture strips, regardless of their width. Keep each island centred in
// its own swatch, shrinking only the oversampled axis to match the other.
// A positive scale preserves the tangent frame and grain direction.
function fitStrips({ id: material, position, faces, uv }) {
  const parent = Int32Array.from({ length: uv.length / 2 }, (_, i) => i);
  function root(i) {
    while (parent[i] !== i) i = parent[i] = parent[parent[i]];
    return i;
  }
  for (let i = 0; i < faces.length; i += 3) {
    parent[root(faces[i])] = root(faces[i + 1]);
    parent[root(faces[i + 1])] = root(faces[i + 2]);
  }
  const islands = new Map();
  for (let i = 0; i < faces.length; i += 3) {
    const a = faces[i], b = faces[i + 1], c = faces[i + 2], id = root(a);
    if (!islands.has(id)) islands.set(id, { vertices: new Set(), ratios: [], area: 0 });
    const island = islands.get(id);
    island.vertices.add(a).add(b).add(c);
    const p = new V().fromArray(position, a * 3);
    const e = new V().fromArray(position, b * 3).sub(p);
    const f = new V().fromArray(position, c * 3).sub(p);
    const area = new V().crossVectors(e, f).length();
    // Surface gradient length times twice the area, common to both axes.
    const rate = (k) => e.clone().multiplyScalar(uv[c * 2 + k] - uv[a * 2 + k])
      .addScaledVector(f, uv[a * 2 + k] - uv[b * 2 + k]).length();
    const u = rate(0), v = rate(1);
    if (u && v && area) {
      island.ratios.push([u / v, area]);
      island.area += area;
    }
  }
  for (const { vertices, ratios, area } of islands.values()) {
    if (!area) continue;
    // Weighted median limits the influence of slivers after simplification.
    let left = area / 2;
    const [ratio] = ratios.sort(([a], [b]) => a - b).find(([, w]) => (left -= w) <= 0);
    // Bracer panels have painted borders. Crop only the narrow, tiling trims.
    if (material === "props" && ratio >= 1 / 2.5 && ratio <= 2.5) continue;
    const axis = ratio > 1 ? 0 : 1;
    const scale = min(ratio, 1 / ratio);
    const values = Array.from(vertices, i => uv[i * 2 + axis]);
    const centre = (min(...values) + max(...values)) / 2;
    for (const i of vertices) {
      const k = i * 2 + axis;
      uv[k] = centre + (uv[k] - centre) * scale;
    }
  }
}

const list = process.argv[2]?.split(",").map(Number) ?? [...looks.keys()];
let grand = 0;
for (const which of list) {
  const look = looks[which],
    name = "mage" + String(which + 1).padStart(2, "0");
  const d = await io.readBinary(
    new Uint8Array(
      execFileSync("git", ["show", SOURCE + ":assets/" + name + ".glb"], {
        maxBuffer: 1 << 26,
      }),
    ),
  );
  const r = d.getRoot(),
    skin = r.listSkins()[0],
    joints = skin.listJoints(),
    old = r.listMeshes()[0];
  const J = (n) => {
    const i = joints.findIndex((x) => x.getName() === n);
    if (i < 0) throw Error(n);
    return i;
  };
  const pos = (n) =>
    new V().setFromMatrixPosition(
      new T.Matrix4().fromArray(joints[J(n)].getWorldMatrix()),
    );
  // Rest-pose metres from stored vertex space. One matrix serves all joints.
  const rest = new T.Matrix4()
    .fromArray(joints[0].getWorldMatrix())
    .multiply(
      new T.Matrix4().fromArray(skin.getInverseBindMatrices().getElement(0, [])),
    );
  const h = pos("hips").y;
  const turn = new T.Matrix3().getNormalMatrix(rest);

  // --- Sculpt ------------------------------------------------------------
  const arms = new Set(
    joints
      .map((j, i) => [j.getName(), i])
      .filter(([n]) => /upperarm|forearm|hand|thumb|fingers/.test(n))
      .map(([, i]) => i),
  );
  const pieces = [];
  for (const p of old.listPrimitives()) {
    const mat = p.getMaterial(),
      id = mat.getName();
    if (/^(Vesper brocade|Chased alloy|Enamel)$/.test(id)) continue;
    const g = lift(p),
      n = g.position.length / 3,
      v = new V();
    for (let i = 0; i < n; i++) {
      v.fromArray(g.position, i * 3).applyMatrix4(rest).toArray(g.position, i * 3);
      v.fromArray(g.normal, i * 3).applyMatrix3(turn).normalize().toArray(g.normal, i * 3);
      if (g.tangent) {
        v.fromArray(g.tangent, i * 4).applyMatrix3(turn).normalize();
        v.toArray(g.tangent, i * 4);
      }
    }
    // Connected pieces, joined by position across UV seams.
    const parent = new Int32Array(n).map((_, i) => i),
      find = (i) => {
        while (parent[i] !== i) i = parent[i] = parent[parent[i]];
        return i;
      },
      spots = new Map();
    for (let i = 0; i < n; i++) {
      const k = [0, 1, 2].map((a) => Math.round(g.position[i * 3 + a] * 4000)).join();
      if (spots.has(k)) parent[find(i)] = find(spots.get(k));
      else spots.set(k, i);
    }
    for (let i = 0; i < g.faces.length; i += 3) {
      parent[find(g.faces[i])] = find(g.faces[i + 1]);
      parent[find(g.faces[i + 1])] = find(g.faces[i + 2]);
    }
    const floor = new Map();
    for (let i = 0; i < n; i++) {
      const k = find(i);
      floor.set(k, min(floor.get(k) ?? 9, g.position[i * 3 + 1]));
    }
    // Remove the ragged remnants of the old trousers and skirt. Whole props
    // hanging from the belt, arms and staffs stay.
    const armed = (i) => {
      let w = 0;
      for (let k = 0; k < 4; k++)
        if (arms.has(g.joints[i * 4 + k])) w += g.weights[i * 4 + k];
      return w > 127;
    };
    // Crown ornaments would pierce the school hat, which hides this area.
    // Chimneys, books and baskets stand behind the brim; thin rods run under it.
    const skull = pos("head"),
      brow = skull.y * 1.1,
      rear = [7, 9].includes(which) ? 0.45 : 0.13;
    const crowned = (i) => {
      const [x, y, z] = g.position.subarray(i * 3, i * 3 + 3);
      return y > brow && abs(x) < 0.17 && z > skull.z - rear && z < skull.z + 0.25 && !armed(i);
    };
    const faces = [],
      stub = [];
    for (let i = 0; i < g.faces.length; i += 3) {
      const f = [...g.faces.subarray(i, i + 3)];
      if (which !== 1 && f.every(crowned)) continue;
      // A long face that crosses the brow line stops there.
      if (which !== 1 && rear > 0.2)
        for (const a of f)
          if (crowned(a)) stub.push(a);
      const whole = floor.get(find(f[0])) > h * 0.72,
        high = f.every((a) => g.position[a * 3 + 1] > h * 0.99);
      if (whole || high || f.every(armed)) faces.push(...f);
    }
    if (!faces.length) continue;
    for (const a of stub) g.position[a * 3 + 1] = brow;
    g.faces = cleanFaces(new Uint32Array(faces), g.position);
    pieces.push({ id, mat, ...g });
  }

  // Tiny untextured sculpt parts move to the shared sheet with real relief.
  const forged = [];
  const rebuilt = {
    "reconstructed-terra": ["leather", "c07a58", 1],
    "reconstructed-edge": ["leather", "7a5a48", 1],
    "reconstructed-leather": ["leather", "6b5548", 1],
    "reconstructed-iron": ["hammer", "cdd3da", 0.45],
    "reconstructed-teal": ["twill", "42808a", 1],
    "reconstructed-brass": ["hammer", "f6cf98", 1],
    collar: ["twill", "59677e", 0.35],
  };
  const body = [];
  for (const g of pieces) {
    const rule = rebuilt[g.id];
    if (rule) forged.push(project(g, ...rule));
    else body.push(g);
  }

  // --- One atlas per sculpt ------------------------------------------------
  const main = body.find((g) => g.id === "oath-" + name.slice(4) + "-sorcerer");
  const size = which === 1 ? 1024 : 512;
  let base, normal, orm, glow;
  const image = (g, k) => g.mat["get" + k + "Texture"]()?.getImage();
  const swatches = [];
  if (which !== 1) {
    base = await raw(image(main, "BaseColor"));
    orm = await raw(image(main, "MetallicRoughness"));
    // Occlusion lives in R of the same image; without one it reads white.
    normal = image(main, "Normal");
    glow = image(main, "Emissive");
    // Find free 6 px squares for eye colours. Coverage is dilated by 2 px.
    const used = new Uint8Array(size * size);
    for (let i = 0; i < main.faces.length; i += 3) {
      const q = [0, 1, 2].map((k) => {
        const s = main.faces[i + k] * 2;
        return [main.uv[s] * size, main.uv[s + 1] * size];
      });
      const x0 = max(0, Math.floor(min(...q.map((a) => a[0])) - 2)),
        x1 = min(size - 1, Math.ceil(max(...q.map((a) => a[0])) + 2));
      const y0 = max(0, Math.floor(min(...q.map((a) => a[1])) - 2)),
        y1 = min(size - 1, Math.ceil(max(...q.map((a) => a[1])) + 2));
      for (let y = y0; y <= y1; y++) used.fill(1, y * size + x0, y * size + x1 + 1);
    }
    for (let y = 1; y < size - 9 && swatches.length < 2; y += 2)
      for (let x = 1; x < size - 9 && swatches.length < 2; x += 2) {
        let free = true;
        for (let j = 0; j < 8 && free; j++)
          for (let i = 0; i < 8; i++) if (used[(y + j) * size + x + i]) free = false;
        if (free) {
          swatches.push([x, y]);
          for (let j = 0; j < 8; j++) used.fill(1, (y + j) * size + x, (y + j) * size + x + 8);
        }
      }
  } else {
    // Rime Sorcerer ships six images. Compose them into one 1K atlas.
    const pick = (id) => body.find((g) => g.id === id);
    base = Buffer.alloc(size * size * 4, 255);
    orm = Buffer.alloc(size * size * 4, 255);
    normal = Buffer.alloc(size * size * 4, 255);
    for (let i = 0; i < orm.length; i += 4) {
      orm[i + 1] = 180;
      orm[i + 2] = 0;
      normal[i] = normal[i + 1] = 128;
    }
    const places = {
      art: [0, 0, 512, 512, 0.7],
      // A 2:1 slot fits the bracers without cropping their painted borders.
      props: [512, 0, 512, 256, 0.5],
      human_skin: [0, 512, 512, 512, 0.55],
      beard: [512, 512, 256, 512, 0.75],
      "oath-02-sorcerer": [768, 512, 256, 256, 0.6],
      beard_core: [768, 768, 128, 256, 0.8],
      human_eyes: [896, 768, 128, 128, 0.15],
      human_brows: [896, 896, 64, 128, 0.8],
      human_lashes: [960, 896, 64, 128, 0.8],
    };
    for (const [id, [X, Y, w, t, rough]] of Object.entries(places)) {
      const g = pick(id);
      if (!g) continue;
      const sources = [
        [base, image(g, "BaseColor")],
        [normal, image(g, "Normal")],
        [orm, image(g, "MetallicRoughness")],
      ];
      for (const [target, picture] of sources) {
        let data = picture && (await raw(picture, w, t));
        if (!data && target === base && id === "art") {
          // The coat lost its colour image: dye it, using roughness as wear.
          const wear = await raw(image(g, "MetallicRoughness"), w, t);
          data = Buffer.alloc(w * t * 4, 255);
          for (let i = 0; i < data.length; i += 4) {
            const q = 0.72 + 0.5 * (wear[i + 1] / 255) * (wear[i] / 255);
            data[i] = 66 * q;
            data[i + 1] = 79 * q;
            data[i + 2] = 104 * q;
          }
        }
        for (let y = 0; y < t; y++)
          for (let x = 0; x < w; x++) {
            const o = ((Y + y) * size + X + x) * 4;
            if (data) data.copy(target, o, (y * w + x) * 4, (y * w + x) * 4 + 4);
            else if (target === orm) orm[o + 1] = 255 * rough;
          }
      }
      for (const part of body.filter((q) => q.id === id))
        for (let i = 0; i < part.uv.length; i += 2) {
          part.uv[i] = (X + 0.75 + clamp(part.uv[i], 0, 1) * (w - 1.5)) / size;
          part.uv[i + 1] = (Y + 0.75 + clamp(part.uv[i + 1], 0, 1) * (t - 1.5)) / size;
        }
    }
    // Hair cards carry most of this file. The camera sees them at 60 pixels.
    // At 4,200 coat faces the simplifier collapses across the cuff UV seams.
    const budget = { beard: 3600, human_skin: 3000, human_eyes: 500, beard_core: 300, props: 1300, art: 4900 };
    for (const g of body) if (budget[g.id]) g.faces = reduce(g.faces, g, budget[g.id]);
    for (const g of body) if (g.id === "beard" || g.id === "props") fitStrips(g);
    normal = await pack(normal, size, 4, 82);
  }
  calibrate(base, orm);
  let eye = 0;
  for (const g of body) {
    if (!/iris|pupil/.test(g.id)) continue;
    const [x, y] = swatches[eye++] ?? (() => { throw Error("No free atlas texels in " + name); })();
    const tone = g.id === "iris" ? [96, 74, 52] : [34, 32, 36];
    for (let j = 0; j < 8; j++)
      for (let i = 0; i < 8; i++) {
        const o = ((y + j) * size + x + i) * 4;
        base.set(tone, o);
        orm.set([255, 60, 0], o);
      }
    g.uv = new Float32Array((g.position.length / 3) * 2);
    for (let i = 0; i < g.uv.length; i += 2) {
      g.uv[i] = (x + 4) / size;
      g.uv[i + 1] = (y + 4) / size;
    }
  }
  const sculpt = merge(body.map(({ id, mat, ...g }) => g));
  // Valve's value gradient: light at the head and chest, falling to the feet.
  const high = max(...sculpt.position.filter((_, i) => i % 3 === 1));
  for (let i = 0; i < sculpt.color.length / 4; i++) {
    const y = sculpt.position[i * 3 + 1],
      k = 0.8 + 0.2 * smooth(y, h * 0.85, h * 1.45);
    for (let c = 0; c < 3; c++) sculpt.color[i * 4 + c] = max(150, sculpt.color[i * 4 + c]) * k;
  }

  // How far belts, baskets and tool loops reach behind the waist. The mantle
  // in world.js hangs outside this depth.
  let back = 0;
  for (let i = 0; i < sculpt.position.length; i += 3) {
    const [x, y, z] = sculpt.position.subarray(i, i + 3);
    if (abs(x) < 0.2 && y > h * 0.9 && y < h * 1.32) back = max(back, -z);
  }
  r.listScenes()[0].setExtras({ back: Math.round(back * 1000) / 1000 });

  // --- Wardrobe ------------------------------------------------------------
  const dye = (hex) => new T.Color("#" + hex);
  const cloth = dye(look.cloth),
    lining = dye(look.lining),
    metal = dye(metals[look.metal]),
    leather = dye("7a6152"),
    boot = dye("5d4a44"),
    white = dye("ffffff");
  const parts = [];
  // Rows of [Vector3, weights, shade]. Sheet runs around, or along with turn.
  function sew(rows, strip, color, { closed = false, turn: along = false, fit = false, flip = false } = {}) {
    if (closed) rows = rows.map((r) => [...r, r[0]]);
    const n = rows.length,
      m = rows[0].length,
      [a, b] = strips(strip),
      tall = ((b - a - 4) / sheet.size) * sheet.metres;
    const R = Array(m).fill(0),
      L = Array(n).fill(0);
    for (let i = 1; i < m; i++)
      R[i] = R[i - 1] + rows.reduce((s, q) => s + q[i][0].distanceTo(q[i - 1][0]), 0) / n;
    for (let j = 1; j < n; j++)
      L[j] = L[j - 1] + rows[j].reduce((s, q, i) => s + q[0].distanceTo(rows[j - 1][i][0]), 0) / m;
    const [U, W] = along ? [L, R] : [R, L];
    // A narrow trim shrinks the whole strip, so its length shrinks to match.
    let turns = (U.at(-1) / sheet.metres) * (fit ? clamp(tall / max(W.at(-1), 1e-6), 1, 4) : 1);
    // Skirt-sized rings close on a whole tile. Smaller ones keep their density.
    if (closed && !along && turns > 0.6) turns = max(1, Math.round(turns));
    const span = max(W.at(-1), 1e-6),
      cover = fit ? 1 : min(1, span / tall);
    const g = {
      position: new Float32Array(n * m * 3),
      normal: new Float32Array(n * m * 3),
      uv: new Float32Array(n * m * 2),
      color: new Uint8Array(n * m * 4).fill(255),
      joints: new Uint8Array(n * m * 4),
      weights: new Uint8Array(n * m * 4),
      faces: [],
    };
    const bright = /plate|hammer|rope/.test(strip) ? 0.88 : 0;
    rows.forEach((q, j) =>
      q.forEach(([p, w, shade = 1], i) => {
        shade = max(shade, bright);
        const o = j * m + i;
        p.toArray(g.position, o * 3);
        g.uv[o * 2] = ((along ? L[j] : R[i]) / max(U.at(-1), 1e-6)) * turns;
        const s = (1 - cover) / 2 + ((along ? R[i] : L[j]) / span) * cover;
        g.uv[o * 2 + 1] = (a + 2 + s * (b - a - 4)) / sheet.size;
        [color.r, color.g, color.b].forEach(
          (c, k) => (g.color[o * 4 + k] = Math.round(clamp(c * shade, 0, 1) * 255)),
        );
        // Exact unorm8 sum: the largest influence absorbs the rounding.
        const pairs = w.filter((x) => x[1] > 0.004).sort((x, y) => y[1] - x[1]).slice(0, 4),
          sum = pairs.reduce((s, x) => s + x[1], 0);
        let left = 255;
        pairs.forEach(([joint, amount], k) => {
          g.joints[o * 4 + k] = joint;
          left -= g.weights[o * 4 + k] = Math.round((amount / sum) * 255);
        });
        g.weights[o * 4] += left;
        if (i && j) {
          const f = [o - m - 1, o - m, o, o - m - 1, o, o - 1];
          g.faces.push(...(flip ? f.reverse() : f));
        }
      }),
    );
    const geo = new T.BufferGeometry()
      .setAttribute("position", new T.BufferAttribute(g.position, 3))
      .setIndex(g.faces);
    geo.computeVertexNormals();
    g.normal.set(geo.attributes.normal.array);
    if (closed)
      for (let j = 0; j < n; j++) {
        const s = j * m * 3,
          e = (j * m + m - 1) * 3,
          q = new V().fromArray(g.normal, s).add(new V().fromArray(g.normal, e)).normalize();
        q.toArray(g.normal, s);
        q.toArray(g.normal, e);
      }
    g.faces = cleanFaces(new Uint32Array(g.faces), g.position);
    parts.push(Object.assign(g, { metal: bright > 0 }));
  }
  const hips = [[J("hips"), 1]];
  const lathe = (rows, cols, fn) =>
    Array.from({ length: rows }, (_, j) =>
      Array.from({ length: cols }, (_, i) => fn(j, (i / cols) * tau)),
    );

  // Measure the sculpt's waist so the belt always sits just outside it.
  let wx = 0.15,
    wz = 0.12;
  {
    const xs = [], zs = [];
    for (let i = 0; i < sculpt.position.length / 3; i++) {
      const [x, y, z] = sculpt.position.subarray(i * 3, i * 3 + 3);
      if (y < h * 0.97 || y > h * 1.11) continue;
      let w = 0;
      for (let k = 0; k < 4; k++)
        if (/hips|spine/.test(joints[sculpt.joints[i * 4 + k]].getName())) w += sculpt.weights[i * 4 + k];
      if (w < 200) continue;
      if (abs(z) < 0.08) xs.push(abs(x));
      if (abs(x) < 0.08) zs.push(abs(z));
    }
    const q = (a) => a.sort((x, y) => x - y)[Math.floor(a.length * 0.9)] ?? 0;
    wx = clamp(q(xs) + 0.012, 0.15, 0.205);
    wz = clamp(q(zs) + 0.012, 0.125, 0.185);
  }

  // Legs: trousers, laced boots and greaves with loops packed at the knee.
  for (const side of ["L", "R"]) {
    const shin = J("shin." + side), thigh = J("thigh." + side), foot = J("foot." + side), toe = J("toe." + side);
    const knee = pos("shin." + side), ankle = pos("foot." + side), top = pos("thigh." + side), tip = pos("toe." + side);
    const bend = (t) => { const k = smooth(t, -0.13, 0.13); return [[shin, 1 - k], [thigh, k]]; };
    const leg = [-0.42, -0.2, -0.12, -0.06, 0, 0.06, 0.12, 0.25, 0.6, 1];
    const girth = [0.052, 0.062, 0.062, 0.061, 0.06, 0.063, 0.067, 0.074, 0.088, 0.092];
    sew(lathe(leg.length, 10, (j, a) => {
      const t = leg[j], c = t < 0 ? knee.clone().lerp(ankle, -t) : knee.clone().lerp(top, t);
      return [c.add(new V(sin(a) * girth[j] * h, 0, cos(a) * girth[j] * h * 1.06)), bend(t), 0.55 + 0.2 * max(0, t)];
    }), "twill", cloth, { closed: true });
    // [height, half width, front, back] in hip heights.
    const last = [[0.026, 0.045, 0.099, 0.05], [0.055, 0.044, 0.09, 0.047], [0.082, 0.041, 0.066, 0.045], [0.11, 0.039, 0.046, 0.044],
      [0.15, 0.044, 0.05, 0.051], [0.2, 0.047, 0.047, 0.056], [0.25, 0.055, 0.056, 0.063], [0.31, 0.057, 0.055, 0.063], [0.36, 0.061, 0.06, 0.066]];
    const tread = (y, w, front, back, a, out = 0) => {
      const c = cos(a);
      const center = y < 0.12 ? new V(ankle.x, y * h, ankle.z + 0.01) : new V().lerpVectors(ankle, knee, clamp((y * h - ankle.y) / (knee.y - ankle.y), 0, 1)).setY(y * h);
      const p = center.add(new V(sin(a) * (w * 1.12 * (1 - 0.18 * max(0, c) ** 6 * (y < 0.09)) + out) * h, 0, c * ((c > 0 ? front : back) * 1.12 + out) * h));
      const flex = y < 0.09 ? smooth(p.z, (ankle.z + tip.z) / 2, tip.z + 0.03) * 0.8 : 0;
      const rise = smooth(y * h, ankle.y - 0.01 * h, ankle.y + 0.06 * h);
      return [p, [[foot, (1 - rise) * (1 - flex)], [toe, (1 - rise) * flex], [shin, rise]]];
    };
    const mix = (y) => {
      const k = clamp(last.findIndex((r) => r[0] >= y), 1, last.length - 1), [p, q] = [last[k - 1], last[k]], t = clamp((y - p[0]) / (q[0] - p[0]), 0, 1);
      return p.map((x, i) => (i ? x + (q[i] - x) * t : y));
    };
    const hoop = (rows, count = 14) => lathe(rows.length, count, (j, a) => {
      const [y, out, shade] = rows[j];
      return [...tread(...mix(y), a, out), shade];
    });
    sew(hoop(last.map(([y]) => [y, 0, 0.72 + 0.5 * y])), "leather", boot, { closed: true });
    // Welted sole, two buckled straps and a turned-down cuff.
    sew(hoop([[0.003, 0.002, 0.62], [0.02, 0.009, 0.62], [0.029, 0.009, 0.8], [0.032, -0.002, 0.8]]), "leather", boot, { closed: true });
    for (const y of [0.115, 0.215])
      sew(hoop([[y - 0.014, 0.001, 0.9], [y - 0.011, 0.008, 1], [y + 0.011, 0.008, 1], [y + 0.014, 0.001, 0.9]]), "leather", leather, { closed: true, fit: true });
    sew(hoop([[0.3, 0.006, 0.9], [0.302, 0.014, 0.95], [0.355, 0.016, 1.05], [0.372, 0.008, 1.05], [0.366, -0.004, 0.8]]), "leather", leather, { closed: true, fit: true });
    const out = side === "L" ? 1 : -1;
    // Steel toe cap over the front of the last.
    sew([0.03, 0.05, 0.066, 0.08].map((y, j) => Array.from({ length: 9 }, (_, i) => {
      const a = (i / 4 - 1) * (0.95 - 0.1 * j), [, w, front, back] = mix(y);
      return [...tread(y, w, front - 0.004 * j, back, a, 0.005), 0.75 + 0.06 * j];
    })), "hammer", metal, { fit: true, flip: true });
    // Shin guard: front half shell with a rolled rim.
    const guard = [[0.2, 0.052], [0.42, 0.062], [0.64, 0.068], [0.82, 0.066], [0.9, 0.073]];
    sew(guard.map(([t, w], j) => Array.from({ length: 9 }, (_, i) => {
      const u = i / 4 - 1, a = u * (1.25 - 0.25 * abs(t - 0.5));
      const peak = 0.012 * (1 - abs(u)) ** 2 + (j === 4 ? 0.01 * (1 - abs(u)) : 0);
      return [ankle.clone().lerp(knee, t).add(new V(sin(a) * (w + 0.02) * h, 0.03 * h * (1 - u * u) * (t - 0.4), cos(a) * (w + 0.024 + peak) * h)), [[shin, 1]], 0.6 + 0.35 * t];
    })), "plate", metal, { fit: true, flip: true });
  }

  // Skirt field shared by the robe and every overcoat layer.
  const N = look.folds, warp = which * 1.7;
  const gather = (a) => {
    const b = a + 0.22 * sin(2 * a + warp) + 0.1 * sin(5 * a + 2 * warp);
    return abs(cos((N * b) / 2)) ** 0.75 - 0.45 + 0.16 * cos(3 * b + warp);
  };
  const waistY = 1.03;
  function skirtPoint(a, y, layer, flare = 1) {
    // y in hip heights. Cloth hangs from the belt, then swings outward.
    const d = clamp((waistY - y) / (waistY - 0.1), 0, 1);
    const spread = (0.05 * smooth(d, 0, 0.22) + 0.115 * d ** 1.25) * flare;
    const pleat = (0.004 + 0.034 * d ** 0.8) * gather(a);
    const gap = layer * (0.02 + 0.026 * d);
    const rx = wx + (spread * 0.92 + pleat + gap) * h,
      rz = wz + (spread * 1.02 + pleat + gap) * h;
    const p = new V(sin(a) * rx, y * h, cos(a) * rz - (0.03 + 0.07 * max(0, -cos(a))) * d * h);
    // Near leg leads, far leg and pelvis damp it. The shin takes the hem.
    const s = 0.5 + 0.5 * clamp(sin(a) * 2.1, -1, 1) * smooth(abs(sin(a)), 0, 0.55);
    const swing = smooth(d, 0.02, 0.5) * (0.74 + 0.16 * abs(sin(a)));
    // The rear calf folds back in a stride, so cloth behind it follows the shin.
    const lower = smooth(0.64 - y, 0, 0.42) * (0.5 + 0.42 * smooth(-cos(a), -0.2, 0.6));
    const w = [[J("hips"), 1 - swing]];
    if (s > 0.02) w.push([J("thigh.L"), swing * s * (1 - lower * (s > 0.98))]);
    if (s < 0.98) w.push([J("thigh.R"), swing * (1 - s) * (1 - lower * (s < 0.02))]);
    if (s > 0.98) w.push([J("shin.L"), swing * lower]);
    else if (s < 0.02) w.push([J("shin.R"), swing * lower]);
    else w.push([J(s > 0.5 ? "shin.L" : "shin.R"), swing * lower * abs(2 * s - 1) * 0.6]);
    return [p, w, d, gather(a)];
  }
  const hemShade = (d, fold) => (1.08 - 0.58 * d) * (0.86 + 0.3 * fold);
  // A finished panel: face, corded hem with thickness, optional side borders.
  function panel({ from: a0, to: a1, top = waistY, bottom, layer, flare = 1, color, strip = "twill", rows = 8, cols, sides = true, trim = 0.03 }) {
    const closed = a1 - a0 > tau - 0.01;
    cols ??= max(6, Math.round(((a1 - a0) / tau) * max(44, N * 4)));
    const count = closed ? cols : cols + 1,
      A = (i) => a0 + ((a1 - a0) * i) / cols,
      end = typeof bottom === "function" ? bottom : () => bottom;
    const at = (i, u, out = 0) => {
      const a = A(i), y = top + (end(a) - top) * u, q = skirtPoint(a, y, layer, flare);
      q[0].add(new V(sin(a) * out * h, 0, cos(a) * out * h));
      return [q[0], q[1], hemShade(q[2], q[3])];
    };
    const line = (n) => Array.from({ length: count }, (_, i) => n(i));
    sew(Array.from({ length: rows + 1 }, (_, j) => line((i) => at(i, j / rows))), strip, color, { closed, flip: true });
    const lift = trim / max(0.1, top - end((a0 + a1) / 2));
    sew([[1 - lift, 0.001], [1 - lift * 0.6, 0.008], [1 + lift * 0.1, 0.008], [1 + lift * 0.1, -0.006]].map(([u, o]) =>
      line((i) => { const q = at(i, u, o); q[2] = 0.86; return q; })), "rope", metal, { closed, fit: true, flip: true });
    if (!closed && sides)
      for (const [edge, dir] of [[0, 1], [cols, -1]])
        sew(Array.from({ length: rows + 1 }, (_, j) => [0, 0.55, 0.75].map((k, n) => {
          const a = A(edge) + dir * k * 0.075, y = top + (end(A(edge)) - top) * (j / rows), q = skirtPoint(a, y, layer, flare);
          q[0].add(new V(sin(a), 0, cos(a)).multiplyScalar(h * [0.002, 0.009, 0.001][n]));
          return [q[0], q[1], 0.95 - 0.25 * q[2]];
        })), "rope", metal, { turn: true, fit: true, flip: dir > 0 });
  }
  const hem = look.hem;
  const wave = (a) => 0.02 * cos(N * a) + 0.018 * sin(3 * a + warp);
  // Under-robe, split at the front so the stride reads.
  panel({ from: 0, to: tau, bottom: (a) => hem + wave(a) + 0.1 * max(0, cos(a)) ** 8, layer: 0, color: look.cut === "apron" || look.cut === "petals" ? cloth : lining, rows: 9 });
  const cuts = {
    // Full-length coat, open in front.
    coat: () => panel({ from: 0.46, to: tau - 0.46, bottom: (a) => hem + 0.08 + wave(a), layer: 1, flare: 1.12, color: cloth, strip: "brocade" }),
    // Swallowtails: short hips, long split back.
    tails: () => {
      for (const s of [1, -1])
        panel({ from: s > 0 ? 0.62 : PI + 0.06, to: s > 0 ? PI - 0.06 : tau - 0.62, layer: 1.1, flare: 1.16, color: cloth, strip: "brocade",
          bottom: (a) => 0.66 - (0.66 - hem + 0.03) * smooth(-cos(a), -0.45, 0.75) + wave(a) });
    },
    // Three flounces, each shorter and fuller than the last.
    tiers: () => [0.34, 0.62].forEach((k, i) =>
      panel({ from: 0.34, to: tau - 0.34, bottom: (a) => 1.03 - (1.03 - hem) * (0.98 - k) + wave(a), layer: 1 + i, flare: 1.1 + 0.12 * i, color: cloth, strip: i ? "brocade" : "twill", rows: 6 })),
    // Overlapping pointed tassets.
    petals: () => {
      const count = 7;
      for (let i = 0; i < count; i++) {
        const c = (tau * (i + 0.5)) / count, w = tau / count * 0.62;
        panel({ from: c - w, to: c + w, layer: 1 + (i % 2) * 0.55, flare: 1.14, color: i % 2 ? cloth : lining, strip: i % 2 ? "brocade" : "twill", rows: 6, cols: 8,
          bottom: (a) => (i % 2 ? 0.42 : 0.5) + 0.2 * abs((a - c) / w) ** 1.6 });
      }
    },
    // One hip bare, the other carried down to a train.
    train: () => panel({ from: 0.1, to: tau - 0.75, layer: 1.1, flare: 1.14, color: cloth, strip: "brocade",
      bottom: (a) => 0.78 - (0.74 - hem) * smooth(a, 0.2, 4.4) + wave(a) }),
    // Working apron with a rear kilt.
    apron: () => {
      panel({ from: 1.0, to: tau - 1.0, bottom: (a) => 0.52 + wave(a) + 0.09 * cos(2 * a), layer: 1, flare: 1.1, color: lining, strip: "brocade", rows: 6 });
    },
  };
  cuts[look.cut]();

  // Front stole on top, following the same cloth field.
  const wide = { coat: 0.2, tails: 0.23, tiers: 0.2, petals: 0.26, train: 0.24, apron: 0.52 }[look.cut],
    drop = look.cut === "apron" ? 0.34 : hem + 0.16;
  panel({ from: -wide, to: wide, layer: look.cut === "tiers" ? 2.4 : 1.8, bottom: (a) => drop + 0.1 * abs(a / wide) ** 1.5, color: look.cut === "apron" ? dye("8a6a54") : cloth,
    strip: look.cut !== "apron" ? "brocade" : look.hem < 0.15 ? "twill" : "leather", rows: 7, cols: 8 });

  // Sash, tooled belt, buckle, and a purse or phials on one hip.
  const belt = (y, out, shade = 1) => (_, a) => [new V(sin(a) * (wx + out * h), (y + 0.012 * cos(a)) * h, cos(a) * (wz + out * h)), hips, shade];
  const bands = [[0.985, 0.012], [0.995, 0.026], [1.03, 0.03], [1.062, 0.026], [1.075, 0.01]];
  sew(lathe(bands.length, 28, (j, a) => belt(bands[j][0] + 0.004 * sin(4 * a + j), bands[j][1] + 0.003 * cos(6 * a + 2 * j), 0.95)(j, a)), "twill", lining, { closed: true });
  const strap = [[1.004, 0.028], [1.008, 0.039], [1.042, 0.039], [1.046, 0.028]];
  sew(lathe(strap.length, 28, (j, a) => belt(...strap[j])(j, a)), "leather", leather, { closed: true, fit: true });
  function gem(center, out, w, t, strip = look.gem, bone = hips) {
    const z = out.clone().normalize(), x = new V(0, 1, 0).cross(z).normalize(), y = z.clone().cross(x);
    const flat = min(1, w / 0.024); // small studs stay low domes
    const ring = (s, d) => Array.from({ length: 6 }, (_, i) => {
      const a = (i / 6) * tau;
      return [center.clone().addScaledVector(x, sin(a) * w * s).addScaledVector(y, cos(a) * t * s).addScaledVector(z, d * flat), bone];
    });
    sew([ring(1.35, -0.006), ring(1.4, 0.006), ring(1.2, 0.014), ring(1, 0.01)], "hammer", metal, { closed: true, flip: true });
    sew([ring(1, 0.009), ring(0.92, 0.018), ring(0.5, 0.03), ring(0.02, 0.03)], strip, white, { closed: true, flip: true });
  }
  gem(new V(0, 1.035 * h, wz + 0.044 * h), new V(0, 0.05, 1), 0.027, 0.036);
  for (const a of [0.55, -0.55, 1.1, -1.1, 2.1, -2.1])
    gem(new V(sin(a) * (wx + 0.04 * h), (1.025 + 0.012 * cos(a)) * h, cos(a) * (wz + 0.04 * h)), new V(sin(a), 0, cos(a)), 0.009, 0.01, "hammer");
  for (const side of ["L", "R"]) {
    const ankle = pos("foot." + side), knee = pos("shin." + side), out = side === "L" ? 1 : -1;
    for (const y of [0.115, 0.215]) {
      const c = ankle.clone().lerp(knee, clamp((y * h - ankle.y) / (knee.y - ankle.y), 0, 1)).setY(y * h);
      gem(c.add(new V(out * 0.049 * h, 0, 0.034 * h)), new V(out, 0, 0.7), 0.011, 0.012, "hammer", [[J("shin." + side), 1]]);
    }
  }
  const flank = which % 2 ? 1 : -1;
  if (which % 3) {
    const base = skirtPoint(flank * 1.0, 0.94, 2.4);
    const box = [[0, 0.6], [0.02, 1], [0.07, 1.05], [0.1, 1], [0.112, 0.7]];
    sew(box.map(([y, s]) => Array.from({ length: 10 }, (_, i) => {
      const a = (i / 10) * tau, c = base[0].clone();
      c.y = (0.885 + y) * h;
      return [c.add(new V(flank * abs(cos(a)) * 0 + sin(a) * 0.036 * s, 0, cos(a) * 0.05 * s)), hips, 0.8 + y];
    })), "leather", leather, { closed: true, fit: true });
    gem(base[0].clone().setY(0.945 * h).add(new V(flank * 0.036, 0, 0.012)), new V(flank, 0, 0.3), 0.008, 0.01, "hammer");
  } else
    for (let i = 0; i < 3; i++) {
      const c = skirtPoint(flank * (0.8 + i * 0.28), 0.93, 2.6)[0];
      const vial = [[-0.052, 0.002], [-0.046, 0.013], [0, 0.015], [0.014, 0.008], [0.03, 0.009], [0.034, 0.002]];
      sew(vial.map(([y, w]) => Array.from({ length: 7 }, (_, k) => [c.clone().add(new V(sin((k / 7) * tau) * w, y, cos((k / 7) * tau) * w)), hips])),
        ["frost", "ember", "storm"][(which + i) % 3], white, { closed: true });
    }
  // Cloth and leather darken toward the feet until the chest wins at game
  // distance. Metal keeps its reflectance.
  for (const g of parts)
    if (!g.metal)
      for (let i = 0; i < g.color.length / 4; i++) {
        const k = look.dusk + (1 - look.dusk) * smooth(g.position[i * 3 + 1], h * 0.45, h * 1.02);
        for (let c = 0; c < 3; c++) g.color[i * 4 + c] = max(min(6, g.color[i * 4 + c]), g.color[i * 4 + c] * k);
      }
  const wardrobe = merge([...parts, ...forged]);

  // --- Write ---------------------------------------------------------------
  const p = [sculpt, wardrobe];
  let far = 0;
  for (const g of p) for (const x of g.position) far = max(far, abs(x));
  far *= 1.0005;
  // Vertices are stored in shared rest-pose metres / far.
  const bind = new T.Matrix4(), ibm = new Float32Array(joints.length * 16);
  joints.forEach((j, i) =>
    bind.fromArray(j.getWorldMatrix()).invert().multiply(new T.Matrix4().makeScale(far, far, far)).toArray(ibm, i * 16));
  skin.getInverseBindMatrices().setArray(ibm);
  const holder = r.listNodes().find((n) => n.getMesh() === old);
  for (const q of old.listPrimitives()) { old.removePrimitive(q); q.dispose(); }
  d.createExtension(EXTTextureWebP).setRequired(true);
  const picture = (id, img) => d.createTexture(id).setMimeType("image/webp").setImage(img);
  const ormT = picture("orm", await pack(orm, size, 4, 84));
  const skinMat = d.createMaterial("Sculpt").setMetallicFactor(1).setRoughnessFactor(1).setDoubleSided(true)
    .setBaseColorTexture(picture("base", await pack(base, size, 4, 86)))
    .setNormalTexture(picture("normal", Buffer.isBuffer(normal) ? normal : normal))
    .setMetallicRoughnessTexture(ormT).setOcclusionTexture(ormT);
  if (glow) skinMat.setEmissiveTexture(picture("glow", glow)).setEmissiveFactor([1, 1, 1]);
  if (which === 1) skinMat.setAlphaMode("MASK").setAlphaCutoff(0.42);
  const loomMat = d.createMaterial("Moonloom").setExtras({ sheet: "raiment" }).setDoubleSided(true);
  const counts = [[skinMat, sculpt], [loomMat, wardrobe]].map(([m, g]) => {
    const n = g.faces.length / 3;
    return addPiece(d, old, m, g, [g.faces, reduce(g.faces, g, n * 0.5), reduce(g.faces, g, n * 0.25)], far);
  });
  if (!holder) throw Error("Mesh node");
  await d.transform(dedup({ propertyTypes: ["Texture", "Material"] }), prune({ keepExtras: true, keepAttributes: true }));
  r.getAsset().generator = "Aetherion sculpt / Moonfall tailor.mjs";
  finish(d);
  await io.write("assets/" + name + ".glb", d);
  const kb = fs.statSync("assets/" + name + ".glb").size >> 10;
  grand += kb;
  console.log(name, look.cut, "sculpt", counts[0].join("/"), "wardrobe", counts[1].join("/"), "waist", wx.toFixed(3), wz.toFixed(3), kb + " KB");
}
console.log("total", grand, "KB");
