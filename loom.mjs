// Shared glTF packing for dress.mjs and tailor.mjs: one vertex buffer per
// piece, three index buffers (LOD 0/1/2), KHR quantization, meshopt coding.
import fs from "node:fs";
import * as T from "three";
import { NodeIO } from "@gltf-transform/core";
import {
  ALL_EXTENSIONS,
  EXTMeshoptCompression,
  KHRMeshQuantization,
} from "@gltf-transform/extensions";
import {
  MeshoptDecoder,
  MeshoptEncoder,
  MeshoptSimplifier,
} from "meshoptimizer";
await Promise.all([
  MeshoptDecoder.ready,
  MeshoptEncoder.ready,
  MeshoptSimplifier.ready,
]);
export const sheet = JSON.parse(
  fs.readFileSync(new URL("./sheet.json", import.meta.url)),
);
export const io = new NodeIO()
  .registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({
    "meshopt.decoder": MeshoptDecoder,
    "meshopt.encoder": MeshoptEncoder,
  });

// Drops degenerate and repeated faces. glTF 2.0, 3.7.2.1: meshes SHOULD NOT
// contain degenerate triangles.
export function cleanFaces(faces, position) {
  const seen = new Set(),
    out = [],
    key = (i) =>
      Math.round(position[i * 3] * 5e4) +
      "," +
      Math.round(position[i * 3 + 1] * 5e4) +
      "," +
      Math.round(position[i * 3 + 2] * 5e4);
  for (let i = 0; i < faces.length; i += 3) {
    const f = [faces[i], faces[i + 1], faces[i + 2]],
      k = f.map(key);
    if (k[0] === k[1] || k[1] === k[2] || k[0] === k[2]) continue;
    const [a, b, c] = f.map((n) => position.subarray(n * 3, n * 3 + 3));
    const u = [0, 1, 2].map((n) => b[n] - a[n]),
      v = [0, 1, 2].map((n) => c[n] - a[n]);
    const area = Math.hypot(
      u[1] * v[2] - u[2] * v[1],
      u[2] * v[0] - u[0] * v[2],
      u[0] * v[1] - u[1] * v[0],
    );
    if (area < 2e-9) continue;
    const id = k.sort().join("|");
    if (seen.has(id)) continue;
    seen.add(id);
    out.push(...f);
  }
  return new Uint32Array(out);
}

// Attribute-aware edge collapse. Escalates the error bound, then allows
// collapses across UV and dye seams, until the triangle target is met.
export function reduce(faces, geo, target) {
  target = Math.floor(target) * 3;
  if (faces.length <= target) return faces;
  const count = geo.position.length / 3,
    extra = new Float32Array(count * 8);
  for (let i = 0; i < count; i++) {
    extra.set(geo.normal.subarray(i * 3, i * 3 + 3), i * 8);
    for (let k = 0; k < 3; k++)
      extra[i * 8 + 3 + k] = geo.color ? geo.color[i * 4 + k] / 255 : 1;
    // Collapses that slide across an atlas seam smear the paint.
    if (geo.uv) extra.set(geo.uv.subarray(i * 2, i * 2 + 2), i * 8 + 6);
  }
  let best = faces;
  for (const [error, flags] of [
    [0.01, ["Prune"]],
    [0.03, ["Prune"]],
    [0.05, ["Prune", "Permissive"]],
    [0.12, ["Prune", "Permissive"]],
    [0.4, ["Prune", "Permissive"]],
  ]) {
    const [out] = MeshoptSimplifier.simplifyWithAttributes(
      faces,
      geo.position,
      3,
      extra,
      8,
      [0.25, 0.25, 0.25, 0.2, 0.2, 0.2, 1, 1],
      null,
      target,
      error,
      flags,
    );
    if (out.length && out.length < best.length) best = out;
    if (best.length <= target * 1.03) break;
  }
  return best;
}

// Merges loose pieces into one attribute set. Missing values take defaults.
export function merge(parts) {
  const n = parts.reduce((s, p) => s + p.position.length / 3, 0),
    f = parts.reduce((s, p) => s + p.faces.length, 0);
  const skinned = parts.some((p) => p.joints),
    tangents = parts.some((p) => p.tangent);
  const out = {
    position: new Float32Array(n * 3),
    normal: new Float32Array(n * 3),
    uv: new Float32Array(n * 2),
    color: new Uint8Array(n * 4).fill(255),
    faces: new Uint32Array(f),
  };
  if (skinned) {
    out.joints = new Uint8Array(n * 4);
    out.weights = new Uint8Array(n * 4);
  }
  if (tangents) out.tangent = new Float32Array(n * 4);
  let v = 0,
    q = 0;
  for (const p of parts) {
    const c = p.position.length / 3;
    out.position.set(p.position, v * 3);
    out.normal.set(p.normal, v * 3);
    if (p.uv) out.uv.set(p.uv, v * 2);
    if (p.color) out.color.set(p.color, v * 4);
    if (skinned) {
      out.joints.set(p.joints, v * 4);
      out.weights.set(p.weights, v * 4);
    }
    if (tangents)
      for (let i = 0; i < c; i++)
        out.tangent.set(
          p.tangent ? p.tangent.subarray(i * 4, i * 4 + 4) : [1, 0, 0, 1],
          (v + i) * 4,
        );
    for (const i of p.faces) out.faces[q++] = i + v;
    v += c;
  }
  return out;
}

