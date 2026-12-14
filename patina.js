import * as T from "three";
import studies from "./patina-data.js";

function texture(bytes) {
  const map = new T.DataTexture(bytes, 32, 32);
  map.wrapS = map.wrapT = T.MirroredRepeatWrapping;
  map.generateMipmaps = true;
  map.magFilter = T.LinearFilter;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.needsUpdate = true;
  return map;
}

// The original vertex paint carries local colors. Use the illustration as a
// glaze, preserving dark recesses, accents and the authored material response.
function pigments(study) {
  const source = atob(study);
  const color = new Uint8Array(4096),
    relief = new Uint8Array(4096);
  for (let i = 0; i < 1024; i++) {
    const pair = source.charCodeAt(9 + (i >> 1));
    const shade = (i & 1 ? pair & 15 : pair >> 4) / 15;
    const band = shade >= 0.5 ? 3 : 0;
    const mix = shade * 2 - band / 3;
    const k = 4 * i;
    for (let c = 0; c < 3; c++) {
      const ink = T.MathUtils.lerp(
        source.charCodeAt(band + c),
        source.charCodeAt(band + c + 3),
        mix,
      );
      color[k + c] = Math.min(255, 115 + shade * 98 + 0.24 * ink);
    }
    color[k + 3] = 255;
    relief[k] = shade * 255;
    relief[k + 1] = 255 - shade * 95;
    relief[k + 3] = 255;
  }
  return { glaze: texture(color), surface: texture(relief) };
}

// Project along each facet's dominant normal in the rest pose. The result
// follows articulated limbs without swimming or extra draw calls. All five
// model builders batch non-indexed triangles, so edges can carry UV seams.
function project(mesh, scale) {
  const geo = mesh.geometry;
  const pos = geo.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  const a = new T.Vector3(),
    b = new T.Vector3(),
    c = new T.Vector3();
  for (let i = 0; i < pos.count; i += 3) {
    a.fromBufferAttribute(pos, i);
    b.fromBufferAttribute(pos, i + 1);
    c.fromBufferAttribute(pos, i + 2);
    b.sub(a).cross(c.sub(a));
    const x = Math.abs(b.x),
      y = Math.abs(b.y),
      z = Math.abs(b.z);
    const u = x > y && x > z ? 2 : 0;
    const v = y >= x && y > z ? 2 : 1;
    for (let j = i; j < i + 3; j++) {
      uv[j * 2] = scale * pos.getComponent(j, u);
      uv[j * 2 + 1] = scale * pos.getComponent(j, v);
    }
  }
  geo.setAttribute("uv", new T.BufferAttribute(uv, 2));
}

export function paintModel(root, id) {
  if (!studies[id] || root.userData.patina === id) return root;
  const { glaze, surface } = pigments(studies[id]);
  const materials = new Set();
  const family = Number(id.slice(1, 3));
  const organic = family >= 3 && family <= 5;
  const density = family === 13 ? 4.6 : organic ? 1.8 : 2.5;
  root.traverse((mesh) => {
    const m = mesh.material;
    if (
      !mesh.isMesh ||
      !m.isMeshStandardMaterial ||
      (m.transparent && ![8, 9, 12].includes(family)) ||
      !m.vertexColors
    )
      return;
    if (!mesh.geometry.index) project(mesh, density);
    if (materials.has(m)) return;
    materials.add(m);
    m.map = glaze;
    m.roughnessMap = m.bumpMap = surface;
    m.bumpScale = organic ? 0.19 : m.metalness > 0.4 ? 0.12 : 0.15;
    m.roughness = Math.min(1, m.roughness * 1.2);
    m.color.multiplyScalar(1.23);
    m.needsUpdate = true;
  });
  root.userData.patina = id;
  return root;
}
