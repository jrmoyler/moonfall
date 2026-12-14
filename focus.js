import * as T from "three";

// Centre of each existing finial and the direction of its shaft, measured
// in right-hand joint coordinates. Bare hands get a new grip instead.
const shaft = [0.612, -0.748, 0.26];
const forward = [0, 0, 1];
const mounts = [
  [[-0.023, 0.015, 0.385], forward],
  [[-0.034, 0.066, 0.266], forward],
  [[0.461, -0.555, 0.226], shaft],
  [[0.478, -0.539, 0.236], shaft],
  [
    [0.273, -0.305, 0.199],
    [0.566, -0.718, 0.401],
  ],
  [[0.443, -0.52, 0.211], shaft],
  [[0.397, -0.447, 0.202], shaft],
  [[-0.026, 0.042, 0.272], forward],
  [[0.441, -0.493, 0.23], shaft],
  [[0.447, -0.55, 0.229], shaft],
  [
    [0.241, -0.261, 0.263],
    [0.518, -0.661, 0.543],
  ],
  [[0, 0.06, 0.285], forward, true],
  [[0, 0.065, 0.33], forward, true],
  [[-0.024, 0.071, 0.23], forward],
  [[0, 0.065, 0.42], forward, true],
];
const profiles = [
  // Each row specifies radius, elevation, width and sweep around the shaft.
  [
    [0.025, -0.092, 0.014, 0],
    [0.088, -0.014, 0.019, 0],
    [0.097, 0.025, 0.023, 0],
    [0.082, 0.089, 0.012, 0],
    [0.096, 0.152, 0, 0],
  ],
  [
    [0.026, -0.108, 0.013, 0],
    [0.074, -0.022, 0.026, 0.27],
    [0.085, 0.02, 0.022, 0.73],
    [0.052, 0.082, 0.015, 1.24],
    [0.067, 0.165, 0, 1.51],
  ],
  [
    [0.022, -0.094, 0.01, 0],
    [0.12, 0.039, 0.019, 0.19],
    [0.053, 0.016, 0.017, 0.29],
    [0.128, 0.121, 0, 0.45],
  ],
  [
    [0.023, -0.093, 0.009, 0],
    [0.088, -0.02, 0.016, 0.18],
    [0.116, 0.062, 0.015, 0.51],
    [0.077, 0.12, 0.011, 0.82],
    [0.043, 0.076, 0, 1.11],
  ],
  [
    [0.023, -0.094, 0.017, 0],
    [0.089, -0.044, 0.031, 0],
    [0.089, 0.064, 0.033, 0],
    [0.051, 0.115, 0.012, 0],
    [0.02, 0.119, 0, 0],
  ],
  [
    [0.018, -0.142, 0.005, 0],
    [0.064, -0.071, 0.018, 0.14],
    [0.093, -0.028, 0.031, 0.37],
    [0.093, 0.012, 0.025, 0.61],
    [0.041, 0.093, 0, 0.94],
  ],
  [
    [0.028, -0.084, 0.011, 0],
    [0.085, -0.031, 0.012, 0],
    [0.114, 0.015, 0.016, 0],
    [0.137, 0.061, 0, 0],
  ],
  [
    [0.021, -0.096, 0.011, 0],
    [0.098, -0.06, 0.012, 0.34],
    [0.136, 0.019, 0.017, 0.91],
    [0.11, 0.104, 0.014, 1.48],
    [0.039, 0.148, 0, 1.85],
  ],
];
const cache = new Map();
function forge(house, variant, grip) {
  const layers = [[], []],
    tau = Math.PI * 2;
  function jewel(x, y, z, w, h, layer = 1) {
    layers[layer].push(
      new T.OctahedronGeometry(1).scale(w, h, w).translate(x, y, z),
    );
  }
  function turn(rows) {
    layers[0].push(
      new T.LatheGeometry(
        rows.map(([x, y]) => new T.Vector2(x, y)),
        12,
      ).toNonIndexed(),
    );
  }
  if (grip)
    turn([
      [0, -grip - 0.14],
      [0.023, -grip - 0.118],
      [0.014, -grip - 0.105],
      [0.013, -0.1],
      [0.021, -0.088],
      [0, -0.088],
    ]);
  turn([
    [0.011, -0.127],
    [0.029, -0.123],
    [0.027, -0.112],
    [0.022, -0.109],
    [0.024, -0.09],
    [0.034, -0.088],
    [0.034, -0.081],
    [0.028, -0.08],
    [0.071, -0.019],
    [0.074, -0.014],
    [0.074, -0.005],
    [0, -0.004],
  ]);
  const n = [5, 3, 3, 3, 4, 5, 9, 2][house] + (variant % 3);
  const offset = variant * 0.37;
  const wide = 1 + (variant % 4) * 0.055;
  const height = 1 + Math.floor(variant / 4) * 0.098;
  for (let i = 0; i < n; i++) {
    const a = (tau * i) / n + offset;
    const outer = i % 2 === 0 ? 1 : 0.73;
    const path = profiles[house].map(([r, y, w, t]) => {
      const theta = a + t * (variant % 2 ? -1 : 1);
      const radial = new T.Vector3(Math.cos(theta), 0, Math.sin(theta));
      const cross = new T.Vector3(-radial.z, 0, radial.x);
      const centre = radial.clone().multiplyScalar(r * wide);
      centre.y = y > 0 ? y * height * outer : y;
      return [
        radial,
        cross,
        radial.clone().negate(),
        cross.clone().negate(),
      ].map((d, j) => d.multiplyScalar(w * (j % 2 ? 1 : 0.59)).add(centre));
    });
    const triangles = [];
    for (let j = 1; j < path.length; j++) {
      const lo = path[j - 1],
        hi = path[j];
      for (let k = 0; k < 4; k++) {
        const l = (k + 1) % 4;
        triangles.push(lo[k], hi[k], lo[l]);
        if (j < path.length - 1) triangles.push(lo[l], hi[k], hi[l]);
      }
    }
    const g = new T.BufferGeometry().setFromPoints(triangles);
    g.computeVertexNormals();
    layers[0].push(g);
    const p = path[1][0];
    jewel(p.x, p.y, p.z, 0.009, 0.014);
  }
  jewel(
    0,
    0.067,
    0,
    0.046 * wide,
    [0.118, 0.095, 0.078, 0.068, 0.065, 0.083, 0.112, 0.095][house] * height,
  );
  return layers.map((parts) => {
    const g = new T.BufferGeometry();
    for (const attr of ["position", "normal"]) {
      const data = [];
      for (const part of parts) data.push(...part.attributes[attr].array);
      g.setAttribute(attr, new T.Float32BufferAttribute(data, 3));
    }
    return g;
  });
}
// tailor() assigns the same metal finish and live casting light as the crown.
const blanks = ["Inlaid metal", "Cut spinel"].map(
  (name) => new T.MeshStandardMaterial({ name }),
);
export function focus(rig, house, variant = 0) {
  const hand = rig.getObjectByName("handR");
  let id;
  rig.traverse((o) => {
    if (o.isSkinnedMesh) id ??= o.name.match(/oath-(\d+)-sorcerer/)?.[1];
  });
  const mount = mounts[Number(id) - 1];
  if (!hand || !mount) return;
  if ([1, 7].includes(Number(id)))
    rig.traverse((o) => {
      if (o.isSkinnedMesh && o.material.name.startsWith("oath-")) trimPack(o);
    });
  const [point, axis, bare] = mount;
  const grip = bare ? point[2] : 0;
  const key = [house, variant, grip].join("/");
  if (!cache.has(key)) cache.set(key, forge(house, variant, grip));
  const socket = new T.Group();
  socket.name = "Focus";
  socket.position.fromArray(point);
  socket.quaternion.setFromUnitVectors(
    new T.Vector3(0, 1, 0),
    new T.Vector3(...axis).normalize(),
  );
  cache.get(key).forEach((geometry, i) => {
    const m = new T.Mesh(geometry, blanks[i]);
    m.castShadow = true;
    socket.add(m);
  });
  hand.add(socket);
}