// Reorders for the vertex cache and strips unused vertices, keeping every
// LOD on the same buffer.
function compact(geo, lods) {
  // Coarse levels first, so each uses a contiguous front of the buffer.
  const order = new Uint32Array(lods.reduce((s, l) => s + l.length, 0));
  let at = 0;
  for (const l of [...lods].reverse()) {
    order.set(l, at);
    at += l.length;
  }
  const count = geo.position.length / 3,
    remap = new Int32Array(count).fill(-1);
  let next = 0;
  for (const i of order) if (remap[i] < 0) remap[i] = next++;
  const out = {};
  for (const [name, array] of Object.entries(geo)) {
    if (name === "faces" || !array) continue;
    const size = array.length / count,
      copy = new array.constructor(next * size);
    for (let i = 0; i < count; i++)
      if (remap[i] >= 0)
        copy.set(array.subarray(i * size, i * size + size), remap[i] * size);
    out[name] = copy;
  }
  return [out, lods.map((l) => l.map((i) => remap[i]))];
}

const near = (x) => Math.round(Math.max(-1, Math.min(1, x)) * 127);
export function addPiece(doc, mesh, material, geo, lods, scale = 1) {
  const buffer = doc.getRoot().listBuffers()[0] ?? doc.createBuffer();
  // Slivers can collapse on the 16-bit grid, so clean what will be stored.
  const grid = geo.position.map(
    (x) => (Math.round((x / scale) * 32767) / 32767) * scale,
  );
  lods = lods.map((l) => {
    l = cleanFaces(l, grid);
    const copy = new Uint32Array(l);
    // The encoder also renumbers vertices. Undo that: LODs share one buffer.
    const [remap] = MeshoptEncoder.reorderMesh(copy, true, false),
      back = new Uint32Array(remap.length);
    remap.forEach((to, from) => to < back.length && (back[to] = from));
    return copy.map((i) => back[i]);
  });
  [geo, lods] = compact(geo, lods);
  const n = geo.position.length / 3,
    make = (type, array, normalized = false) =>
      doc
        .createAccessor()
        .setBuffer(buffer)
        .setType(type)
        .setArray(array)
        .setNormalized(normalized);
  const position = new Int16Array(n * 3);
  for (let i = 0; i < n * 3; i++) {
    const x = geo.position[i] / scale;
    if (Math.abs(x) > 1) throw Error("Position leaves the quantized range");
    position[i] = Math.round(x * 32767);
  }
  const semantics = {
    POSITION: make("VEC3", position, true),
    NORMAL: make("VEC3", Int8Array.from(geo.normal, near), true),
    // Shared by sculpt atlases and tiling strips, so left in float.
    TEXCOORD_0: make(
      "VEC2",
      Float32Array.from(geo.uv, (x) => Math.round(x * 4096) / 4096),
    ),
    COLOR_0: make("VEC4", geo.color, true),
  };
  if (geo.tangent)
    semantics.TANGENT = make("VEC4", Int8Array.from(geo.tangent, near), true);
  if (geo.joints) {
    semantics.JOINTS_0 = make("VEC4", geo.joints);
    semantics.WEIGHTS_0 = make("VEC4", geo.weights, true);
  }
  lods.forEach((faces, lod) => {
    const p = doc
      .createPrimitive()
      .setMaterial(material)
      .setExtras({ lod })
      .setIndices(
        make(
          "SCALAR",
          n < 65535 ? new Uint16Array(faces) : new Uint32Array(faces),
        ),
      );
    for (const [name, a] of Object.entries(semantics)) p.setAttribute(name, a);
    mesh.addPrimitive(p);
  });
  return lods.map((l) => l.length / 3);
}
export function finish(doc) {
  doc.createExtension(KHRMeshQuantization).setRequired(true);
  doc
    .createExtension(EXTMeshoptCompression)
    .setRequired(true)
    .setEncoderOptions({
      method: EXTMeshoptCompression.EncoderMethod.QUANTIZE,
    });
}
// Reads any primitive into plain float/byte arrays.
export function lift(p, matrix) {
  const get = (name, size) => {
    const a = p.getAttribute(name);
    if (!a) return;
    const out = new Float32Array(a.getCount() * size),
      e = [];
    for (let i = 0; i < a.getCount(); i++) {
      a.getElement(i, e);
      for (let k = 0; k < size; k++) out[i * size + k] = e[k] ?? 1;
    }
    return out;
  };
  const byte = (x) => x && Uint8Array.from(x, (v) => Math.round(v * 255));
  return {
    position: get("POSITION", 3),
    normal: get("NORMAL", 3),
    uv: get("TEXCOORD_0", 2),
    color: byte(get("COLOR_0", 4)),
    tangent: get("TANGENT", 4),
    joints: p.getAttribute("JOINTS_0") && Uint8Array.from(get("JOINTS_0", 4)),
    weights: byte(get("WEIGHTS_0", 4)),
    faces: new Uint32Array(p.getIndices().getArray()),
  };
}

