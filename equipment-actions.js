import * as T from "three";
const { sin, cos, PI } = Math,
  tau = 2 * PI;
const gold = 0xffc857,
  ivory = 0xfff2cd;
const clamp = (x) => Math.min(1, Math.max(0, x));
function sample(track, f) {
  const i = Math.floor(f);
  return track[i] + (track[Math.min(i + 1, 15)] - track[i]) * (f - i);
}
// Authored wing elevation from launch through flight, boost, brake and landing.
// The board uses the same timeline for pitch.
const flight = [
  [],
  [
    0.94, 0.63, 0.42, -0.21, 0.28, 0.13, 0.39, 0.18, 0.02, 0.12, 0.72, 0.61,
    0.46, -0.39, -0.7, -0.75,
  ],
  [
    -0.73, 0.55, 0.19, -0.09, -0.36, 0.06, 0.05, 0.32, 0.03, -0.08, 0.63, 0.42,
    0.33, -0.13, -0.61, -0.69,
  ],
  [
    -0.83, 0.12, 0.09, 0.04, -0.13, -0.14, -0.12, -0.08, -0.03, -0.14, 0.04,
    0.02, 0.08, 0.05, -0.8, -0.84,
  ],
  [
    0.8, 0.44, 0.2, 0.07, 0.37, 0.18, -0.28, 0.14, 0.17, 0.35, 0.87, 0.64, 0.27,
    -0.42, -0.62, -0.75,
  ],
  [
    0.32, 0.04, -0.06, -0.18, 0.21, 0.03, 0.05, 0.08, 0.01, -0.07, 0.37, 0.28,
    0.16, 0.03, -0.15, -0.18,
  ],
  [
    0.25, 0.08, -0.1, -0.03, 0.18, -0.29, -0.27, -0.34, -0.24, -0.3, -0.21,
    0.04, 0.12, 0.09, 0.03, 0,
  ],
  [
    0.42, 0.49, 0.24, 0.03, 0.4, 0.15, 0.11, 0.14, 0.01, 0.15, 0.79, 0.53, 0.25,
    -0.58, -0.74, -0.78,
  ],
  [
    0.88, 0.4, 0.29, 0.07, -0.39, 0.45, 0.38, 0.63, 0.37, 0.16, 0.69, 0.43,
    0.31, -0.52, -0.7, -0.73,
  ],
  [
    0.78, 0.42, 0.04, 0.06, 0.13, 0.09, 0.31, 0.37, 0.14, 0.04, 0.63, 0.52,
    0.38, -0.32, -0.59, -0.72,
  ],
];
export function equipmentActions({
  family,
  n,
  group,
  body,
  wings,
  tint,
  gem,
  box,
  path,
  line,
  ring,
  egg,
  add,
}) {
  const effects = [];
  function effect(name, update) {
    const g = group(name);
    effects.push((...args) => update(g, ...args));
    return g;
  }
  // Use scaling for growing arcs and impacts, visibility for actual removal.
  function power(g, a) {
    g.visible = a > 0.001;
    g.scale.setScalar(Math.max(0.0001, a));
  }
  function sweep(y, r, start, end, c = tint) {
    effect("Expanding seal", (g, f) => {
      power(g, Math.sqrt(clamp((f - start) / 2)) * clamp(end - f));
      g.position.y = y;
      g.rotation.y = f * 0.47;
    });
    ring(c, 0, 0, 0, r, 0.012);
    for (let i = 0; i < 12; i++)
      gem(
        c,
        r * cos((i * tau) / 12),
        0,
        r * sin((i * tau) / 12),
        0.024,
        0.074,
        0.024,
      );
  }
  function scatter(y, r, start, end, coins = false) {
    effect("Release", (g, f) => {
      const u = clamp((f - start) / (end - start));
      power(g, clamp(u * 5) * clamp((1 - u) * 4));
      g.position.y = y + sin(u * PI) * 0.52;
      g.rotation.y = u * 2.1;
    });
    for (let j = 0; j < 22; j++) {
      const a = j * 2.4,
        k = r * (0.6 + 0.4 * sin(j * 13)),
        p = [k * cos(a), 0.53 * sin(j * 0.8), k * sin(a)];
      if (coins && j % 4 !== 0)
        add(
          new T.CylinderGeometry(0.068, 0.068, 0.019, 9).rotateZ(j * 0.36),
          gold,
          ...p,
        );
      else gem(j % 3 === 1 ? ivory : tint, ...p, 0.032, 0.076, 0.032);
    }
  }
  if (family === "B06") {
    const board = n === 6;
    effect("Slipstream", (g, f) => {
      const a = clamp(f - 5) * clamp((11 - f) / 2);
      power(g, a);
      g.position.set(0, board ? 0.36 : 0.74, board || n === 3 ? -1 : -0.49);
      g.scale.z *= 1 + 0.24 * sin(f * 3);
    });
    for (const s of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const x = s * (board || n === 3 ? 0.205 : 0.48 + i * 0.215);
        if (board || n === 3) {
          line(
            i === 0 ? (board ? 0xe695ff : tint) : ivory,
            [x, i * 0.035, 0],
            [x, 0.025, -1.53 + i * 0.35],
            0.096 - 0.018 * i,
            0,
            7,
          );
        } else if (n === 7 || n === 4 || n === 2) {
          const dx = n === 7 ? 0.25 : n === 4 ? 0.44 : 0.04;
          line(
            n === 4 && i % 2 ? 0xffcf27 : tint,
            [x, 0.25, 0],
            [x + s * dx, 0.42 + 0.24 * sin(i * 4), -1.59 - 0.27 * i],
            n === 2 ? 0.047 : 0.136,
            0,
            n === 7 ? 4 : 6,
          );
          if (n === 7)
            gem(ivory, x + s * 0.17, 0.37, -1.58 - 0.2 * i, 0.077, 0.078, 0.25);
        } else if (n === 8 || n === 5) {
          ring(
            i % 2 ? tint : gold,
            0,
            0.09,
            -i * 0.49,
            0.37 + 0.15 * i,
            0.016,
            0,
          );
          line(
            i % 2 ? ivory : tint,
            [x, 0.18, 0],
            [x * 0.67, 0.37, -1.7],
            0.063,
            0,
            6,
          );
        } else {
          path(
            tint,
            Array.from({ length: 13 }, (_, j) => [
              x + 0.15 * sin(j * 0.75 + i),
              0.164 * cos(j * 0.75 + i),
              -j * 0.154,
            ]),
            0.021,
          );
          gem(
            n === 9 ? 0x9ec550 : tint,
            x,
            0.14,
            -1.32 + i * 0.18,
            0.05,
            0.057,
            0.389,
          );
        }
      }
    }
    sweep(0.01, 1.16, 10, 14, n === 9 ? 0x93aa57 : tint);
    return (f, t, active) => {
      const pose = active
        ? sample(flight[n], f)
        : flight[n][3] + 0.14 * sin(t * 4.5);
      const air = active ? clamp(f) * clamp((15 - f) / 3) : 0.56;
      body.position.y = air * (0.23 + 0.054 * sin(f * 1.2));
      body.rotation.y = 0.89 - 0.18 * air * sin(f * 0.82);
      body.rotation.x = board ? pose : (-0.14 * cos(f * 0.52) + 0.063) * air;
      body.rotation.z = (board ? 0.27 : 0.09) * sin(f * 1.52) * air;
      for (let i = 0; i < wings.length; i++) {
        const p = wings[i],
          s = i ? 1 : -1;
        const fold = active
          ? Math.max(
              clamp((f - 13) / 2),
              n === 2 || n === 3 ? 0.79 * clamp(1 - f) : 0,
            )
          : 0;
        p.rotation.order = "YXZ";
        p.rotation.y = s * fold * 1.02;
        p.rotation.z = s * (pose * (1 - fold) + fold * 0.13);
        p.scale.x = 1 - fold * 0.46;
      }
      for (const run of effects) run(f);
      return clamp(f - 5) * clamp(11 - f);
    };
  }
  if (family === "B10") {
    // Lift the seal before opening, then leave falling embers above the
    // spent vessel or the last traces of the disintegrating scroll.
    effect("Seal ignition", (g, f) => {
      power(g, clamp(f) * clamp((5 - f) / 2));
      g.rotation.z = f * 0.42;
      g.position.set(0, n <= 3 ? 0.58 : 0.49, n <= 3 ? 0.462 : 0.1);
      g.scale.multiplyScalar(0.36 + f * 0.28);
    });
    ring(tint, 0, 0, 0, 0.23, 0.018, 0);
    for (let j = 0; j < 8; j++) {
      const a = (j * PI) / 4;
      line(
        tint,
        [0.21 * cos(a), 0.21 * sin(a), 0],
        [0.37 * cos(a), 0.37 * sin(a), 0],
        0.031,
        0,
        5,
      );
    }
    effect("Settling fragments", (g, f) => {
      const u = clamp((f - 9) / 6);
      power(g, clamp(f - 9) * (1 - 0.71 * u));
      g.position.y = (n <= 3 ? 0.46 : 0.17) + 0.41 * (1 - u);
      g.rotation.y = 2.91 * u;
      g.scale.x *= 1 + u;
    });
    for (let j = 0; j < 15; j++) {
      const a = j * 2.4,
        r = 0.33 + 0.29 * sin(j * 13);
      if (n === 7)
        box(
          ivory,
          r * cos(a),
          0.21 * cos(j * 4),
          r * sin(a),
          0.094,
          0.06,
          0.022,
          a,
        );
      else
        gem(
          j % 3 ? tint : ivory,
          r * cos(a),
          0.21 * cos(j * 4),
          r * sin(a),
          0.047,
          0.077,
          0.039,
        );
    }
    if (n <= 3 || n === 7) {
      effect("Reward light", (g, f) => {
        power(g, clamp((f - 2) / 3) * clamp((11 - f) / 4));
        g.position.y = n === 7 ? 0.44 : 0.553;
        g.rotation.y = f * 0.48;
      });
      for (let j = 0; j < 8; j++) {
        const a = (j * PI) / 4;
        line(
          j % 3 ? tint : ivory,
          [0.09 * sin(a), 0, 0.09 * cos(a)],
          [0.49 * sin(a), 0.54 + 0.34 * cos(j * 17), 0.49 * cos(a)],
          0.059,
          0,
          5,
        );
      }
    }
    if (n <= 3) {
      scatter(0.81, 0.89, 4, 12, true);
      sweep(0.55, 0.87, 4, 10, n === 2 ? gold : tint);
      effect("Treasure", (g, f) => {
        power(g, clamp((f - 3) / 2) * (n === 3 ? clamp(8 - f) : 1));
        g.position.y = 0.55;
      });
      box(n === 1 ? 0x611131 : 0x10203d, 0, 0, 0, 1.06, 0.02, 0.66);
      for (let j = 0; j < 17; j++) {
        const x = 0.413 * sin(j * 2.39),
          z = 0.239 * cos(j * 1.32);
        add(
          new T.CylinderGeometry(0.079, 0.079, 0.024, 9).rotateZ(0.23 * sin(j)),
          j % 6 ? gold : tint,
          x,
          0.023 + 0.017 * (j % 3),
          z,
        );
      }
      if (n === 3) {
        effect("Astral keys", (g, f) => {
          power(g, clamp(f - 3) * clamp((9 - f) / 2));
          g.position.y = 0.72 + 0.147 * (f - 3);
          g.rotation.y = f * 0.33;
        });
        for (let j = 0; j < 5; j++)
          gem(
            j % 2 ? gold : tint,
            0.33 * cos((j * tau) / 5),
            0,
            0.33 * sin((j * tau) / 5),
            0.082,
            0.165,
            0.082,
          );
      }
    }
    if (n === 4 || n === 9) {
      const meteor = n === 4;
      const threshold = meteor ? 5 : 4;
      sweep(0.04, 1.03, meteor ? 0.4 : 4, meteor ? 4 : 10);
      scatter(0.36, 0.89, meteor ? 6 : 4, 12, true);
      for (let i = 0; i < 6; i++) {
        const a = (i * tau) / 6;
        effect("Cracked shell", (g, f) => {
          const u = clamp((f - threshold) / 2),
            r = 0.12 + u * 0.36;
          power(g, u);
          g.position.set(r * sin(a), 0.14 + 0.29 * sin(u * PI), r * cos(a));
          g.rotation.set(0.4 + u * 1.08, a, 0, "YXZ");
        });
        gem(meteor ? 0x523e3d : 0x975a37, 0, 0, 0, 0.212, 0.431, 0.142);
        gem(meteor ? tint : gold, 0, 0.057, -0.094, 0.168, 0.27, 0.053);
      }
      effect("Bounty", (g, f) => power(g, clamp((f - threshold - 1) / 2)));
      for (let i = 0; i < 39; i++) {
        const r = 0.078 * Math.sqrt(i),
          a = i * 2.4;
        add(
          new T.CylinderGeometry(0.089, 0.087, 0.032, 9).rotateZ(0.28 * sin(a)),
          gold,
          r * sin(a),
          0.392 - 0.48 * r,
          r * cos(a),
        );
        if (i % 5 === 1)
          gem(
            i % 2 ? 0x32de8a : 0xcc2662,
            r * sin(a),
            0.46 - 0.48 * r,
            r * cos(a),
            0.084,
          );
      }
    }
    if (n === 5 || n === 6) {
      sweep(0.03, 0.92, 6, 12);
      scatter(0.43, 0.47, 1, 10);
      effect("Elixir vortex", (g, f) => {
        power(g, clamp((f - 1) / 3) * clamp((11 - f) / 3));
        g.position.y = 0.32;
        g.rotation.y = f * 1.47;
      });
      for (let i = 0; i < 2; i++) {
        path(
          i ? tint : n === 5 ? 0xff8990 : 0x86dfff,
          Array.from({ length: 28 }, (_, j) => [
            0.483 * sin(i * PI + j * 0.4),
            j * 0.032,
            0.483 * cos(i * PI + j * 0.4),
          ]),
          0.022,
        );
      }
      if (n === 5)
        for (let i = 0; i < 4; i++) {
          box(
            ivory,
            0.62 * cos((i * PI) / 2),
            0.33,
            0.62 * sin((i * PI) / 2),
            0.14,
            0.044,
            0.035,
          );
          box(
            tint,
            0.62 * cos((i * PI) / 2),
            0.33,
            0.62 * sin((i * PI) / 2),
            0.044,
            0.14,
            0.035,
          );
        }
    }
    if (n === 7) {
      scatter(0.46, 0.63, 5, 14);
      sweep(0.03, 0.75, 7, 14);
      for (const s of [-1, 1]) {
        effect("Scroll roller", (g, f) => {
          power(g, clamp(f - 2) * clamp(11 - f));
          g.position.set(0, 0.42, s * (0.112 + 0.353 * clamp((f - 3) / 2)));
          g.rotation.x = s * f;
        });
        line(ivory, [-0.55, 0, 0], [0.55, 0, 0], 0.082);
        for (const j of [-1, 1]) gem(gold, j * 0.55, 0, 0, 0.097, 0.094);
      }
      effect("Parchment", (g, f) => {
        power(g, clamp(f - 2) * clamp(11 - f));
        g.scale.z *= 0.23 + 0.77 * clamp((f - 3) / 2);
        g.position.y = 0.42;
      });
      box(ivory, 0, 0, 0, 1.051, 0.028, 0.94);
      for (let j = 0; j < 7; j++)
        box(
          0x956736,
          0,
          0.015,
          0.106 * (j - 3),
          0.57 + 0.177 * sin(j),
          0.006,
          0.026,
        );
    }
    if (n === 8) {
      sweep(0.119, 0.93, 4, 11);
      scatter(0.46, 0.7, 5, 13);
      effect("Empty pedestal", (g, f) => power(g, clamp(f - 9)));
      line(gold, [0, 0, 0], [0, 0.13, 0], 0.394, 0.34);
      ring(0x915635, 0, 0.121, 0, 0.276, 0.031);
    }
    return (f, t, active) => {
      body.scale.setScalar(1);
      body.visible = true;
      body.rotation.y = -0.32;
      if (n <= 3) body.rotation.z = 0.042 * sin(f * 1.76) * clamp(4 - f);
      if (n === 3)
        body.scale.setScalar(
          Math.max(0.001, 1 - clamp(f - 12) * clamp(15 - f)),
        );
      if (n === 4 || n === 9) {
        const u = clamp(f - (n === 4 ? 5 : 4));
        body.scale.setScalar(1 - u * 0.99);
        body.visible = u < 1;
        body.position.y =
          n === 4 ? 1.12 * clamp((2 - f) / 2) * Number(active) : 0;
        body.rotation.z = 0.039 * sin(f * 7) * clamp(f);
      }
      if (n === 5 || n === 6) {
        body.rotation.z =
          (n === 5 ? -0.13 : -0.36) * clamp(f - 1) * (1 - clamp(f - 6));
        body.position.y = 0.13 * clamp(f - 1) * clamp(10 - f);
        for (const item of body.children) {
          if (!item.material) continue;
          if (item.material.emissive.getHex() === tint)
            item.scale.y = Math.max(0.001, 1 - clamp((f - 7) / 4));
        }
      }
      if (n === 7) {
        body.rotation.z = -1.57;
        body.position.set(-0.5, 0.42 + 0.057 * f, -0.157);
        body.visible = f < 3;
      }
      if (n === 8) {
        body.visible = f < 10;
        body.position.y = 0.24 * clamp((f - 4) / 3) * clamp((10 - f) / 2);
      }
      for (const run of effects) run(f);
      return clamp(f - 2) * clamp((11 - f) / 3);
    };
  }
  // Focus events are anchored to the wrist or to the center of the stand.
  const aim = [0, -1.07, -1.38, 0, 0, -1.34, -0.98, -1.11, 0, -0.29][n];
  const height = [0, 1, 0.93, 0.6, 0.61, 0.97, 0.84, 0.84, 0.77, 0.55][n];
  const charge = (f) => clamp((f - 1) / 3) * clamp((10 - f) / 3);
  // The luminous core expands during channeling, recoils on release and
  // contracts into a small ring of sparks during the recovery pose.
  effect("Residual aura", (g, f) => {
    const k = sample(
      [
        0, 0.45, 0.71, 0.84, 1, 0.94, 0.86, 0.97, 0.82, 0.74, 0.6, 0.45, 0.62,
        0.42, 0.31, 0.12,
      ],
      f,
    );
    power(g, k);
    g.rotation.set(f * 0.37, f * 0.74, f * 0.23);
    const a = body.rotation.z;
    g.position.set(
      body.position.x - height * sin(a),
      body.position.y + height * cos(a),
      0,
    );
    if (n === 4) g.position.set(0, 0.68, 0.09);
    if (n === 7) g.position.x += 0.18;
  });
  if (n === 1 || n === 6 || n === 9) ring(tint, 0, 0, 0, 0.339, 0.018, 0);
  for (let j = 0; j < 12; j++) {
    const a = (j * PI) / 6,
      r = 0.27 + 0.12 * cos(7 * j);
    const x = r * sin(a),
      z = r * cos(a),
      y = 0.216 * sin(13 * j);
    if (n === 7 || n === 3)
      line(tint, [x, y, z], [1.35 * x, y + 0.154, 1.35 * z], 0.051, 0, 5);
    else if (n === 5)
      path(
        tint,
        [
          [x, y, z],
          [x * 0.76, y - 0.11, z + 0.06],
          [x, y - 0.197, z],
        ],
        0.012,
      );
    else gem(j % 4 ? tint : ivory, x, y, z, 0.031, 0.09, 0.03);
  }
  if (n === 1) {
    effect("Brass cradle", () => {});
    for (const s of [-1, 1]) {
      line(gold, [s * 0.22, 0.01, 0], [s * 0.082, 0.43, 0], 0.034, 0.026);
      line(0x97512a, [s * 0.082, 0.43, 0], [s * 0.083, 0.54, 0.054], 0.029);
    }
    ring(gold, 0, 0.016, 0, 0.234, 0.018);
  }
  if (n === 2) {
    effect("Palm burst", (g, f) => {
      power(g, clamp(f - 6) * clamp(9 - f));
      g.position.y = 0.46;
      g.rotation.y = f * 0.46;
    });
    for (let i = 0; i < 24; i++) {
      const a = (i * PI) / 12;
      line(
        i % 2 ? tint : gold,
        [0.6 * sin(a), 0, 0.6 * cos(a)],
        [0.84 * sin(a), 0.044 * cos(5 * a), 0.84 * cos(a)],
        0.044,
        0,
        5,
      );
    }
    ring(tint, 0, 0, 0, 0.71, 0.029);
  }
  if ([1, 2, 5, 6].includes(n)) {
    effect("Conduit", (g, f) => {
      const u =
        clamp(f - 3.5) * (n === 2 ? clamp(7 - f) : clamp((8 - f) / 1.35));
      power(g, u);
      g.position.set(
        -sin(aim) * (height - 0.5),
        0.5 + cos(aim) * (height - 0.5),
        0,
      );
      g.rotation.order = "ZYX";
      g.rotation.z = aim;
      if (n <= 2) {
        const a = body.rotation.z;
        g.position.set(
          body.position.x - height * sin(a),
          body.position.y + height * cos(a),
          0,
        );
        g.rotation.z = a;
        g.scale.multiplyScalar(n === 1 ? 0.47 : 0.39);
      }
      g.rotation.y = f * (n === 5 ? 2 : 0.91);
      g.scale.y *= 0.74 + 0.25 * sin(f * 2.44);
    });
    for (let j = -1; j <= 1; j++) {
      if (n === 5) {
        path(
          j === 0 ? ivory : tint,
          Array.from({ length: 13 }, (_, k) => [
            0.12 * sin(k * 17 + j * 3),
            k * 0.14,
            0.14 * cos(k * 27 + j * 2),
          ]),
          0.018,
        );
      } else if (n === 2) {
        line(tint, [0, 0, 0], [j * 0.397, 1.68, 0], 0.14, 0.026);
        egg(0xffb328, j * 0.397, 1.62, 0, 0.119, 0.222, 0.115);
      } else {
        line(
          j === 0 ? ivory : tint,
          [0.04 * j, 0, 0],
          [j * 0.11, 1.78, 0],
          0.051,
          0.106,
        );
        path(
          tint,
          Array.from({ length: 27 }, (_, i) => [
            0.18 * sin(i * 0.5 + j * 2),
            i * 0.064,
            0.18 * cos(i * 0.5 + j * 2),
          ]),
          0.014,
        );
      }
    }
    if (n !== 1) sweep(0.55, n === 2 ? 0.72 : 0.86, 6.3, 9);
  }
  if (n === 3) {
    effect("Ice bloom", (g, f) => power(g, clamp(f - 4) * clamp(8 - f)));
    for (let j = 0; j < 12; j++) {
      const a = (j * tau) / 12,
        k = 0.53 + 0.24 * cos(2 * j);
      line(
        j % 3 ? tint : ivory,
        [0, 0.28, 0],
        [k * sin(a), 1.01 + 0.44 * sin(j * 7), k * cos(a)],
        0.13,
        0,
        5,
      );
    }
    sweep(0.25, 1.06, 4, 10);
    scatter(0.57, 0.82, 4, 11);
  }
  if (n === 4) {
    for (const s of [-1, 1]) {
      effect("Open volume", (g, f) => {
        g.visible = f >= 1 && f < 11;
        g.position.y = 0.42;
        g.rotation.z = s * (0.18 + 0.19 * cos(f * 1.2));
      });
      box(0x452068, s * 0.35, 0, 0, 0.71, 0.087, 0.883);
      box(ivory, s * 0.323, 0.093, 0, 0.65, 0.102, 0.825);
      for (let j = 0; j < 7; j++)
        box(0x6d405f, s * 0.338, 0.145, 0.093 * (j - 3), 0.41, 0.006, 0.021);
    }
    effect("Abyss", (g, f) => {
      power(g, clamp(f - 2) * clamp(9 - f));
      g.position.y = 0.9;
      g.rotation.y = f;
    });
    egg(0x110824, 0, 0, 0, 0.184);
    ring(tint, 0, 0, 0, 0.215, 0.019, 1, 0.5);
    for (let i = 0; i < 8; i++) {
      const a = (i * PI) / 4;
      path(
        i % 2 ? 0x42134e : tint,
        Array.from({ length: 14 }, (_, j) => [
          0.076 * j * cos(a + j * 0.09),
          0.093 * sin(j * 0.85) + j * 0.028,
          0.076 * j * sin(a + j * 0.09),
        ]),
        i % 2 ? 0.044 : 0.015,
      );
    }
    sweep(0.11, 0.91, 5, 9);
  }
  if (n === 7) {
    effect("Verdant arc", (g, f) => {
      power(g, clamp(f - 2) * clamp(10 - f));
      g.position.y = 0.41;
      g.rotation.y = f * 1.24;
    });
    add(
      new T.TorusGeometry(0.85, 0.051, 5, 27, PI * 1.31).rotateX(PI / 2),
      tint,
      0,
      0,
      0,
    );
    for (let j = 0; j < 12; j++)
      line(
        j % 2 ? tint : 0x63a133,
        [0.78 * sin(j), 0, 0.78 * cos(j)],
        [1.12 * sin(j + 0.31), 0.17 * cos(j * 2), 1.12 * cos(j + 0.31)],
        0.061,
        0,
        5,
      );
  }
  if (n === 8) {
    for (let j = 0; j < 5; j++) {
      effect("Wisp", (g, f) => {
        const u = clamp((f - 3) / 4),
          a = j * 1.26 + u * 1.1,
          r = u * 0.87;
        power(g, clamp(f - 3) * clamp(8 - f));
        g.position.set(r * sin(a), 0.81 + u * 0.57, r * cos(a));
        g.rotation.y = a;
      });
      egg(tint, 0, 0, 0, 0.108, 0.107, 0.092);
      for (const s of [-1, 1])
        egg(0x231d37, s * 0.038, 0.007, 0.082, 0.029, 0.035, 0.021);
      line(tint, [0, 0, 0], [0, -0.22, -0.46], 0.067, 0);
    }
    sweep(0.12, 0.84, 5, 10);
  }
  if (n === 9) {
    effect("Time vortex", (g, f) => {
      power(g, charge(f));
      g.rotation.y = f * 0.77;
    });
    for (let j = 0; j < 12; j++) {
      const a = (j * PI) / 6;
      line(
        gold,
        [0.57 * cos(a), 0.09, 0.57 * sin(a)],
        [0.68 * cos(a), 0.09, 0.68 * sin(a)],
        0.022,
      );
    }
    path(
      tint,
      Array.from({ length: 41 }, (_, i) => [
        0.51 * sin(i * 0.51),
        i * 0.034,
        0.51 * cos(i * 0.51),
      ]),
      0.018,
    );
    sweep(0.08, 0.83, 4, 10);
  }
  return (f, t) => {
    const p = charge(f);
    const settle = sample(
      [
        0, 0.14, 0.22, 0.116, 0.045, -0.033, -0.15, -0.224, -0.06, 0.15, 0.29,
        0.39, 0.28, 0.17, 0.098, 0.023,
      ],
      f,
    );
    const a =
      n === 1
        ? sample(
            [
              0, -0.36, -0.64, -0.8, -0.99, -1.04, -1.06, -1.11, -1.17, -1.09,
              -1.02, -0.48, -0.32, -0.16, -0.08, -0.02,
            ],
            f,
          )
        : n === 2
          ? -1.32 + settle * 0.45
          : settle +
            aim *
              ([2, 5].includes(n)
                ? 1
                : n === 7
                  ? clamp(f - 2) * clamp(9 - f)
                  : p);
    body.visible = n !== 4 || f < 1 || f >= 11;
    body.rotation.z = a;
    body.rotation.x =
      n === 4
        ? -0.95 + settle * 0.68
        : n === 2
          ? -0.64 * sin(f * 0.61)
          : 0.11 * sin(f * 0.71);
    body.rotation.y =
      n === 4 ? 0.15 + 0.36 * sin(f * 0.4) : 0.18 * sin(f * 0.55);

    body.position.set(0.5 * sin(a), 0.5 - 0.5 * cos(a), 0);
    body.position.y += 0.081 * sin(f * 0.74);
    if (n <= 2) {
      body.rotation.order = "ZXY";
      body.position.y = 0.5 - 0.5 * cos(a);
      body.rotation.x = n === 1 ? 0 : 0.04 * sin(f * 0.7);
      body.rotation.y = n === 1 ? 0.05 : -0.27 + 0.45 * sin(f * 0.75);
      body.scale.setScalar(n === 1 ? 1.17 : 1.11);
      body.position.x *= body.scale.x;
    }
    if (n === 4) body.position.y += 0.28;
    if (n === 7) body.rotation.y = tau * clamp((f - 3) / 5);
    for (const run of effects) run(f);
    return p;
  };
}
