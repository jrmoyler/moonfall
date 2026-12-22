// node brood.mjs [drake-oath-01 spider wraith-oath-09]
// Rebuild selected Wardens (default all) from the source sculpts in Git.
// Hide, scales, claws and glow share an atlas. Drake wings get a mirrored panel;
// untextured regalia moves to the Moonloom sheet. Skeleton and clips stay.
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import sharp from "sharp";
import * as T from "three";
import { prune, dedup } from "@gltf-transform/functions";
import { io, lift, merge, reduce, cleanFaces, addPiece, finish, calibrate, project } from "./loom.mjs";

const SOURCE = "35bfe32";
// Mean reflectance of each sculpt layer, sRGB. Order follows the source.
// prettier-ignore
const brood = {
  "drake-oath-01": { body: "6b5750", secondary: "9c4a38", accent: "d08850", glow: "ff8a3c", light: [1, 0.36, 0.08] },
  spider: { body: "5d7470", secondary: "6d5c86", accent: "d9c48e", glow: "8cf0c0", light: [0.3, 1, 0.62] },
  "wraith-oath-09": { body: "eadfca", secondary: "646c96", accent: "ddb468", glow: "b49cf0", light: [0.34, 0.2, 0.72] },
};
const regalia = [["enamel", "8d9cc0", 1], ["hammer", "f6cf98", 1], ["brocade", "7a5698", 1]];
// Relief grown over the body from rest-pose position, so it has no seams.
// cell: size in metres. The drake is five metres long and gets a 2K atlas.
const relief = {
  "drake-oath-01": { size: 2048, cell: 0.062, depth: 0.007, kind: "scale" },
  spider: { size: 1024, cell: 0.03, depth: 0.0022, kind: "pit" },
  "wraith-oath-09": { size: 1792, cell: 0.034, depth: 0.0022, kind: "grain" },
};
const hash = (x, y, z, k) => {
  let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1274126177) ^ Math.imul(k + 11, 2147483647 - 58);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
};
// Nearest and second-nearest jittered lattice points in 3D.
function cells(x, y, z) {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z);
  let a = 9, b = 9;
  for (let i = -1; i < 2; i++)
    for (let j = -1; j < 2; j++)
      for (let k = -1; k < 2; k++) {
        const u = X + i, v = Y + j, w = Z + k;
        const q = Math.hypot(u + 0.15 + 0.7 * hash(u, v, w, 0) - x, v + 0.15 + 0.7 * hash(u, v, w, 1) - y, w + 0.15 + 0.7 * hash(u, v, w, 2) - z);
        if (q < a) [a, b] = [q, a];
        else if (q < b) b = q;
      }
  return [a, b];
}
const forms = {
  // Domed plates with a deep groove; larger scutes along the belly line.
  scale: (x, y, z) => { const [a, b] = cells(x, y, z), g = T.MathUtils.smoothstep(b - a, 0.02, 0.28); return [g * (1 - 0.45 * a), g]; },
  // Bristle sockets in smooth chitin.
  pit: (x, y, z) => { const [a] = cells(x, y, z), p = 1 - T.MathUtils.smoothstep(a, 0.12, 0.3); return [1 - p, 1 - 0.5 * p]; },
  // Long fibres and hairline checks, stretched upright like old bone.
  grain: (x, y, z) => { const [a, b] = cells(x * 1.6, y * 0.28, z * 1.6), g = T.MathUtils.smoothstep(b - a, 0, 0.16); return [g, 0.55 + 0.45 * g]; },
};
// In the sculpt the same few islands cover the entire wing, and some cross
// the body UVs. Project both sides of both wings onto a common rest-pose
// plane. The plane follows the average wing normal, rotated to fit the panel.
function wingPanel(g, rest) {
  const n = new T.Vector3(0.72, -0.55, 0.42).normalize();
  const u = new T.Vector3(0, 0, 1).cross(n).normalize().applyAxisAngle(n, 78 * Math.PI / 180);
  const v = n.clone().cross(u);
  const points = Array.from({ length: g.position.length / 3 }, (_, i) => {
    const p = new T.Vector3().fromArray(g.position, 3 * i).applyMatrix4(rest);
    p.x = Math.abs(p.x);
    return new T.Vector2(p.dot(u), p.dot(v));
  });
  const box = new T.Box2().setFromPoints(points);
  const span = Math.max(...box.getSize(new T.Vector2()).toArray());
  points.forEach((p, i) => p.sub(box.min).multiplyScalar(0.96 / span).addScalar(0.02).toArray(g.uv, 2 * i));

  const size = 896;
  const base = Buffer.alloc(size * size * 4, 255), normal = Buffer.alloc(base.length), orm = Buffer.alloc(base.length);
  const height = new Float32Array(size * size);
  // Tension lines radiate from the wing joint and taper toward the scallops.
  // Fold a second, much finer set of capillaries around the supporting ribs.
  const ribs = [[0, 0], [0.02, 0.44], [0.17, 0.75], [0.53, 0.93], [0.95, 0.98]]
    .map(([x, y]) => Math.atan2(y - 0.17, x - 0.68));
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const s = ((x + 0.5) / size - 0.02) / 0.96 - 0.68;
      const t = ((y + 0.5) / size - 0.02) / 0.96 - 0.17;
      const r = Math.hypot(s, t), a = Math.atan2(t, s);
      const d = Math.min(...ribs.map((angle) => Math.abs(Math.sin(a - angle)))) * r;
      const rib = Math.exp(-d * (64 + r * 80));
      const f = Math.sin(a * 48 + 0.48 * Math.sin(r * 16 + a * 5));
      const fibre = Math.sin(a * 182 + 2 * f + 0.9 * Math.cos(r * 29)) * T.MathUtils.smoothstep(r, 0.10, 0.28);
      const [near, next] = cells(37 * s, 37 * t, 0.7 * f);
      const vein = 1 - T.MathUtils.smoothstep(next - near, 0.005, 0.14);
      const o = y * size + x, i = 4 * o;
      height[o] = 3.5 * rib + 0.65 * f + 0.23 * fibre + 0.52 * vein;
      const tone = 204 - 70 * rib - 22 * vein + 14 * f + 7 * fibre - 22 * r;
      base[i] = tone + 10;
      base[i + 1] = tone;
      base[i + 2] = tone - 9;
      orm[i] = 245 - 51 * rib - 24 * vein;
      orm[i + 1] = 156 + 29 * rib + 12 * f - 19 * vein;
      orm[i + 3] = 255;
    }
  for (let o = 0; o < height.length; o++) {
    const dx = ((height[o - 1] ?? height[o]) - (height[o + 1] ?? height[o])) / 2;
    const dy = ((height[o + size] ?? height[o]) - (height[o - size] ?? height[o])) / 2;
    const k = 127.5 / Math.hypot(dx, dy, 1);
    normal[4 * o] = 127.5 + k * dx;
    normal[4 * o + 1] = 127.5 + k * dy;
    normal[4 * o + 2] = 127.5 + k;
    normal[4 * o + 3] = 255;
  }
  return { base, normal, orm, size };
}
const linear = (x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
const requested = process.argv.slice(2);
for (const name of requested)
  if (!Object.hasOwn(brood, name)) throw new Error("Unknown Warden: " + name);
for (const [name, dyes] of Object.entries(brood)) {
  if (requested.length && !requested.includes(name)) continue;
  const d = await io.readBinary(
    new Uint8Array(execFileSync("git", ["show", SOURCE + ":assets/" + name + ".glb"], { maxBuffer: 1 << 26 })),
  );
  const r = d.getRoot(), mesh = r.listMeshes()[0], skin = r.listSkins()[0];
  const parts = mesh.listPrimitives().map((p) => ({ mat: p.getMaterial(), ...lift(p) }));
  const { size, cell, depth, kind: form } = relief[name], atlas = parts[0].mat;
  const raw = (t) => sharp(t.getImage()).resize(size, size, { kernel: "lanczos3" }).ensureAlpha().raw().toBuffer();
  const base = await raw(atlas.getBaseColorTexture()), orm = await raw(atlas.getMetallicRoughnessTexture());
  const normal = await raw(atlas.getNormalTexture());
  const rest = new T.Matrix4()
    .fromArray(skin.listJoints()[0].getWorldMatrix())
    .multiply(new T.Matrix4().fromArray(skin.getInverseBindMatrices().getElement(0, [])));
  const unit = new T.Vector3().setFromMatrixScale(rest).x;
  const box = new T.Box3().setFromArray(parts.flatMap((g) => [...g.position]));
  const mask = Buffer.alloc(size * size * 3);
  // Height in texels, carve tone, and coverage, written per UV triangle.
  const bump = new Float32Array(size * size), carve = new Float32Array(size * size).fill(1), hit = new Uint8Array(size * size);
  const wing = name.startsWith("drake") && parts.find((g) => g.mat.getName() === "secondary");
  for (const g of parts) {
    if (g === wing || !g.mat.getBaseColorTexture() || g.mat.getName() === "glow") continue;

    for (let i = 0; i < g.faces.length; i += 3) {
      const f = [...g.faces.subarray(i, i + 3)], p = f.map((k) => [g.uv[k * 2] * size, g.uv[k * 2 + 1] * size]);
      const q = f.map((k) => new T.Vector3().fromArray(g.position, k * 3).applyMatrix4(rest));
      const cross = (a, b, x, y) => (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]), area = cross(p[0], p[1], ...p[2]);
      if (!area) continue;
      const surface = q[1].clone().sub(q[0]).cross(q[2].clone().sub(q[0])).length();
      const texels = Math.min(400, Math.sqrt(Math.abs(area) / Math.max(surface, 1e-9)));
      const xs = p.map((v) => v[0]), ys = p.map((v) => v[1]), pad = 3 / Math.sqrt(Math.abs(area));
      for (let y = Math.max(0, Math.floor(Math.min(...ys)) - 2); y <= Math.min(size - 1, Math.max(...ys) + 2); y++)
        for (let x = Math.max(0, Math.floor(Math.min(...xs)) - 2); x <= Math.min(size - 1, Math.max(...xs) + 2); x++) {
          const w = [cross(p[1], p[2], x + 0.5, y + 0.5) / area, cross(p[2], p[0], x + 0.5, y + 0.5) / area];
          w.push(1 - w[0] - w[1]);
          const inside = Math.min(...w) > -1e-3, o = y * size + x;
          if (Math.min(...w) < -pad || (!inside && hit[o])) continue;
          const at = [0, 1, 2].map((k) => (q[0].getComponent(k) * w[0] + q[1].getComponent(k) * w[1] + q[2].getComponent(k) * w[2]) / cell);
          const [height, tone] = forms[form](...at);
          bump[o] = height * depth * texels;
          carve[o] = tone;
          if (inside) hit[o] = 1;
        }
    }
  }
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const o = y * size + x, i = o * 4;
      if (hit[o] && x && y && x < size - 1 && y < size - 1) {
        const dx = (bump[o + 1] - bump[o - 1]) / 2, dy = (bump[o + size] - bump[o - size]) / 2;
        const n = new T.Vector3(normal[i] / 127.5 - 1 - Math.max(-1.2, Math.min(1.2, dx)), normal[i + 1] / 127.5 - 1 + Math.max(-1.2, Math.min(1.2, dy)), Math.max(0.1, normal[i + 2] / 127.5 - 1)).normalize();
        normal[i] = 127.5 * (n.x + 1);
        normal[i + 1] = 127.5 * (n.y + 1);
        normal[i + 2] = 127.5 * (n.z + 1);
      }
      const k = 0.62 + 0.38 * carve[o];
      for (let c = 0; c < 3; c++) base[i + c] *= k;
      orm[i] *= 0.5 + 0.5 * carve[o];
      orm[i + 1] = Math.min(255, orm[i + 1] * (1.18 - 0.3 * carve[o]) + 8);
    }
  calibrate(base, orm);
  const hide = [], forged = [], wings = [];
  for (const g of parts) {
    const kind = g.mat.getName(), textured = g.mat.getBaseColorTexture();
    const n = g.position.length / 3;
    g.color ??= new Uint8Array(n * 4).fill(255);
    g.faces = cleanFaces(g.faces, g.position);
    delete g.tangent;
    if (!textured) {
      const [strip, dye, limit] = regalia[forged.length];
      const { mat, ...geo } = g;
      forged.push(project(geo, strip, dye, limit, unit));
      continue;
    }
    // Use the mirrored membrane panel's neutral tone instead of sampling
    // its old sculpt UVs. Other layers use their mean atlas texel.
    let sum = 0, tone = 0;
    for (let i = 0; i < n; i++) {
      if (g !== wing) {
        const x = Math.min(size - 1, Math.max(0, Math.floor(g.uv[i * 2] * size)));
        const y = Math.min(size - 1, Math.max(0, Math.floor(g.uv[i * 2 + 1] * size)));
        sum += linear(base[(y * size + x) * 4 + 1] / 255);
      }
      tone += g.color[i * 4 + 1] / 255;
    }
    sum = g === wing ? linear(190 / 255) : sum / n;
    tone /= n;
    const c = new T.Color("#" + dyes[kind]);
    for (let i = 0; i < n; i++) {
      const q = new T.Vector3().fromArray(g.position, i * 3).applyMatrix4(rest);
      const low = new T.Vector3(0, box.min.y, 0).applyMatrix4(rest).y, high = new T.Vector3(0, box.max.y, 0).applyMatrix4(rest).y;
      // Painted wear is kept at half strength; light gathers toward the crown.
      const rise = T.MathUtils.smoothstep(q.y, low, high),
        wear = 0.5 + 0.5 * (g.color[i * 4 + 1] / 255 / tone),
        k = kind === "glow" ? 1 : wear * (0.78 + 0.4 * rise);
      [c.r, c.g, c.b].forEach((x, m) => {
        g.color[i * 4 + m] = Math.round(255 * Math.min(1, Math.max(0.03 / sum, (x * k) / sum)));
      });
      g.color[i * 4 + 3] = 255;
    }
    if (kind === "glow")
      for (let i = 0; i < g.faces.length; i += 3) {
        const p = [0, 1, 2].map((k) => [g.uv[g.faces[i + k] * 2] * size, g.uv[g.faces[i + k] * 2 + 1] * size]);
        const cross = (a, b, x, y) => (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]);
        const area = cross(p[0], p[1], ...p[2]);
        const [x0, y0, x1, y1] = [Math.min, Math.min, Math.max, Math.max].map((f, k) => Math.round(f(...p.map((v) => v[k % 2]))));
        for (let y = Math.max(0, y0 - 1); y <= Math.min(size - 1, y1 + 1); y++)
          for (let x = Math.max(0, x0 - 1); x <= Math.min(size - 1, x1 + 1); x++) {
            const w = [cross(p[0], p[1], x + 0.5, y + 0.5), cross(p[1], p[2], x + 0.5, y + 0.5), cross(p[2], p[0], x + 0.5, y + 0.5)].map((v) => v / (area || 1));
            // One texel of bleed keeps mip levels from dimming the edge.
            if (Math.min(...w) < -0.12) continue;
            const o = y * size + x, heat = base[o * 4 + 1] / 255;
            dyes.light.forEach((v, k) => (mask[o * 3 + k] = 255 * v ** (1 / 2.2) * (0.55 + 0.45 * heat)));
          }
      }
    const { mat, ...geo } = g;
    (g === wing ? wings : hide).push(geo);
  }
  const picture = (id, image) => d.createTexture(name + " " + id).setImage(image).setMimeType("image/webp");
  // Keep the broad occlusion and emissive masks small. Give the extra
  // texels to the maps that resolve individual scales and bone fibres.
  const pack = (data, channels, quality, width = size, output = width) =>
    sharp(data, { raw: { width, height: width, channels } }).resize(output).webp({ quality, effort: 6 }).toBuffer();
  const ormT = picture("orm", await pack(orm, 4, 84, size, 1024));
  const skinMat = d.createMaterial("Hide").setMetallicFactor(1).setRoughnessFactor(1).setDoubleSided(true)
    .setBaseColorTexture(picture("base", await pack(base, 4, 88)))
    .setNormalTexture(picture("normal", await pack(normal, 4, 84)))
    .setMetallicRoughnessTexture(ormT).setOcclusionTexture(ormT)
    .setEmissiveTexture(picture("glow", await pack(mask, 3, 80, size, 1024))).setEmissiveFactor([1, 1, 1]);
  const loomMat = d.createMaterial("Moonloom").setExtras({ sheet: "raiment" }).setDoubleSided(true);
  for (const p of mesh.listPrimitives()) p.dispose();
  const layers = [[skinMat, hide]];
  if (forged.length) layers.push([loomMat, forged]);
  if (wing) {
    const panel = wingPanel(wings[0], rest);
    const map = async (id, quality) => picture("wing " + id, await pack(panel[id], 4, quality, panel.size));
    const ao = await map("orm", 86);
    const membrane = d.createMaterial("Membrane").setDoubleSided(true)
      .setBaseColorTexture(await map("base", 90)).setNormalTexture(await map("normal", 90))
      .setMetallicRoughnessTexture(ao).setOcclusionTexture(ao);
    layers.push([membrane, wings]);
  }
  const counts = layers.map(([m, list]) => {
    const g = merge(list), n = g.faces.length / 3;
    return addPiece(d, mesh, m, g, [g.faces, reduce(g.faces, g, n * 0.5), reduce(g.faces, g, n * 0.25)]);
  });
  await d.transform(dedup({ propertyTypes: ["Texture", "Material"] }), prune({ keepExtras: true, keepAttributes: true }));
  r.getAsset().generator = "Aetherion sculpt / Moonfall brood.mjs";
  finish(d);
  await io.write("assets/" + name + ".glb", d);
  console.log(name, "unit", unit.toFixed(3), counts.map((c) => c.join("/")).join(" + "), fs.statSync("assets/" + name + ".glb").size >> 10, "KB");
}