export const luma = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

// Keeps sculpt albedo inside the PBR ranges in docs/character-standards.md:
// dark dielectrics get a soft toe at 32 sRGB, highlights a shoulder at 238,
// raw metal reflects at least 180, and dim "metal" becomes tarnish.
export function calibrate(base, orm) {
  for (let i = 0; i < base.length; i += 4) {
    const L = luma(base[i], base[i + 1], base[i + 2]);
    let goal = L + 33 * Math.exp(-L / 33);
    if (orm[i + 2] > 96) {
      if (L > 92) {
        goal = 188 + ((L - 92) / 163) * 55;
        orm[i + 2] = 255;
      } else orm[i + 2] = 0;
    }
    goal = Math.min(goal, 238);
    const c = [base[i], base[i + 1], base[i + 2]];
    if (L < 4) c[0] = c[1] = c[2] = goal;
    else for (let k = 0; k < 3; k++) c[k] = (c[k] * goal) / L;
    // Desaturate only as far as the brightest channel needs to fit.
    const top = Math.max(...c);
    if (top > 250) {
      const f = (250 - goal) / (top - goal);
      for (let k = 0; k < 3; k++) c[k] = goal + (c[k] - goal) * f;
    }
    for (let k = 0; k < 3; k++) base[i + k] = c[k];
    orm[i + 1] = Math.max(orm[i + 1], 40);
  }
}

// Box-projects untextured sculpt parts onto one strip. unit: metres per unit.
export function project(g, strip, dye, limit = 1, unit = 1) {
  const { abs, min, max } = Math,
    [a, b] = sheet.strips[strip],
    tall = (((b - a - 4) / sheet.size) * sheet.metres) / unit;
  const faces = reduce(g.faces, g, (g.faces.length / 3) * limit);
  const n = faces.length,
    out = {
      position: new Float32Array(n * 3),
      normal: new Float32Array(n * 3),
      uv: new Float32Array(n * 2),
      color: new Uint8Array(n * 4).fill(255),
      joints: new Uint8Array(n * 4),
      weights: new Uint8Array(n * 4),
      faces: new Uint32Array(n),
    };
  const c = new T.Color("#" + dye);
  for (let t = 0; t < n; t += 3) {
    const p = [0, 1, 2].map((k) => new T.Vector3().fromArray(g.position, faces[t + k] * 3));
    const face = p[1].clone().sub(p[0]).cross(p[2].clone().sub(p[0]));
    const axis = [abs(face.x), abs(face.y), abs(face.z)],
      main = axis.indexOf(max(...axis));
    const flat = p.map((q) => main === 0 ? [q.z, q.y] : main === 1 ? [q.x, q.z] : [q.x, q.y]);
    const low = min(...flat.map((q) => q[1])),
      high = max(...flat.map((q) => q[1])),
      size = high - low,
      k = size > tall ? tall / size : 1;
    const start = ((((low / tall) % 1) + 1) % 1) * max(0, tall - size * k);
    for (let q = 0; q < 3; q++) {
      const i = t + q,
        s = faces[i];
      out.position.set(g.position.subarray(s * 3, s * 3 + 3), i * 3);
      out.normal.set(g.normal.subarray(s * 3, s * 3 + 3), i * 3);
      out.uv[i * 2] = flat[q][0] * unit / sheet.metres;
      out.uv[i * 2 + 1] =
        (a + 2 + ((start + (flat[q][1] - low) * k) / tall) * (b - a - 4)) / sheet.size;
      for (let m = 0; m < 3; m++)
        out.color[i * 4 + m] = 255 * c.getComponent?.(m) || 255 * [c.r, c.g, c.b][m];
      out.joints.set(g.joints.subarray(s * 4, s * 4 + 4), i * 4);
      out.weights.set(g.weights.subarray(s * 4, s * 4 + 4), i * 4);
      out.faces[i] = i;
    }
  }
  return out;
}
