// node character-audit.mjs [git ref]   Measures every shipped character GLB
// against docs/character-standards.md. With a ref, audits that commit instead.
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import sharp from "sharp";
import * as T from "three";
import { io, lift, luma } from "./loom.mjs";

export const mages = Array.from({ length: 15 }, (_, i) => "mage" + String(i + 1).padStart(2, "0"));
export const wardens = ["drake-oath-01", "spider", "wraith-oath-09"];
export const outfits = ["cowl0", "cowl1", "cowl2", "raiment"];
export const all = [...mages, ...wardens, ...outfits];
const srgb = (x) => 255 * (x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055);
const linear = (x) => ((x /= 255), x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
// Weighted percentile of [value, weight] pairs.
function centile(list, q) {
  list.sort((a, b) => a[0] - b[0]);
  let left = list.reduce((s, x) => s + x[1], 0) * q;
  for (const [v, w] of list) if ((left -= w) <= 0) return v;
  return list.at(-1)?.[0] ?? 0;
}
const bytes = (name, ref) =>
  ref
    ? execFileSync("git", ["show", ref + ":assets/" + name + ".glb"], { maxBuffer: 1 << 26 })
    : fs.readFileSync(new URL("./assets/" + name + ".glb", import.meta.url));
const pixels = new Map();
async function raw(texture) {
  if (!texture) return;
  const key = texture.getImage();
  if (!pixels.has(key)) {
    const { data, info } = await sharp(key).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    pixels.set(key, { data, w: info.width, h: info.height });
  }
  return pixels.get(key);
}
let sheet;
export async function audit(name, ref) {
  const file = bytes(name, ref), d = await io.readBinary(new Uint8Array(file)), r = d.getRoot();
  if (!sheet) {
    const s = await io.readBinary(new Uint8Array(bytes("raiment", ref)));
    sheet = s.getRoot().listMaterials()[0];
  }
  const skin = r.listSkins()[0], rest = new T.Matrix4();
  if (skin)
    rest.fromArray(skin.listJoints()[0].getWorldMatrix()).multiply(new T.Matrix4().fromArray(skin.getInverseBindMatrices().getElement(0, [])));
  const out = {
    name, bytes: file.length, lods: {}, draws: {}, materials: new Set(), textures: 0, joints: skin?.listJoints().length ?? 0,
    badWeights: 0, influences: 0, degenerate: 0, fused: 0, edges: 0, badNormals: 0, missing: new Set(), clips: r.listAnimations().map((a) => a.getName()).sort(),
  };
  for (const t of r.listTextures()) out.textures = Math.max(out.textures, ...t.getSize());
  const density = [], stretch = [], albedo = [], metal = [], high = [], low = [], parts = {};
  let flat = 0, skinArea = 0;
  const top = new T.Box3(), v = new T.Vector3(), solids = [];
  for (const node of r.listNodes()) {
    if (!node.getMesh()) continue;
    const place = skin ? rest : new T.Matrix4().fromArray(node.getWorldMatrix());
    for (const p of node.getMesh().listPrimitives()) {
      const g = lift(p), lod = p.getExtras().lod ?? 0;
      for (let i = 0; i < g.position.length; i += 3) v.fromArray(g.position, i).applyMatrix4(place).toArray(g.position, i);
      const key = name === "raiment" ? node.getName() + ":" + lod : lod;
      out.lods[key] = (out.lods[key] ?? 0) + g.faces.length / 3;
      out.draws[key] = (out.draws[key] ?? 0) + 1;
      if (lod === 0) for (let i = 0; i < g.position.length; i += 3) top.expandByPoint(v.fromArray(g.position, i));
      solids.push([p.getMaterial(), g, lod, p]);
      (parts[lod] ??= []).push(g);
    }
  }
  const height = top.max.y - top.min.y;
  for (const [own, g, lod] of solids) {
    out.materials.add(own.getName());
    const mat = own.getName() === "Moonloom" ? sheet : own;
    const maps = { base: mat.getBaseColorTexture(), normal: mat.getNormalTexture(), orm: mat.getMetallicRoughnessTexture() };
    for (const [k, t] of Object.entries(maps)) if (!t || !g.uv) out.missing.add(own.getName() + ":" + (g.uv ? k : "uv"));
    if (g.weights && lod === 0)
      for (let i = 0; i < g.weights.length; i += 4) {
        const w = [...g.weights.subarray(i, i + 4)];
        if (w.reduce((a, b) => a + b) !== 255) out.badWeights++;
        out.influences = Math.max(out.influences, w.filter(Boolean).length);
      }
    for (let i = 0; i < g.normal.length; i += 3) if (Math.abs(Math.hypot(...g.normal.subarray(i, i + 3)) - 1) > 0.03) out.badNormals++;
    const base = await raw(maps.base), orm = await raw(maps.orm), tint = mat.getBaseColorFactor(), edges = new Map();
    const corner = (i) => [0, 1, 2].map((k) => Math.round(g.position[i * 3 + k] * 2e4)).join();
    for (let i = 0; i < g.faces.length; i += 3) {
      const f = g.faces.subarray(i, i + 3), [a, b, c] = [...f].map((k) => new T.Vector3().fromArray(g.position, k * 3));
      const e = b.clone().sub(a), q = c.clone().sub(a), cross = e.clone().cross(q), area = cross.length() / 2;
      if (area < 1e-10) { out.degenerate++; continue; }
      if (lod) continue;
      const id = [...f].map(corner);
      for (let k = 0; k < 3; k++) {
        const x = [id[k], id[(k + 1) % 3]].sort().join("|");
        edges.set(x, (edges.get(x) ?? 0) + 1);
      }
      skinArea += area;
      let sample = tint.slice(0, 3), metallic = mat.getMetallicFactor();
      if (g.uv && maps.base) {
        const [s0, t0, s1, t1, s2, t2] = [...f].flatMap((k) => [g.uv[k * 2] * base.w, g.uv[k * 2 + 1] * base.h]);
        const x = e.length(), qx = q.dot(e) / x, qy = (2 * area) / x;
        const Jxx = (s1 - s0) / x, Jyx = (t1 - t0) / x, Jxy = (s2 - s0 - Jxx * qx) / qy, Jyy = (t2 - t0 - Jyx * qx) / qy;
        const sum = Jxx ** 2 + Jxy ** 2 + Jyx ** 2 + Jyy ** 2, det = Math.abs(Jxx * Jyy - Jxy * Jyx);
        const root = Math.sqrt(Math.max(0, sum ** 2 / 4 - det ** 2)), hi = Math.sqrt(sum / 2 + root), lo = Math.sqrt(Math.max(0, sum / 2 - root));
        if (det < 1e-3) flat += area;
        else {
          density.push([Math.sqrt(det), area]);
          stretch.push([hi / Math.max(lo, 1e-6), area]);
        }
        const s = (s0 + s1 + s2) / 3, t = (t0 + t1 + t2) / 3;
        const o = ((((Math.floor(t) % base.h) + base.h) % base.h) * base.w + (((Math.floor(s) % base.w) + base.w) % base.w)) * 4;
        sample = sample.map((k, n) => k * linear(base.data[o + n]));
        if (orm) {
          const m = (Math.floor((o / 4 / base.w) * (orm.h / base.h)) * orm.w + Math.floor(((o / 4) % base.w) * (orm.w / base.w))) * 4;
          metallic *= orm.data[m + 2] / 255;
        }
      } else flat += area;
      if (g.color) sample = sample.map((k, n) => (k * [...f].reduce((z, j) => z + g.color[j * 4 + n], 0)) / 765);
      const shade = luma(...sample);
      (metallic > 0.5 ? metal : albedo).push([srgb(shade), area]);
      const y = ((a.y + b.y + c.y) / 3 - top.min.y) / height;
      // The game camera looks down 42 degrees, so weigh what it can see.
      const seen = area * Math.max(0, 0.67 * cross.y + 0.74 * Math.hypot(cross.x, cross.z)) / (2 * area);
      (y > 0.55 ? high : y < 0.35 ? low : []).push([shade, seen]);
    }
    if (!lod) for (const n of edges.values()) { out.edges++; if (n > 2) out.fused++; }
  }
  const total = (l) => l.reduce(([s, n], [x, w]) => [s + x * w, n + w], [0, 0]);
  Object.assign(out, {
    density: centile(density, 0.5), densityLow: centile(density, 0.05), stretch: centile(stretch, 0.95), flat: flat / skinArea,
    dark: albedo.reduce((s, [x, w]) => s + (x < 30) * w, 0) / skinArea, bright: albedo.reduce((s, [x, w]) => s + (x > 243) * w, 0) / skinArea,
    dullMetal: metal.length ? metal.reduce((s, [x, w]) => s + (x < 180) * w, 0) / metal.reduce((s, x) => s + x[1], 0) : 0,
    high: total(high), low: total(low), height, solid: parts[1] ?? parts[0],
  });
  return out;
}
// Mean reflectance above the waist over that below the knee-line, as seen by
// the game camera. Hats and mantles count toward the top; weakest school wins.
export function gradient(body, hats, raiment) {
  if (!hats) return body.high[0] / body.high[1] / (body.low[0] / body.low[1]);
  // Order0-2 share one file, so a third of its area dresses each actor. Hats
  // are stored at the 0.8 scale world.js gives them.
  return Math.min(...hats.map((hat) => {
    const list = [[body.high, 1], [hat.high, 0.32], [hat.low, 0.32], [raiment.high, 1 / 3], [raiment.low, 1 / 3]];
    const [s, n] = list.reduce(([s, n], [[x, w], k]) => [s + x * k, n + w * k], [0, 0]);
    return s / n / (body.low[0] / body.low[1]);
  }));
}
// Fills the game camera's view of a body at 88 px per world unit, 2.74 units
// tall, facing the same way. Two bodies' overlap over union is their likeness.
export function silhouette(a) {
  const N = 288, grid = new Uint8Array(N * N), k = (2.74 / a.height) * 88, yaw = 0.6, tilt = Math.atan2(26, 29);
  for (const g of a.solid) {
    const xy = new Float32Array((g.position.length / 3) * 2);
    for (let i = 0; i < g.position.length / 3; i++) {
      const [x, y, z] = g.position.subarray(i * 3, i * 3 + 3), X = x * Math.cos(yaw) + z * Math.sin(yaw), Z = z * Math.cos(yaw) - x * Math.sin(yaw);
      xy[i * 2] = N / 2 + X * k;
      xy[i * 2 + 1] = N - 50 - (y * Math.cos(tilt) - Z * Math.sin(tilt)) * k;
    }
    for (let i = 0; i < g.faces.length; i += 3) {
      const [a, b, c] = g.faces.subarray(i, i + 3), p = [a, b, c].map((j) => [xy[j * 2], xy[j * 2 + 1]]);
      const e = (m, n, x, y) => (n[0] - m[0]) * (y - m[1]) - (n[1] - m[1]) * (x - m[0]), s = Math.sign(e(p[0], p[1], ...p[2])) || 1;
      const xs = p.map((q) => q[0]), ys = p.map((q) => q[1]);
      for (let y = Math.max(0, Math.floor(Math.min(...ys))); y <= Math.min(N - 1, Math.max(...ys)); y++)
        for (let x = Math.max(0, Math.floor(Math.min(...xs))); x <= Math.min(N - 1, Math.max(...xs)); x++)
          if (s * e(p[0], p[1], x, y) >= -0.5 && s * e(p[1], p[2], x, y) >= -0.5 && s * e(p[2], p[0], x, y) >= -0.5) grid[y * N + x] = 1;
    }
  }
  return grid;
}
export function likeness(a, b) {
  let both = 0, either = 0;
  for (let i = 0; i < a.length; i++) { both += a[i] & b[i]; either += a[i] | b[i]; }
  return both / either;
}
if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const ref = process.argv[2], rows = [], shapes = [];
  let total = 0;
  const kit = Object.fromEntries(await Promise.all(outfits.map(async (n) => [n, await audit(n, ref)])));
  for (const n of all) {
    const a = await audit(n, ref);
    total += a.bytes;
    if (n.startsWith("mage")) shapes.push([n, silhouette(a)]);
    rows.push({ name: n, KB: a.bytes >> 10, tris: Object.values(a.lods).join("/"), draws: Object.values(a.draws).join("/"), mats: a.materials.size, tex: a.textures,
      "px/m": Math.round(a.density), stretch: +a.stretch.toFixed(1), "flat%": +(a.flat * 100).toFixed(1), "dark%": +(a.dark * 100).toFixed(1), "bright%": +(a.bright * 100).toFixed(1), "dullMetal%": +(a.dullMetal * 100).toFixed(0),
      value: +gradient(a, n.startsWith("mage") && [kit.cowl0, kit.cowl1, kit.cowl2], kit.raiment).toFixed(2), badW: a.badWeights, infl: a.influences, degen: a.degenerate, "fused%": +((100 * a.fused) / a.edges).toFixed(2), badN: a.badNormals, missing: a.missing.size });
  }
  console.table(rows);
  console.log("payload", total);
  const pairs = shapes.flatMap(([n, a], i) => shapes.slice(i + 1).map(([m, b]) => [likeness(a, b), n, m])).sort((a, b) => b[0] - a[0]);
  console.log("closest silhouettes", pairs.slice(0, 5).map(([v, a, b]) => a + "/" + b + " " + v.toFixed(3)).join(", "));
}
