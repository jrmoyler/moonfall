import assert from "node:assert/strict";
import fs from "node:fs";
import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { dressWarden } from "./wardens.js";

// Standalone mesh and animation check in Node. No image decoding or WebGL.
globalThis.self = globalThis;
globalThis.createImageBitmap = async () => ({ width: 2, height: 2 });
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
for (const [i, name] of [
  "drake-oath-01",
  "spider",
  "wraith-oath-09",
].entries()) {
  const bytes = fs.readFileSync(
    new URL("./assets/" + name + ".glb", import.meta.url),
  );
  const { scene, animations } = await loader.parseAsync(
    bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length),
    "",
  );
  const mixer = new T.AnimationMixer(scene);
  mixer.clipAction(animations.find((a) => a.name === "idle")).play();
  mixer.update(0);
  scene.updateMatrixWorld(true);
  dressWarden(scene, i + 1);
  const parts = [];
  scene.traverse((o) => {
    if (o.name.startsWith("Armour_")) parts.push(o);
  });
  assert.equal(parts.length, [4, 10, 4][i]);
  for (const p of parts) {
    assert(p.parent.isBone, p.name);
    assert(p.geometry.attributes.position.array.every(Number.isFinite), p.name);
  }
  for (const clip of animations) {
    mixer.stopAllAction();
    mixer.clipAction(clip).play();
    for (let j = 0; j < 12; j++) {
      mixer.update(clip.duration / 12);
      scene.updateMatrixWorld(true);
      for (const p of parts)
        assert(
          p.matrixWorld.elements.every(Number.isFinite),
          name + " " + p.name + " " + clip.name,
        );
    }
  }
  console.log(
    name,
    parts.length,
    "attachments",
    animations.length,
    "clips passed",
  );
}
