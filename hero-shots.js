import * as T from "three";
import { spellParts } from "./spell-objects.js";

const { sin, cos, PI } = Math;
const tau = 2 * PI;
const colors = [
  0xff7b0c, 0x60cfff, 0x91daff, 0xd046ff, 0x64e357, 0xffad32, 0x4deabb,
  0xffe78d, 0x9cece9,
];
const white = 0xfff8df;
const radial = (a, r, z) => [cos(a) * r, sin(a) * r, z];
const ring = (count, fn) => {
  for (let i = 0; i < count; i++) fn((i * tau) / count, i);
};
const trail = (count, fn) =>
  Array.from({ length: count }, (_, i) => fn(i / (count - 1), i));

// Forward is +Z. Keep the projectile tip at the simulated hit point and let
// the wakes stream behind it. All pivots are local to the pooled shot.
export function heroShot(id) {
  if (!/^B14_0[1-9]$/.test(id)) throw new RangeError(id);
  const {
    root,
    animate,
    bake,
    spike,
    ball,
    gem,
    hoop,
    path: arc,
    roll,
    add,
  } = spellParts(id);
  const n = Number(id.slice(-2)),
    c = colors[n - 1];
  function path(points, radius, tint) {
    if (n === 3) return arc(points, radius, tint);
    const curve = new T.CatmullRomCurve3(
      points.map((p) => new T.Vector3(...p)),
    );
    const steps = points.length * 2;
    const tube = new T.TubeGeometry(curve, steps, radius, 6, false);
    const vertices = tube.attributes.position;
    // Taper the end of each wake around its own centerline, eliminating seams.
    const tmp = new T.Vector3();
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const center = curve.getPointAt(u);
      for (let side = 0; side <= 6; side++) {
        const k = i * 7 + side;
        tmp.fromBufferAttribute(vertices, k).lerp(center, 0.96 * u ** 2);
        vertices.setXYZ(k, tmp.x, tmp.y, tmp.z);
      }
    }
    tube.computeVertexNormals();
    add(tube, tint);
  }
  switch (n) {
    case 1:
      ball([0, 0, -0.21], 0.37, white);
      ring(10, (a, i) =>
        path(
          trail(7, (u) =>
            radial(
              a + 1.52 * u,
              0.21 + 0.12 * sin(u * 7 + i),
              -0.29 - u * (1.46 + 0.56 * sin(i * 5)),
            ),
          ),
          0.109,
          i % 3 ? c : 0xff3506,
        ),
      );
      bake("Sunfire", roll(6));
      ring(3, (a) =>
        path(
          trail(13, (u) =>
            radial(a + 5 * u, 0.36 - 0.15 * u, -0.18 - 1.66 * u),
          ),
          0.044,
          c,
        ),
      );
      bake("Cinder wake", roll(-8));
      break;
    case 2:
      spike([0, 0, -0.98], [0, 0, 0.24], 0.21, white);
      spike([0, 0, -0.98], [0, 0, -2.36], 0.21, c);
      ring(4, (a) =>
        spike(radial(a, 0.14, -0.58), radial(a, 0.37, -1.77), 0.112, c),
      );
      bake("Glacial javelin", roll(2.2));
      ring(8, (a, i) =>
        gem(
          radial(a, 0.45, -0.47 - i * 0.21),
          0.062,
          0.048,
          0.18,
          i % 2 ? white : c,
        ),
      );
      hoop([0, 0, -1.23], 0.49, 0.034, c, 0);
      bake("Splinters", roll(-4));
      break;
    case 3: {
      const spine = [
        [0, 0, 0],
        [0.22, 0.13, -0.55],
        [-0.18, 0.1, -0.82],
        [0.19, -0.14, -1.31],
        [-0.27, 0, -1.58],
        [0.14, 0.19, -2.12],
        [0, 0, -2.9],
      ];
      path(spine, 0.053, white);
      bake(
        "Thunder channel",
        (o, t) => (o.rotation.z = Math.floor(t * 22) * 0.89),
      );
      ring(4, (a, i) =>
        path(
          [
            spine[i + 1],
            radial(a, 0.39, -0.45 - i * 0.3),
            radial(a + 0.37, 0.28, -0.69 - i * 0.29),
            radial(a, 0.72, -1.18 - i * 0.31),
          ],
          0.028,
          c,
        ),
      );
      bake("Leaders", (o, t) => (o.rotation.z = Math.floor(t * 22) * 0.89));
      break;
    }
    case 4:
      ball([0, 0, -0.19], 0.31, 0x13061e);
      hoop([0, 0, -0.17], 0.36, 0.04, c, 0.47);
      ring(5, (a) =>
        path(
          trail(12, (u) =>
            radial(a + u * 3, 0.15 + u * 0.39, -0.29 - u * 1.93),
          ),
          0.062,
          0x982bcf,
        ),
      );
      bake("Umbra", roll(-5));
      hoop([0, 0, -1.33], 0.62, 0.055, c, 0);
      ring(10, (a) =>
        spike(radial(a, 0.54, -1.33), radial(a + 0.24, 0.91, -1.33), 0.081, c),
      );
      bake("Rift gate", roll(4));
      break;
    case 5:
      spike([0, 0, -0.8], [0, 0, 0.16], 0.24, c);
      ring(3, (a) =>
        path(
          trail(13, (u) => radial(a + u * 6, 0.12 + u * 0.12, -0.52 - u * 1.8)),
          0.092,
          0x613817,
        ),
      );
      bake("Root lance", roll(2.6));
      ring(8, (a, i) => {
        const z = -0.45 - i * 0.18;
        spike(
          radial(a, 0.13, z),
          radial(a, 0.47, z - 0.48),
          0.155,
          i % 2 ? c : 0x269446,
        );
        gem(radial(a + 0.26, 0.54, z - 0.72), 0.057, 0.064, 0.17, c);
      });
      bake("Thorn leaves", roll(2.6));
      break;
    case 6:
      spike([0, 0, -2.52], [0, 0, 0.11], 0.035, white, 0.118);
      for (let k = 0; k < 3; k++) {
        const z = -0.36 - k * 0.76,
          r = 0.28 + k * 0.094;
        hoop([0, 0, z], r, 0.039, c, 0);
        ring(12, (a) =>
          spike(
            radial(a, r * 0.94, z),
            radial(a, r * 1.24, z),
            0.038,
            c,
            0.035,
          ),
        );
      }
      bake("Time corridor", roll(3.4));
      ring(6, (a) =>
        spike(radial(a, 0.31, -0.34), radial(a, 0.47, -2.32), 0.024, c, 0.02),
      );
      bake("Hour lines", roll(-3.8));
      break;
    case 7:
      for (const sign of [-1, 1]) {
        const a = sign === 1 ? 0 : PI;
        const x = 0.29 * sign;
        ball([x, 0, -0.2], 0.21, c);
        gem([x, -0.14, -0.14], 0.14, 0.16, 0.12, 0x7efed4);
        for (const j of [-1, 1])
          ball([x + j * 0.081, 0.02, -0.019], 0.067, 0x022e25);
        for (const j of [-1, 0, 1])
          spike(
            [x + j * 0.051, -0.081, -0.036],
            [x + j * 0.052, -0.21, -0.017],
            0.024,
            white,
            0.019,
          );
        path(
          trail(18, (u) =>
            radial(a + u * 5, 0.29 + u * 0.12, -0.28 - u * 1.88),
          ),
          0.099,
          c,
        );
      }
      bake("Twin wraiths", (o, t) => (o.rotation.z = 0.44 * sin(t * 6)));
      ring(5, (a) =>
        path(
          trail(13, (u) =>
            radial(a - u * 4, 0.22 + u * 0.32, -0.43 - u * 1.88),
          ),
          0.028,
          0x239d87,
        ),
      );
      bake("Spirit threads", roll(-2), 0.76);
      break;
    case 8:
      ring(8, (a, i) =>
        spike(
          [0, 0, -0.28],
          radial(a, i % 2 ? 0.32 : 0.67, -0.28),
          0.069,
          i % 2 ? c : white,
        ),
      );
      hoop([0, 0, -0.29], 0.36, 0.032, c, 0);
      spike([0, 0, -0.28], [0, 0, -2.74], 0.139, white);
      bake("Daystar", roll(1.64));
      ring(5, (a) =>
        path(
          trail(16, (u) =>
            radial(a + u * 3, 0.45 * sin(u * PI), -0.34 - u * 2.15),
          ),
          0.051,
          c,
        ),
      );
      bake("Golden rays", roll(4));
      break;
    case 9:
      path(
        trail(56, (u) => radial(9 * PI * u, 0.68 - 0.55 * u, -2.23 * u)),
        0.055,
        c,
      );
      ring(4, (a, i) =>
        hoop(
          [0, 0, -0.29 - i * 0.51],
          0.6 - i * 0.106,
          0.023,
          white,
          0.17,
          a * 0.053,
        ),
      );
      bake("Cyclone funnel", roll(-6), 0.82);
      ring(11, (a, i) =>
        gem(
          radial(a, 0.35 + i * 0.041, -0.25 - i * 0.19),
          0.057,
          0.035,
          0.19,
          i % 2 ? c : 0x56bfa0,
        ),
      );
      bake("Wind shear", roll(8));
      break;
  }
  ring(12, (a, i) => {
    const p = radial(a, 0.58 + 0.31 * sin(i * 4), 0.21 * cos(i * 3));
    if (n === 3) path([[0, 0, 0], radial(a + 0.33, 0.4, 0.13), p], 0.047, c);
    else if (n === 1 || n === 7) ball(p, 0.065 + (i % 3) * 0.045, c);
    else if (n === 2 || n === 5) gem(p, 0.093, 0.19, 0.11, c);
    else spike(radial(a, 0.42, -0.23), p, 0.046, i % 2 ? c : white);
  });
  if ([4, 6, 8, 9].includes(n)) hoop([0, 0, 0], 0.72, 0.04, c, 0);
  bake("Release", (o, t, u) => {
    o.scale.setScalar(n === 4 ? 1.2 - u : 0.29 + 1.21 * Math.sqrt(u));
    o.rotation.z = u * (n === 9 ? 4 : 1.17);
  });
  // A single additive volume follows the shot, projected in model space.
  // Its falloff is determined by distance from the center of the ellipsoid.
  const glow = new T.Mesh(
    new T.SphereGeometry(1, 18, 12),
    new T.ShaderMaterial({
      uniforms: { tone: { value: new T.Color(c) } },
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader: `varying float slope;
    void main(){slope=dot(normalize(normalMatrix*normal),vec3(0.,0.,1.));
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying float slope;
    uniform vec3 tone;
    void main(){
      float s=pow(clamp(slope,0.,1.),6.);
      gl_FragColor=vec4(tone,s*.38);
    }`,
    }),
  );
  glow.name = "Radiance";
  root.add(glow);
  for (const mesh of root.children.slice(0, 3)) {
    mesh.material.emissive.setHex(c);
    mesh.material.emissiveIntensity = 0.42;
  }
  function tick(t, move, cast = 0) {
    const u = Math.max(0, Math.min(cast, 1));
    animate(t, u);
    const pulse = 0.89 + 0.11 * sin(t * (n === 3 ? 48 : 14));
    glow.position.z = move ? (n === 1 ? -0.34 : -1) : 0;
    glow.scale.set(
      0.84 * pulse,
      0.84 * pulse,
      move ? (n === 1 ? 1.12 : 1.71) : 1 - u * 0.76,
    );
    glow.visible = !!move || u < 0.85;
    root.children[0].material.emissiveIntensity =
      (n === 4 || n === 5 || n === 7 ? 0.073 : n === 3 ? 1.42 : 0.52) * pulse;
    root.children[0].visible = !!move || u < 0.37;
    root.children[1].visible = !!move;
    root.children[2].visible = !move;
    if (!move) root.children[0].scale.multiplyScalar(Math.max(0.03, 1 - u * 2));
  }
  root.userData.tick = tick;
  root.userData.frame = root.frame = (frame) => {
    const f = Math.max(0, Math.min(frame, 15));
    tick(f * 0.1, +(f < 9), Math.max(0, (f - 9) / 6));
    for (const mesh of root.children) {
      if (f < 9) mesh.position.z += -2.4 + Math.max(0, f - 4) * 0.6;
      if (f < 6) mesh.scale.multiplyScalar(0.12 + f * 0.134);
      if (f > 11) mesh.scale.multiplyScalar((16 - f) * 0.21);
    }
  };
  tick(0, 1, 0);
  return root;
}
