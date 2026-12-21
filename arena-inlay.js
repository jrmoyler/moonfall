// Line art for the arena floors, drawn once per arena change in metre units.
// Red is inlaid metal, green is light, heat or growth, blue is polished stone
// or a swept path. The bake shader thresholds the edges, so lines stay crisp.
const tau = Math.PI * 2,
  { sin, cos } = Math;
export function artwork(size, match) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const c = canvas.getContext("2d"),
    realm = match.arena;
  c.fillStyle = "#000";
  c.fillRect(0, 0, size, size);
  c.translate(size / 2, size / 2);
  c.scale(size / 64, size / 64);
  c.globalCompositeOperation = "lighter";
  c.lineCap = c.lineJoin = "round";
  let state = 41 + realm * 97;
  const random = () => (state = (state * 16807) % 2147483647) / 2147483647;
  const R = "#f00",
    G = "#0f0",
    B = "#00f";
  const stroke = (w, col = R) => {
    c.lineWidth = w;
    c.strokeStyle = col;
    c.stroke();
  };
  const circle = (x, y, r, w, col = R) => {
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    if (w) return stroke(w, col);
    c.fillStyle = col;
    c.fill();
  };
  const line = (w, col, ...pts) => {
    c.beginPath();
    pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    stroke(w, col);
  };
  const around = (n, fn, phase = 0) => {
    for (let i = 0; i < n; i++) {
      c.save();
      c.rotate(phase + (tau * i) / n);
      fn(i);
      c.restore();
    }
  };
  // A faceted star: one half of each ray solid, the other outlined.
  const star = (n, outer, inner, phase = 0) =>
    around(
      n,
      () => {
        const x = inner * sin(Math.PI / n),
          y = -inner * cos(Math.PI / n);
        c.beginPath();
        c.moveTo(0, -outer);
        c.lineTo(x, y);
        c.lineTo(0, 0);
        c.closePath();
        c.fillStyle = R;
        c.fill();
        if (outer > 1) {
          // The far half of a large ray is pale stone, so it reads as cut.
          c.beginPath();
          c.moveTo(0, -outer);
          c.lineTo(-x, y);
          c.lineTo(0, 0);
          c.closePath();
          c.fillStyle = B;
          c.fill();
        }
        line(Math.min(0.05, outer * 0.06), R, [0, 0], [-x, y], [0, -outer]);
      },
      phase,
    );
  if (realm === 0) {
    star(8, 2.5, 0.95, Math.PI / 8);
    star(4, 4.35, 0.8);
    for (const [r, w] of [
      [4.55, 0.09],
      [4.82, 0.04],
      [12.7, 0.05],
      [12.92, 0.12],
      [16.35, 0.12],
      [16.57, 0.05],
      [28.72, 0.05],
      [28.95, 0.13],
    ])
      circle(0, 0, r, w);
    around(72, (i) => {
      line(0.04, R, [0, -4.84], [0, i % 6 ? -5.0 : -5.32]);
      line(0.05, R, [0, -13.0], [0, i % 6 ? -13.16 : -13.4]);
    });
    // Orbits woven through the marble dial, a bead at each end.
    around(3, () => {
      c.beginPath();
      c.ellipse(0, 0, 12.4, 6.3, 0, 0, tau);
      stroke(0.05);
      circle(12.4, 0, 0.16);
      circle(-12.4, 0, 0.16);
    });
    // Sixteen stations: eight phases of the moon with stars between them.
    around(16, (i) => {
      c.translate(0, -14.64);
      if (i % 2) {
        star(4, 0.72, 0.17);
        return circle(0, 0, 0.09, 0, G);
      }
      circle(0, 0, 1.18, 0.09);
      circle(0, 0, 1.34, 0.035);
      const k = i / 2;
      if (!k) return;
      // Lit limb first, then the terminator as a half ellipse.
      const lit = k <= 4 ? k / 4 : (8 - k) / 4;
      c.save();
      if (k > 4) c.scale(-1, 1);
      c.beginPath();
      c.arc(0, 0, 1, -Math.PI / 2, Math.PI / 2);
      c.ellipse(
        0,
        0,
        Math.abs(1 - 2 * lit) + 0.001,
        1,
        0,
        Math.PI / 2,
        -Math.PI / 2,
        lit < 0.5,
      );
      c.fillStyle = B;
      c.fill();
      c.restore();
    });
    // Constellations in the slate court: a fixed figure in every octant.
    const figures = [
      [[-2.6, 0.9], [-1.4, -0.2], [0, 0.2], [1.2, -0.9], [2.7, -0.4]],
      [[-1.6, -1.6], [-0.5, -0.4], [0.5, 0.5], [1.7, 1.5], [0.7, -1.5]],
      [[-2.4, -0.6], [-0.9, -1.1], [0.3, -0.2], [0.1, 1.2], [1.9, 0.6]],
      [[-2, 1.2], [-0.8, 0.1], [-1.1, -1.3], [0.9, -0.8], [2.2, 0.9]],
    ];
    around(
      8,
      (i) => {
        c.translate(0, -22.6 - 1.3 * (i % 2));
        const pts = figures[i % 4].map(([x, y]) => [x * 1.35, y * 1.35]);
        line(0.045, R, ...pts);
        pts.forEach(([x, y], j) => {
          c.save();
          c.translate(x, y);
          star(4, j % 2 ? 0.32 : 0.5, 0.1);
          circle(0, 0, j % 2 ? 0.07 : 0.11, 0, G);
          c.restore();
        });
      },
      Math.PI / 8,
    );
    around(4, () => {
      line(0.05, R, [0, -16.6], [0, -28.6]);
      line(0.05, R, [-0.35, -16.6], [0, -18.4], [0.35, -16.6]);
      line(0.05, R, [-0.35, -28.6], [0, -26.8], [0.35, -28.6]);
    });
  } else if (realm === 1) {
    // Hexagonal garden walk through the six pools, with six radial paths.
    const hex = (r) =>
      Array.from({ length: 7 }, (_, i) => [
        r * sin((i * Math.PI) / 3),
        r * cos((i * Math.PI) / 3),
      ]);
    // Soft swept edges come from a small sheet, blurred once and enlarged.
    const soft = document.createElement("canvas");
    soft.width = soft.height = 512;
    const q = soft.getContext("2d");
    q.filter = "blur(2.5px)";
    q.translate(256, 256);
    q.scale(8, 8);
    q.lineJoin = q.lineCap = "round";
    q.strokeStyle = q.fillStyle = B;
    const walk = (w, pts) => {
      q.lineWidth = w;
      q.beginPath();
      for (const [x, y] of pts) q.lineTo(x, y);
      q.stroke();
    };
    const spot = (x, y, r) => {
      q.beginPath();
      q.arc(x, y, r, 0, tau);
      q.fill();
    };
    spot(0, 0, 5.6);
    walk(3.0, hex(14));
    walk(2.6, hex(26.5));
    for (let i = 0; i < 6; i++)
      walk(2.7, [[0, 0], [27 * sin((i * tau) / 6), 27 * cos((i * tau) / 6)]]);
    for (const s of match.seals) spot(s.x, s.z, 2.3);
    c.drawImage(soft, -32, -32, 64, 64);
    // Great snowflake at the heart of the garden.
    around(6, () => {
      line(0.13, R, [0, 0], [0, -4.6]);
      for (const [y, l] of [
        [1.3, 0.7],
        [2.3, 1.05],
        [3.3, 0.75],
      ])
        for (const s of [-1, 1])
          line(0.08, R, [0, -y], [s * l * 0.86, -y - l * 0.5]);
      circle(0, -4.6, 0.16);
    });
    circle(0, 0, 0.95, 0.07);
    circle(0, 0, 5.25, 0.12);
    circle(0, 0, 5.5, 0.05);
    for (const r of [12.4, 15.7, 25.1]) line(0.06, R, ...hex(r));
    // Knot beds: interlaced thorn drawn as flat growth, clear of the walks.
    around(
      6,
      () => {
        for (const [y, s] of [
          [9.4, 0.62],
          [19.6, 1.35],
        ])
          for (let k = 0; k < 3; k++) {
            const turn = (k * Math.PI) / 3;
            c.beginPath();
            for (let j = 0; j <= 90; j++) {
              const a = (tau * j) / 90,
                q = s * (1 + 0.05 * sin(a * 9 + k)),
                x = 2.5 * q * cos(a),
                z = 0.95 * q * sin(a);
              c.lineTo(
                x * cos(turn) - z * sin(turn),
                x * sin(turn) + z * cos(turn) - y,
              );
            }
            stroke(0.15, G);
            for (let j = 0; j < 30; j++) {
              const a = random() * tau,
                x = 2.5 * s * cos(a),
                z = 0.95 * s * sin(a),
                X = x * cos(turn) - z * sin(turn),
                Z = x * sin(turn) + z * cos(turn) - y,
                w = random() * tau,
                l = 0.2 + 0.35 * random();
              c.beginPath();
              c.moveTo(X, Z);
              c.quadraticCurveTo(
                X + l * sin(w),
                Z + l * cos(w),
                X + l * 1.5 * sin(w + 0.7),
                Z + l * 1.5 * cos(w + 0.7),
              );
              stroke(0.055, G);
            }
          }
      },
      Math.PI / 6,
    );
  } else {
    // Obsidian sun: eight curved rays cut into the pavement, still hot.
    around(8, (i) => {
      c.beginPath();
      c.moveTo(0, -1.25);
      c.bezierCurveTo(0.95, -2.2, 0.55, -3.1, 0.15, -4.05);
      c.bezierCurveTo(0.05, -3.0, -0.35, -2.3, 0, -1.25);
      stroke(0.08, i % 2 ? R : G);
    });
    circle(0, 0, 1.02, 0.12, G);
    circle(0, 0, 4.42, 0.13);
    circle(0, 0, 4.74, 0.05);
    around(48, (i) => line(0.05, R, [0, -4.78], [0, i % 4 ? -4.94 : -5.28]));
    // The broken channel ring, a landmark between the two pillar rings.
    around(12, (i) => {
      const a = 0.055 + random() * 0.05 - Math.PI / 2,
        b = tau / 12 - 0.06 - random() * 0.05 - Math.PI / 2;
      const arc = (r, w, col) => {
        c.beginPath();
        c.arc(0, 0, r, a, b);
        stroke(w, col);
      };
      arc(14.6, 0.17, i % 3 ? G : R);
      arc(13.75, 0.07);
      arc(15.45, 0.07);
      // Forge marks at the joints.
      line(0.09, R, [0, -13.9], [0.28, -14.6], [0, -15.3], [-0.28, -14.6], [0, -13.9]);
    });
    around(
      8,
      (i) => {
        c.translate(0, -23.4);
        c.rotate((i % 4) * 0.4);
        c.beginPath();
        c.arc(0, 0, 1.25, 0.4, tau - 0.4);
        stroke(0.1);
        line(0.1, R, [0, 1.9], [0, -1.9]);
        line(0.09, R, [-0.8, -0.6], [0, -1.35], [0.8, -0.6]);
      },
      Math.PI / 8,
    );
    circle(0, 0, 28.3, 0.08);
  }
  // Seal daises and pillar collars share the arena's metal.
  for (const s of match.seals) {
    c.save();
    c.translate(s.x, s.z);
    circle(0, 0, 2.0, 0.09);
    circle(0, 0, 1.72, 0.04);
    around(24, (i) => line(0.04, R, [0, -1.74], [0, i % 6 ? -1.6 : -1.4]));
    around(2, () =>
      line(
        0.045,
        R,
        ...[0, 1, 2, 3].map((k) => [
          1.4 * sin((k * tau) / 3),
          1.4 * cos((k * tau) / 3),
        ]),
      ),
      Math.PI,
    );
    c.restore();
  }
  for (const w of match.walls) {
    c.save();
    c.translate(w.x, w.z);
    circle(0, 0, 1.36, 0.07);
    circle(0, 0, 1.6, 0.035);
    around(24, (i) => line(0.045, R, [0, -1.4], [0, i % 3 ? -1.48 : -1.62]));
    c.restore();
  }
  return canvas;
}
