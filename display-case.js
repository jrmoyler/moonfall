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
  let model, center, radius;
  return (canvas, id, angle, t) => {
    if (id !== model?.name) {
      if (model) release(model);
      model = null;
      if (!id) return;
      model = instantiate(id);
      scene.add(model);
      model.userData.tick(0.35, 0, 0.3);
      const box = new T.Box3().setFromObject(model, true);
      center = box.getCenter(new T.Vector3());
      radius = Math.max(0.1, ...box.getSize(new T.Vector3()).toArray()) * 0.69;
    }
    if (!model) return;
    const aspect = canvas.width / canvas.height;
    camera.left = -radius * aspect;
    camera.right = radius * aspect;
    camera.top = radius;
    camera.bottom = -radius;
    camera.position
      .set(
        Math.sin(angle) * 24,
        id.startsWith("B14") ? 4 : 12,
        Math.cos(angle) * 24,
      )
      .add(center);
    camera.lookAt(center);
    camera.updateProjectionMatrix();
    model.userData.tick(t, 0.28, (1 - Math.cos(3 * t)) * 0.5);
    renderer.setSize(canvas.width, canvas.height, false);
    renderer.render(scene, camera);
    canvas.getContext("2d").drawImage(renderer.domElement, 0, 0);
    canvas.dataset.model = id;
  };
}
