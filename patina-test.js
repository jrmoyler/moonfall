import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { instantiate } from "./expedition-view.js";
import { paintModel } from "./patina.js";
import studies from "./patina-data.js";

const hashes = new Set();
let meshes = 0;
for (const id of Object.keys(studies)) {
  const root = instantiate(id);
  assert.equal(root.userData.patina, id, id);
  let glaze, surface;
  root.traverse((mesh) => {
    const m = mesh.material;
    if (
      !mesh.isMesh ||
      !m.isMeshStandardMaterial ||
      (m.transparent && ![8,9,12].includes(+id.slice(1,3))) ||
      !m.vertexColors
    )
      return;
    meshes++;
    assert.ok(m.map?.isDataTexture && m.bumpMap?.isDataTexture, id);
    assert.equal(m.roughnessMap, m.bumpMap, id);
    assert.ok(m.roughness > 0 && m.roughness <= 1 && m.bumpScale > 0, id);
    glaze ??= m.map;
    surface ??= m.bumpMap;
    assert.equal(m.map, glaze, id);
    assert.equal(m.bumpMap, surface, id);
    const g = mesh.geometry;
    assert.equal(g.index, null, id);
    assert.equal(g.attributes.uv.count, g.attributes.position.count, id);
    assert.ok(g.attributes.uv.array.every(Number.isFinite), id);
  });
  assert.ok(glaze && surface, id);
  assert.equal(glaze.image.data.length, 4096, id);
  hashes.add(createHash("sha256").update(glaze.image.data).digest("hex"));
  const again = paintModel(root, id);
  again.traverse((m) => {
    if (m.material?.map) assert.equal(m.material.map, glaze, id);
  });
}
assert.equal(hashes.size, 154);
console.log(
  hashes.size,
  "distinct reference swatches on",
  meshes,
  "PBR meshes",
);
