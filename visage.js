import * as T from "three";
import { metals, dyes } from "./vesture.js";
import { schools } from "./schools.js";

const chainsByStyle = new Map();
// Temple chains remain attached to the head through casts and locomotion.
export function visage(rig, house, variant) {
  const head = rig.getObjectByName("head");
  const key = house * 16 + variant;
  if (!chainsByStyle.has(key)) {
    const g = new T.Group(),
      layers = [[], [], []];
    const { sin, cos, PI } = Math;
    const length = [0.11, 0.135, 0.18, 0.09, 0.125, 0.09, 0.115, 0.22][house];
    function patch(layer, n, m, f) {
      const pts = layers[layer];
      for (let i = 0; i < n; i++)
        for (let j = 0; j < m; j++) {
          const a = f(i / n, j / m),
            b = f((i + 1) / n, j / m),
            c = f((i + 1) / n, (j + 1) / m),
            d = f(i / n, (j + 1) / m);
          pts.push(...a, ...b, ...c, ...a, ...c, ...d);
        }
    }
    for (const side of [-1, 1]) {
      const chains = 1 + ((house + variant) % 3);
      for (let j = 0; j < chains; j++) {
        const l = length + 0.045 + j * 0.044;
        const anchor = (v) => [
          side * (0.106 + 0.011 * j + 0.013 * sin(v * PI)),
          0.178 - l * v,
          0.054 - j * 0.041 + 0.014 * v,
        ];
        patch(1, 6, 8, (u, v) => {
          const [x, y, z] = anchor(v);
          return [x + 0.003 * cos(2 * PI * u), y, z + 0.003 * sin(2 * PI * u)];
        });
        patch(2, 6, 2, (u, v) => {
          const [x, y, z] = anchor(1);
          return [
            x + 0.012 * cos(2 * PI * u) * sin(PI * v),
            y - 0.058 * v,
            z + 0.012 * sin(2 * PI * u) * sin(PI * v),
          ];
        });
      }
    }
    layers.forEach((pts, i) => {
      if (!pts.length) return;
      const geo = new T.BufferGeometry();
      geo.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
      geo.computeVertexNormals();
      const mat = new T.MeshStandardMaterial({
        color: [dyes[house], metals[house], schools[house].color][i],
        metalness: [0.55, 0.77, 0.15][i],
        roughness: [0.43, 0.28, 0.19][i],
        side: T.DoubleSide,
      });
      if (!i) mat.color.multiplyScalar(0.14);
      if (i === 2) mat.emissive.copy(mat.color).multiplyScalar(1.4);
      g.add(new T.Mesh(geo, mat));
    });
    chainsByStyle.set(key, g);
  }
  const piece = chainsByStyle.get(key).clone();
  piece.scale.setScalar(
    T.MathUtils.clamp(head.position.length() / 0.084, 0.97, 1.13),
  );
  head.add(piece);
}
