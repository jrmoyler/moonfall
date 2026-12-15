import { frameFit } from "./frame-audit-fit.js";
import { poseReference } from "./reference-pose.js";
// Uses the game renderer and the same factories, animation clocks and PBR
// materials as the arena. Keep a single selected asset resident.
import * as T from "three";
import { instantiate, release } from "./expedition-view.js";
export function displayCase(renderer, environment) {
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.01, 150);
  scene.background = new T.Color(0x081321);
  scene.environment = environment;
  scene.environmentIntensity = 0.74;
  const key = new T.DirectionalLight(0xffdfb3, 2.45),
    rim = new T.DirectionalLight(0x95ddff, 3.1);
  key.position.set(4, 6, 4);
  rim.position.set(-3, 3, -3);
  scene.add(key, rim, new T.HemisphereLight(0xd6ecff, 0x655549, 1.7));
  let model, fit;
  return (canvas, id, angle, frame) => {
    if (id !== model?.name) {
      if (model) release(model);
      model = null;
      fit = null;
      if (!id) return;
      model = instantiate(id);
      scene.add(model);
      fit = frameFit(model, id);
    }
    if (!model) return;
    fit(camera, angle, canvas.width / canvas.height);
    poseReference(model, id, frame);
    renderer.setSize(canvas.width, canvas.height, false);
    renderer.render(scene, camera);
    canvas.getContext("2d").drawImage(renderer.domElement, 0, 0);
    canvas.dataset.model = id;
    canvas.dataset.frame = frame;
  };
}
