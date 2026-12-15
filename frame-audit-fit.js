import * as T from "three";
import { poseReference } from "./reference-pose.js";

import angles from "./forge-angles.json" with {type:"json"};
export const referenceYaw = (id) => angles[id] ?? originalYaw(id);
const originalYaw = (id) =>
  /^B13_0[12]$/.test(id)
    ? -0.22
    : /^B09_/.test(id)
      ? -1.12
      : /^B13_/.test(id)
        ? -0.8
        : /^B(03|04|05|14)_/.test(id)
          ? -0.85
          : 0.28;

// Capture the rigid transforms once. Rotating the viewer only reprojects the
// existing source vertices, never replays an attack or allocates a new mesh.
export function frameFit(root, id) {
  const parts = [];
  const local = new T.Matrix4();
  for (let f = 0; f < 16; f++) {
    poseReference(root, id, f);
    root.updateMatrixWorld(true);
    root.traverseVisible((mesh) => {
      if (!mesh.isMesh) return;
      const count = mesh.isInstancedMesh ? mesh.count : 1;
      for (let i = 0; i < count; i++) {
        const matrix = mesh.matrixWorld.clone();
        if (mesh.isInstancedMesh) {
          mesh.getMatrixAt(i, local);
          matrix.multiply(local);
        }
        parts.push([matrix, mesh.geometry.attributes.position]);
      }
    });
  }
  const projected = new T.Matrix4();
  let lastYaw, lastAspect;
  return (camera, yaw, aspect) => {
    if (yaw === lastYaw && aspect === lastAspect) return;
    lastYaw = yaw;
    lastAspect = aspect;
    camera.position.setFromSphericalCoords(35, Math.PI / 2 - 0.53, yaw);
    camera.lookAt(0, 0, 0);
    camera.updateMatrixWorld();
    let left = Infinity,
      right = -Infinity,
      bottom = Infinity,
      top = -Infinity;
    for (const [matrix, pos] of parts) {
      const e = projected.multiplyMatrices(
        camera.matrixWorldInverse,
        matrix,
      ).elements;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i),
          y = pos.getY(i),
          z = pos.getZ(i);
        const u = e[0] * x + e[4] * y + e[8] * z + e[12];
        const v = e[1] * x + e[5] * y + e[9] * z + e[13];
        left = Math.min(left, u);
        right = Math.max(right, u);
        bottom = Math.min(bottom, v);
        top = Math.max(top, v);
      }
    }
    const half = Math.max(top - bottom, (right - left) / aspect) / 1.84;
    if (!Number.isFinite(half) || half <= 0)
      throw Error("Invalid bounds " + id);
    camera.left = (left + right) / 2 - half * aspect;
    camera.right = (left + right) / 2 + half * aspect;
    camera.top = (top + bottom) / 2 + half;
    camera.bottom = (top + bottom) / 2 - half;
    camera.updateProjectionMatrix();
  };
}
