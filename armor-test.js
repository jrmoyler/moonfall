import { schools } from "./schools.js";
import { createHash } from "node:crypto";
import fs from "node:fs";
import assert from "node:assert/strict";
import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { equipArmor } from "./armor.js";
// Node-only geometry test. Image decoding is covered separately in the browser.
global.self = global;
global.createImageBitmap = async () => ({ width: 1, height: 1 });
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const read = (id) =>
  loader.parseAsync(
    Uint8Array.from(fs.readFileSync("assets/" + id + ".glb")).buffer,
    "",
  );
const raiment = await read("raiment");
let total = 0;
for (let n = 1; n <= 15; n++) {
  const { scene, animations } = await read("mage" + String(n).padStart(2, "0"));
  for (const [house, { channel: k }] of schools.entries()) {
    if (n === 1) {
      const cuts = new Set();
      for (let v = 0; v < 16; v++) {
        equipArmor(scene, raiment, k, house, v);
        const piece = scene.getObjectByName("Order" + k);
        const hash = createHash("sha256");
        for (const child of piece.children) {
          const xyz = child.geometry.attributes.position.array;
          assert(xyz.every(Number.isFinite));
          hash.update(xyz);
        }
        cuts.add(hash.digest("hex"));
        piece.removeFromParent();
      }
      assert.equal(cuts.size, 16, schools[house].name);
    }
    equipArmor(scene, raiment, k, house, 0);
    const shell = scene.getObjectByName("Order" + k);
    const spine = scene.getObjectByName("spine2");
    assert.equal(shell.parent, spine);
    assert.equal(shell.children.length, 4);
    const mixer = new T.AnimationMixer(scene);
    for (const clip of animations) {
      mixer.clipAction(clip).play();
      mixer.update(clip.duration * 0.42);
      scene.updateMatrixWorld(true);
      const size = new T.Box3()
        .setFromObject(shell, true)
        .getSize(new T.Vector3());
      const span = Math.max(...size.toArray());
      assert(
        span > 0.45 && span < 1.35,
        "mage " + n + " " + clip.name + " " + span,
      );
      assert(
        shell
          .getWorldPosition(new T.Vector3())
          .distanceTo(spine.getWorldPosition(new T.Vector3())) < 0.0001,
      );
      mixer.stopAllAction();
      total++;
    }
    spine.remove(shell);
  }
}
console.log(
  total,
  "armor attachments and animated bounds checked on all 15 rigs and 8 schools with 16 distinct cuts each",
);
