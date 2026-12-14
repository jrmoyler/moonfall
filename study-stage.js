import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// Props used by the illustrated turnarounds only. Arena terrain, actors and
// walls stand in for the stone bases, test subject and target in a match.
export function studyStage(id) {
  const bank = Number(id.slice(1, 3)),
    n = Number(id.slice(-2));
  if (
    ![3, 4, 5, 6, 8, 9, 10, 12, 13, 14].includes(bank) ||
    (bank === 3 && n > 6)
  )
    return;
  const geo = [];
  function put(g, color, x, y, z, rx = 0, ry = 0, rz = 0) {
    const mesh = g.index ? g.toNonIndexed() : g;
    if (mesh !== g) g.dispose();
    mesh.deleteAttribute("uv");
    mesh.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x, y, z);
    const v = mesh.getAttribute("position");
    const c = new T.Color(color),
      rgb = [];
    for (let i = 0; i < v.count; i++) {
      const a = Math.sin(9 * v.getX(i) + 13 * v.getZ(i));
      const s = 0.94 + 0.09 * a + 0.055 * Math.cos(v.getY(i) * 57 + a);
      rgb.push(c.r * s, c.g * s, c.b * s);
    }
    mesh.setAttribute("color", new T.Float32BufferAttribute(rgb, 3));
    geo.push(mesh);
  }
  const stone = 0x716e6c,
    slate = 0x484958,
    rim = 0xb8aa91,
    brass = 0xe5b461;
  const r = {
    3: 1.67,
    4: 0.73,
    5: 0.67,
    6: 0.97,
    8: 1,
    9: 1.55,
    10: 0.81,
    12: 1.73,
    13: n === 1 ? 0.32 : n === 2 ? 0.71 : 0.84,
    14: 1.27,
  }[bank];
  const y = bank === 9 ? -0.77 : 0,
    z = bank === 9 ? -1.18 : 0;
  function tier(yOffset, top, bottom, h, color) {
    put(
      new T.CylinderGeometry(r * top, r * bottom, r * h, 8),
      color,
      0,
      y + r * yOffset,
      z,
      0,
      Math.PI / 8,
    );
  }
  tier(-0.203, 0.98, 0.94, 0.072, slate);
  tier(-0.14, 1, 0.98, 0.056, stone);
  tier(-0.093, 0.937, 0.936, 0.041, slate);
  tier(-0.044, 0.9, 0.945, 0.087, rim);
  tier(-0.021, 0.856, 0.861, 0.048, stone);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    put(
      new T.BoxGeometry(r * 0.055, r * 0.012, r * 0.055),
      brass,
      Math.sin(a) * r * 0.766,
      y + 0.005,
      z + Math.cos(a) * r * 0.766,
      0,
      a + 0.785,
    );
  }
  if (bank === 9) {
    put(new T.BoxGeometry(0.34, 1.18, 0.36), stone, 0, y + 0.59, 0.09);
    put(
      new T.CylinderGeometry(0.205, 0.205, 0.36, 8),
      rim,
      0,
      y + 1.16,
      0.09,
      Math.PI / 2,
    );
    put(new T.BoxGeometry(0.46, 0.22, 0.51), slate, 0, y + 0.11, 0.09);
    put(new T.TorusGeometry(0.144, 0.019, 4, 12), brass, 0, y + 0.83, -0.1);
    put(
      new T.TorusGeometry(0.38, 0.026, 4, 16),
      brass,
      0,
      y + 0.025,
      -2.15,
      Math.PI / 2,
    );
  }
  if (bank === 8 && n !== 9) {
    const wood = 0xb08862,
      cloth = 0x624033;
    for (const side of [-1, 1]) {
      put(
        new T.CylinderGeometry(0.103, 0.071, 0.59, 7),
        cloth,
        side * 0.142,
        0.32,
        0,
        0,
        0,
        side * 0.073,
      );
      put(new T.BoxGeometry(0.17, 0.13, 0.27), slate, side * 0.16, 0.068, 0.05);
      put(
        new T.CylinderGeometry(0.082, 0.056, 0.53, 7),
        wood,
        side * 0.298,
        0.856,
        0,
        0,
        0,
        side * 0.28,
      );
      put(new T.DodecahedronGeometry(0.103), rim, side * 0.235, 1.115, 0);
    }
    put(new T.CylinderGeometry(0.238, 0.152, 0.59, 8), wood, 0, 0.864, 0);
    put(new T.CylinderGeometry(0.221, 0.224, 0.11, 8), cloth, 0, 0.663, 0);
    put(new T.DodecahedronGeometry(0.19, 1), wood, 0, 1.35, 0);
    put(new T.BoxGeometry(0.23, 0.045, 0.072), slate, 0, 1.37, 0.145);
  }
  const mesh = new T.Mesh(
    mergeGeometries(geo),
    new T.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.77,
      metalness: 0.12,
      flatShading: true,
    }),
  );
  geo.forEach((g) => g.dispose());
  mesh.name = "Illustration setting";
  return mesh;
}
