import * as T from "three";

// B14, frame 01. Geometry is expressed in hand space and baked into a pair
// of draw calls per relic, leaving the luminous inlay free to pulse on cast.
const tones = [
  0xff7c18, 0x7ee7ff, 0x8cdaff, 0xe365ff, 0x70ff7d, 0xffd477, 0x6dffce,
  0xffdf79, 0x83fff4,
];
const { sin, cos, PI } = Math;
const v = ([x, y, z = 0]) => new T.Vector3(x, y, z);
const gold = 0xe9ae4c,
  bronze = 0xab6737,
  steel = 0xa2c4d7,
  bone = 0xe6d4b0;
export function relic(index) {
  const root = new T.Group(),
    tint = tones[index],
    parts = [[], []];
  root.name = "Catalyst B14_0" + (index + 1);
  const wand = index === 8,
    foot = wand ? -0.22 : -1.37,
    h = wand ? 0.68 : index === 6 ? 1.08 : 0.89;
  const metal = [
    bronze,
    steel,
    gold,
    0x663e87,
    0x956237,
    gold,
    bone,
    gold,
    steel,
  ][index];
  const wood = [
    0x662f22, 0x659bbe, 0x403044, 0x2f223f, 0x674329, 0x663429, 0x544441,
    0xf5e2c9, 0x437384,
  ][index];
  function put(g, col, lit = false) {
    const geo = g.index ? g.toNonIndexed() : g;
    const p = geo.getAttribute("position"),
      color = new T.Color(col);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i);
      const shade = 1 + Math.min(0.35, Math.max(-0.35, 1.8 * z - 0.65 * x));
      parts[+lit].push(
        x,
        y,
        z,
        color.r * shade,
        color.g * shade,
        color.b * shade,
      );
    }
    geo.dispose();
    if (geo !== g) g.dispose();
  }
  function stem(a, b, r, s, col, lit = false, n = 8) {
    const A = v(a),
      B = v(b),
      d = B.clone().sub(A),
      m = A.lerp(B, 0.5);
    put(
      new T.CylinderGeometry(s, r, d.length(), n)
        .applyQuaternion(
          new T.Quaternion().setFromUnitVectors(
            new T.Vector3(0, 1, 0),
            d.normalize(),
          ),
        )
        .translate(...m.toArray()),
      col,
      lit,
    );
  }
  function cut([x, y, z = 0], w, l, d, col, angle = 0, lit = false) {
    put(
      new T.OctahedronGeometry(1)
        .scale(w, l, d)
        .rotateZ(angle)
        .translate(x, y, z),
      col,
      lit,
    );
  }
  function branch(path, r, col, lit = false) {
    for (let i = 1; i < path.length; i++) {
      const a = path[i - 1],
        b = path[i],
        s = r * (1 - i / (path.length - 1));
      stem(a, b, r * (1 - (i - 1) / (path.length - 1)), s, col, lit, 6);
      if (s) cut(b, s * 1.22, s * 1.22, s * 1.22, col, 0, lit);
    }
  }
  function hoop(R, r, col, z = 0, lit = false) {
    put(new T.TorusGeometry(R, r, 6, 24).translate(0, h, z), col, lit);
  }
  const band = (y, r, col, w = 0.04) =>
    stem([0, y - w / 2], [0, y + w / 2], r, r * 0.94, col);
  const jewel = (w, l, col = tint) =>
    cut([0, h, 0.018], w, l, w * 0.8, col, 0, true);
  stem([0, foot + 0.06], [0, h - 0.21], 0.036, 0.046, wood);
  cut([0, foot + 0.07], 0.065, 0.126, 0.064, metal);
  band(foot + 0.145, 0.049, metal);
  band(0, 0.05, index === 1 ? 0x415978 : 0x322537, 0.35);
  for (let j = -3; j <= 3; j++)
    put(
      new T.TorusGeometry(0.05, 0.005, 4, 9)
        .rotateX(PI / 2)
        .rotateZ(-0.23)
        .translate(0, 0.045 * j, 0),
      wood,
    );
  for (const s of [-1, 1]) band(0.179 * s, 0.056, metal, 0.029);
  band(h - 0.26, 0.061, metal);
  cut([0, h - 0.206], 0.079, 0.114, 0.07, metal);
  const sides = [-1, 1];
  switch (index) {
    case 0:
      for (const s of sides) {
        branch(
          [
            [0, h - 0.2],
            [0.17 * s, h - 0.046],
            [0.137 * s, h + 0.133],
            [0.1 * s, h + 0.2],
          ],
          0.061,
          bronze,
        );
        cut([0.117 * s, h - 0.11, 0.06], 0.033, 0.117, 0.04, gold, -s * 0.67);
        cut(
          [s * 0.118, h + 0.19 * s + 0.12, 0.08],
          0.018,
          0.042,
          0.017,
          tint,
          s * 0.42,
          true,
        );
      }
      jewel(0.125, 0.221);
      cut(
        [-0.017, h - 0.028, 0.103],
        0.067,
        0.148,
        0.045,
        0xfff093,
        -0.15,
        true,
      );
      branch(
        [
          [0.04, h + 0.1],
          [0.02, h + 0.22],
          [-0.067, h + 0.33],
        ],
        0.064,
        tint,
        true,
      );
      break;
    case 1:
      for (const s of sides) {
        cut([s * 0.126, h - 0.106], 0.059, 0.248, 0.07, steel, -s * 0.52);
        cut(
          [s * 0.137, h - 0.092, 0.045],
          0.025,
          0.191,
          0.027,
          tint,
          -s * 0.52,
          true,
        );
      }
      cut([0, h + 0.058], 0.131, 0.282, 0.108, 0x4692c8);
      cut([0, h + 0.075, 0.047], 0.095, 0.252, 0.1, tint, -0.08, true);
      cut([0, h - 0.339], 0.074, 0.169, 0.068, steel);
      cut([0, foot + 0.08, 0.024], 0.042, 0.126, 0.044, tint, 0, true);
      break;
    case 2:
      for (let n = 0; n < 5; n++)
        band(h - 0.55 + 0.073 * n, 0.067 + n * 0.005, gold);
      for (const s of sides) {
        branch(
          [
            [0, h - 0.207],
            [s * 0.184, h - 0.11],
            [s * 0.148, h + 0.075],
            [s * 0.232, h + 0.148],
            [s * 0.167, h + 0.255],
          ],
          0.054,
          gold,
        );
      }
      branch(
        [
          [0, h + 0.31],
          [-0.067, h + 0.085],
          [0.062, h + 0.036],
          [-0.025, h - 0.138],
          [0.079, h - 0.2],
        ],
        0.051,
        tint,
        true,
      );
      branch(
        [
          [0.035, h + 0.034],
          [0.126, h + 0.041],
          [0.236, h + 0.173],
        ],
        0.02,
        0xffffe1,
        true,
      );
      break;
    case 3:
      for (const s of sides) {
        branch(
          [
            [0, h - 0.224],
            [s * 0.125, h - 0.137],
            [s * 0.195, h + 0.031],
            [s * 0.098, h + 0.226],
            [s * 0.109, h + 0.344],
          ],
          0.066,
          0x46245f,
        );
        branch(
          [
            [s * 0.125, h - 0.12],
            [s * 0.226, h - 0.125],
            [s * 0.25, h - 0.21],
          ],
          0.029,
          metal,
        );
      }
      hoop(0.11, 0.017, tint, 0, true);
      jewel(0.079, 0.154);
      cut([0, h, 0.087], 0.031, 0.086, 0.026, 0x250e42);
      break;
    case 4:
      for (const s of sides) {
        branch(
          [
            [0, 0.15],
            [s * 0.052, 0.355],
            [-s * 0.066, 0.528],
            [s * 0.144, h - 0.124],
            [s * 0.2, h + 0.075],
            [s * 0.147, h + 0.241],
          ],
          0.054,
          metal,
        );
        for (let j = 0; j < 2; j++)
          cut(
            [s * (0.157 + 0.04 * j), h - 0.276 + 0.09 * j, s * 0.047],
            0.044,
            0.109,
            0.03,
            j ? 0x679441 : 0xa7ce50,
            -s * 0.83,
          );
      }
      cut([0, h + 0.068], 0.125, 0.245, 0.109, tint, 0.17, true);
      cut(
        [-0.035, h + 0.076, 0.085],
        0.052,
        0.147,
        0.042,
        0xd2ff82,
        0.17,
        true,
      );
      break;
    case 5:
      hoop(0.226, 0.044, gold);
      hoop(0.187, 0.012, 0xffedaa, 0.029, true);
      for (let j = 0; j < 10; j++) {
        const a = (j * PI) / 5;
        put(
          new T.BoxGeometry(0.082, 0.084, 0.069)
            .rotateZ(a)
            .translate(-0.27 * sin(a), h + 0.27 * cos(a), 0),
          gold,
        );
      }
      for (const s of sides) {
        band(h + s * 0.144, 0.111, bronze, 0.027);
        stem([0, h], [0, h + 0.129 * s], 0.012, 0.096, 0xffeca8, true);
      }
      break;
    case 6:
      for (let i = 0; i < 5; i++) {
        const y = h - 0.46 + i * 0.069;
        band(y, 0.078, bone, 0.047);
        cut([0.079, y + 0.02], 0.023, 0.09, 0.036, bone, -1.07);
      }
      put(
        new T.DodecahedronGeometry(0.148).scale(1, 1, 0.78).translate(0, h, 0),
        bone,
      );
      cut([0, h - 0.109, 0.043], 0.103, 0.095, 0.072, bone);
      for (const s of sides) {
        cut([s * 0.051, h, 0.109], 0.042, 0.056, 0.02, 0x211b28, -s * 0.42);
        cut([s * 0.051, h, 0.13], 0.018, 0.027, 0.012, tint, 0, true);
      }
      branch(
        [
          [-0.09, h],
          [-0.292, h - 0.074],
          [-0.477, h - 0.241],
          [-0.63, h - 0.526],
        ],
        0.093,
        steel,
      );
      branch(
        [
          [-0.112, h - 0.067, 0.045],
          [-0.27, h - 0.135, 0.044],
          [-0.46, h - 0.268, 0.037],
          [-0.63, h - 0.526],
        ],
        0.035,
        tint,
        true,
      );
      break;
    case 7:
      hoop(0.158, 0.038, gold);
      for (let i = 0; i < 8; i++) {
        const a = (i * PI) / 4,
          l = i % 2 ? 0.088 : 0.15;
        cut([-0.215 * sin(a), h + 0.215 * cos(a)], 0.066, l, 0.055, gold, a);
      }
      jewel(0.121, 0.143, 0xffefa1);
      hoop(0.117, 0.016, tint, 0.055, true);
      break;
    case 8: {
      const spiral = [];
      for (let i = 0; i <= 24; i++) {
        const a = i * 0.365,
          r = 0.231 - i * 0.0087;
        spiral.push([-r * sin(a), h - r * cos(a), 0.031 * sin(2 * a)]);
      }
      branch(spiral, 0.054, steel);
      branch(
        spiral.map(([x, y, z]) => [x * 0.9, h + (y - h) * 0.9, z + 0.032]),
        0.021,
        tint,
        true,
      );
      cut([-0.139, h + 0.169], 0.082, 0.233, 0.061, 0x72bfcd, 0.678);
      cut([-0.14, h + 0.177, 0.05], 0.037, 0.184, 0.027, tint, 0.678, true);
      break;
    }
  }
  const glow = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.26,
    metalness: 0.09,
    emissive: tint,
    emissiveIntensity: 0.45,
  });
  for (let i = 0; i < 2; i++) {
    const geo = new T.BufferGeometry(),
      data = new T.InterleavedBuffer(new Float32Array(parts[i]), 6);
    geo.setAttribute("position", new T.InterleavedBufferAttribute(data, 3, 0));
    geo.setAttribute("color", new T.InterleavedBufferAttribute(data, 3, 3));
    geo.computeVertexNormals();
    const mesh = new T.Mesh(
      geo,
      i
        ? glow
        : new T.MeshStandardMaterial({
            vertexColors: true,
            roughness: 0.48,
            metalness: 0.35,
          }),
    );
    root.add(mesh);
  }
  // Tight moving corona around the actual catalyst tip, separate from the
  // projectile so it remains attached during recoil and recovery.
  const halo = new T.Mesh(
    new T.SphereGeometry(0.36, 12, 8),
    new T.ShaderMaterial({
      uniforms: { tint: { value: new T.Color(tint) }, power: { value: 0.42 } },
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader: `varying vec3 n; void main(){ n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: `varying vec3 n; uniform float power;uniform vec3 tint;void main(){float a=max(0.,normalize(n).z);gl_FragColor=vec4(tint,power*pow(a,5.));}`,
    }),
  );
  halo.position.set(0, h, index === 6 ? 0.131 : 0.075);
  root.add(halo);
  root.userData.tick = (t, cast = 0) => {
    const pulse = sin(t * (index === 2 ? 53 : 9) + index);
    halo.material.uniforms.power.value = 0.27 + 0.09 * pulse + 0.36 * cast;
    halo.scale.setScalar(0.89 + 0.11 * pulse + 0.46 * cast);
    if (index === 0) halo.scale.y *= 1.47;
    glow.emissiveIntensity = 0.43 + 0.12 * sin(3 * t + index) + 1.47 * cast;
  };
  return root;
}
