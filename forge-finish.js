import samples from "./forge-paint.json" with { type: "json" };
import profiles from "./forge-shapes.json" with { type: "json" };
// Apply Blender's face order to the original animated parts. A topology
// change must be rebaked before shipping, never paint the wrong mesh.
export function finish(root, id) {
  const study = samples[id],
    profile = profiles[id];
  if (!study || !profile) return;
  const [colors, packed] = study,
    mask = atob(packed);
  let cursor = 0;
  if (profile.paint)
    root.traverse((o) => {
      if (!o.isMesh || !o.material.isMeshStandardMaterial || o.geometry.index)
        return;
      const attr = o.geometry.attributes.color;
      if (!attr) return;
      for (let i = 0; i < attr.count; i += 3) {
        const byte = mask.charCodeAt(cursor++),
          rgb = colors[byte >> 5],
          shade = 0.91 + (byte & 31) * 0.006;
        for (let j = i; j < i + 3; j++)
          attr.setXYZ(
            j,
            attr.getX(j) * rgb[0] * shade,
            attr.getY(j) * rgb[1] * shade,
            attr.getZ(j) * rgb[2] * shade,
          );
      }
      attr.needsUpdate = true;
    });
  if (profile.paint && cursor !== mask.length)
    throw Error("Rebake geometry for " + id);
  if (profile.height !== 1) {
    const update = root.updateMatrix;
    root.updateMatrix = function () {
      update.call(this);
      const e = this.matrix.elements;
      for (let i = 4; i <= 6; i++) e[i] *= profile.height;
    };
  }
}
