import * as T from "three";
import { dyes, metals } from "./vesture.js";

const { sin, cos, PI, abs, max } = Math;
const cache = new WeakMap();

// Side flare, train, overcoat reveal, stole length, stole half-width.
// The leg and waist weights belong to the original two-layer tailor.mjs cut.
const cuts = [
  [0.37, 0.09, 0.16, 0.82, 0.074],
  [0.33, 0.04, 0.1, 0.53, 0.095],
  [0.34, 0.11, 0.11, 0.65, 0.068],
  [0.44, 0.15, 0.2, 0.75, 0.081],
  [0.36, 0.03, 0.13, 0.57, 0.121],
  [0.39, 0.07, 0.14, 0.64, 0.071],
  [0.35, 0.08, 0.23, 0.83, 0.109],
  [0.46, 0.17, 0.14, 0.73, 0.072],
];

function hem(id, a, layer) {
  const front = max(0, cos(a));
  switch (id) {
    case 0:
      return 0.235 + 0.12 * abs(sin(4 * a)) + 0.12 * front;
    case 1:
      return 0.58 + 0.11 * cos(a) - 0.15 * max(0, cos(5 * a + layer)) ** 3;
    case 2:
      return 0.455 + 0.205 * sin(a) + 0.075 * abs(sin(3 * a));
    case 3:
      return 0.345 + 0.081 * sin(3 * a + layer) + 0.093 * cos(a);
    case 4:
      return 0.5 + 0.085 * cos(4 * a) ** 6;
    case 5:
      return 0.35 + 0.18 * abs(sin(3 * a + layer)) ** 1.5 + 0.12 * front;
    case 6:
      return 0.205 + 0.07 * front + 0.041 * cos(6 * a);
    case 7:
      return 0.24 + 0.36 * front ** 2 + 0.055 * sin(2 * a);
  }
}

