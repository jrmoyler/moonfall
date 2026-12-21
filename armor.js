import { detail } from "./regalia.js";
// Shared PBR shells in spine2-local metres. All dimensions come from
// rest-pose joint offsets, so the proportions follow the selected body.
export function equipArmor(rig, raiment, school, tier = 0) {
  const spine = rig.getObjectByName("spine2");
  const neck = rig.getObjectByName("neck");
  const arm = rig.getObjectByName("upperarmL");
  const mantle = detail(
    raiment.scene.getObjectByName("Order" + school).clone(),
    tier,
  );
  const size = neck.position.length() / 0.15;
  const width = (arm.position.length() + arm.parent.position.x) / 0.17;
  mantle.scale.set(size * 0.45 + width * 0.55, size, size);
  mantle.traverse((piece) => {
    if (piece.isMesh) piece.castShadow = piece.receiveShadow = true;
  });
  spine.add(mantle);
}
