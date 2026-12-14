import { Float32BufferAttribute, Vector3, MathUtils } from "three";

// In roster order. Clavicle extension and neck lift (mm at a 250 mm
// forearm), upper-arm fullness and wrist taper. The large variation in
// shoulder breadth on the source rigs is intentional and retained.
const builds = [
  [12, 19, 1.08, 0.84],
  [7, 11, 0.98, 0.76],
  [9, 16, 1, 0.81],
  [6, 18, 1.02, 0.82],
  [19, 12, 1.09, 0.9],
  [8, 17, 0.96, 0.75],
  [16, 21, 1.04, 0.8],
  [6, 23, 0.95, 0.73],
  [12, 16, 1.03, 0.82],
  [7, 22, 0.99, 0.78],
  [5, 19, 0.94, 0.74],
  [18, 13, 1.07, 0.85],
  [10, 23, 0.97, 0.77],
  [13, 16, 1.01, 0.79],
  [9, 12, 1.06, 0.86],
];

const shapes = new WeakMap();
const { smoothstep } = MathUtils;

// Model in each segment's bind frame so the sleeve, fluted cuff and
// underlying arm share the same taper. Twist joints use the full segment
// axis, not the shorter span of the helper. Keep fingers and prop intact.
function contour(mesh, fullness, taper) {
  const source = mesh.geometry;
  if (shapes.has(source)) return shapes.get(source);
  const { bones, boneInverses } = mesh.skeleton;
  const segments = bones.map((bone) => {
    const match = /^(upperarm|forearm)(?:_twist)?([LR])$/.exec(bone.name);
    if (!match) return;
    const [, name, side] = match;
    const lower = name === "forearm";
    const index = bones.findIndex((b) => b.name === name + side);
    const local = boneInverses[index].clone().multiply(mesh.bindMatrix);
    const length = bones
      .find((b) => b.name === (lower ? "hand" : "forearm") + side)
      .position.length();
    return { local, world: local.clone().invert(), length, lower };
  });

  const { position, skinIndex, skinWeight } = source.attributes;
  const p = new Vector3(),
    delta = new Vector3(),
    v = new Vector3();
  let target;
  const changed = new Uint8Array(position.count);
  for (let i = 0; i < position.count; i++) {
    delta.set(0, 0, 0);
    p.fromBufferAttribute(position, i);
    for (let k = 0; k < 4; k++) {
      const weight = skinWeight.getComponent(i, k);
      if (!weight) continue;
      const segment = segments[skinIndex.getComponent(i, k)];
      if (!segment) continue;
      const { local, world, length, lower } = segment;
      v.copy(p).applyMatrix4(local);
      const t = v.y / length;
      if (t < 0 || t > 1) continue;
      // Leave the two joint rings unchanged. The forearm is full near the
      // elbow, narrows towards the wrist and flattens across its depth.
      const gain = lower
        ? (taper - 1) * smoothstep(t, 0.12, 0.84) * (1 - smoothstep(t, 0.94, 1))
        : (fullness - 1) *
            smoothstep(t, 0, 0.22) *
            (1 - smoothstep(t, 0.53, 0.86)) -
          0.095 * smoothstep(t, 0.5, 0.86) * (1 - smoothstep(t, 0.86, 1));
      v.x *= 1 + gain;
      v.z *= 1 + gain * (lower ? 1.18 : 0.84);
      delta.addScaledVector(v.applyMatrix4(world).sub(p), weight);
    }
    if (delta.lengthSq() < 1e-14) continue;
    changed[i] = 1;
    if (!target) {
      target = source.clone();
    }
    p.add(delta);
    target.attributes.position.setXYZ(i, p.x, p.y, p.z);
  }
  if (target) {
    target.setAttribute(
      "normal",
      new Float32BufferAttribute(new Float32Array(position.count * 3), 3),
    );
    target.computeVertexNormals();
    // Keep authored split normals on untouched surfaces (including the face).
    const before = source.attributes.normal,
      after = target.attributes.normal;
    for (let i = 0; i < position.count; i++)
      if (!changed[i] || v.fromBufferAttribute(after, i).lengthSq() < 0.5)
        after.setXYZ(i, before.getX(i), before.getY(i), before.getZ(i));
    target.computeBoundingSphere();
    target.computeBoundingBox();
  }
  shapes.set(source, target ?? source);
  return target ?? source;
}

export function sculptBody(rig, index) {
  const [spread, lift, fullness, taper] = builds[index];
  const get = (name) => rig.getObjectByName(name);
  const unit = get("handL").position.length() / 250;
  for (const side of ["L", "R"]) {
    const shoulder = get("shoulder" + side);
    shoulder.position.x += Math.sign(shoulder.position.x) * spread * unit;
  }
  // Raise the jaw above the gorget without moving the mantle socket.
  get("head").position.y += lift * unit;
  rig.traverse((o) => {
    if (o.isSkinnedMesh) o.geometry = contour(o, fullness, taper);
  });
}
