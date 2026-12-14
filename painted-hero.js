import { samplePose } from "./painted-poses.js";
import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { heroById } from "./painted-roster.js";
import { relic } from "./painted-relics.js";
import { crest } from "./painted-crests.js";
import { gestures, articulate } from "./motion.js";
const { sin, cos, PI } = Math,
  V = T.Vector3;
// Cloth, shadow folds, embroidery, leather, complexion, mantle length and hem flare.
const cuts = [
  [0xaf231b, 0x55151d, 0xffb54d, 0x54302a, 0xc58257, 1.53, 0.81],
  [0x32609a, 0x142d51, 0xa1e8ff, 0x344356, 0xe5b6a0, 1.28, 0.77],
  [0x573585, 0x291a47, 0xeeb477, 0x4b2921, 0xad7050, 1.14, 0.69],
  [0x533875, 0x211539, 0xa273c9, 0x311f3b, 0x160d27, 1.77, 0.91],
  [0x48803b, 0x213e20, 0xc9a45f, 0x6c4529, 0xbf8259, 1.83, 0.73],
  [0x955526, 0x4d2519, 0xffcb58, 0x513221, 0xe4ac74, 1.33, 0.82],
  [0x245051, 0x0c202a, 0xcfc394, 0x372f2a, 0xd9d0ae, 1.9, 0.89],
  [0xf5ead1, 0xb6bcc3, 0xf2b94c, 0x96622e, 0xc99265, 1.22, 0.7],
  [0x4897ac, 0x225471, 0xb5e3f4, 0x435069, 0xe8b099, 1.41, 0.86],
];
function joint(parent, name, x = 0, y = 0, z = 0) {
  const part = new T.Group();
  part.name = name;
  part.position.set(x, y, z);
  parent.add(part);
  return part;
}
// Stitch irregular rings and folded fabric into a separate rigid mesh per joint.
function studio(index) {
  const bins = new Map(),
    mats = [
      new T.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.83,
        side: T.DoubleSide,
        flatShading: true,
      }),
      new T.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.34,
        metalness: 0.53,
        side: T.DoubleSide,
        flatShading: true,
      }),
      new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }),
    ];
  let seed = 715 + index;
  function tint(part, geometry, hex, mat = 0) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry;
    g.deleteAttribute("uv");
    g.computeVertexNormals();
    const pos = g.attributes.position;
    const colors = [],
      c = new T.Color(hex);
    for (let i = 0; i < pos.count; i++) {
      if (i % 3 === 0) seed = (seed * 16807) % 2147483647;
      const v =
        mat === 2
          ? 1
          : 0.83 +
            (0.19 * seed) / 2147483647 +
            0.11 * sin(pos.getX(i) * 18 + pos.getY(i) * 4) +
            0.07 * cos(pos.getZ(i) * 23);
      colors.push(c.r * v, c.g * v, c.b * v);
    }
    g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    if (!bins.has(part)) bins.set(part, [[], [], []]);
    bins.get(part)[mat].push(g);
  }
  function patch(p, c, rows, m = 0) {
    const a = [];
    for (let j = 1; j < rows.length; j++)
      for (let i = 1; i < rows[j].length; i++) {
        const l = rows[j - 1],
          r = rows[j];
        a.push(
          ...l[i - 1],
          ...l[i],
          ...r[i],
          ...l[i - 1],
          ...r[i],
          ...r[i - 1],
        );
      }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(a, 3));
    tint(p, g, c, m);
  }
  function lathe(p, c, rows, m = 0, n = 10) {
    patch(
      p,
      c,
      rows.map(([y, w, d, x = 0, z = 0]) =>
        Array.from({ length: n + 1 }, (_, i) => {
          const a = (-i * 2 * PI) / n;
          return [x + w * sin(a), y, z + d * cos(a)];
        }),
      ),
      m,
    );
  }
  function gem(p, c, x, y, z, w, h, d, m = 1, r = 0) {
    tint(
      p,
      new T.OctahedronGeometry(1).scale(w, h, d).rotateZ(r).translate(x, y, z),
      c,
      m,
    );
  }
  function line(p, c, pts, r = 0.018, m = 1) {
    for (let i = 1; i < pts.length; i++) {
      const a = new V(...pts[i - 1]),
        b = new V(...pts[i]),
        v = b.clone().sub(a);
      const g = new T.CylinderGeometry(r, r, v.length() + 0.006, 5);
      g.applyQuaternion(
        new T.Quaternion().setFromUnitVectors(new V(0, 1, 0), v.normalize()),
      ).translate(...a.lerp(b, 0.5).toArray());
      tint(p, g, c, m);
    }
  }
  function finish() {
    for (const [p, groups] of bins)
      groups.forEach((gs, i) => {
        if (!gs.length) return;
        const mesh = new T.Mesh(mergeGeometries(gs), mats[i]);
        mesh.castShadow = i !== 2;
        mesh.receiveShadow = true;
        p.add(mesh);
        gs.forEach((g) => g.dispose());
      });
    bins.clear();
  }
  return { lathe, gem, line, patch, finish };
}
export function paintedHero(id) {
  const { index: k, color } = heroById.get(id);
  const [cloth, shade, trim, leather, skin, length, flare] = cuts[k];
  const body = new T.Group();
  body.name = id;
  const waist = joint(body, "Pelvis", 0, 1.41),
    chest = joint(waist, "Chest", 0, 0.52),
    head = joint(chest, "Portrait", 0, 0.72, 0.04);
  const { lathe, gem, line, patch, finish } = studio(k);
  const dark = 0x191623,
    ink = k === 7 ? 0xb49763 : shade;
  const shoulders = [],
    arms = [],
    legs = [],
    tails = [];
  const build = [1.06, 0.95, 1, 0.928, 1.11, 0.986, 0.93, 1.03, 0.919][k];
  chest.scale.x = build;
  head.scale.set(
    [1, 0.938, 1.03, 0.98, 1.11, 0.96, 0.91, 0.94, 0.9][k] / build,
    [1, 0.98, 1.04, 1.09, 0.96, 1.05, 1, 0.974, 0.972][k],
    1,
  );
  head.rotation.order = "YXZ";
  // Hood is an open shell, sculpted from the pointed brow to the trailing neck seam.
  const arch = [
    [0, k === 3 ? 0.25 : 0.188, 0.466],
    [0.157, 0.114, 0.424],
    [0.232, 0.004, 0.389],
    [0.251, -0.187, 0.325],
    [0.38, -0.34, 0.195],
    [0.24, -0.4, 0.29],
    [0, -0.435, 0.33],
  ];
  for (const s of [-1, 1]) {
    const edge = arch.map(([x, y, z]) => [x * s, y, z]);
    const outer = edge.map(([x, y, z], i) => [
      x * 1.21,
      y * 1.13 + [0.226, 0.168, 0.078, 0, 0, 0, 0][i],
      z - 0.16,
    ]);
    const fold = outer.map(([x, y, z]) => [x * 1.09, y * 1.06, z - 0.27]);
    const seam = fold.map(([x, y, z]) => [x * 0.79, y * 0.96, -0.31]);
    patch(head, cloth, [
      edge,
      outer,
      fold,
      seam,
      seam.map(() => [0, k === 3 ? 0.19 : 0.035, k === 3 ? -0.73 : -0.47]),
    ]);
    patch(head, shade, [edge, edge.map(([x, y]) => [x * 0.72, y * 0.8, 0.12])]);
    line(head, trim, edge, k === 6 ? 0.012 : 0.021);
    line(head, ink, outer, 0.014, 0);
    // Deep hood shadow and lining.
    patch(head, shade, [
      edge.slice(0, 4),
      [
        [0, 0.081, 0.335],
        [s * 0.141, 0.068, 0.324],
        [s * 0.195, -0.011, 0.294],
        [s * 0.197, -0.176, 0.247],
      ],
    ]);
    line(
      head,
      cloth,
      [
        [s * 0.33, -0.26, 0.326],
        [s * 0.194, -0.365, 0.369],
        [0, -0.416, 0.376],
      ],
      0.041,
      0,
    );
    if ([1, 2, 7, 8].includes(k))
      gem(
        head,
        k === 2 ? 0x371f23 : 0xc5cdd1,
        s * 0.206,
        -0.064,
        0.234,
        0.04,
        0.181,
        0.063,
        0,
        -s * 0.14,
      );
  }
  lathe(
    head,
    k === 3 ? 0x09051a : skin,
    [
      [-0.29, 0.015, 0.02, 0, 0.16],
      [-0.213, 0.147, 0.117, 0, 0.145],
      [-0.064, 0.235, 0.167, 0, 0.13],
      [0.08, 0.236, 0.162, 0, 0.122],
      [0.24, 0.188, 0.135, 0, 0.07],
      [0.32, 0.01, 0.01],
    ],
    0,
    12,
  );
  for (const s of [-1, 1]) {
    const hollow = k === 6;
    gem(
      head,
      hollow ? 0x17121b : dark,
      s * 0.103,
      -0.008,
      0.29,
      hollow ? 0.077 : 0.067,
      hollow ? 0.081 : 0.027,
      0.022,
      0,
      s * 0.2,
    );
    gem(
      head,
      k === 3 ? 0xe5a6ff : k === 6 ? 0x67ffb4 : 0xffebcf,
      s * 0.101,
      -0.006,
      0.311,
      hollow ? 0.024 : 0.043,
      0.012,
      0.01,
      2,
      s * 0.2,
    );
    if (!hollow && k !== 3) {
      gem(head, dark, s * 0.094, -0.004, 0.324, 0.015, 0.015, 0.008, 0);
      line(
        head,
        0x422127,
        [
          [s * 0.042, 0.027, 0.304],
          [s * 0.162, 0.061, 0.26],
        ],
        0.012,
        0,
      );
    }
    if (k === 6)
      for (let j = 0; j < 3; j++)
        gem(
          head,
          skin,
          s * (0.016 + j * 0.032),
          -0.184,
          0.292,
          0.019,
          0.055,
          0.024,
          0,
        );
  }
  if (k !== 3) {
    gem(head, k === 6 ? dark : skin, 0, -0.066, 0.301, 0.033, 0.068, 0.038, 0);
    line(
      head,
      k === 6 ? dark : 0x692f2a,
      [
        [-0.067, -0.148, 0.291],
        [0, -0.144, 0.298],
        [0.067, -0.148, 0.291],
      ],
      0.007,
      0,
    );
  }
  if (k === 4)
    lathe(
      head,
      0x543122,
      [
        [-0.45, 0, 0, 0, 0.23],
        [-0.232, 0.18, 0.102, 0, 0.21],
        [-0.118, 0.214, 0.086, 0, 0.181],
      ],
      0,
      9,
    );
  lathe(chest, cloth, [
    [-0.54, 0.3, 0.21],
    [-0.29, 0.338, 0.229],
    [0.13, 0.46, 0.282],
    [0.277, 0.49, 0.204],
    [0.38, 0.21, 0.18],
  ]);
  lathe(chest, shade, [
    [0.139, 0.26, 0.29],
    [0.22, 0.51, 0.34],
    [0.34, 0.41, 0.313],
    [0.44, 0.34, 0.25],
  ]);
  lathe(
    chest,
    trim,
    [
      [0.191, 0.459, 0.344],
      [0.22, 0.52, 0.35],
    ],
    1,
  );
  lathe(waist, leather, [
    [-0.13, 0.389, 0.267],
    [0.095, 0.36, 0.254],
    [0.138, 0.347, 0.249],
  ]);
  for (const h of [-0.106, 0.088])
    lathe(
      waist,
      trim,
      [
        [h, 0.394, 0.277],
        [h + 0.024, 0.392, 0.271],
      ],
      1,
    );
  gem(waist, trim, 0, 0, 0.287, 0.193, 0.185, 0.069);
  gem(waist, shade, 0, 0, 0.355, 0.12, 0.125, 0.025);
  gem(waist, color, 0, 0, 0.38, 0.061, 0.085, 0.027, 2);
  for (const s of [-1, 1]) {
    if (k !== 6) {
      const y = [
        -0.057, -0.128, -0.063, -0.148, -0.101, 0.027, 0, -0.053, -0.132,
      ][k];
      const neckline = [
        [s * 0.332, 0.21, 0.215],
        [0, y, 0.305],
        [s * ([1, 5, 7, 8].includes(k) ? 0.112 : 0.29), -0.399, 0.249],
      ];
      line(chest, trim, neckline, 0.024);
      if (k === 1 || k === 8)
        for (let j = 0; j < 3; j++)
          line(
            chest,
            trim,
            [
              [s * 0.244, 0.12 - j * 0.071, 0.259],
              [0, -0.036 - j * 0.071, 0.312],
            ],
            0.015,
          );
      if (k === 5 || k === 7)
        gem(chest, trim, 0, -0.056, 0.319, 0.13, 0.18, 0.04);
      if (k === 0 || k === 2)
        gem(chest, color, 0, -0.052, 0.32, 0.062, 0.08, 0.021, 2);
      gem(chest, trim, s * 0.29, 0.18, 0.264, 0.082, 0.107, 0.051);
    }
    // Flared split overcoat with an inset border and a folded lining.
    const tail = joint(waist, "Coattail" + s, 0, -0.096);
    tails.push(tail);
    const hem = k === 4 ? -0.63 : k === 8 ? -0.86 : -1.01;
    const a = [
      [0.101, 0, 0.28],
      [0.35, 0.02, 0.14],
      [0.37, 0.01, -0.15],
      [0.03, 0, -0.27],
    ];
    const b = [
      [0.34, -0.41, 0.359],
      [0.55, -0.452, 0.289],
      [0.52, -0.48, -0.284],
      [0.03, -0.5, -0.415],
    ];
    const d = [
      [flare - 0.2, hem + 0.17, 0.31],
      [flare, hem + 0.04, 0.211],
      [flare - 0.05, hem, -0.4],
      [0, hem - 0.105, -0.59],
    ];
    const mirror = (row) => row.map(([x, y, z]) => [x * s, y, z]);
    patch(tail, cloth, [a, b, d].map(mirror));
    line(tail, trim, mirror([a[0], b[0], ...d]), 0.025);
    gem(
      tail,
      trim,
      s * (flare - 0.135),
      hem + 0.24,
      0.295,
      0.049,
      0.097,
      0.021,
      1,
      s * 0.33,
    );
    const leg = joint(waist, "Hip" + s, s * 0.218, -0.097);
    const shin = joint(leg, "Knee", s * 0.166, -0.61, 0.076);
    legs.push({ leg, shin, s });
    lathe(leg, 0x2e2633, [
      [-0.69, 0.125, 0.118, s * 0.177, 0.07],
      [-0.535, 0.19, 0.175, s * 0.148, 0.08],
      [-0.25, 0.202, 0.2, s * 0.059, 0.02],
      [0.085, 0.182, 0.168],
    ]);
    lathe(shin, leather, [
      [-0.67, 0.155, 0.26, s * 0.12, 0.08],
      [-0.5, 0.113, 0.121, s * 0.098, -0.036],
      [-0.247, 0.135, 0.128, s * 0.05, -0.031],
      [-0.025, 0.18, 0.176],
    ]);
    lathe(shin, dark, [
      [-0.702, 0, 0, s * 0.119, 0.077],
      [-0.69, 0.158, 0.27, s * 0.119, 0.077],
      [-0.63, 0.158, 0.27, s * 0.119, 0.077],
    ]);
    lathe(
      shin,
      trim,
      [
        [-0.161, 0.174, 0.16, s * 0.026],
        [-0.109, 0.177, 0.177, s * 0.021],
      ],
      1,
    );
    gem(shin, trim, 0, -0.054, 0.166, 0.11, 0.144, 0.041);
    gem(shin, ink, s * 0.06, -0.304, 0.103, 0.077, 0.23, 0.033);
    const shoulder = joint(chest, "Shoulder" + s, s * 0.49, 0.172);
    shoulders.push(shoulder);
    const arm = joint(shoulder, "Upper" + s),
      elbow = joint(arm, "Elbow" + s, 0, -0.494),
      hand = joint(elbow, "Hand" + s, 0, -0.472);
    arms.push({ arm, elbow, hand, s });
    lathe(arm, cloth, [
      [-0.56, 0.137, 0.129],
      [-0.414, 0.148, 0.14],
      [-0.235, 0.169, 0.159],
      [0, 0.198, 0.19],
      [0.111, 0.064, 0.06],
    ]);
    lathe(
      arm,
      trim,
      [
        [-0.417, 0.153, 0.15],
        [-0.38, 0.161, 0.151],
      ],
      1,
    );
    lathe(elbow, leather, [
      [-0.485, 0.113, 0.113],
      [-0.31, 0.124, 0.121],
      [-0.106, 0.169, 0.154],
      [0.052, 0.13, 0.128],
    ]);
    for (const y of [-0.41, -0.124])
      lathe(
        elbow,
        trim,
        [
          [y, 0.158 + y * 0.09, 0.156 + y * 0.09],
          [y + 0.043, 0.165 + y * 0.09, 0.164 + y * 0.09],
        ],
        1,
      );
    gem(elbow, trim, 0, -0.242, 0.135, 0.076, 0.17, 0.028);
    const palm = k === 3 ? 0x9368b5 : skin;
    lathe(hand, palm, [
      [-0.159, 0.045, 0.039],
      [-0.105, 0.106, 0.089],
      [0.031, 0.124, 0.101],
      [0.107, 0.067, 0.072],
    ]);
    for (let n = 0; n < 4; n++) {
      const x = (n - 1.5) * 0.046;
      lathe(
        hand,
        palm,
        [
          [
            -(s === 1 ? 0.239 : 0.142) + 0.015 * Math.abs(n - 1),
            0.018,
            0.02,
            x,
            0.07,
          ],
          [-0.084, 0.028, 0.039, x, 0.085],
          [0.008, 0.027, 0.039, x, 0.062],
        ],
        0,
        5,
      );
    }
    gem(
      hand,
      palm,
      -s * 0.102,
      -0.02,
      0.071,
      0.055,
      0.108,
      0.057,
      0,
      -s * 0.49,
    );
  }
  const sash = joint(waist, "Tabard", 0, -0.1, 0.296);
  for (const s of [-1, 1]) {
    const tip = [-0.87, -1.01, -0.93, -1.1, -0.79, -1.11, -1.046, -0.87, -0.92][
      k
    ];
    patch(sash, k === 4 ? leather : cloth, [
      [
        [0, 0, 0.025],
        [s * 0.126, 0, 0],
      ],
      [
        [0, -0.48, 0.081],
        [s * 0.158, -0.46, 0.024],
      ],
      [
        [0, tip, 0.064],
        [s * 0.172, tip + 0.182, 0.018],
      ],
    ]);
    line(
      sash,
      trim,
      [
        [s * 0.126, 0, 0],
        [s * 0.158, -0.46, 0.024],
        [s * 0.172, tip + 0.182, 0.018],
        [0, tip, 0.064],
      ],
      0.016,
    );
  }
  gem(sash, trim, 0, -0.67, 0.082, 0.056, 0.136, 0.018);
  const cape = joint(chest, "Mantle", 0, 0.198, -0.212);
  const folds = [];
  for (let j = 0; j < 4; j++) {
    const row = [];
    for (let i = -6; i <= 6; i++) {
      const x = i / 6;
      row.push([
        x * (0.48 + j * 0.119),
        (-j * length) / 3 +
          (j === 3
            ? 0.17 * x * x + (k === 3 || k === 6 ? 0.154 * (i % 2) : 0)
            : 0),
        -0.03 - j * 0.179 + 0.13 * x * x + 0.067 * cos(11 * x),
      ]);
    }
    folds.push(row);
  }
  patch(cape, shade, folds);
  line(cape, trim, folds[3], 0.019);
  for (const i of [0, 12])
    line(
      cape,
      cloth,
      folds.map((row) => row[i]),
      0.042,
      0,
    );
  finish();
  const accent = crest(k, head, shoulders, chest);
  const focus = relic(k);
  arms[0].hand.add(focus);
  const spark = joint(arms[1].hand, "Invocation", 0.063, -0.368, 0);
  const light = new T.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.27,
    roughness: 0.25,
    metalness: 0.2,
    flatShading: true,
  });
  // A soft volumetric halo follows the open palm in both the atelier and arena.
  const halo = new T.Mesh(
    new T.SphereGeometry(0.44, 12, 8),
    new T.ShaderMaterial({
      uniforms: { ink: { value: new T.Color(color) } },
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader: `varying vec3 vN; void main(){vN=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec3 vN; uniform vec3 ink; void main(){float r=max(0.,normalize(vN).z);gl_FragColor=vec4(ink,pow(r,6.)*.56);}`,
    }),
  );
  spark.add(halo);
  const add = (geo, mat = light) => {
    const m = new T.Mesh(geo, mat);
    spark.add(m);
    return m;
  };
  const orb = add(
    new T.IcosahedronGeometry(0.083, 1),
    new T.MeshBasicMaterial({ color: k === 3 ? 0x1c0632 : 0xfff6cf }),
  );
  if (k === 5) {
    const brass = new T.MeshStandardMaterial({
      color: trim,
      metalness: 0.62,
      roughness: 0.32,
    });
    add(new T.TorusGeometry(0.194, 0.026, 5, 24), brass);
    for (let i = 0; i < 12; i++)
      add(
        new T.OctahedronGeometry(0.018).translate(
          0.153 * sin((i * PI) / 6),
          0.153 * cos((i * PI) / 6),
          0,
        ),
        brass,
      );
  }
  const sparks = Array.from({ length: 6 }, (_, i) =>
    add(new T.OctahedronGeometry(0.027 + i * 0.002)),
  );
  // Individual off-hand signatures, from a glacial rose to a cage of lightning.
  const magic = new T.Group();
  spark.add(magic);
  const facets = [5, 7, 4, 3, 6, 2, 3, 4, 3][k];
  for (let i = 0; i < facets; i++) {
    const u = (i * PI * 2) / facets,
      r = k === 3 ? 0.15 : 0.12;
    const a = new V(r * cos(u), r * sin(u), 0.015);
    let geo;
    if (k === 8 || k === 3)
      geo = new T.TorusGeometry(0.16 + i * 0.027, 0.009, 4, 18, PI * 1.48)
        .rotateX(i * 0.71)
        .rotateZ(u);
    else if (k === 2) {
      geo = new T.TubeGeometry(
        new T.CatmullRomCurve3([
          new V(),
          a.clone().multiplyScalar(0.65),
          a.clone().add(new V(0.03, 0.06, 0.03)),
          a.clone().multiplyScalar(2),
        ]),
        6,
        0.009,
        4,
        false,
      );
    } else if (k === 0)
      geo = new T.OctahedronGeometry()
        .scale(0.053, 0.118 + i * 0.019, 0.056)
        .rotateZ(0.32 * cos(u))
        .translate(a.x * 0.59, 0.04 + i * 0.018, a.y * 0.47);
    else if (k === 6)
      geo = new T.IcosahedronGeometry(0.049).translate(a.x, a.y, 0.04);
    else if (k === 5)
      geo = new T.BoxGeometry(0.013, 0.147, 0.011)
        .translate(0, 0.073, 0)
        .rotateZ(i ? -1.1 : 0.31);
    else
      geo = new T.OctahedronGeometry()
        .scale(0.024, k === 7 ? 0.13 : 0.092, 0.036)
        .translate(0, 0.116, 0)
        .rotateZ(u);
    magic.add(new T.Mesh(geo, light));
  }
  // Spectral skull, orbiting harvest wisps and jaw, strongest on key five.
  if (k === 6) {
    const skull = new T.IcosahedronGeometry(0.113, 1).scale(1, 1.16, 0.83);
    const jaw = new T.BoxGeometry(0.112, 0.081, 0.095).translate(
      0,
      -0.091,
      0.024,
    );
    const parts = [skull, jaw.toNonIndexed()];
    parts.forEach((g) => g.deleteAttribute("uv"));
    add(mergeGeometries(parts), new T.MeshBasicMaterial({ color: 0x8affdf }));
    const sockets = [];
    for (const s of [-1, 1])
      sockets.push(
        new T.OctahedronGeometry(0.041)
          .scale(1, 0.82, 0.55)
          .rotateZ(0.3 * s)
          .translate(s * 0.047, 0.003, 0.083),
      );
    sockets.push(new T.OctahedronGeometry(0.024).translate(0, -0.049, 0.081));
    add(mergeGeometries(sockets), new T.MeshBasicMaterial({ color: 0x0e423e }));
    parts.forEach((g) => g.dispose());
    jaw.dispose();
    sockets.forEach((g) => g.dispose());
  }
  const pose = new Float32Array(11),
    rest = new Float32Array(11);
  const score = [
    0, 0.12, 0.31, 0.57, 0.8, 0.94, 1, 0.98, 0.85, 0.67, 0.44, 0.28, 0.17, 0.1,
    0.035, 0,
  ];
  const sample = (p) => {
    const f = Math.min(15, Math.max(0, p * 15)),
      i = Math.floor(f);
    return T.MathUtils.lerp(score[i], score[Math.min(i + 1, 15)], f - i);
  };
  const down = new V(0, -1, 0),
    axis = new V(),
    target = new V(),
    rot = new T.Quaternion();
  function tick(t, move = 0, cast = 0, a = {}, frame) {
    const g = a.gesture;
    const p =
      frame !== undefined
        ? frame / 15
        : g
          ? (t - g.at) / (g.shape === "bolt" ? 0.29 : 0.48)
          : cast > 0
            ? 1 - cast * 0.55
            : -1;
    const active = p >= 0 && p <= 1;
    // After the final sheet key, ease residual recovery back to the opening idle.
    const progress = active
      ? p * 15
      : p > 1
        ? Math.max(0, 1 - (p - 1) * 6) * 15
        : 0;
    samplePose(k, active ? progress : 0, pose);
    accent(active ? progress : 0);
    if (!active && progress > 0) {
      const idle = samplePose(k, 15, rest);
      for (let i = 0; i < pose.length; i++)
        pose[i] += ((idle[i] - pose[i]) * progress) / 15;
    }
    const w = Math.max(cast, sample(p)),
      beat = sin(t * 10) * move;
    const dip = pose[8] * (1 - move * 0.75);
    waist.position.y =
      1.41 -
      dip +
      sin(t * 2) * 0.023 +
      Math.abs(beat) * 0.053 +
      (k === 8 ? 0.08 + 0.047 * sin(t * 3) : 0);
    chest.rotation.set(
      0.088 * move + pose[7],
      0.11 * sin(t * 10) * move + pose[6],
      -0.04 * beat,
    );
    head.rotation.set(
      0.065 + 0.023 * sin(t * 2) - 0.09 * w,
      -chest.rotation.y * 0.7 +
        0.06 * sin(t) +
        [0.1, -0.12, 0.19, 0.01, 0.24, -0.06, -0.11, 0.08, 0.27][k],
      0.03 * sin(t * 1.5),
    );
    for (const { leg, shin, s } of legs) {
      leg.rotation.x =
        s * beat * 0.59 -
        Math.sqrt(dip) * 0.8 -
        0.12 * move +
        s *
          (1 - move) *
          [0.11, 0.13, -0.12, -0.06, 0.15, 0.18, -0.09, 0.06, -0.17][k];
      leg.rotation.z =
        s * [0.05, 0.02, 0.05, 0.03, 0.115, -0.02, 0.024, -0.024, 0.06][k];
      shin.rotation.x =
        Math.sqrt(dip) * 1.6 +
        move * (0.34 + 0.32 * cos(10 * t + (s * PI) / 2));
    }
    cape.rotation.set(
      0.16 + 0.31 * move + 0.12 * w + 0.062 * sin(t * 3),
      0.08 * sin(t * 2) - 0.48 * pose[6],
      0.085 * sin(t * 2) + 0.055 * move,
    );
    sash.rotation.x = -0.09 - 0.25 * move - 0.067 * sin(t * 3);
    tails.forEach(
      (tail, i) =>
        (tail.rotation.x = 0.12 * beat * (i ? -1 : 1) + 0.05 * sin(t * 2 + i)),
    );
    for (const { arm, elbow, hand, s } of arms) {
      const offset = s < 0 ? 0 : 3;
      target.set(
        pose[offset],
        pose[offset + 1] + 0.034 * sin(3 * t + s),
        pose[offset + 2] + 0.081 * s * beat,
      );
      if (g?.sigil && gestures[g.sigil] && p >= 0 && p <= 1) {
        const base = target.clone();
        articulate(target, gestures[g.sigil], p, s);
        target.lerp(base, 1 - Math.sin(PI * p));
      }
      if (g?.shape === "nova" && p < 1) target.lerp(new V(0.93, 0.45, 0.21), w);
      if (g?.shape === "crown" && p < 1)
        target.lerp(new V(0.37, 0.86, 0.26), w);
      target.x *= s;
      const reach = Math.min(0.959, target.length());
      target.normalize();
      axis.set(0.33 * s, -0.86, -0.6);
      axis.addScaledVector(target, -axis.dot(target)).normalize();
      const along = (0.494 ** 2 - 0.472 ** 2 + reach ** 2) / (2 * reach);
      axis
        .multiplyScalar(Math.sqrt(Math.max(0, 0.494 ** 2 - along ** 2)))
        .addScaledVector(target, along);
      arm.quaternion.setFromUnitVectors(down, axis.clone().normalize());
      target.multiplyScalar(reach).sub(axis).normalize();
      elbow.quaternion
        .setFromUnitVectors(down, target)
        .premultiply(rot.copy(arm.quaternion).invert());
      hand.quaternion.copy(elbow.quaternion).invert().multiply(rot);
      if (s < 0) hand.rotateZ(pose[9]);
      else hand.rotateZ(1.99 + 0.43 * w);
    }
    focus.rotation.x = k === 1 && active ? 0.18 * w : -0.14 * w;
    focus.userData.tick?.(t, w);
    spark.quaternion
      .copy(arms[1].hand.quaternion)
      .invert()
      .multiply(arms[1].elbow.quaternion.clone().invert())
      .multiply(arms[1].arm.quaternion.clone().invert());
    spark.visible = pose[10] > 0.04;
    spark.scale.setScalar(Math.max(0.01, pose[10]) * (1 + 0.11 * sin(4 * t)));
    halo.material.uniforms.ink.value.set(color).multiplyScalar(1 + w * 0.65);
    magic.scale.setScalar(1 + 0.12 * sin(t * 15 + k));
    if (k === 3 || k === 8) magic.rotation.x = t * 2.2;
    if (k === 2) magic.rotation.y = sin(t * 63) * 0.67;
    magic.rotation.z =
      k === 0 ? 0.12 * sin(t * 5) : k === 5 ? -0.33 * t : t * 0.86;
    orb.scale.setScalar(k === 5 ? 0.32 : k === 3 ? 0.66 : 1);
    orb.scale.y = k === 0 ? 1.64 : orb.scale.x;
    if (k === 6) orb.visible = false;
    light.color.set(color).lerp(new T.Color(0xffffff), 0.23 + 0.22 * w);
    sparks.forEach((m, i) => {
      const u = t * 2 + (i * PI) / 3;
      m.position.set(
        0.127 * cos(u),
        0.135 * sin(u) + 0.037 * sin(3 * u),
        0.071 * sin(2 * u),
      );
      if (k === 6) {
        const harvest = active
          ? Math.max(0, 1 - Math.abs(progress - 3.8) / 3.7)
          : 0;
        const radius = 0.19 + 0.27 * harvest;
        m.position.set(
          radius * cos(u * 1.7 + i),
          radius * sin(u * 1.7 + i),
          0.12 * sin(u),
        );
        m.rotation.z = u * 1.7 + i;
      }
      m.scale.y = k === 0 ? 2.9 : k === 6 ? 2.35 : 1.4;
    });
  }
  body.userData.frame = (frame) => {
    const f = Number.isFinite(frame) ? T.MathUtils.clamp(frame, 0, 15) : 0;
    tick((f / 15) * 0.48, 0, 0, {}, f);
  };
  body.userData.tick = tick;
  tick(0);
  return body;
}
