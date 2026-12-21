// Check skinning and rig transforms in Node. Textures are decoded by browser tests.
import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
globalThis.self = globalThis;
globalThis.createImageBitmap = async () => ({ width: 1, height: 1 });
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
let poses = 0,
  faces = 0;
const p = new T.Vector3();
for (let i = 1; i <= 15; i++) {
  const id = "mage" + String(i).padStart(2, "0");
  const { scene, animations } = await loader.parseAsync(
    Uint8Array.from(readFileSync("assets/" + id + ".glb")).buffer,
    "",
  );
  const layers = [];
  scene.traverse((o) => {
    if (
      !o.isSkinnedMesh ||
      o.material.name !== "Moonloom"
    )
      return;
    const { skinWeight, skinIndex } = o.geometry.attributes;
    for (let n = 0; n < skinWeight.count; n++) {
      const w = new T.Vector4().fromBufferAttribute(skinWeight, n);
      assert.ok(Math.abs(w.manhattanLength() - 1) < 1e-5, id);
      assert.ok(
        skinIndex.getX(n) < o.skeleton.bones.length &&
          skinIndex.getY(n) < o.skeleton.bones.length,
        id,
      );
    }
    if (!o.geometry.userData.lod) faces += o.geometry.index.count / 3;
    layers.push(o);
  });
  assert.deepEqual(
    layers.map((o) => o.geometry.userData.lod),
    [0, 1, 2],
    id,
  );
  assert.equal(animations.length, 9, id);
  for (const joint of ["head", "handR", "neck", "spine2"])
    assert.ok(scene.getObjectByName(joint), id);
  const mixer = new T.AnimationMixer(scene);
  for (const clip of animations) {
    const action = mixer.clipAction(clip).reset().play();
    for (const phase of [0, 0.25, 0.5, 0.75, 0.98]) {
      mixer.setTime(phase * clip.duration);
      scene.updateMatrixWorld(true);
      for (const mesh of layers) {
        const bounds = new T.Box3();
        for (let n = 0; n < mesh.geometry.attributes.position.count; n++)
          bounds.expandByPoint(
            mesh.getVertexPosition(n, p).applyMatrix4(mesh.matrixWorld),
          );
        assert.ok(
          bounds.getSize(p).length() < 5 && p.length() > 0.02,
          id + " " + clip.name + " " + phase,
        );
      }
      poses++;
    }
    action.stop();
  }
}
console.log(
  "Tailoring verified across " +
    poses +
    " sampled poses, " +
    faces +
    " replacement triangles and 135 clips.",
);