export function skirts(rig, house, variant = 0) {
  const parts = {};
  rig.traverse((o) => {
    if (o.isSkinnedMesh) parts[o.material.name] = o;
  });
  const cloth = parts["Vesper brocade"],
    metal = parts["Chased alloy"],
    enamel = parts.Enamel;
  if (!cloth || !metal || !enamel) return;
  const meshes = [cloth, metal, enamel];
  const source = cloth.geometry;
  const key = house * 16 + variant;
  if (!cache.has(source)) cache.set(source, new Map());
  const shared = cache.get(source);
  if (shared.has(key)) {
    meshes.forEach((o, i) => (o.geometry = shared.get(key)[i]));
    return;
  }
  // Each skirt has two 14-row grids. A pair of trousers, boots and a
  // 23x13 stole share the cloth primitive. Guard against changed topology.
  const panels = (source.attributes.position.count - 792 - 299 - 28) / 224;
  if (
    ![6, 8, 10, 12].includes(panels) ||
    metal.geometry.attributes.position.count !== 1753 + 114 * panels ||
    enamel.geometry.attributes.position.count !== 244
  )
    return;
  rig.updateWorldMatrix(true, true);
  const local = rig.matrixWorld.clone().invert();
  const h = rig
    .getObjectByName("hips")
    .getWorldPosition(new T.Vector3())
    .applyMatrix4(local).y;
  const skin = cloth.skeleton;
  const bind = local
    .multiply(skin.bones[0].matrixWorld)
    .multiply(skin.boneInverses[0])
    .invert();
  meshes.forEach((o) => (o.geometry = o.geometry.clone()));
  const [flare, train, reveal, fall, span] = cuts[house];
  const width = flare + (variant ? 0.056 * sin(variant * 1.9) : 0);
  const length = fall - (variant ? 0.105 * sin(variant * 1.9) : 0);
  const swing = variant ? 0.09 * sin(variant * 2.4) : 0;
  const shift = variant ? 0.054 * sin(variant * 2) : 0;
  // The material tint is multiplied into these linear vertex colors by tailor.
  const silk = new T.Color(dyes[house]).lerp(
    new T.Color(0xffffff),
    variant ? 0.044 : 0.08,
  );
  // The second livery of each order reverses the value contrast between
  // layers. Even when viewed from the back, rivals retain individual colors.
  const lining = silk.clone();
  if (variant) {
    const secondary = [
      [0xeafcff, 0x1b4079],
      [0xd67223, 0x5c1020],
      [0x723783, 0xfab67d],
      [0x142651, 0x52d4be],
      [0x332228, 0xd88d49],
      [0xd4ac42, 0x284e2d],
      [0x53417e, 0xffecbf],
      [0x9e3267, 0x382445],
    ][house];
    const pair = variant === 2 ? [0xffefd1, 0x211c2c] : secondary;
    silk.set(pair[0]);
    lining.set(pair[1]);
    if (variant > 2)
      silk.offsetHSL(0.12 * sin(variant), 0, 0.19 * cos(variant));
  }
  const braid = new T.Color(metals[house]);
  const ink = (variant ? lining : silk).clone().multiplyScalar(0.14);
  const p = new T.Vector3();
  function write(mesh, i, x, y, z, tint, level) {
    const { position, color } = mesh.geometry.attributes;
    p.set(x, y, z).multiplyScalar(h).applyMatrix4(bind);
    position.setXYZ(i, p.x, p.y, p.z);
    color.setXYZ(
      i,
      Math.min(1, tint.r * level),
      Math.min(1, tint.g * level),
      Math.min(1, tint.b * level),
    );
  }
  // Keep the seams exactly on the underlying curve through each change of cut.
  let ci = 792,
    mi = 1180;
  for (let layer = 0; layer < 2; layer++) {
    function panel(u, a, edge = 0) {
      const fold = cos(a * panels);
      const end =
        max(0.125, hem(house, a, layer) + shift + swing * sin(a)) +
        layer * reveal;
      const y = 1.067 - u * (1.067 - end);
      const r =
        0.215 +
        0.045 * sin(u * PI) +
        (0.006 + 0.014 * u) * fold +
        0.016 * layer +
        (edge ? 0.005 : 0);
      const x = (r + (width - 0.215) * u ** 1.5) * sin(a);
      const z =
        (r * 0.87 + 0.088 * u) * cos(a) - train * u * u * max(0, -cos(a));
      const shade = (layer ? 0.98 : 0.56) + 0.19 * fold + 0.13 * (1 - u);
      if (!edge) write(cloth, ci++, x, y, z, layer ? silk : lining, shade);
      else write(metal, mi++, x, y, z, braid, edge);
    }
    const steps = 8 * panels;
    for (let row = 0; row < 14; row++)
      for (let j = 0; j <= steps; j++)
        panel(1 - row / 13, (j * 2 * PI) / steps);
    for (let row = 0; row < 3; row++)
      for (let j = 0; j <= steps; j++)
        panel(0.94 + 0.028 * row, (j * 2 * PI) / steps, row === 1 ? 1 : 0.46);
    for (let l = 0; l < panels; l++)
      for (let j = 0; j <= 10; j++)
        for (let v = -1; v <= 1; v++)
          panel(
            0.18 + 0.079 * j,
            ((l + 0.5 + 0.034 * v) * 2 * PI) / panels,
            layer && l % 2 === 0 ? 0.6 : 0.16,
          );
  }
  // The tabard carries the school seal flanked by two bands of braid.
  // Its position and the inlay use one shared surface equation.
  function tab(u, x, i, jewel) {
    const side = abs(x);
    const corner = [0.17, 0.1, 0.04, 0.07, 0.015, 0.14, 0.08, 0.09][house];
    const z =
      0.245 + 0.113 * sin(PI * 0.76 * u) + 0.015 * cos(x * PI) + 0.023 * u;
    write(
      jewel ? enamel : cloth,
      i,
      x * span * (1 + 0.16 * u) + swing * u,
      1.06 - u * (length - corner * side),
      z + (jewel ? 0.009 : 0),
      side === 1 || u === 1 ? braid : ink,
      1,
    );
  }
  for (let row = 0; row <= 22; row++)
    for (let j = -6; j <= 6; j++) tab(row / 22, j / 6, ci++, false);
  for (let i = 0; i < 76; i++) {
    const u = Math.floor((i % 38) / 2) / 18;
    const motif = [
      abs(sin(PI * u * 2)),
      abs(1 - 2 * u),
      abs(cos(PI * u * 3)) * 0.8,
      Math.sqrt(max(0, 1 - (u * 2 - 1) ** 2)),
      0.5 + 0.5 * sin(PI * u * 4),
      sin(PI * u) ** 1.25 * (1 - 0.48 * u),
      0.31 + 0.64 * abs(cos(PI * u * 4)),
      0.92 * sin(PI * u) ** 0.45 * (0.68 + 0.32 * cos(PI * u * 2)),
    ][house];
    tab(
      0.28 + 0.47 * u,
      (i < 38 ? -1 : 1) *
        (0.024 +
          0.14 * (i % 2) +
          0.52 *
            motif *
            (variant ? 0.73 + 0.27 * cos(PI * u * variant * 2) : 1)),
      i,
      true,
    );
  }
  // Refinish greaves and cuffs while preserving the original relief.
  const color = metal.geometry.attributes.color;
  for (let i = 0; i < 1180; i++) {
    const v = max(color.getX(i), color.getY(i), color.getZ(i));
    const c = v > 0.36 ? braid : silk;
    const light = v > 0.36 ? 0.78 : 0.18 + v;
    color.setXYZ(i, c.r * light, c.g * light, c.b * light);
  }
  for (const { geometry } of meshes) {
    geometry.computeVertexNormals();
    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();
  }
  shared.set(
    key,
    meshes.map((o) => o.geometry),
  );
}
