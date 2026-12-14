import assert from "node:assert/strict";
import * as T from "three";
import { schools } from "./schools.js";
import { tailor } from "./vesture.js";
import { embroideredMantle } from "./regalia.js";
const colors = new Set();
for (const [id, school] of schools.entries()) {
  const rig = new T.Group(),
    hood = new T.Group(),
    hat = new T.Group();
  const gem = tailor(rig, hood, hat, id);
  const second = new T.Group();
  const twin = tailor(rig, second, hat, id);
  assert.notEqual(gem, twin);
  assert.equal(gem.color.getHexString(), school.color.slice(1));
  const stone = hood.getObjectByName("Opal");
  assert.equal(stone.geometry, second.getObjectByName("Opal").geometry);
  assert.equal(stone.material, gem);
  const box = new T.Box3().setFromObject(hood);
  assert.ok(box.max.y > 0.5 && box.max.y < 1.3 && box.min.y > -0.3);
  hood.traverse((o) => {
    if (!o.isMesh) return;
    for (const attr of Object.values(o.geometry.attributes))
      assert.ok(attr.array.every(Number.isFinite));
  });
  const mantle = embroideredMantle();
  mantle.animate(id, 0.5);
  colors.add(mantle.material.color.getHex());
  for (const material of [mantle.material, gem, twin]) material.dispose();
}
assert.equal(colors.size, 8);
console.log(
  "Eight school dyes, crown bounds, geometry sharing and independent casting gems passed",
);
