import assert from "node:assert/strict";
import { structureModel } from "./structure-models.js";
import { totemModel } from "./totem-models.js";
import sheets from "./sheets.json" with { type: "json" };

const entries = sheets.filter((s) =>
  /^B(01|02|07|11|15|16|17|18)_|^B03_0[789]$/.test(s.id),
);
assert.equal(entries.length, 67);
for (const { id } of entries) {
  const root = (/^B(03|15|16|17)/.test(id) ? totemModel : structureModel)(id);
  const layer = root.children.find((c) => c.isInstancedMesh);
  const verify = () => {
    root.updateMatrixWorld(true);
    root.traverse((c) =>
      assert.ok(c.matrixWorld.elements.every(Number.isFinite), id),
    );
    assert.ok(layer.instanceMatrix.array.every(Number.isFinite), id);
    return layer.visible ? Array.from(layer.instanceMatrix.array) : [];
  };
  const frames = [];
  for (let i = 0; i < 16; i++) {
    root.userData.frame(i);
    frames.push(verify());
  }
  assert.ok(frames.filter((a) => a.length).length >= 6, id);
  for (let i = 15; i >= 0; i--) {
    root.userData.frame(i);
    assert.deepEqual(verify(), frames[i], id);
    root.userData.tick(90 + i / 16, 0, 0, i / 16);
    verify();
  }
  root.userData.tick(99, 0, 0, Infinity);
  verify();
}
console.log(
  "67 site assemblies, 1072 poses, reverse playback and live activation passed.",
);
