import { frameFit, referenceYaw } from "./frame-audit-fit.js";
// Isolated audit fixture only. Uses the same model factory as the game.
import * as T from "three";
import { instantiate, release } from "./expedition-view.js";
import { poseReference } from "./reference-pose.js";

const width = 160,
  height = 100;
const renderer = new T.WebGLRenderer({
  alpha: true,
  antialias: true,
  preserveDrawingBuffer: true,
});
renderer.setSize(width, height);
const strip = document.createElement("canvas");
strip.width = 16 * width;
strip.height = height;
const context = strip.getContext("2d");
const scene = new T.Scene();
scene.add(new T.HemisphereLight(0xfffaff, 0x7d89b0, 1.5));
const sun = new T.DirectionalLight(0xffebb5, 2.5);
sun.position.set(-2, 4, 1);
scene.add(sun);
const camera = new T.OrthographicCamera(-1.6, 1.6, 1, -1, 0.01, 100);
// Fit all visible geometry across the entire action to one common frustum.
// Separate instance avoids mutating the state used for measured playback.
function fit(id) {
  const root = instantiate(id);
  frameFit(root, id)(camera, referenceYaw(id), width / height);
  release(root);
}

window.capture = (id) => {
  fit(id);
  const root = instantiate(id);
  scene.add(root);
  context.clearRect(0, 0, strip.width, strip.height);
  for (let f = 0; f < 16; f++) {
    poseReference(root, id, f);
    renderer.render(scene, camera);
    context.drawImage(renderer.domElement, width * f, 0);
  }
  release(root);
  if (renderer.getContext().isContextLost()) throw Error("WebGL context lost");
  return strip.toDataURL().split(",")[1];
};
