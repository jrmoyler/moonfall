import { schools } from "./schools.js";
// Reuse the game renderer and assembled rigs. Render only on selection and
// rotation, so the book does not require a second WebGL context or idle loop.
import * as T from "three";
export function atelier(renderer, environment, assemble) {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(31, 0.8, 0.1, 40);
  scene.environment = environment;
  scene.environmentIntensity = 0.9;
  // A diffuse pool behind the upper silhouette keeps black metal legible.
  const backdrop = document.createElement("canvas");
  backdrop.width = 400;
  backdrop.height = 500;
  const ctx = backdrop.getContext("2d");
  scene.background = new T.CanvasTexture(backdrop);
  scene.background.colorSpace = T.SRGBColorSpace;
  function relight(tint) {
    ctx.fillStyle = "#060d19";
    ctx.fillRect(0, 0, 400, 500);
    const glow = ctx.createRadialGradient(200, 192, 12, 200, 192, 267);
    glow.addColorStop(0, tint + "55");
    glow.addColorStop(0.62, tint + "15");
    glow.addColorStop(1, tint + "00");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 400, 500);
    scene.background.needsUpdate = true;
    rim.color.set(tint).lerp(new T.Color(0xffffff), 0.28);
  }
  const key = new T.DirectionalLight(0xffe4bf, 2.65);
  key.position.set(-4, 6, 6);
  const rim = new T.DirectionalLight(0x91cdff, 3.8);
  rim.position.set(3, 3, -3);
  const lamp = new T.PointLight(0xffab51, 4, 5);
  lamp.position.set(-1, 1.4, -1.4);
  const fill = new T.PointLight(0xffebd7, 1.6, 3.8);
  fill.position.set(0, 2.42, 1.62);
  scene.add(
    key,
    rim,
    lamp,
    fill,
    new T.HemisphereLight(0xbedfff, 0x854727, 0.8),
  );
  const step = new T.Mesh(
    new T.CylinderGeometry(1.44, 1.55, 0.19, 64),
    new T.MeshStandardMaterial({
      color: 0x28384b,
      metalness: 0.38,
      roughness: 0.52,
    }),
  );
  step.position.y = -0.106;
  scene.add(step);
  for (const r of [1.18, 1.39]) {
    const rim = new T.Mesh(
      new T.TorusGeometry(r, 0.011, 5, 80),
      new T.MeshStandardMaterial({
        color: 0xedbb73,
        metalness: 0.65,
        roughness: 0.31,
      }),
    );
    rim.rotation.x = Math.PI / 2;
    scene.add(rim);
  }
  let actor, current;
  return (canvas, index, school, angle, schoolId, heroId) => {
    const id = index + "/" + school + "/" + schoolId + "/" + heroId;
    if (current !== id) {
      actor?.dispose();
      actor = assemble(scene, index, school, schoolId, heroId);
      relight(schools[schoolId ?? school].color);
      current = id;
    }
    // Keep forward-pointing catalysts clear of the eyes in the opening pose.
    angle += heroId
      ? 0.21
      : ([
          0.63, 0.48, -0.29, -0.44, -0.35, -0.38, -0.27, 0.56, -0.28, -0.37,
          -0.41, 0.55, 0.62, 0.46, 0.68,
        ][index] ?? 0.35);
    camera.position.set(8.4 * Math.sin(angle), 2.35, 8.4 * Math.cos(angle));
    camera.lookAt(0, 1.88, 0);
    if (canvas.classList.contains("closeup")) {
      const head = actor.body.getObjectByName("Portrait");
      const target = head.localToWorld(
        new T.Vector3(0, heroId ? 0 : 0.11, 0.03),
      );
      camera.position
        .copy(target)
        .add(
          new T.Vector3(
            (heroId ? 3 : 1.04) * Math.sin(angle),
            0.035,
            (heroId ? 3 : 1.04) * Math.cos(angle),
          ),
        );
      camera.lookAt(target);
    }
    renderer.setSize(canvas.width, canvas.height, false);
    renderer.render(scene, camera);
    canvas.getContext("2d").drawImage(renderer.domElement, 0, 0);
  };
}
