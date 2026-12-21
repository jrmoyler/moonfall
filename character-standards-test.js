// Asserts docs/character-standards.md on every shipped character GLB.
import fs from "node:fs";
import assert from "node:assert/strict";
import { audit, gradient, likeness, silhouette, mages, wardens, outfits, all } from "./character-audit.mjs";
import { strips } from "./wardens.js";

const kit = {};
for (const name of all) kit[name] = await audit(name);
const hats = [kit.cowl0, kit.cowl1, kit.cowl2],
  worst = (o) => Math.max(...Object.values(o)),
  // Known gap recorded in the standards document. Never raise this.
  stretched = { mage02: 12 };
let bytes = 0;
for (const name of all) {
  const a = kit[name],
    check = (ok, what, got) => assert.ok(ok, name + " " + what + ": " + got);
  bytes += a.bytes;
  const groups = name === "raiment" ? [0, 1, 2].map((k) => "Order" + k + ":") : [""];
  for (const g of groups) {
    const [t0, t1, t2] = [0, 1, 2].map((l) => a.lods[g + l]);
    check(t1 / t0 <= 0.55 && t2 / t0 <= 0.3, "LOD sizes", [t0, t1, t2]);
  }
  check(a.materials.size <= 2, "materials", a.materials.size);
  check(a.textures <= 2048, "texture side", a.textures);
  check(a.influences <= 4 && a.badWeights === 0, "weights", [a.influences, a.badWeights]);
  check(a.degenerate === 0, "degenerate triangles", a.degenerate);
  check(a.badNormals === 0, "normals", a.badNormals);
  check(a.dark <= 0.01, "dark reflectance", a.dark);
  check(a.bright <= 0.001, "bright reflectance", a.bright);
  check(a.dullMetal <= 0.05, "dull metal", a.dullMetal);
  check(a.density >= (wardens.includes(name) ? 88 : 256), "texel density", a.density);
  check(a.stretch <= (stretched[name] ?? 4), "UV stretch", a.stretch);
  check(a.flat <= 0.01 && a.missing.size === 0, "texture coverage", [a.flat, ...a.missing]);
  check(a.fused / a.edges <= 0.015, "fused edges", a.fused / a.edges);
}
const outfit = Math.max(...hats.map((h) => h.lods[0])) + Math.max(...[0, 1, 2].map((k) => kit.raiment.lods["Order" + k + ":0"]));
for (const name of [...mages, ...wardens]) {
  const mage = mages.includes(name),
    tris = kit[name].lods[0] + (mage ? outfit : 0),
    value = gradient(kit[name], mage && hats, kit.raiment);
  assert.ok(tris <= 30000, name + " triangles " + tris);
  assert.ok(worst(kit[name].draws) + (mage ? 2 : 0) <= 4, name + " draws");
  assert.ok(value >= 1.15, name + " value gradient " + value);
}
const shapes = mages.map((n) => silhouette(kit[n]));
for (let i = 0; i < shapes.length; i++)
  for (let k = i + 1; k < shapes.length; k++) {
    const same = likeness(shapes[i], shapes[k]);
    assert.ok(same <= 0.9, mages[i] + " and " + mages[k] + " overlap " + same);
  }
assert.ok(bytes <= 23514634, "payload " + bytes);
const sheet = JSON.parse(fs.readFileSync("sheet.json", "utf8")).strips;
for (const [name, rows] of Object.entries(strips)) assert.deepEqual(rows, sheet[name], name + " strip");
console.log(all.length + " character models meet the character standards, " + bytes + " bytes; mage02 UV stretch " + kit.mage02.stretch.toFixed(1) + " is a recorded gap");
