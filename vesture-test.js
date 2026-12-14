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

// In a full lobby, even 16 players from one school need different silhouettes.
// Compare positions in hood space, independently of materials.
for (const id of schools.keys()) {
  const silhouettes = new Set();
  for (let variant = 0; variant < 16; variant++) {
    const hood = new T.Group();
    const gem = tailor(new T.Group(), hood, null, id, variant);
    const bounds = new T.Box3().setFromObject(hood, true);
    assert.ok(bounds.max.y > 0.5 && bounds.max.y < 1.3 && bounds.min.y > -0.3);
    const dimensions = bounds.getSize(new T.Vector3());
    silhouettes.add(
      dimensions
        .toArray()
        .map((x) => x.toFixed(3))
        .join("/"),
    );
    hood.traverse((o) => {
      if (o.isMesh) {
        for (const attr of Object.values(o.geometry.attributes))
          assert.ok(attr.array.every(Number.isFinite));
      }
    });
    gem.dispose();
  }
  assert.equal(silhouettes.size, 16, schools[id].name);
}
console.log("128 independent headwear profiles passed");
