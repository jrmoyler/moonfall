import {brocade} from "./brocade.js";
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

// One shared set of buffers per court and rank, in the brow's local frame.
// The two cut profiles for each court deliberately break the skyline when
// two members of that court spawn beside one another.
const crowns = new Map();
const { sin, cos, PI } = Math;
function diadem(id, variant) {
  const key = id + ":" + variant;
  if (crowns.has(key)) return crowns.get(key);
  const group = new T.Group(),
    layers = [[], [], [], []];
  const alt = variant % 2 === 1,
    rank = variant >> 1;
  function surface(layer, points, faces, flat = false) {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(points, 3));
    g.setIndex(faces);
    g.computeVertexNormals();
    const expanded = g.toNonIndexed();
    if (flat) expanded.computeVertexNormals();
    layers[layer].push(expanded);
  }
  function loft(layer, rows, n = 36, flat = false) {
    const p = [],
      f = [];
    rows.forEach((row, j) => {
      for (let i = 0; i < n; i++) {
        const b = j * n + i,
          c = j * n + ((i + 1) % n);
        p.push(...row((i * 2 * PI) / n));
        if (j) f.push(b - n, c - n, c, c, b, b - n);
      }
    });
    surface(layer, p, f, flat);
  }
  // Parallel-transported frames keep the chased ridges aligned at bends.
  function stroke(layer, knots, width, depth = 1, n = 7, flute = 0) {
    const path = new T.CatmullRomCurve3(knots.map((k) => new T.Vector3(...k)));
    const count = knots.length * 3,
      frames = path.computeFrenetFrames(count, false);
    loft(
      layer,
      Array.from({ length: count + 1 }, (_, i) => {
        const t = i / count,
          p = path.getPointAt(t);
        const r = typeof width === "function" ? width(t) : width;
        return (a) => {
          const radius = r * (1 + flute * cos(6 * a + 3 * t));
          return p
            .clone()
            .addScaledVector(frames.normals[i], -radius * sin(a))
            .addScaledVector(frames.binormals[i], radius * depth * cos(a))
            .toArray();
        };
      }),
      n,
      layer === 2,
    );
  }
  const ring =
    (y, r, dx = 0, dz = 0, fold = 0) =>
    (a) => {
      const w = r * (1 + fold * cos(12 * a + y * 4));
      return [dx + w * sin(a), y, dz + w * cos(a)];
    };
  function gem(x, y, z, r, h, layer = 2) {
    loft(
      layer,
      [
        ring(y - h, 0.0005, x, z),
        ring(y, r, x, z),
        ring(y + 0.28 * h, 0.8 * r, x, z),
        ring(y + h, 0.0005, x, z),
      ],
      6,
      true,
    );
  }
  const sides = [-1, 1];
  const [peak, bend, brim, tilt] = [
    alt ? [0.89, -0.43, 0.73, 0.13] : [0.63, 0, 0.42, 0.015],
    alt ? [1.04, 0.16, 0.52, 0.065] : [0.74, -0.08, 0.385, 0.005],
    alt ? [0.64, 0, 0.55, 0.04] : [1.11, 0.55, 0.91, 0.135],
    alt ? [0.82, 0.38, 0.43, 0.095] : [0.79, -0.34, 0.76, 0.091],
    alt ? [0.74, 0, 0.8, 0.01] : [0.69, 0, 0.465, 0.005],
    alt ? [1.04, -0.36, 0.67, 0.11] : [0.66, 0, 0.42, 0.05],
    alt ? [1.085, 0, 0.49, 0.03] : [0.62, 0, 0.395, 0.005],
    alt ? [0.88, 0.18, 0.725, 0.065] : [0.71, 0, 0.38, 0.008],
  ][id];
  const stone = id === 4;
  const profile = (t, h) => (a) => {
    const w = sin(2 * a + id * 0.82) + 0.35 * cos(3 * a + 0.6);
    const r = 0.296 + t * (brim - 0.296 + (stone ? 0 : 0.025 * w));
    return [
      r * sin(a),
      0.205 + h + t * t * (tilt * w + 0.05 * sin(a) ** 2) + 0.006 * cos(8 * a),
      r * cos(a) * 0.94,
    ];
  };
  const count = stone ? 8 : 72;
  loft(
    0,
    [
      profile(0, -0.041),
      profile(0.56, -0.04),
      profile(1, -0.036),
      profile(1, 0),
      profile(0.56, 0.002),
      profile(0, 0),
    ],
    count,
    stone,
  );
  loft(
    1,
    [
      profile(0.93, -0.045),
      profile(1.006, -0.035),
      profile(1.009, -0.008),
      profile(0.98, 0.008),
      profile(0.896, 0.006),
    ],
    count,
    stone,
  );
  loft(1, [profile(0.775, 0.006), profile(0.802, 0.006)], count);
  const fold = stone ? 0 : 0.041;
  const cap = (t) =>
    ring(
      0.17 + (peak - 0.17) * sin((t * PI) / 2),
      0.349 * (1 - t ** 1.35) ** 1.13 + 0.0005,
      bend * t ** 3,
      -0.245 * t ** 2,
      fold,
    );
  loft(
    0,
    Array.from({ length: 17 }, (_, i) => cap(i / 16)),
    stone ? 8 : 72,
    stone,
  );
  for (let j = 0; j < 6; j++) {
    const a = ((j + 0.5) * PI) / 3;
    stroke(
      1,
      Array.from({ length: 7 }, (_, i) => cap(i / 6)(a)),
      (t) => 0.009 - 0.007 * t,
    );
  }
  for (const h of [0.164, 0.305])
    loft(
      1,
      [ring(h - 0.014, 0.342), ring(h, 0.362), ring(h + 0.014, 0.342)],
      stone ? 8 : 48,
    );
  for (let j = 0; j < 12; j++) {
    const a = (j * PI) / 6,
      x = 0.351 * sin(a),
      z = 0.351 * cos(a);
    gem(x, 0.238, z, 0.031, 0.069, 1);
    if (j % 3 === 0) gem(x * 1.06, 0.238, z * 1.06, 0.024, 0.043);
  }
  // Meridian rings in the vertical plane, with a solid rim to catch backlight.
  function arc(r, y, z, start, end, width, layer = 1) {
    stroke(
      layer,
      Array.from({ length: 19 }, (_, i) => {
        const a = start + ((end - start) * i) / 18;
        return [r * sin(a), y + r * cos(a), z];
      }),
      width,
    );
  }
  for (const s of sides) {
    const draw = (layer, path, ...rest) =>
      stroke(
        layer,
        path.map(([x, y, z]) => [s * x, y, z]),
        ...rest,
      );
    const point = (t) => 0.001 + 0.085 * (1 - t) ** 0.74;
    switch (id) {
      case 0: // Glacial cathedral or long icicles suspended from the eaves.
        if (!alt) {
          for (let i = 0; i < 6; i++) {
            const a = ((i + 0.5) * PI) / 6,
              x = s * sin(a),
              z = cos(a),
              h = [0.77, 0.52, 0.36, 0.36, 0.52, 0.77][i];
            const spine = (t, w) =>
              ring(
                0.28 + h * t,
                w,
                x * (0.312 + 0.13 * t),
                z * (0.312 - 0.042 * t),
              );
            loft(
              1,
              [spine(0, 0.076), spine(0.23, 0.105), spine(0.46, 0.04)],
              6,
              true,
            );
            loft(
              2,
              [spine(0.22, 0.086), spine(0.58, 0.069), spine(1, 0.001)],
              6,
              true,
            );
          }
        } else
          for (let i = 0; i < 6; i++) {
            const [x, y, z] = profile(0.98, 0)(s * (1.1 + 0.25 * i));
            const h = 0.075 + 0.03 * (i % 3);
            gem(x, y - h, z, 0.027, h);
          }
        break;
      case 1: // Ribbed spiral horns vs the split flame of a high priest.
        if (!alt) {
          const horn = [
            [0.245, 0.38, 0],
            [0.425, 0.49, 0.03],
            [0.532, 0.715, -0.02],
            [0.493, 0.985, -0.17],
            [0.606, 1.205, -0.29],
          ];
          draw(3, horn, (t) => point(t) * 1.87, 1, 18, 0.109);
          for (const sign of [-1, 1])
            draw(
              1,
              horn.map(([x, y, z], i) => [
                x,
                y,
                z + sign * [0.151, 0.129, 0.099, 0.06, 0][i],
              ]),
              (t) => point(t) * 0.26,
            );
          draw(
            1,
            [
              [0.17, 0.32, 0.23],
              [0.24, 0.465, 0.212],
              [0.19, 0.708, 0.13],
              [0.22, 0.94, -0.02],
            ],
            (t) => point(t) * 0.65,
          );
          draw(
            2,
            [
              [0.075, 0.33, 0.328],
              [0.1, 0.57, 0.234],
              [0.024, 0.797, 0.067],
            ],
            (t) => point(t) * 0.42,
          );
        } else
          for (let i = 0; i < 3; i++)
            draw(
              i === 1 ? 2 : 1,
              [
                [0.26, 0.29, 0.15 - i * 0.15],
                [0.38 + 0.061 * i, 0.45, -0.12 * i],
                [0.345 + 0.056 * i, 0.66, -0.15 * i],
                [0.54, 0.74 + 0.167 * i, -0.07 - i * 0.13],
              ],
              point,
              0.58,
            );
        break;
      case 2: // Wind-swept felt and an asymmetric ostrich plume.
        if (alt || s === -1) {
          for (let i = 0; i < 3; i++)
            draw(
              i === 1 ? 2 : 1,
              [
                [0.27, 0.255, 0.2],
                [0.395, 0.52, 0.115],
                [0.52 + 0.105 * i, 0.8 - 0.12 * i, -0.145],
                [0.48 + 0.14 * i, 1.1 - 0.165 * i, -0.41],
              ],
              (t) => 0.003 + 0.064 * sin(PI * t) ** 1.45,
              0.42,
            );
        }
        break;
      case 3: // Cresting shell fins with graduated pearls.
        for (let i = 0; i < 5; i++) {
          const z = 0.21 - i * 0.106;
          draw(
            i % 2 ? 1 : 0,
            [
              [0.26, 0.31, z],
              [0.4, 0.48, z - 0.045],
              [0.49 + i * 0.047, 0.53 + i * 0.06, z - 0.145],
              [0.41 + i * 0.031, 0.65 + i * 0.083, z - 0.28],
            ],
            (t) => point(t) * 1.06,
            0.68,
          );
          gem(s * (0.39 + i * 0.031), 0.65 + i * 0.083, z - 0.28, 0.027, 0.035);
        }
        break;
      case 4:
        if (s === 1) break; // Octagonal basalt steps and hammered copper borders.
        for (let i = 0; i < (alt ? 2 : 4); i++) {
          const y = 0.31 + 0.105 * i,
            r = 0.413 - 0.048 * i;
          loft(
            0,
            [
              ring(y, r - 0.079),
              ring(y + 0.05, r),
              ring(y + 0.091, r),
              ring(y + 0.12, r - 0.103),
            ],
            8,
            true,
          );
          loft(
            1,
            [
              ring(y + 0.073, r + 0.005),
              ring(y + 0.097, r + 0.005),
              ring(y + 0.106, r - 0.027),
            ],
            8,
            true,
          );
        }
        break;
      case 5: // Stag's branching tines or a folded leaf garland.
        if (!alt) {
          draw(
            1,
            [
              [0.286, 0.346, 0],
              [0.48, 0.57, 0],
              [0.78, 0.74, -0.18],
              [0.85, 1.11, -0.29],
            ],
            point,
            1,
            12,
            0.1,
          );
          for (let i = 0; i < 3; i++)
            draw(
              1,
              [
                [0.425 + 0.134 * i, 0.52 + 0.078 * i, -0.06 * i],
                [0.37 + 0.13 * i, 0.685 + 0.091 * i, -0.04 * i],
                [0.43 + 0.138 * i, 0.91 + 0.077 * i, -0.025 * i],
              ],
              (t) => point(t) * 0.55,
            );
        } else
          for (let i = 0; i < 6; i++) {
            const z = 0.24 - 0.098 * i;
            draw(
              i % 2 ? 1 : 0,
              [
                [0.22, 0.32, z],
                [0.38, 0.43, z - 0.088],
                [0.57, 0.48 + i * 0.068, z - 0.2],
              ],
              (t) => 0.003 + 0.067 * sin(t * PI),
              0.43,
            );
          }
        break;
      case 6: // A solar monstrance framed behind the skull.
        if (!alt && s === -1)
          for (const r of [0.568, 0.623]) arc(r, 0.41, -0.31, 0, 2 * PI, 0.016);
        for (let i = 0; i < 9; i++) {
          const a = ((i + 0.5) * PI) / 10,
            x = sin(a),
            y = cos(a),
            r = alt ? 0.456 : 0.58;
          const p = (t) => [x * t, 0.41 + y * t * (alt ? 0.73 : 0.78), -0.31];
          draw(
            1,
            [p(0.24), p(r), p(r + (i % 2 ? 0.1 : 0.31))],
            (t) => 0.001 + 0.028 * sin(PI * t),
            0.52,
          );
        }
        break;
      case 7: // Lunar sickles cradling a suspended star.
        if (rank % 2) {
          draw(
            1,
            [
              [0.25, 0.32, -0.14],
              [0.65, 0.43, -0.21],
              [0.85, 0.7, -0.27],
              [0.61, 0.62, -0.25],
              [0.49, 0.54, -0.25],
            ],
            (t) => 0.006 + 0.041 * sin(PI * t),
          );
          if (s === 1) arc(0.36, 0.738, -0.284, 0, 2 * PI, 0.022);
          gem(0.425 * s, 0.4, -0.11, 0.066, 0.17);
        } else if (s === 1) {
          arc(
            0.559,
            0.647,
            -0.29,
            1,
            2 * PI - 1,
            (t) => 0.003 + 0.102 * sin(t * PI) ** 1.8,
            0,
          );
          arc(
            0.563,
            0.647,
            -0.185,
            1,
            2 * PI - 1,
            (t) => 0.001 + 0.021 * sin(t * PI),
          );
          if (!alt) gem(0, 0.95, -0.28, 0.076, 0.155);
        }
        break;
    }
  }
  // Extra ranks are possible in multiplayer. Vary the whole crown silhouette
  // and give each its own number and direction of swept quills.
  if (rank) {
    const dir = rank % 2 ? 1 : -1;
    for (let j = 0; j < rank; j++) {
      const u = j / 7;
      stroke(
        j === 0 ? 2 : 1,
        [
          [0.3 * dir, 0.285, 0],
          [0.54 * dir, 0.47, -0.12],
          [dir * (0.64 + 0.37 * u), 1.04 - 0.58 * u, -0.42],
        ],
        (t) => 0.003 + 0.043 * sin(PI * t),
        0.5,
      );
    }
    group.scale.set(1 + 0.028 * rank, 1 - 0.032 * rank, 1);
  }
  for (let i = 0; i < layers.length; i++) {
    if (!layers[i].length) continue;
    const geom = new T.BufferGeometry();
    for (const name of ["position", "normal"]) {
      const data = [];
      for (const part of layers[i]) data.push(...part.getAttribute(name).array);
      geom.setAttribute(name, new T.Float32BufferAttribute(data, 3));
    }
    const mesh = new T.Mesh(
      geom,
      finish(id, i === 0 ? "cloth" : i === 3 ? "dark" : "metal"),
    );
    mesh.name = i === 2 ? "Opal" : "Crown";
    group.add(mesh);
  }
  crowns.set(key, group);
  return group;
}
export function tailor(rig, hood, _hat, id, variant = 0) {
  hood.add(diadem(id, variant).clone());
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
        if (cloth) m.onBeforeCompile = brocade;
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
