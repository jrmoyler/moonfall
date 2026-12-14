import * as T from "three";
import { schools } from "./schools.js";

// Dye, chased metal and reflection tint. Retain the original skinned vertex
// colors on the panel seams, while bringing the undercoat into the same livery.
export const dyes = [
  0x114e78, 0x8e1425, 0x422078, 0x006569, 0x693d2a, 0x165535, 0xdcb777,
  0x261d41,
];
export const metals = [
  0xbfe8fc, 0xffb856, 0xe6c482, 0x83efda, 0xe9a358, 0xb9d585, 0xffdf91,
  0xae98df,
];
const finishes = new Map();
function finish(id, role) {
  const key = id + "/" + role;
  if (finishes.has(key)) return finishes.get(key);
  const metal = role === "metal",
    cloth = role === "cloth",
    dark = role === "dark";
  const mat = new T.MeshStandardMaterial({
    name: key,
    side: T.DoubleSide,
    color: metal ? metals[id] : dyes[id],
    metalness: metal ? 0.78 : cloth ? 0.025 : 0.44,
    roughness: metal ? 0.27 : cloth ? 0.85 : dark ? 0.57 : 0.31,
  });
  if (dark) mat.color.multiplyScalar(0.16);
  // Object-space engraving stays attached to the bevels. Filter strokes at
  // arena distance so the stripes never crawl across a rotating silhouette.
  mat.onBeforeCompile = (s) => {
    s.vertexShader =
      "varying vec3 engraving;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nengraving=position;",
      );
    s.fragmentShader =
      "varying vec3 engraving;\n" +
      s.fragmentShader
        .replace(
          "#include <color_fragment>",
          `
#include <color_fragment>
float warp = (engraving.x + engraving.z)*84.;
float weft = engraving.y*132.;
float grain = cos(warp+weft)*cos(weft-warp);
float pattern = cos(warp*.24+1.8*sin(.31*weft))*cos(weft*.43);
float fine = 1.-smoothstep(.75,3.1,fwidth(warp)+fwidth(weft));
float stitch = (1.-smoothstep(.45,1.,pattern))*(1.-smoothstep(1.4,8.,fwidth(warp)+fwidth(weft)));
diffuseColor.rgb *= 1.+.17*grain*fine-.23*(1.-stitch)*(1.-smoothstep(1.4,8.,fwidth(warp)+fwidth(weft)));
`,
        )
        .replace(
          "#include <roughnessmap_fragment>",
          "#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+.12*grain*fine,.18,1.);",
        );
  };
  if (cloth) {
    mat.onBeforeCompile = velvet;
  }
  finishes.set(key, mat);
  return mat;
}
function velvet(s) {
  s.fragmentShader = s.fragmentShader.replace(
    "#include <opaque_fragment>",
    `
float nap = pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
outgoingLight += nap*(diffuseColor.rgb+.055)*.46;
#include <opaque_fragment>`,
  );
}