// Old back-mounted props are part of the skinned atlas. Suppress their
// triangles in bind space, keeping all weights and source buffers intact.
const trimmed = new WeakMap();
function trimPack(mesh) {
  const source = mesh.geometry;
  if (!trimmed.has(source)) {
    const spine = mesh.skeleton.bones.findIndex((b) => b.name === "spine2");
    if (spine < 0 || !source.index) return;
    const bind = new T.Matrix4().multiplyMatrices(
      mesh.skeleton.boneInverses[spine],
      mesh.bindMatrix,
    );
    const { position, skinIndex } = source.attributes;
    const discard = new Uint8Array(position.count);
    const p = new T.Vector3();
    for (let i = 0; i < position.count; i++) {
      if (skinIndex.getX(i) !== spine) continue;
      p.fromBufferAttribute(position, i).applyMatrix4(bind);
      discard[i] = p.z < -0.176;
    }
    const keep = [],
      src = source.index.array;
    for (let i = 0; i < src.length; i += 3) {
      if (discard[src[i]] && discard[src[i + 1]] && discard[src[i + 2]])
        continue;
      keep.push(src[i], src[i + 1], src[i + 2]);
    }
    if (keep.length === src.length) trimmed.set(source, source);
    else {
      const g = new T.BufferGeometry();
      for (const [name, attr] of Object.entries(source.attributes))
        g.setAttribute(name, attr);
      g.setIndex(keep);
      trimmed.set(source, g);
    }
  }
  mesh.geometry = trimmed.get(source);
}
