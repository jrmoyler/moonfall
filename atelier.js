// Reuse the game renderer and assembled rigs. Render only on selection and
// rotation, so the book does not require a second WebGL context or idle loop.
import * as T from "three";
export function atelier(renderer, environment, assemble) {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(31, 0.8, 0.1, 40);
  // Balanced for Neutral tone mapping: warm key, cool rim, little flat fill.
  scene.environmentIntensity = 0.5;
  scene.background = new T.Color(0x081321);
  const key = new T.DirectionalLight(0xffe4bf, 2.9);
  key.position.set(-4, 6, 6);
  const rim = new T.DirectionalLight(0x71dfff, 3.4);
  rim.position.set(3, 3, -3);
  const lamp = new T.PointLight(0xffab51, 4, 5);
  lamp.position.set(-1, 1.4, -1.4);
  scene.add(key, rim, lamp, new T.HemisphereLight(0xbedfff, 0x854727, 0.55));
  const step = new T.Mesh(
    new T.CylinderGeometry(1.44, 1.55, 0.19, 64),
    new T.MeshStandardMaterial({
      color: 0x1b2530,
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
  return (canvas, index, school, angle) => {
    const id = index + "/" + school;
    if (current !== id) {
      actor?.dispose();
      actor = assemble(scene, index, school);
      current = id;
    }
    camera.position.set(8.4 * Math.sin(angle), 3.15, 8.4 * Math.cos(angle));
    camera.lookAt(0, 1.88, 0);
    // Read it each time: a restored WebGL context rebuilds the light probe.
    scene.environment = environment();
    renderer.setSize(canvas.width, canvas.height, false);
    renderer.render(scene, camera);
    canvas.getContext("2d").drawImage(renderer.domElement, 0, 0);
  };
}
