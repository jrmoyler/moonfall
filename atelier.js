// Reuse the game renderer and assembled rigs. Render only on selection and
// rotation, so the book does not require a second WebGL context or idle loop.
import * as T from "three";
export function atelier(renderer, environment, assemble) {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(31, 0.8, 0.1, 40);
  scene.environment = environment;
  scene.environmentIntensity = 0.9;
  scene.background = new T.Color(0x081321);
  const key = new T.DirectionalLight(0xffe4bf, 3.4);
  key.position.set(-4, 6, 6);
  const rim = new T.DirectionalLight(0x71dfff, 4.1);
  rim.position.set(3, 3, -3);
  const lamp = new T.PointLight(0xffab51, 4, 5);
  lamp.position.set(-1, 1.4, -1.4);
  const fill = new T.PointLight(0xffebd7, 2.6, 3.8);
  fill.position.set(0, 2.42, 1.62);
  scene.add(
    key,
    rim,
    lamp,
    fill,
    new T.HemisphereLight(0xbedfff, 0x854727, 1.3),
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
  return (canvas, index, school, angle, schoolId) => {
    const id = index + "/" + school + "/" + schoolId;
    if (current !== id) {
      actor?.dispose();
      actor = assemble(scene, index, school, schoolId);
      current = id;
    }
    camera.position.set(8.4 * Math.sin(angle), 3.15, 8.4 * Math.cos(angle));
    camera.lookAt(0, 1.88, 0);
    renderer.setSize(canvas.width, canvas.height, false);
    renderer.render(scene, camera);
    canvas.getContext("2d").drawImage(renderer.domElement, 0, 0);
  };
}
