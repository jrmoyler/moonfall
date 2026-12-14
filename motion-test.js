import fs from "node:fs";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import * as T from "three";
import assert from "node:assert/strict";

async function mage(i) {
  const data = fs.readFileSync(
    "assets/mage" + String(i).padStart(2, "0") + ".glb",
  );
  const size = data.readUInt32LE(12);
  const doc = JSON.parse(data.toString("utf8", 20, 20 + size));
  // Skip textures so this test can run without a DOM.
  doc.materials = doc.materials.map(() => ({}));
  data.fill(32, 20, 20 + size);
  data.write(JSON.stringify(doc), 20);
  return new GLTFLoader()
    .setMeshoptDecoder(MeshoptDecoder)
    .parseAsync(
      data.buffer.slice(data.byteOffset, data.byteOffset + data.length),
      "",
    );
}
import { castLayer } from "./motion.js";
import { profile } from "./inscription.js";
import entries from "./grimoire.json" with { type: "json" };
const shapes = new Set([
  "blink",
  "nova",
  "bolt",
  "crown",
  ...entries.map((e) => profile(e).shape),
]);
for (let i = 1; i <= 15; i++) {
  const { scene, animations } = await mage(i);
  const mixer = new T.AnimationMixer(scene);
  mixer.clipAction(animations.find((c) => c.name === "run")).play();
  const layer = castLayer(scene),
    bone = (n) => scene.getObjectByName(n);
  const signatures = new Set();
  for (const shape of shapes) {
    const signature = [];
    for (const t of [0.07, 0.12, 0.16, 0.21, 0.33, 0.43]) {
      mixer.setTime(t);
      const leg = bone("thighL").quaternion.clone(),
        arm = bone("upperarmL").quaternion.clone();
      layer.apply({ hp: 100, gesture: { at: 0, shape, type: 1 } }, t, 0.08);
      assert(leg.equals(bone("thighL").quaternion));
      for (const side of ["L", "R"]) {
        const wrist = bone("hand" + side).getWorldPosition(new T.Vector3());
        const shoulder = bone("upperarm" + side).getWorldPosition(
          new T.Vector3(),
        );
        assert(wrist.distanceTo(shoulder) < 0.8, shape);
        signature.push(...wrist.toArray().map((x) => x.toFixed(2)));
      }
      layer.reset();
      assert(arm.equals(bone("upperarmL").quaternion));
    }
    assert(!signatures.has(signature.join()), shape);
    signatures.add(signature.join());
  }
}
console.log(
  "15 GLB rigs • " +
    shapes.size +
    " distinct cast trajectories • stable moving lower body",
);
