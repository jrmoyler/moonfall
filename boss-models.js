import * as T from "three";

// Joint-local geometry, baked as a single faceted surface per moving part.
// Coordinates are authored in a common pose (forward +Z, floor 0).
const V = T.Vector3;
const enamel = new T.MeshStandardMaterial({
  vertexColors: true,
  metalness: 0.21,
  roughness: 0.53,
  side: T.DoubleSide,
});
const sides = [-1, 1];
function sculpt() {
  const material = enamel.clone();
  const root = new T.Group();
  const parts = [];
  function joint(parent, name, x = 0, y = 0, z = 0) {
    const g = new T.Group();
    g.name = name;
    const origin = new V(x, y, z);
    g.position.copy(origin).sub(parent?.origin || new V());
    (parent?.g || root).add(g);
    const p = { g, origin, points: [], colors: [] };
    parts.push(p);
    return p;
  }
  function tri(part, c, a, b, d, k = 1) {
    const color = new T.Color(c).multiplyScalar(k);
    for (const v of [a, b, d]) {
      part.points.push(
        v.x - part.origin.x,
        v.y - part.origin.y,
        v.z - part.origin.z,
      );
      part.colors.push(color.r, color.g, color.b);
    }
  }
  function stone(p, c, x, y, z, w, h, d, angle = 0, tilt = 0, detail = 0) {
    const geo = new T.DodecahedronGeometry(1, detail)
      .scale(w, h, d)
      .rotateX(tilt)
      .rotateZ(angle)
      .translate(x, y, z);
    const v = geo.attributes.position;
    for (let i = 0; i < v.count; i += 3) {
      const point = (j) => new V().fromBufferAttribute(v, i + j);
      tri(p, c, point(0), point(1), point(2), 0.84 + 0.16 * Math.sin(i) ** 2);
    }
    geo.dispose();
  }
  // Parallel transport keeps rings continuous through curved horns and tails.
  function sweep(p, c, path, n = 7, bright = 1) {
    let prev, u;
    const pts = path.map(([x, y, z]) => new V(x, y, z));
    pts.forEach((pt, i) => {
      const axis = pts[Math.min(i + 1, pts.length - 1)]
        .clone()
        .sub(pts[Math.max(i - 1, 0)])
        .normalize();
      if (!u || Math.abs(u.dot(axis)) > 0.99)
        u = Math.abs(axis.x) < 0.9 ? new V(1, 0, 0) : new V(0, 1, 0);
      const v = axis.clone().cross(u).normalize();
      u = v.clone().cross(axis);
      const ring = Array.from({ length: n }, (_, j) => {
        const a = (2 * Math.PI * j) / n;
        return pt
          .clone()
          .addScaledVector(u, path[i][3] * Math.cos(a))
          .addScaledVector(v, path[i][3] * Math.sin(a));
      });
      for (let j = 0; j < n; j++) {
        const l = (j + 1) % n;
        if (prev) {
          tri(p, c, prev[j], prev[l], ring[l], bright);
          tri(p, c, prev[j], ring[l], ring[j], bright);
        } else tri(p, c, pt, ring[l], ring[j], bright);
        if (i === pts.length - 1) tri(p, c, pt, ring[j], ring[l], bright);
      }
      prev = ring;
    });
  }
  function finish() {
    for (const { g, points, colors } of parts) {
      const geo = new T.BufferGeometry();
      geo.setAttribute("position", new T.Float32BufferAttribute(points, 3));
      geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
      geo.computeVertexNormals();
      const mesh = new T.Mesh(geo, material);
      mesh.castShadow = true;
      g.add(mesh);
    }
    return root;
  }
  return { joint, stone, sweep, tri, finish };
}

