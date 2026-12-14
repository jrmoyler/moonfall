import * as T from "three";
import data from "./heads.json" with { type: "json" };

const cache = [],
  cut = new WeakMap();
const decode = (s, Type) =>
  new Type(Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer);
export async function prepareFaces(files) {
  const loader = new T.TextureLoader();
  await Promise.all(
    data.heads.map(async (d, i) => {
      const map = await loader.loadAsync(
        "data:image/jpeg;base64," + files["face" + i],
      );
      map.colorSpace = T.SRGBColorSpace;
      const uv = decode(data.uv, Float32Array);
      for (let k = 0; k < uv.length; k += 2) {
        if (uv[k] < 0.625 || uv[k + 1] < 0.125 || uv[k + 1] > 0.84375) {
          uv[k] = 0.885;
          uv[k + 1] = 0.56;
        }
        uv[k] = (uv[k] * 1024 - 640) / 384;
        uv[k + 1] = (uv[k + 1] * 1024 - 128) / 736;
      }
      const geo = new T.BufferGeometry();
      geo.setAttribute(
        "position",
        new T.BufferAttribute(
          Float32Array.from(decode(d.pos, Int16Array), (v) => v / 100000),
          3,
        ),
      );
      const pos = geo.attributes.position;
      for (let k = 0; k < pos.count; k++) {
        const y = pos.getY(k);
        const taper = 0.64 + 0.36 * T.MathUtils.smoothstep(y, 0, 0.029);
        if (pos.getZ(k) < 0.053) {
          pos.setX(k, pos.getX(k) * taper);
          pos.setZ(k, (pos.getZ(k) + 0.018) * taper - 0.018);
        }
      }
      geo.setAttribute("uv", new T.BufferAttribute(uv, 2));
      geo.setIndex(new T.BufferAttribute(decode(data.index, Uint16Array), 1));
      geo.computeVertexNormals();
      const skin = new T.MeshStandardMaterial({ map, roughness: 0.61 });
      const face = new T.Mesh(geo, skin);
      face.name = "Portrait";
      face.castShadow = true;
      const eyes = new T.SphereGeometry(1, 32, 24);
      const colors = [];
      const iris = new T.Color(
        [0xeeb754, 0x63cdea, 0x957aca, 0x41938b, 0x995530][i % 5],
      );
      for (let k = 0; k < eyes.attributes.position.count; k++) {
        const v = new T.Vector3().fromBufferAttribute(
          eyes.attributes.position,
          k,
        );
        const r = Math.hypot(v.x, v.y);
        const c =
          r < 0.16
            ? new T.Color(0x110e18)
            : r < 0.39
              ? iris
                  .clone()
                  .multiplyScalar(
                    0.58 + 0.23 * Math.sin(37 * Math.atan2(v.y, v.x)),
                  )
              : r < 0.44
                ? new T.Color(0x36232c)
                : new T.Color(0xc4ae9e);
        colors.push(...c.toArray());
      }
      eyes.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
      const cornea = new T.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.21,
      });
      for (const s of [-1, 1]) {
        const eye = new T.Mesh(eyes, cornea);
        eye.scale.fromArray(d.radii);
        eye.position.set(s * d.eye, 0.116, 0.081);
        face.add(eye);
      }
      stock(face, i);
      hair(face, i);
      cache[i] = face;
    }),
  );
}
// Retire the old facial triangles, including those packed with the torso.
export function replaceHead(rig, index) {
  const head = rig.getObjectByName("head");
  rig.traverse((o) => {
    if (!o.isSkinnedMesh) return;
    if (/^(iris|pupil|human_|beard)/.test(o.material.name)) {
      o.visible = false;
      return;
    }
    if (!o.material.name.startsWith("oath-")) return;
    const g = o.geometry;
    if (!cut.has(g)) {
      const id = o.skeleton.bones.indexOf(head);
      const { skinIndex: j, skinWeight: w } = g.attributes;
      const drop = new Uint8Array(j.count);
      for (let k = 0; k < j.count; k++)
        for (let l = 0; l < 4; l++)
          if (j.getComponent(k, l) === id && w.getComponent(k, l) > 0.22)
            drop[k] = 1;
      const a = g.index.array,
        keep = [];
      for (let k = 0; k < a.length; k += 3)
        if (!(drop[a[k]] || drop[a[k + 1]] || drop[a[k + 2]]))
          keep.push(a[k], a[k + 1], a[k + 2]);
      const stripped = new T.BufferGeometry();
      for (const [name, attribute] of Object.entries(g.attributes))
        stripped.setAttribute(name, attribute);
      stripped.setIndex(keep);
      cut.set(g, stripped);
    }
    o.geometry = cut.get(g);
  });
  head.add(cache[index].clone());
}
// A fitted ribbed stock bridges the animated jaw and rigid breastplate.
function stock(face, i) {
  const profile = [];
  for (let j = 0; j <= 48; j++) {
    const t = j / 48;
    profile.push(
      new T.Vector2(
        0.075 + 0.023 * (1 - t) ** 2 + 0.00085 * Math.cos(20 * Math.PI * t),
        -0.119 + t * 0.122,
      ),
    );
  }
  profile.push(
    new T.Vector2(0.073, 0.006),
    new T.Vector2(0.068, 0.007),
    new T.Vector2(0.046, 0.002),
    new T.Vector2(0.03, -0.006),
  );
  const collar = new T.Mesh(
    new T.LatheGeometry(profile, 36),
    new T.MeshStandardMaterial({
      color: 0x241d2a,
      roughness: 0.8,
      side: T.DoubleSide,
    }),
  );
  collar.position.z = -0.018;
  face.add(collar);
}
// Swept temple locks on the longer hairstyles. Taper each strand to a
// point along its own curve, keeping the tips clear of the earrings.
function hair(face, i) {
  const styles = {
    2: [0x211621, 0.14],
    5: [0x793a22, 0.185],
    7: [0x211727, 0.16],
    9: [0x422619, 0.106],
    10: [0x231e1b, 0.12],
    12: [0x665657, 0.16],
    13: [0x1d1515, 0.126],
  };
  if (!styles[i]) return;
  const [tint, length] = styles[i],
    p = [],
    c = [],
    idx = [];
  for (const side of [-1, 1])
    for (let j = 0; j < 32; j++) {
      const f = j / 31,
        a = f * 1.92 + 0.25;
      const h =
        length *
        (0.62 + 0.38 * Math.sin(j * 13.32) ** 2) *
        (side === 1 ? 0.94 : 1);
      const col = new T.Color(tint).multiplyScalar(
        0.6 + 0.8 * Math.sin(j * 22.6) ** 2,
      );
      const start = p.length / 3;
      for (let k = 0; k <= 12; k++) {
        const t = k / 12;
        const b =
          a +
          t * (0.38 + 0.1 * Math.cos(i)) +
          0.09 * Math.sin(t * 5 + j * 0.31);
        const r =
          0.071 + 0.024 * Math.sin(2.6 * t) + 0.006 * Math.cos(j * 3.71);
        for (let m = 0; m < 6; m++) {
          const theta = (m * Math.PI) / 3,
            width = (1 - t ** 3) * 0.009;
          p.push(
            side * (r * Math.cos(b) + width * Math.cos(theta)),
            0.202 - h * t - 0.012 * f,
            0.009 - (r + 0.014) * Math.sin(b) + width * Math.sin(theta),
          );
          c.push(...col.toArray());
          if (k) {
            const x = start + k * 6 + m,
              y = start + k * 6 + ((m + 1) % 6);
            idx.push(x - 6, y - 6, x, x, y - 6, y);
          }
        }
      }
    }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(c, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  face.add(
    new T.Mesh(
      g,
      new T.MeshStandardMaterial({
        vertexColors: true,
        side: T.DoubleSide,
        roughness: 0.5,
      }),
    ),
  );
}
