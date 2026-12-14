import * as T from "three";
const { cos, sin, PI } = Math;
const cache = new Map();
const blanks = ["Tempered enamel", "Inlaid metal", "Obsidian", "Fireglass"].map(
  (name) => new T.MeshStandardMaterial({ name, side: T.DoubleSide }),
);

// Author in millimetres around spine2. Four continuous batches so even the
// individual leaf veins, bezels and pearls cost no extra draw calls.
function forge(h, v, deep) {
  const parts = blanks.map(() => ({ xyz: [], faces: [] }));
  function loft(mat, count, rows) {
    const { xyz, faces } = parts[mat];
    let start = xyz.length / 3;
    for (const [j, row] of rows.entries()) {
      for (let i = 0; i < count; i++) {
        const [x, y, z] = row((i * PI * 2) / count);
        xyz.push(x * 0.001, y * 0.001, z * 0.001);
        if (j) {
          const a = start + i,
            b = start + ((i + 1) % count);
          faces.push(a - count, b - count, b, b, a, a - count);
        }
      }
      start += count;
    }
  }
  const oval =
    (x, y, z, w, d, dip = 0) =>
    (a) => [x + w * sin(a), y - dip * Math.max(0, cos(a)) ** 5, z + d * cos(a)];
  function stone(m, x, y, z, w, r, d, n = 8) {
    loft(
      m,
      n,
      [
        [-1, 0.01],
        [-0.18, 1],
        [0.21, 1],
        [1, 0.01],
      ].map(([t, k]) => oval(x, y + t * r, z, w * k, d * k)),
    );
  }
  // Gorge and overlapping breastplates, cut lower to leave the chin clear.
  const depth = [34, 48, 21, 32, 17, 43, 55, 37][h];
  const bands = [3, 4, 2, 4, 3, 3, 2, 5][h];
  loft(2, 32, [
    oval(0, -173, 0, 158, 148),
    oval(0, 55, 0, 202, 173),
    oval(0, 129, 0, 118, 111),
  ]);
  for (let j = 0; j < bands; j++) {
    const step = 186 / bands,
      y = -143 + j * step,
      w = 168 + (35 * j) / bands,
      d = 166 + (32 * j) / bands;
    const ring = (dy, k) => oval(0, y + dy, 0, w + k, d + k, depth);
    loft(0, 32, [ring(0, 0), ring(9, 1), ring(step + 14, -9)]);
    loft(1, 32, [ring(-4, -5), ring(0, 4), ring(6, 4), ring(9, 0)]);
  }
  const lip = (y, w, d) => (a) => [
    w * sin(a),
    y - (40 + depth / 3) * cos(a) + 9 * cos(4 * a),
    d * cos(a),
  ];
  loft(2, 40, [
    lip(59, 214, 189),
    lip(107, 154, 144),
    lip(134, 128, 114),
    lip(148, 136, 119),
  ]);
  loft(1, 40, [
    lip(141, 134, 118),
    lip(149, 139, 122),
    lip(153, 137, 120),
    lip(151, 118, 104),
  ]);
  // An openwork reliquary clasp.
  function hoop(m, x, y, z, w, r, t, n = 28) {
    loft(
      m,
      6,
      Array.from({ length: n + 1 }, (_, i) => (a) => {
        const u = (i * 2 * PI) / n;
        return [
          x + sin(u) * (w + t * cos(a)),
          y + cos(u) * (r + t * cos(a)),
          z + t * sin(a),
        ];
      }),
    );
  }
  const radius = [39, 36, 49, 40, 46, 34, 57, 50][h];
  hoop(1, 0, 8, 201, radius, 59, 6, h === 4 ? 8 : 28);
  stone(1, 0, 8, 205, 32, 51, 17);
  stone(3, 0, 8, 218, 21, 37, 13);
  for (let j = 0; j <= v % 4; j++)
    stone(j === v % 4 ? 3 : 1, 0, -58 - j * 24, 196, 7, 12, 7);
  // Measured in spine-local space, the Kiln undercoat reaches 253 mm
  // at the belt and 211 mm above the sternum. Ease only the front panels,
  // tapering to the throat and leaving the shoulders and cape unaltered.
  for (const { xyz } of parts)
    for (let i = 0; i < xyz.length; i += 3) {
      const height = xyz[i + 1],
        front = xyz[i + 2];
      const taper =
        T.MathUtils.smoothstep(front, 0, 0.115) *
        (1 - T.MathUtils.smoothstep(height, 0.082, 0.158));
      xyz[i] *= 1 + (deep ? 0.19 : 0.06) * taper;
      xyz[i + 2] += taper * (deep ? 0.095 : 0.024);
    }
  for (const s of [-1, 1]) {
    // Cut on the bias for veteran variants. Length and weight alternate on
    // opposite shoulders, keeping the centre clasp aligned to the throat.
    const emphasis = v === 0 ? 0 : (v % 2 ? 1 : -1) * s;
    const length = 1 + 0.24 * emphasis + 0.07 * Math.floor(v / 4);
    const breadth = [128, 121, 123, 133, 156, 110, 112, 127][h] + 13 * emphasis;
    const tiers = [2, 3, 2, 3, 4, 2, 2, 1][h] + (emphasis > 0 ? 1 : 0);
    for (let j = 0; j < tiers; j++) {
      const y = 96 - 58 * j,
        x = 210 + 17 * j;
      const rim = (dy, k) => (a) => [
        s * (x + breadth * k * sin(a)),
        y +
          dy +
          sin(a) * (h === 4 ? 4 : 22) -
          (h === 3 ? 15 : 6) * cos((3 + (h % 4)) * a),
        149 * k * cos(a),
      ];
      const n = h === 4 ? 10 : 32;
      loft(2, n, [rim(-14, 0.76), rim(1, 0.97)]);
      loft(1, n, [rim(-5, 0.95), rim(0, 1.03), rim(9, 1.03), rim(13, 0.99)]);
      loft(0, n, [
        rim(10, 1),
        rim(33, 0.95),
        rim(65, 0.66),
        rim(84, 0.2),
        rim(85, 0.001),
      ]);
      stone(1, s * (x + 17), y + 28, 145, 10, 12, 6);
    }
    // Sweep a folded blade along a quadratic spine. Front ridge inlaid with
    // metal. The broad base disappears under the shoulder dome.
    function blade(x, y, z, dx, dy, dz, width, bow, mat = 0) {
      const len = Math.hypot(dx, dy);
      function section(t, r, k, offset) {
        return (a) => {
          const b = 4 * t * (1 - t) * bow + r * width * k * sin(a);
          return [
            s * (x + t * dx * length - (b * dy) / len),
            y + t * dy * length + (b * dx) / len,
            z + dz * t * t + r * width * (0.42 * k * cos(a) + offset),
          ];
        };
      }
      const path = [
        [0, 0.35],
        [0.24, 1],
        [0.53, 0.82],
        [0.8, 0.39],
        [1, 0.005],
      ];
      loft(
        mat,
        6,
        path.map(([t, r]) => section(t, r, 1, 0)),
      );
      loft(
        1,
        4,
        path.map(([t, r]) => section(t, r, 0.119, 0.42)),
      );
    }
    // Alternate cuts carry their crest on one side. Counterweight with a
    // draped tassel, a compact rondel or a reverse fan on the other.
    if (emphasis < 0 && v % 4 !== 0) {
      const cx = s * (210 + breadth - 7);
      if (v % 4 === 1) {
        hoop(1, cx, 75, 47, 28, 32, 6);
        for (let j = -1; j <= 1; j++) {
          stone(1, cx + j * 14, 46, 47, 9, 11, 9);
          stone(
            j === 0 ? 3 : 0,
            cx + j * 14,
            -18,
            47,
            11,
            58 - 12 * Math.abs(j),
            12,
          );
        }
      } else if (v % 4 === 2) {
        stone(2, cx, 86, 50, 45, 58, 35, 12);
        hoop(1, cx, 86, 73, 40, 48, 6);
        stone(3, cx, 86, 81, 20, 29, 13);
      } else {
        for (let j = 0; j < 3; j++)
          blade(247, 120, 91 - j * 46, 144 - j * 30, -74 - j * 31, -43, 32, 28);
      }
      continue;
    }
    switch (h) {
      case 0: // Glacial fan cut in three heights
        for (let i = 0; i < 5; i++)
          blade(
            231 + i * 12,
            119,
            89 - i * 41,
            54 + i * 28,
            [88, 136, 191, 143, 92][i],
            -70,
            29,
            0,
            i === 2 ? 3 : 0,
          );
        break;
      case 1: // Layered tongues of flame
        for (let i = 0; i < 6; i++)
          blade(
            221 + i * 14,
            102,
            105 - i * 36,
            118 + i * 6,
            74 + i * 22,
            -129,
            33,
            i % 2 ? 29 : -12,
            i === 3 ? 1 : 0,
          );
        break;
      case 2: // Low, swept vanes
        for (let i = 0; i < 3; i++)
          blade(
            220,
            111 - i * 33,
            65 - i * 42,
            220 - i * 23,
            105 - i * 26,
            -163,
            34,
            -22,
            i === 1 ? 1 : 0,
          );
        break;
      case 3: // Cockle ribs around a pearl
        for (let i = 0; i < 7; i++)
          blade(222, 113, -29, 12 + i * 30, 166 - 3.9 * i * i, -59, 23, 11);
        stone(1, s * 277, 126, 96, 49, 50, 40, 16);
        stone(3, s * 277, 131, 112, 37, 38, 35, 16);
        break;
      case 4: // Stepped, capped basalt columns
        for (let i = 0; i < 3; i++) {
          const x = s * (202 + i * 58),
            y = 124 + [114, 73, 38][i] * length;
          const block = (u, w) => oval(x, u, -30, w, 2 * w);
          loft(0, 6, [block(96, 37), block(y, 35)]);
          loft(1, 6, [
            block(y - 17, 37),
            block(y - 6, 37),
            block(y, 31),
            block(y, 0.01),
          ]);
        }
        break;
      case 5: // Laurel sprays drape forward and trail below the arms
        for (let i = 0; i < 5; i++) {
          blade(201, 131, 72 - i * 34, 65 + i * 34, 152 - i * 36, -69, 39, -23);
          blade(240, 115, 128 - i * 43, 77 + i * 15, -166 + i * 14, 20, 34, 31);
        }
        break;
      case 6: // A pierced solar wheel with graduated rays
        hoop(1, s * 258, 174, -70, 88, 88, 8);
        for (let i = 0; i < 8; i++) {
          const a = i * 0.36 - 0.66;
          blade(
            258 + sin(a) * 78,
            174 + cos(a) * 78,
            -70,
            sin(a) * (i % 2 ? 62 : 99),
            cos(a) * (i % 2 ? 62 : 99),
            -17,
            13,
            0,
            1,
          );
        }
        break;
      case 7: // Black crescents around suspended opals
        blade(268, 116, 3, 52, 221, -46, 48, -86, 2);
        blade(273, 121, 5, 83, -126, 14, 36, 41, 2);
        hoop(1, s * 288, 218, 4, 32, 43, 4);
        stone(3, s * 288, 218, 6, 15, 27, 15);
        break;
    }
  }
  const group = new T.Group();
  for (const [i, { xyz, faces }] of parts.entries()) {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
    g.setIndex(faces);
    g.computeVertexNormals();
    const piece = new T.Mesh(g, blanks[i]);
    piece.castShadow = piece.receiveShadow = true;
    group.add(piece);
  }
  return group;
}

export function equipArmor(rig, _raiment, school, house = school, variant = 0) {
  const spine = rig.getObjectByName("spine2"),
    neck = rig.getObjectByName("neck"),
    arm = rig.getObjectByName("upperarmL");
  const deep = !!rig.getObjectByName("oath-01-sorcerer_1");
  const key = house + "/" + variant + "/" + deep;
  if (!cache.has(key)) cache.set(key, forge(house, variant, deep));
  const mantle = cache.get(key).clone();
  mantle.name = "Order" + school;
  const size = neck.position.length() / 0.15;
  const width = (arm.position.length() + arm.parent.position.x) / 0.17;
  mantle.scale.set(width, size, size * 0.7 + width * 0.3);
  spine.add(mantle);
}