// Palette order is hide, highlight, shadow, luminous vein and horns.
const palettes = {
  B03_01: ["#937957", "#d8bb8c", "#433331", "#ffca4d", "#fbefb4"],
  B03_02: ["#4384b7", "#9fdffa", "#224875", "#b6ffff", "#d9faff"],
  B03_03: ["#402637", "#753934", "#231a2a", "#ff5616", "#f79235"],
  B03_04: ["#344977", "#829ab4", "#192841", "#6adfff", "#c8fbff"],
  B03_05: ["#73462d", "#b38250", "#382b22", "#50ff8b", "#d7b97c"],
  B03_06: ["#524074", "#986cc9", "#291b46", "#cb70ff", "#d8b48d"],
};
export function bossModel(id) {
  if (!palettes[id]) throw new RangeError("Unknown boss " + id);
  const [hide, light, dark, glow, horn] = palettes[id];
  const ent = id === "B03_05",
    ice = id === "B03_02",
    lava = id === "B03_03",
    storm = id === "B03_04",
    chimera = id === "B03_06";
  const { joint, stone, sweep, tri, finish } = sculpt();
  const motions = [];
  const flare = (p, path) => sweep(p, glow, path, 5, 3);
  const torso = joint(null, "spine", 0, 1, 0);
  function eyes(head, y, z, spacing) {
    for (const s of sides) {
      stone(head, dark, s * spacing, y, z, 0.143, 0.084, 0.07, s * 0.35);
      flare(head, [
        [s * (spacing - 0.08), y - 0.023, z + 0.06, 0.015],
        [s * spacing, y, z + 0.064, 0.042],
        [s * (spacing + 0.09), y + 0.044, z + 0.045, 0.002],
      ]);
      stone(
        head,
        light,
        s * spacing,
        y + 0.096,
        z - 0.03,
        0.19,
        0.07,
        0.11,
        s * 0.37,
      );
    }
  }
  function gait(leg, s, phase) {
    const offset = leg.g.position.y;
    motions.push((t, m, a) => {
      const stride = t * 6 + phase;
      leg.g.rotation.x = s * Math.sin(stride) * 0.35 * m - 0.18 * a;
      leg.g.position.y = offset + Math.max(0, s * Math.cos(stride)) * 0.17 * m;
    });
  }
  if (ent || id === "B03_01") {
    stone(torso, dark, 0, 1.31, 0, 0.47, 0.58, 0.37);
    stone(torso, hide, 0, 1.85, 0, 0.76, 0.64, 0.49);
    stone(torso, light, 0, 1.18, 0, 0.43, 0.3, 0.39);
    const head = joint(torso, "skull", 0, 2.08, 0.26);
    stone(head, dark, 0, 2.33, 0.31, 0.37, 0.43, 0.35);
    stone(head, hide, 0, 2.4, 0.34, 0.34, 0.37, 0.34);
    eyes(head, 2.42, 0.625, 0.138);
    if (ent) {
      for (let i = -2; i <= 2; i++) {
        const x = i * 0.087;
        sweep(head, i % 2 ? hide : light, [
          [x, 2.31, 0.58, 0.085],
          [x * 0.91, 2.16, 0.65, 0.082],
          [x * 0.78, 1.92 + Math.abs(x), 0.68, 0.003],
        ]);
        sweep(head, light, [
          [x, 2.51, 0.52, 0.087],
          [x * 1.32, 2.69, 0.47, 0.09],
          [x * 2, 2.88, 0.39, 0.001],
        ]);
      }
    } else {
      stone(head, dark, 0, 2.23, 0.63, 0.19, 0.17, 0.067);
      flare(head, [
        [0, 2.1, 0.67, 0.064],
        [0, 2.24, 0.67, 0.144],
        [0, 2.33, 0.67, 0.088],
      ]);
    }
    for (const s of sides) {
      stone(torso, light, s * 0.29, 1.87, 0.34, 0.4, 0.27, 0.2, s * 0.4);
      flare(torso, [
        [0, 1.46, 0.44, 0.018],
        [s * 0.155, 1.62, 0.49, 0.037],
        [0, 1.76, 0.5, 0.021],
        [s * 0.32, 1.9, 0.54, 0.024],
        [s * 0.5, 2.04, 0.48, 0.01],
      ]);
      const leg = joint(torso, "hip" + s, s * 0.32, 1.15, 0);
      sweep(leg, hide, [
        [s * 0.26, 1.17, 0, 0.21],
        [s * 0.61, 0.69, 0.11, 0.244],
        [s * 0.66, 0.19, 0, 0.243],
      ]);
      stone(leg, light, s * 0.598, 0.69, 0.253, 0.189, 0.21, 0.143);
      stone(leg, dark, s * 0.676, 0.166, 0.106, 0.319, 0.205, 0.441);
      for (let i = -1; i <= 1; i++) {
        const x = s * (0.67 + 0.155 * i);
        sweep(leg, hide, [
          [x, 0.234, 0.14, 0.134],
          [x, 0.116, 0.45, 0.11],
          [
            x + (ent ? i * 0.29 : 0),
            0.057,
            ent ? 0.83 : 0.528,
            ent ? 0.001 : 0.058,
          ],
        ]);
      }
      gait(leg, s, 0);
      const arm = joint(torso, "shoulder" + s, s * 0.74, 2.11, 0);
      stone(arm, hide, s * 0.78, 2.12, 0, 0.41, 0.416, 0.406);
      stone(arm, light, s * 0.86, 2.195, 0.119, 0.351, 0.382, 0.31, s * 0.41);
      sweep(arm, dark, [
        [s * 0.84, 2.091, 0, 0.218],
        [s * 1.16, 1.58, 0.11, 0.195],
        [s * 1.36, 1.06, 0.505, 0.218],
      ]);
      stone(
        arm,
        hide,
        s * 1.245,
        1.415,
        0.315,
        0.29,
        0.44,
        0.314,
        s * 0.342,
        -0.661,
      );
      flare(arm, [
        [s * 0.77, 2.1, 0.414, 0.022],
        [s * 0.87, 2.23, 0.448, 0.03],
        [s * 0.963, 2.102, 0.417, 0.022],
        [s * 0.87, 2.028, 0.426, 0.019],
        [s * 0.77, 2.1, 0.414, 0.021],
      ]);
      flare(arm, [
        [s * 1.06, 1.65, 0.392, 0.01],
        [s * 1.24, 1.421, 0.625, 0.026],
        [s * 1.264, 1.22, 0.685, 0.018],
      ]);
      stone(arm, hide, s * 1.36, 1.05, 0.54, 0.31, 0.251, 0.288);
      for (let i = -1; i <= 1; i++) {
        const x = s * (1.36 + 0.165 * i);
        sweep(arm, ent ? hide : light, [
          [x, 1.092, 0.596, 0.09],
          [x + i * s * 0.042, 0.953, 0.718, 0.11],
          [x, ent ? 0.648 : 0.84, 0.627, ent ? 0.003 : 0.081],
        ]);
      }
      stone(arm, light, s * 1.155, 1.101, 0.715, 0.136, 0.127, 0.138);
      motions.push((t, m, a) => {
        arm.g.rotation.x = -0.18 + s * Math.sin(t * 6) * 0.29 * m - 2.18 * a;
        arm.g.rotation.z = s * (0.067 + 0.12 * a + 0.062 * Math.sin(t * 2));
      });
      if (ent) {
        sweep(torso, hide, [
          [s * 0.32, 2.09, 0, 0.18],
          [s * 0.53, 2.52, -0.1, 0.132],
          [s * 0.45, 2.83, -0.15, 0.077],
          [s * 0.635, 3.15, -0.244, 0.021],
        ]);
        sweep(torso, light, [
          [s * 0.5, 2.56, -0.1, 0.081],
          [s * 0.91, 2.732, -0.19, 0.066],
          [s * 1.071, 2.966, -0.103, 0.011],
        ]);
        for (let i = 0; i < 14; i++) {
          const x = i < 7 ? 0.59 : 1.047,
            y = i < 7 ? 3.14 : 2.935;
          stone(
            torso,
            ["#496a32", "#658e39", "#93b84b"][i % 3],
            s * (x + 0.21 * Math.sin(i)),
            y + 0.09 * Math.sin(i * 3.361),
            -0.15 + 0.186 * Math.cos(i),
            0.23,
            0.165,
            0.233,
          );
        }
      } else {
        const rock = joint(null, "satellite" + s, s * 1.66, 1.8, 0.15);
        stone(rock, hide, s * 1.66, 1.8, 0.15, 0.072, 0.156, 0.094, 0.6);
        stone(rock, light, s * 1.76, 1.538, 0.06, 0.062, 0.081, 0.05, 0.2);
        motions.push((t, m, a) => {
          rock.g.position.y = 1.8 + 0.145 * Math.sin(t * 2 + s) + 0.55 * a;
          rock.g.rotation.y = t * s;
        });
      }
    }
    motions.push((t, m, a) => {
      head.g.rotation.x = 0.08 * Math.sin(t * 2) - 0.4 * a;
    });
  } else {
    // Long-bodied bosses share jaws and a dorsal ridge, with separate poses.
    const y = storm ? 2.31 : ice ? 1.94 : lava ? 1.59 : 1.105;
    const z = storm ? 0.44 : ice ? 1.14 : 1.32;
    if (storm) {
      const path = [
        [-1.44, 1.03, -0.8, 0.02],
        [-1.36, 0.46, -0.49, 0.122],
        [-1, 0.317, -0.3, 0.186],
        [0, 0.271, -0.96, 0.226],
        [1.05, 0.29, -0.843, 0.265],
        [1.37, 0.327, 0.05, 0.286],
        [1.04, 0.34, 0.77, 0.3],
        [0.39, 0.396, 1.04, 0.312],
        [-0.36, 0.63, 0.884, 0.327],
        [-0.52, 1.057, 0.43, 0.342],
        [-0.31, 1.502, -0.057, 0.34],
        [0.14, 1.906, -0.27, 0.324],
        [0.222, 2.188, -0.212, 0.285],
        [0.154, 2.433, 0.073, 0.264],
        [0, y, z, 0.19],
      ];
      sweep(torso, hide, path, 11);
      sweep(
        torso,
        light,
        path
          .slice(7, 13)
          .map(([x, y, z, r]) => [
            x - 0.078,
            y - 0.049,
            z + r * 0.49,
            r * 0.71,
          ]),
        9,
      );
      for (let i = 1; i < 13; i++) {
        const [x, y, z, r] = path[i];
        sweep(torso, light, [
          [x, y, z, r * 0.63],
          [x + 0.15, y + 0.12, z - 0.242, r * 0.422],
          [x + 0.27, y + 0.44, z - 0.512, 0.005],
        ]);
      }
      for (const s of sides)
        flare(torso, [
          [s * 0.79, 0.316, 0.2, 0.004],
          [s * 1.146, 0.88, 0.124, 0.021],
          [s * 0.886, 1.12, 0.043, 0.015],
          [s * 1.173, 1.51, -0.122, 0.002],
        ]);
    } else {
      stone(torso, hide, 0, 1, -0.177, 0.632, 0.609, 1.126, 0, 0, 1);
      stone(torso, light, 0, 0.987, 0.389, 0.593, 0.581, 0.592);
      sweep(
        torso,
        hide,
        [
          [0, 1.05, 0.379, 0.551],
          [0, y - 0.26, z - 0.531, 0.389],
          [0, y, z, 0.316],
        ],
        10,
      );
      if (ice)
        sweep(torso, horn, [
          [0, 0.681, 0.606, 0.141],
          [0, 1.05, 0.841, 0.218],
          [0, 1.472, 1.071, 0.207],
          [0, y, 1.268, 0.098],
        ]);
      for (let i = 0; i < 10; i++) {
        const r = 1 - i * 0.067;
        sweep(torso, ice ? light : hide, [
          [0, 1.42 - i * 0.047, 0.399 - 0.207 * i, 0.149 * r],
          [0, 1.834 - i * 0.067, 0.175 - 0.207 * i, 0.001],
        ]);
      }
      const tail = joint(torso, "tail", 0, 1, -0.911);
      const path = [
        [0, 1, -0.827, 0.282],
        [-0.231, 0.87, -1.445, 0.21],
        [-0.687, 0.711, -1.874, 0.164],
        [-1.311, 0.666, -1.578, 0.134],
        [-1.578, 0.751, -0.898, 0.101],
        [-1.54, chimera ? 1.68 : 0.895, -0.368, 0.076],
        [-1.32, chimera ? 2.04 : 1.01, -0.207, 0.003],
      ];
      sweep(tail, hide, path);
      for (let i = 2; i < 6; i++) {
        const [x, y, z] = path[i];
        sweep(tail, lava ? horn : light, [
          [x, y, z, 0.096],
          [x - 0.16, y + 0.25, z, 0.003],
        ]);
      }
      motions.push((t, m, a) => {
        tail.g.rotation.y = 0.18 * Math.sin(t * 2);
        tail.g.rotation.x = 0.11 * Math.sin(t * 3) + 0.294 * a;
      });
      if (lava) {
        sweep(
          torso,
          hide,
          [
            [0, 1.203, -0.39, 0.732],
            [0, 1.69, -0.39, 0.511],
            [0, 2.124, -0.39, 0.291],
          ],
          8,
        );
        flare(torso, [
          [0, 2.115, -0.39, 0.283],
          [0, 2.186, -0.39, 0.265],
        ]);
        for (let i = 0; i < 8; i++) {
          const x = Math.cos(i * 0.7854),
            z = Math.sin(i * 0.7854);
          flare(torso, [
            [x * 0.276, 2.139, z * 0.279 - 0.39, 0.038],
            [x * 0.507, 1.69, z * 0.507 - 0.39, 0.027],
            [x * 0.732, 1.203, z * 0.732 - 0.39, 0.009],
          ]);
        }
      }
      for (const s of sides) {
        for (const rear of [false, true]) {
          const l = rear ? -0.765 : 0.535;
          const leg = joint(torso, "limb" + s + l, s * 0.466, 1.125, l);
          stone(
            leg,
            hide,
            s * 0.513,
            1.042,
            l,
            0.337,
            0.49,
            0.388,
            s * 0.151,
            rear ? -0.3 : 0.224,
          );
          sweep(leg, hide, [
            [s * 0.5, 1.117, l, 0.236],
            [s * 0.657, 0.654, l - 0.134, 0.176],
            [s * 0.847, 0.196, l + 0.216, 0.131],
          ]);
          stone(leg, dark, s * 0.852, 0.138, l + 0.272, 0.224, 0.146, 0.245);
          for (let j = -1; j <= 1; j++)
            sweep(leg, horn, [
              [s * 0.85 + j * 0.118, 0.162, l + 0.383, 0.077],
              [s * 0.85 + j * 0.137, 0.112, l + 0.532, 0.063],
              [s * 0.85 + j * 0.146, 0.027, l + 0.646, 0.003],
            ]);
          if (!ice)
            flare(leg, [
              [s * 0.622, 1.28, l + 0.285, 0.008],
              [s * 0.81, 1.06, l + 0.185, 0.023],
              [s * 0.746, 0.899, l + 0.238, 0.012],
            ]);
          gait(leg, s, rear ? Math.PI : 0);
        }
      }
    }
    if (chimera) {
      stone(torso, hide, 0, 1.13, 0.06, 0.797, 0.688, 1.19, 0, 0, 1);
      for (const s of sides) {
        stone(
          torso,
          hide,
          0.577 * s,
          1.073,
          0.511,
          0.411,
          0.582,
          0.451,
          s * 0.21,
        );
        for (let k = 0; k < 4; k++)
          sweep(torso, k % 2 ? light : hide, [
            [s * 0.44, 1.24, 0.84 - k * 0.2, 0.184],
            [s * 0.62, 1.46, 0.65 - k * 0.2, 0.141],
            [s * 0.71, 1.72, 0.49 - k * 0.2, 0.002],
          ]);
      }
    }
    if (lava)
      for (const s of sides) {
        flare(torso, [
          [0, 0.763, 0.878, 0.01],
          [s * 0.227, 0.96, 0.919, 0.036],
          [s * 0.414, 1.025, 0.771, 0.024],
          [s * 0.467, 1.186, 0.67, 0.005],
        ]);
        sweep(torso, hide, [
          [s * 0.462, 1.32, 0.476, 0.145],
          [s * 0.769, 1.639, 0.327, 0.002],
        ]);
      }
    const head = joint(torso, "skull", 0, y, z);
    stone(head, hide, 0, y, z, 0.391, 0.345, 0.452);
    stone(head, hide, 0, y - 0.065, z + 0.321, 0.252, 0.185, 0.326);
    stone(head, dark, 0, y - 0.086, z + 0.578, 0.18, 0.106, 0.095);
    eyes(head, y + 0.067, z + 0.308, 0.231);
    const jaw = joint(head, "mandible", 0, y - 0.139, z + 0.066);
    stone(jaw, hide, 0, y - 0.244, z + 0.302, 0.217, 0.111, 0.332);
    flare(jaw, [
      [0, y - 0.192, z + 0.088, 0.142],
      [0, y - 0.19, z + 0.442, 0.073],
    ]);
    for (const s of sides) {
      for (let i = 0; i < 4; i++)
        sweep(head, horn, [
          [s * 0.153, y - 0.144, z + 0.257 + i * 0.087, 0.044],
          [
            s * 0.15,
            y - (i === 2 ? 0.316 : 0.248),
            z + 0.276 + i * 0.087,
            0.002,
          ],
        ]);
      if (chimera) {
        // The near lion and the horned ram have separate bite lines.
        for (let k = 0; k < 5; k++) {
          const height = y + 0.39 - k * 0.182;
          sweep(head, k === 0 ? light : hide, [
            [s * 0.149, height, z + 0.038, 0.136],
            [s * 0.383, height + 0.093, z - 0.067, 0.152],
            [s * (0.412 + k * 0.061), height + 0.114, z - 0.423, 0.001],
          ]);
        }
        sweep(head, light, [
          [s * 0.083, y + 0.29, z + 0.138, 0.11],
          [s * 0.13, y + 0.568, z - 0.191, 0.086],
          [s * 0.126, y + 0.666, z - 0.388, 0.002],
        ]);
        stone(
          head,
          hide,
          0.816 + s * 0.172,
          y + 0.081,
          z - 0.051,
          0.249,
          0.355,
          0.388,
        );
        stone(head, hide, 0.816, y + 0.012, z + 0.193, 0.251, 0.221, 0.34);
        stone(head, dark, 0.816, y - 0.119, z + 0.389, 0.177, 0.086, 0.205);
        stone(
          head,
          glow,
          0.816 + s * 0.16,
          y + 0.114,
          z + 0.27,
          0.056,
          0.035,
          0.063,
        );
        stone(jaw, hide, 0.816, y - 0.239, z + 0.284, 0.161, 0.101, 0.28);
        sweep(
          head,
          horn,
          [
            [0.816 + s * 0.139, y + 0.242, z - 0.032, 0.098],
            [0.816 + s * 0.223, y + 0.459, z - 0.171, 0.101],
            [0.816 + s * 0.207, y + 0.478, z - 0.404, 0.069],
            [0.816 + s * 0.169, y + 0.24, z - 0.497, 0.005],
          ],
          9,
        );
        sweep(torso, hide, [
          [s * 0.275, 1.21, 0.444, 0.341],
          [s * 0.411, 1.166, 1.067, 0.36],
          [s * 0.415, 1.105, 1.304, 0.267],
        ]);
      }
      if (lava) {
        sweep(
          head,
          horn,
          [
            [s * 0.228, y + 0.184, z, 0.139],
            [s * 0.45, y + 0.339, z - 0.13, 0.123],
            [s * 0.56, y + 0.199, z + 0.037, 0.111],
            [s * 0.559, y - 0.01, z + 0.156, 0.076],
            [s * 0.49, y + 0.038, z + 0.283, 0.002],
          ],
          9,
        );
      } else {
        for (let i = 0; i < 3; i++)
          sweep(head, i ? light : horn, [
            [s * 0.19, y + 0.189 - i * 0.122, z, 0.115],
            [s * (0.32 + i * 0.072), y + 0.411 - i * 0.16, z - 0.311, 0.089],
            [s * (0.49 + i * 0.084), y + 0.684 - i * 0.227, z - 0.69, 0.003],
          ]);
      }
      if (chimera) {
        flare(head, [
          [s * 0.067, y + 0.199, z + 0.226, 0.022],
          [s * 0.133, y + 0.389, z - 0.07, 0.043],
          [s * 0.17, y + 0.6, z - 0.32, 0.001],
        ]);
        flare(torso, [
          [s * 0.289, 1.151, 0.982, 0.022],
          [s * 0.412, 1.27, 0.865, 0.034],
          [s * 0.399, 1.414, 0.679, 0.009],
        ]);
      }
      if (ice || chimera) {
        const wing = joint(torso, "wing" + s, s * 0.39, 1.32, 0);
        const vec = (x, y, z) => new V(s * x, y, z);
        const shoulder = vec(0.376, 1.29, 0.031),
          wrist = vec(1.248, 2.441, -0.303);
        const tips = [
          vec(2.488, 1.107, -0.103),
          vec(1.921, 1.047, -0.71),
          vec(1.409, 1.172, -1.02),
          vec(0.891, 1.11, -1.232),
          shoulder,
        ];
        const rib = (a, b, r) =>
          sweep(wing, light, [
            [...a, r],
            [
              ...a
                .clone()
                .lerp(b, 0.48)
                .add(new V(0, 0.158, 0)),
              r * 0.67,
            ],
            [...b, 0.009],
          ]);
        sweep(wing, hide, [
          [...shoulder, 0.169],
          [s * 0.889, 1.648, -0.427, 0.132],
          [...wrist, 0.088],
          [s * 1.446, 2.638, -0.275, 0.006],
        ]);
        tips.forEach((v, i) => {
          rib(wrist, v, 0.061);
          if (i === 0) return;
          const prev = tips[i - 1],
            middle = prev.clone().lerp(v, 0.5).lerp(wrist, 0.211);
          for (const edge of [prev, v]) {
            const bend = wrist
              .clone()
              .lerp(edge, 0.48)
              .add(new V(0, 0.158, 0));
            tri(wing, chimera ? light : dark, wrist, bend, middle);
            tri(wing, hide, bend, edge, middle);
          }
        });
        motions.push((t, m, a) => {
          wing.g.rotation.z =
            s *
            ((chimera ? 0.16 : 0.03) * (1 - a) -
              (chimera ? 0.11 : 0.29) * a +
              0.159 * Math.sin(t * (3 + 3 * m)));
          wing.g.rotation.y = s * (chimera ? 0.815 - 0.47 * a : 0.372);
          if (chimera) wing.g.scale.setScalar(0.86 + 0.24 * a);
        });
      }
    }
    motions.push((t, m, a) => {
      head.g.rotation.x = 0.109 * Math.sin(t * 2) - 0.4 * a;
      head.g.rotation.y = 0.151 * Math.sin(t * 1.25);
      jaw.g.rotation.x =
        (lava ? 0.34 : 0.104) + 0.045 * Math.cos(t * 2) + a * 0.73;
    });
  }
  // Anchor breath to the jaw pivot. Ground eruptions remain independent
  // of the spine while the attacker transfers weight into the strike.
  const breath = ice || chimera;
  const mouth = breath ? torso.g.getObjectByName("skull") : null;
  const blast = joint(null, "release");
  if (breath) {
    if (chimera) {
      for (let h of [0, 0.816]) {
        sweep(
          blast,
          0xffccff,
          [
            [h, 0, 0.41, 0.069],
            [h, -0.066, 1.04, 0.125],
            [h, -0.147, 1.83, 0.101],
            [h, -0.269, 2.292, 0.008],
          ],
          7,
          3.3,
        );
        for (let i = 0; i < 7; i++) {
          const path = [];
          for (let j = 0; j <= 6; j++) {
            const a = (i * 2 * Math.PI) / 7 + j * 0.413;
            const r = 0.067 + j * 0.047;
            path.push([
              h + r * Math.cos(a),
              r * Math.sin(a) - j * 0.043,
              0.41 + j * (0.265 + 0.039 * (i % 3)),
              j === 6 ? 0.002 : 0.038 + j * 0.019,
            ]);
          }
          sweep(
            blast,
            [
              0xe795ff, 0x9140d2, 0x45216d, 0xebbaff, 0x8d4bed, 0x502376,
              0x3d1b57,
            ][i],
            path,
            4,
            i % 3 === 0 ? 2.5 : 1.34,
          );
        }
      }
    } else
      for (let i = 0; i < 7; i++) {
        const theta = (i * 2 * Math.PI) / 7;
        const path = [];
        for (let j = 0; j <= 8; j++) {
          const r = j * (ice ? 0.059 : 0.044);
          const angle = theta + j * (ice ? 0.18 : 0.66);
          path.push([
            r * Math.cos(angle),
            r * Math.sin(angle) - j * 0.123,
            0.49 + j * 0.389,
            j === 8 ? 0.002 : 0.04 + 0.009 * j,
          ]);
        }
        if (i % 2) flare(blast, path);
        else sweep(blast, ice ? light : hide, path, 5, 1.4);
      }
    if (ice)
      for (let i = -3; i <= 3; i++) {
        sweep(blast, horn, [
          [i * 0.21, -1.42, 3.54, 0.02],
          [i * 0.236, -1.168, 3.41, 0.151],
          [i * 0.353, -0.414 + Math.abs(i) * 0.128, 3.8, 0.001],
        ]);
      }
  } else {
    for (let i = 0; i < 12; i++) {
      const angle = (i * Math.PI) / 6,
        x = Math.sin(angle),
        z = Math.cos(angle);
      const p = (r, h, w) => [r * x, h, r * z, w];
      if (ent) {
        sweep(blast, hide, [
          p(0.64, 0.08, 0.061),
          p(1.35, 0.28, 0.155),
          p(1.99, 0.151, 0.107),
          p(2.33, 0.81, 0.079),
          p(2.07, 1.51 + 0.35 * (i % 3), 0.002),
        ]);
        flare(blast, [
          p(1, 0.1, 0.032),
          p(1.94, 0.24, 0.044),
          p(2.22, 0.8, 0.021),
        ]);
      } else if (storm) {
        flare(blast, [
          p(0.18, 2.63, 0.04),
          p(0.62, 1.33, 0.048),
          p(0.51, 1.06, 0.04),
          p(1.33, 0.12, 0.059),
          p(2.45, 0.28, 0.013),
        ]);
      } else {
        flare(blast, [
          p(0.41, 0.069, 0.024),
          p(1.28, 0.142, 0.084),
          p(2.42, 0.151, 0.002),
        ]);
        if (lava) {
          sweep(blast, light, [
            p(0.65, 0.067, 0.104),
            p(1.28, 0.5, 0.17),
            p(1.5, 1.52 - 0.31 * (i % 4), 0.004),
          ]);
        } else {
          stone(
            blast,
            hide,
            x * 1.918,
            0.26 + 0.21 * (i % 3),
            z * 1.918,
            0.169,
            0.185,
            0.172,
            angle,
          );
          sweep(blast, light, [
            p(1.22, 0.081, 0.229),
            p(1.64, 0.661 + 0.13 * (i % 2), 0.01),
          ]);
        }
      }
    }
  }
  const root = finish();
  root.name = id;
  blast.g.scale.setScalar(0.0001);
  root.scale.setScalar(3 / new T.Box3().setFromObject(root).getSize(new V()).y);
  if (mouth) mouth.add(blast.g);
  const skull = torso.g.getObjectByName("skull");
  const golem = id === "B03_01";
  const hit = ent ? 6 : ice ? 5 : chimera ? 6 : 7;
  root.userData.tick = (t, m = 0, a = 0, frame) => {
    const f = Number.isFinite(frame) ? frame : 0,
      keyed = Number.isFinite(frame);
    const rise = (start, end) => T.MathUtils.smoothstep(f, start, end);
    const wind = keyed ? rise(1, hit - 1) * (1 - rise(hit - 1, hit)) : a;
    const strike = keyed ? rise(hit - 1, hit) * (1 - rise(9, 12)) : a;
    const power = keyed ? rise(hit - 1, hit + 1) * (1 - rise(8, 11)) : a;
    const slam = golem || ent;
    const dive = storm ? strike : 0;
    const pitch = slam
      ? 0.593
      : lava
        ? 0.25
        : storm
          ? 0.56
          : ice
            ? 0.153
            : 0.049;
    torso.g.position.y =
      1 +
      0.022 * Math.sin(t * 2) +
      0.065 * m * Math.abs(Math.cos(6 * t)) +
      wind * (lava ? 0.193 : 0.081) -
      strike * (slam ? 0.24 : storm ? 0.48 : 0.031);
    torso.g.position.z = 0.19 * strike - 0.094 * wind;
    torso.g.rotation.x = -0.183 * wind + pitch * strike;
    torso.g.rotation.y =
      0.075 * m * Math.sin(t * 6) +
      (chimera ? 0.45 : storm ? 0.82 : 0.097) * wind;
    torso.g.scale.y = 1 - 0.46 * dive;
    for (const motion of motions)
      motion(t, m, slam ? wind : wind * 0.83 + strike);
    if (slam) {
      for (const s of sides) {
        const arm = torso.g.getObjectByName("shoulder" + s);
        arm.rotation.x += 0.12 * strike;
        arm.rotation.z -= s * 0.39 * strike;
        torso.g.getObjectByName("hip" + s).rotation.x -= 0.59 * strike;
      }
    }
    if (chimera) skull.position.x = -0.375;
    if (breath) {
      skull.rotation.x += strike * 0.49;
      skull.rotation.y += strike * 0.12 * Math.sin(t * 6);
      blast.g.position.set(0, -0.194, 0);
      blast.g.rotation.z = chimera ? 0.049 * Math.sin(t * 12) : 0;
      blast.g.scale.set(chimera ? 1 : power, power, Math.sqrt(power));
    } else {
      const width = keyed ? 0.6 + 0.55 * rise(hit - 1, 10) : 1;
      blast.g.scale.set(width, power, width);
      blast.g.rotation.y = storm ? t * 1.82 : 0;
    }
    blast.g.visible = power > 0.008;
    if (!blast.g.visible) blast.g.scale.setScalar(0.0001);
  };
  root.userData.frame = (f) =>
    root.userData.tick(f / 8, 0, 0, T.MathUtils.clamp(f, 0, 15));
  root.userData.tick(0);
  return root;
}
