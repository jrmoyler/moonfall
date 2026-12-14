// Check skinning and rig transforms in Node. Textures are decoded by browser tests.
import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { clone } from "three/addons/utils/SkeletonUtils.js";
import { sculptBody } from "./anatomy.js";
globalThis.self = globalThis;
globalThis.createImageBitmap = async () => ({ width: 1, height: 1 });
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
let poses = 0;
const p = new T.Vector3();
for (let i = 1; i <= 15; i++) {
  const id = "mage" + String(i).padStart(2, "0");
  const { scene, animations } = await loader.parseAsync(
    Uint8Array.from(readFileSync("assets/" + id + ".glb")).buffer,
    "",
  );
  const rig = clone(scene);
  const get = (n) => rig.getObjectByName(n);
  const w = get("shoulderL").position.x;
  const y = get("head").position.y;
  sculptBody(rig, i - 1);
  assert(get("shoulderL").position.x > w);
  assert(get("head").position.y > y);
  assert.equal(scene.getObjectByName("head").position.y, y);
  const layers = [];
  rig.traverse((o) => {
    if (!o.isSkinnedMesh) return;
    const old = scene.getObjectByName(o.name).geometry;
    if (old === o.geometry) return;
    const src = old.attributes.position,
      dst = o.geometry.attributes.position;
    let max = 0;
    for (let j = 0; j < src.count; j++) {
      max = Math.max(
        max,
        p
          .fromBufferAttribute(src, j)
          .distanceTo(new T.Vector3().fromBufferAttribute(dst, j)),
      );
    }
    assert(max < 0.07, id + " " + max);
    if (o.material.name === "Chased alloy") assert(max > 0.005, id);
    layers.push(o);
  });
  assert(layers.length >= 2, id);
  const mixer = new T.AnimationMixer(rig);
  for (const clip of animations) {
    const action = mixer.clipAction(clip).play();
    for (const phase of [0, 0.33, 0.66, 0.99]) {
      mixer.setTime(clip.duration * phase);
      rig.updateMatrixWorld(true);
      for (const mesh of layers) {
        for (let n = 0; n < mesh.geometry.attributes.position.count; n += 11) {
          mesh.getVertexPosition(n, p).applyMatrix4(mesh.matrixWorld);
          assert(p.length() < 4, id + " " + clip.name);
        }
      }
      poses++;
    }
    action.stop();
  }
}
console.log(
  "Body contours and arm deformation verified in " + poses + " poses.",
);
