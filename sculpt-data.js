// Export rest vertices and sixteen world-space transforms per component.
// Run with node sculpt-data.js DIRECTORY. No screenshots are used as geometry.
import fs from "node:fs";
import * as T from "three";
import sheets from "./sheets.json" with { type: "json" };
import { instantiate, release } from "./expedition-view.js";
import { referenceYaw } from "./frame-audit-fit.js";
const out = process.argv[2];
fs.mkdirSync(out, { recursive: true });
for (const { id } of sheets) {
  const root = instantiate(id),
    parts = [],
    blocks = [];
  root.traverse((o) => {
    if (!o.isMesh) return;
    const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry,
      a = g.attributes;
    const rgb = new Float32Array(a.position.count * 3);
    for (let i = 0; i < a.position.count; i++) {
      const c = a.color
        ? new T.Color().fromBufferAttribute(a.color, i)
        : (o.material.color ?? new T.Color());
      c.toArray(rgb, i * 3);
    }
    const part = {
      name: o.parent.name || o.name || "Facet",
      n: a.position.count,
      paint: !!(
        a.color &&
        o.material.isMeshStandardMaterial &&
        !o.geometry.index
      ),
      keys: [],
    };
    parts.push([o, part]);
    const xyz = new Float32Array(a.position.count * 3);
    for (let i = 0; i < a.position.count; i++)
      new T.Vector3().fromBufferAttribute(a.position, i).toArray(xyz, i * 3);
    blocks.push(Buffer.from(xyz.buffer), Buffer.from(rgb.buffer));
  });
  for (let f = 0; f < 16; f++) {
    root.userData.frame(f);
    root.updateMatrixWorld(true);
    for (const [mesh, p] of parts) {
      let visible = true;
      for (let o = mesh; o; o = o.parent) visible &&= o.visible;
      p.keys.push(visible ? mesh.matrixWorld.toArray() : null);
    }
  }
  fs.writeFileSync(out + "/" + id + ".bin", Buffer.concat(blocks));
  fs.writeFileSync(
    out + "/" + id + ".json",
    JSON.stringify({ yaw: referenceYaw(id), parts: parts.map((p) => p[1]) }),
  );
  release(root);
}
