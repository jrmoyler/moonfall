import * as T from "three";
import { metals, dyes } from "./vesture.js";
import { schools } from "./schools.js";

const masks = new Map();
// Head-local dimensions in metres. A curved facial shell with rolled
// cheek guards, inset luminous eyes and a central chased ridge.
export function visage(rig, house, variant) {
  const head = rig.getObjectByName("head");
  const key = house * 16 + variant;
  if (!masks.has(key)) {
    const g = new T.Group(),
      layers = [[], [], []];
    const { sin, cos, PI, abs } = Math;
    const mask =
      [false, true, true, false, true, false, false, true][house] !==
      !!(variant % 2);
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
    const face = (x, y, z = 0) => [
      0.115 * sin(x),
      0.113 + y,
      0.144 * cos(x) + z,
    ];
    if (mask) {
      patch(0, 32, 10, (u, v) => {
        const x = (u - 0.5) * 3.84;
        return face(
          x,
          0.105 - v * (0.185 + (0.027 + length * 0.26) * cos(x * 3)),
          0.018 * Math.exp(-x * x * 36) * sin(v * PI),
        );
      });
      patch(1, 4, 8, (u, v) =>
        face(
          (u - 0.5) * (0.14 + 0.22 * v),
          0.088 - v * (length + 0.075),
          0.006 + sin(PI * u) * (0.024 + 0.022 * sin(v * PI)),
        ),
      );
    }
    for (const side of [-1, 1]) {
      if (mask) {
        patch(2, 12, 3, (u, v) =>
          face(
            side * (0.138 + 0.505 * u),
            0.012 * u + 0.01 * (2 * v - 1) * sin(u * PI),
            0.009,
          ),
        );
        for (let j = 0; j < 3; j++)
          patch(1, 10, 3, (u, v) =>
            face(
              side * (0.1 + 0.12 * j + u * (1.21 - 0.1 * j)),
              0.023 + 0.071 * u * u - 0.049 * j + 0.014 * v * sin(PI * u),
              0.011,
            ),
          );
      }
      // Temple chains with a cut pendant, also worn by the open-faced orders.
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
    masks.set(key, g);
  }
  const piece = masks.get(key).clone();
  piece.scale.setScalar(
    T.MathUtils.clamp(head.position.length() / 0.084, 0.97, 1.13),
  );
  head.add(piece);
}