// Each crown is batched into three surfaces and reused for all actors of
// that school. The open brims leave room for the eyebrows in the portrait.
const crowns = new Map();
const { sin, cos, PI } = Math;
function diadem(id) {
  if (crowns.has(id)) return crowns.get(id);
  const group = new T.Group();
  const layers = [[], [], []];
  function loft(layer, rows, n = 32) {
    const p = [],
      indices = [];
    for (let j = 0; j < rows.length; j++)
      for (let i = 0; i < n; i++) {
        p.push(...rows[j]((i * 2 * PI) / n));
        const b = j * n + i,
          c = j * n + ((i + 1) % n);
        if (j) indices.push(b - n, c - n, c, c, b, b - n);
      }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
    g.setIndex(indices);
    g.computeVertexNormals();
    const expanded = g.toNonIndexed();
    if (layer === 2) expanded.computeVertexNormals();
    layers[layer].push(expanded);
  }
  function ring(y, r, x = 0, z = 0, pleat = 0) {
    return (a) => [
      x + r * sin(a) * (1 + pleat * cos(8 * a)),
      y,
      z + r * cos(a) * (1 + pleat * cos(8 * a)),
    ];
  }
  function drop(x, y, z, w, h, slot = 2) {
    loft(
      slot,
      [
        ring(y - h, 0.001, x, z),
        ring(y - 0.08 * h, w, x, z),
        ring(y + 0.27 * h, 0.88 * w, x, z),
        ring(y + h, 0.001, x, z),
      ],
      7,
    );
  }
  if (id >= 3) {
    // Sea swell, stepped bastion, leaf lobes, sunburst, eclipsed arc.
    const [radius, flutes, curl, peak, sweep] = [
      [0.72, 3, 0.105, 0.74, 0.32],
      [0.62, 8, 0.035, 0.68, 0],
      [0.66, 7, 0.077, 1.01, -0.29],
      [0.62, 12, 0.038, 0.93, 0],
      [0.78, 2, 0.095, 0.71, -0.21],
    ][id - 3];
    const brim = (t, h) => (a) => {
      const wave = cos(flutes * a + (id === 3 ? 1 : 0));
      const r = 0.31 + t * (radius + 0.062 * wave - 0.31);
      return [
        r * sin(a),
        0.23 + h + t * t * (curl * wave - 0.03 + 0.075 * sin(a) ** 2),
        r * cos(a),
      ];
    };
    loft(
      0,
      [
        brim(0, -0.045),
        brim(1, -0.036),
        brim(1, 0),
        brim(0.5, 0.009),
        brim(0, 0),
      ],
      72,
    );
    loft(
      1,
      [
        brim(0.96, -0.043),
        brim(1.015, -0.029),
        brim(1.012, 0.006),
        brim(0.93, 0.009),
      ],
      72,
    );
    loft(1, [brim(0.74, 0.013), brim(0.77, 0.013)], 72);
    loft(
      0,
      [
        ring(0.185, 0.322),
        ring(0.34, 0.343),
        ring(0.46, 0.286, 0, -0.02, 0.07),
        ring(peak * 0.83, id === 4 ? 0.25 : 0.19, sweep * 0.22, -0.08, 0.09),
        ring(peak, 0.084, sweep * 0.62, -0.14),
        ring(peak + 0.014, 0.001, sweep, -0.22),
      ],
      48,
    );
    for (const y of [0.25, 0.38, 0.41])
      loft(1, [ring(y - 0.015, 0.342), ring(y, 0.359), ring(y + 0.014, 0.342)]);
    for (let i = 0; i < 12; i++) {
      const a = (i * PI) / 6;
      drop(0.356 * sin(a), 0.316, 0.356 * cos(a), 0.034, 0.054, i % 2 ? 1 : 2);
    }
    for (let side of [-1, 1]) {
      const count = [4, 3, 5, 7, 2][id - 3];
      for (let j = 0; j < count; j++) {
        const u = j / (count - 1);
        const blade = (t, w) => (a) => {
          const x =
            0.285 +
            0.03 * u +
            [
              0.54 * t - 0.28 * t * t,
              0.16 * t,
              0.37 * t * t,
              (0.26 + 0.4 * u) * t,
              (0.57 + 0.1 * u) * sin(t * 2.85),
            ][id - 3];
          const y =
            0.31 +
            t *
              ([0.62, 0.56, 0.81, 0.88, 0.76][id - 3] -
                (id === 7 ? 0.18 : 0.42) * u);
          return [
            side * x + w * sin(a),
            y,
            -0.19 + 0.34 * u - 0.18 * t * t + w * 0.58 * cos(a),
          ];
        };
        const w = id === 6 ? 0.036 : 0.083;
        loft(
          j % 2 ? 2 : 1,
          Array.from({ length: 11 }, (_, i) => {
            const t = i / 10;
            return blade(t, 0.001 + w * (0.22 * (1 - t) + sin(PI * t) ** 0.7));
          }),
          6,
        );
      }
    }
  }
  // Raised central cabochon, swept twin chains and hanging pearls.
  for (const side of [-1, 1]) {
    const z = id === 1 ? 0.315 : 0.36;
    for (let i = 0; i < 10; i++) {
      const t = i / 9;
      drop(
        side * (0.055 + 0.25 * t),
        0.54 - 0.118 * sin(PI * t) - 0.143 * t,
        z - 0.188 * t * t,
        0.017,
        0.021,
        1,
      );
    }
    for (let i = 0; i < 3; i++)
      drop(side * 0.51, 0.17 - i * 0.07, 0.236, 0.023, 0.044, 1);
    drop(side * 0.51, -0.095, 0.236, 0.041, 0.107);
  }
  drop(0, 0.55, 0.312, 0.099, 0.178, 1);
  drop(0, 0.55, 0.367, 0.072, 0.132);
  for (let i = 0; i < 3; i++) {
    if (!layers[i].length) continue;
    const geom = new T.BufferGeometry();
    for (const name of ["position", "normal"]) {
      const data = [];
      for (const part of layers[i]) data.push(...part.getAttribute(name).array);
      geom.setAttribute(name, new T.Float32BufferAttribute(data, 3));
    }
    const mesh = new T.Mesh(geom, finish(id, i === 0 ? "cloth" : "metal"));
    mesh.name = i === 2 ? "Opal" : "Crown";
    group.add(mesh);
  }
  crowns.set(id, group);
  return group;
}
export function tailor(rig, hood, hat, id) {
  if (id < 3) hood.add(hat.clone());
  hood.add(diadem(id).clone());
  const gem = new T.MeshStandardMaterial({
    color: schools[id].color,
    emissive: schools[id].color,
    metalness: 0.23,
    roughness: 0.17,
    side: T.DoubleSide,
  });
  const dye = (piece) => {
    if (!piece.isMesh) return;
    const name = piece.material.name.split(".")[0];
    if (
      piece.name === "Opal" ||
      ["Fireglass", "Cut spinel", "Enamel"].includes(name)
    )
      piece.material = gem;
    else if (name === "Tempered enamel") piece.material = finish(id, "lacquer");
    else if (name === "Obsidian") piece.material = finish(id, "dark");
    else if (name === "Plissé velvet") piece.material = finish(id, "cloth");
    else if (["Inlaid metal", "Filigree"].includes(name))
      piece.material = finish(id, "metal");
    else if (name === "Vesper brocade" || name === "Chased alloy") {
      const cloth = name === "Vesper brocade";
      const k = id + "/" + name;
      if (!finishes.has(k)) {
        const m = piece.material.clone();
        m.color
          .set(cloth ? dyes[id] : metals[id])
          .lerp(new T.Color(0xffffff), cloth ? 0.35 : 0.65);
        if (cloth) m.onBeforeCompile = velvet;
        finishes.set(k, m);
      }
      piece.material = finishes.get(k);
    }
    piece.receiveShadow = true;
  };
  rig.traverse(dye);
  hood.traverse(dye);
  return gem;
}
