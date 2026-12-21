// Emblems: cast metal holding living light. Every drawing lives in a
// 100-unit square, lit by the moon from the top left. Detail has three
// levels: under 26 px, under 56 px, and full engraving above.
import { trace, xf, both, poly, band, ring, starPath, moonPath, rgb, css, mix, ramp, clamp } from "./art-kit.js";

export const INK = "#070c18";
const // highlight, light, body, shade, deep
  brass = ["#fff6d8", "#f5d38c", "#cf994d", "#8c5a2c", "#3f2415"],
  silver = ["#ffffff", "#dbe6f0", "#9db0c4", "#5c6e86", "#27324a"],
  steel = ["#d2deee", "#8b9fba", "#566a89", "#2f3d57", "#131b2c"],
  bronze = ["#ffe6cf", "#e5a878", "#b06d42", "#6e3d25", "#331b14"];
export const metals = { brass, silver, steel, bronze };
export const lightOf = (tint) => {
  const t = rgb(tint);
  return [mix(t, "#ffffff", 0.88), mix(t, "#ffffff", 0.42), css(t), mix(t, "#10142c", 0.42), mix(t, "#0a0e22", 0.72)];
};

const hatch = Array.from({ length: 46 }, (_, i) => `M${i * 4.4 - 100} 50L${i * 4.4} -50`).join("");

// A drawing brush bound to one context, tint and level of detail.
export function kit(c, size, tint) {
  const light = lightOf(tint),
    L = size < 26 ? 0 : size < 56 ? 1 : 2,
    ink = clamp(82 / size, 1.5, 4.4),
    fill = (m) =>
      ramp(c.createLinearGradient(-34, -42, 34, 42), [
        [0, m[0]],
        [0.26, m[1]],
        [0.52, m[2]],
        [0.6, m[1]],
        [0.72, m[2]],
        [1, m[L ? 3 : 2]],
      ]),
    glow = (m) =>
      ramp(c.createLinearGradient(-26, -40, 26, 42), [
        [0, m[0]],
        [0.38, m[1]],
        [0.75, m[2]],
        [1, m[L ? 3 : 2]],
      ]);
  c.lineJoin = c.lineCap = "round";
  const k = {
    c, L, ink, light, brass, silver, steel, bronze,
    // One solid piece: dark seat, graded body, moonlit bevel.
    piece(p, m = brass, bevel = 1) {
      trace(c, p);
      c.lineWidth = ink * 2;
      c.strokeStyle = INK;
      c.stroke();
      c.fillStyle = m === light ? glow(m) : fill(m);
      c.fill();
      if (!L || !bevel) return;
      const d = (L > 1 ? 1.1 : 1.7) * bevel;
      c.save();
      c.clip();
      c.lineWidth = d * 1.7;
      c.translate(-d, -d);
      trace(c, p);
      c.strokeStyle = m[4];
      c.globalAlpha = 0.62;
      c.stroke();
      c.translate(d * 2, d * 2);
      trace(c, p);
      c.strokeStyle = m[0];
      c.globalAlpha = 0.9;
      c.stroke();
      if (size >= 80 && m !== light) {
        // Burin hatching that deepens away from the moon.
        c.translate(-d, -d);
        trace(c, hatch);
        c.lineWidth = 0.55;
        c.globalAlpha = 0.6;
        c.strokeStyle = ramp(c.createLinearGradient(-14, -20, 34, 40), [
          [0, css(m[3], 0)],
          [1, css(m[4])],
        ]);
        c.stroke();
      }
      c.restore();
    },
    // A plain tone laid over a piece: facets, sockets, liquid.
    tone(p, col, a = 1) {
      trace(c, p);
      c.globalAlpha = a;
      c.fillStyle = col;
      c.fill();
      c.globalAlpha = 1;
    },
    // Engraved line: shadow in the groove, moonlight on its far lip.
    cut(p, w = 1.5, m = brass) {
      if (!L) return;
      c.lineWidth = L > 1 ? w : w * 1.5;
      if (L > 1) {
        c.save();
        c.translate(0.8, 0.8);
        trace(c, p);
        c.strokeStyle = m[0];
        c.globalAlpha = 0.55;
        c.stroke();
        c.restore();
      }
      trace(c, p);
      c.strokeStyle = m[4];
      c.globalAlpha = 0.85;
      c.stroke();
      c.globalAlpha = 1;
    },
    // Bent rod of metal or light.
    tube(p, w, m = brass) {
      trace(c, p);
      c.lineWidth = w + ink * 2;
      c.strokeStyle = INK;
      c.stroke();
      c.lineWidth = w;
      c.strokeStyle = m === light ? glow(m) : fill(m);
      c.stroke();
      if (!L) return;
      c.save();
      c.translate(-w * 0.17, -w * 0.17);
      trace(c, p);
      c.lineWidth = w * 0.24;
      c.strokeStyle = m[0];
      c.globalAlpha = 0.8;
      c.stroke();
      c.restore();
    },
    glint(x, y, r) {
      if (L) k.tone(starPath(4, r, r * 0.17, x, y), "#ffffff", 0.95);
    },
    halo(a = 0.4, x = 0, y = 0, r = 50) {
      if (!L) return;
      c.fillStyle = ramp(c.createRadialGradient(x, y, 0, x, y, r), [
        [0, css(tint, a)],
        [0.55, css(tint, a * 0.42)],
        [1, css(tint, 0)],
      ]);
      c.fillRect(x - r, y - r, r * 2, r * 2);
    },
  };
  return k;
}

export const gem = (x, y, rx, ry) => `M${x} ${y - ry}L${x + rx} ${y}L${x} ${y + ry}L${x - rx} ${y}Z`;
export const leaf = "M-10 0Q0 -9 13 0Q0 9 -10 0Z";
export const shield = "M0 -47C12 -39 26 -36 41 -37C43 0 31 32 0 48C-31 32 -43 0 -41 -37C-26 -36 -12 -39 0 -47Z";
export const feather = "M-36 27C-37 -8 -8 -38 47 -45C42 -33 34 -27 27 -23C33 -23 38 -24 43 -25C36 -12 26 -6 18 -4C24 -3 28 -4 33 -5C25 9 13 14 4 16C8 18 12 18 16 17C3 30 -20 34 -36 27Z";
export const crownPath = "M-40 25L-47 -19L-23 1L0 -38L23 1L47 -19L40 25Z";
export const bandPath = "M-41 24Q0 32 41 24L39 40Q0 48 -39 40Z";
const arm = poly([[8, 5.2], [20, 5.2], [29, 15.5], [37, 14], [31, 5.2], [38, 5], [48, 0], [38, -5], [31, -5.2], [37, -14], [29, -15.5], [20, -5.2], [8, -5.2]]),
  blade = "M0 -47L7.5 -35L6.5 16L-6.5 16L-7.5 -35Z",
  edge = "M0 -47L7.5 -35L6.5 16L0 16Z",
  hilt = "M-23 13Q0 21 23 13L25 21Q0 30 -25 21ZM-4 24L4 24L4 38L-4 38ZO0 42 6",
  heart = "M4 42C-10 29 -31 15 -31 -7C-31 -22 -21 -30 -10 -30C-3 -30 2 -26 4 -19C6 -26 11 -30 18 -30C29 -30 39 -22 39 -7C39 15 18 29 4 42Z",
  wreath = [104, 131, 158, 185, 212, 239]
    .map((a) => {
      const q = (a * Math.PI) / 180;
      return xf(leaf, a + 62, 1.12, 36 * Math.cos(q), 36 * Math.sin(q) + 1);
    })
    .join(""),
  echo = (x, s) => xf("M26 0L-14 -34L-4 0L-14 34Z", 0, s, x, 0),
  spar = "M0 -50L13 -31L10 26L-10 26L-13 -31Z",
  face = "M0 -50L13 -31L10 26L2 26L3 -29Z";

// A gust: thin tail, full shoulder, spiral that closes to a point.
// Runs from x0 to a curl of radius r centred on (cx, cy); s = 1 curls down.
function gust(x0, cx, cy, r, s, w) {
  const mid = [],
    y0 = cy - s * r;
  for (let i = 0; i < 9; i++) mid.push([x0 + ((cx - x0) * i) / 9, y0 + s * Math.sin(i * 0.7) * 0.9, 0, 0.12 + 0.88 * Math.min(1, i / 6)]);
  for (let i = 0; i <= 26; i++) {
    const t = i / 26,
      a = -90 + t * 395,
      q = r * (1 - t * 0.66);
    mid.push([cx + q * Math.cos((a * Math.PI) / 180), cy + s * q * Math.sin((a * Math.PI) / 180), a, 1 - t * 0.72]);
  }
  const side = (m) =>
    mid.map(([x, y, a, k], i) => {
      const n = i < 9 ? -Math.PI / 2 : (a * Math.PI) / 180;
      return [x + m * k * w * Math.cos(n), y + m * k * w * Math.sin(n) * s];
    });
  return poly([...side(1), ...side(-1).reverse()]);
}

export const drawings = {
  // Six-armed rime crystal set in a brass hexagon.
  frost(k) {
    k.halo();
    k.piece(ring(arm, 6), k.light);
    if (k.L > 1) k.tone(ring("M14 0L45 0L36 4L14 4Z", 6), k.light[3], 0.45);
    k.piece(ring("M15 0L7.5 13L-7.5 13Z", 6, 0), k.brass);
    k.piece(starPath(6, k.L ? 9 : 10, 8), k.light, 0.6);
    k.glint(-2, -2, 6);
  },
  // Flame in a crescent cradle.
  ember(k) {
    k.halo(0.45, 0, -4);
    k.piece("M3 -48C9 -30 31 -20 31 7C31 27 17 37 0 37C-17 37 -31 27 -31 7C-31 -6 -24 -14 -19 -24C-16 -14 -13 -9 -7 -7C-11 -24 -7 -38 3 -48Z", k.light);
    if (k.L > 1) k.cut("M20 -12C27 -2 26 12 20 22M-24 6C-25 14 -22 22 -16 28", 1.6, k.light);
    k.tone("M1 -12C6 0 17 6 16 19C15 30 8 34 0 34C-9 34 -16 28 -16 19C-16 10 -9 8 -7 0C-2 5 1 -1 1 -12Z", k.light[0], 0.92);
    if (k.L) k.tone("M1 10C4 17 9 19 8 25C7 31 4 33 0 33C-5 33 -8 30 -8 25C-8 20 -2 18 1 10Z", k.light[2], 0.75);
    k.piece("M-45 8C-42 38 -19 49 0 49C19 49 42 38 45 8C35 27 18 35 0 35C-18 35 -35 27 -45 8Z");
    k.cut("M-36 24C-26 38 -12 42 0 42C12 42 26 38 36 24", 1.3);
  },
  // Bolt breaking a brass ring.
  storm(k) {
    k.halo();
    k.piece(band(27, 38, -38, 84) + band(27, 38, 142, 264));
    k.cut(band(32, 32.5, -30, 76) + band(32, 32.5, 150, 256), 1.2);
    k.piece("M17 -49L-26 6L-5 6L-17 49L28 -10L6 -10Z", k.light);
    if (k.L) k.tone("M17 -49L-26 6L-17 6L10 -28Z", "#ffffff", 0.6);
    if (k.L > 1) k.tone("M6 -10L28 -10L-17 49L10 -4Z", k.light[3], 0.4);
  },
  // Flared cross rising from two brass leaves.
  heal(k) {
    k.halo(0.38, 0, -8);
    k.piece(both("M0 48C-20 49 -42 38 -46 9C-24 13 -4 26 0 48Z"));
    k.cut(both("M-40 15Q-20 26 -4 44"), 1.3);
    k.piece("M-14 -47L14 -47Q9 -32 10 -20Q22 -19 37 -24L37 4Q22 -1 10 0Q9 12 14 27L-14 27Q-9 12 -10 0Q-22 -1 -37 4L-37 -24Q-22 -19 -10 -20Q-9 -32 -14 -47Z", k.light);
    if (k.L) k.tone("M0 -40L7 -10L0 20L-7 -10ZM-30 -10L0 -17L30 -10L0 -3Z", "#ffffff", 0.6);
    if (k.L > 1) k.piece("O0 -10 4.5", k.brass, 0.5);
  },
  // Upright blade between two flares.
  power(k) {
    k.halo(0.42, 0, -10);
    k.piece(both("M11 13C31 11 45 -4 42 -24C38 -16 34 -14 32 -17C38 -28 34 -39 24 -47C27 -36 20 -29 18 -18C16 -12 11 -8 11 2Z"), k.light);
    k.piece(blade, k.silver);
    if (k.L) k.tone(edge, k.silver[3], 0.55);
    if (k.L > 1) k.tone(gem(0, -22, 2, 6) + gem(0, -7, 2, 6) + gem(0, 7, 2, 6), k.light[2]);
    k.piece(hilt);
    k.cut("M-4 29L4 27M-4 34L4 32", 1.1);
  },
  ward(k) {
    k.halo(0.36);
    k.piece(shield);
    k.piece(xf(shield, 0, k.L ? 0.74 : 0.7), k.light);
    if (k.L) k.tone("M0 -34C9 -29 19 -27 30 -27C31 0 23 24 0 35Z", k.light[3], 0.55);
    k.piece("M0 -20L5 -4L19 0L5 4L0 24L-5 4L-19 0L-5 -4Z", k.brass, 0.7);
    if (k.L > 1) k.tone("O-35 -31 2O35 -31 2O0 42.5 2O-34 0 1.6O34 0 1.6O0 -41 2", k.brass[4], 0.9);
  },
  // Wing of light on a brass bow.
  swift(k) {
    k.halo(0.36);
    k.piece(feather, k.light);
    k.cut("M27 -23C12 -20 -4 -14 -16 0M18 -4C5 -2 -8 4 -18 14M4 16C-6 17 -14 20 -20 24", 1.8, k.light);
    if (k.L > 1) k.cut("M36 -37C18 -31 0 -24 -14 -10M34 -19C22 -14 10 -9 2 -4M22 0C12 5 4 8 -4 10", 0.8, k.light);
    k.piece("M-45 32C-48 -6 -24 -42 20 -48C-8 -34 -26 -12 -27 28Q-36 38 -45 32Z");
    k.cut("M-37 22C-37 -4 -24 -26 0 -38", 1.3);
    if (k.L) k.piece("O-35 27 6", k.light, 0.6);
  },
  // One cast becomes three.
  split(k) {
    const side = "M-4 40C-9 14 -20 -6 -33 -18L-27 -25L-48 -31L-45 -9L-39 -14C-27 0 -16 18 -11 42Z";
    k.halo(0.36, 0, -4);
    k.piece(both(side), k.light);
    k.piece("M0 -49L14 -25L5 -28L6 34L-6 34L-5 -28L-14 -25Z", k.L ? k.silver : k.light);
    if (k.L) k.tone("M0 -49L14 -25L5 -28L6 34L0 34Z", k.silver[3], 0.55);
    k.piece("M0 22L17 36L0 50L-17 36Z");
    k.piece(gem(0, 36, 8, 7), k.light, 0.5);
  },
  // Heart held by a crescent, bleeding inward.
  siphon(k) {
    k.halo(0.38);
    k.piece(moonPath(47, 15, 42, -14));
    k.piece(heart, k.light);
    if (k.L) {
      k.tone("M4 -19C6 -26 11 -30 18 -30C29 -30 39 -22 39 -7C39 15 18 29 4 42C14 24 16 0 4 -19Z", k.light[3], 0.45);
      k.tone("M4 -8C8 2 13 7 13 14C13 20 9 24 4 24C-1 24 -5 20 -5 14C-5 7 0 2 4 -8Z", k.light[4], 0.85);
    }
    if (k.L > 1) k.tone("M-21 -16Q-18 -23 -11 -24Q-19 -18 -20 -8Z", "#ffffff", 0.9);
  },
  haste(k) {
    k.halo(0.36);
    if (k.L) k.piece("M-31 -38L-25 -38L-25 38L-31 38ZM25 -38L31 -38L31 38L25 38Z");
    k.piece("M-21 -38L21 -38C21 -15 5 -9 5 0C5 9 21 15 21 38L-21 38C-21 15 -5 9 -5 0C-5 -9 -21 -15 -21 -38Z", k.L ? k.steel : k.light);
    if (k.L) {
      k.tone("M-16 -23C-3 -19 6 -26 16 -23C13 -13 3 -8 2 0L2 22Q14 27 18 36L-18 36Q-14 27 -2 22L-2 0C-3 -8 -13 -13 -16 -23Z", k.light[2]);
      k.tone("M-14 -21Q-4 -18 2 -21L0 -6Q-9 -11 -14 -21ZM-14 35Q-8 25 0 23L-1 35Z", k.light[0], 0.85);
      k.tone("M-17 -34L-13 -34Q-13 -20 -8 -13Q-16 -20 -17 -34Z", "#ffffff", 0.6);
    }
    k.piece("M-34 -48L34 -48L34 -36L-34 -36ZM-34 36L34 36L34 48L-34 48Z");
    k.cut("M-28 -42L28 -42M-28 42L28 42", 1.3);
  },
  // Brass jaws closing on a star.
  star(k) {
    k.halo(0.42, 4, -4);
    k.piece(band(36, 48, 8, 262) + [28, 68, 108, 148, 188, 228].map((a) => xf("M37 0L22 5L37 11Z", a)).join(""));
    k.cut(band(42, 42.5, 14, 256), 1.3);
    k.piece(starPath(5, 32, 13.5, 7, -9), k.light);
    if (k.L) k.tone(ring("M0 0L31 0L10.9 7.9Z", 5, -90, 7, -9), k.light[3], 0.4);
    k.glint(2, -14, 7);
  },
  // Weeping moon under a brass arc.
  bloodmoon(k) {
    k.halo(0.45, 0, -4);
    k.piece(band(38, 47, 205, 335, 0, 2) + "M0 -50L5 -41L0 -31L-5 -41ZM-43 -20L-34 -17L-41 -8ZM43 -20L34 -17L41 -8Z");
    k.piece("M-31 0A0 0 31 180 360C31 8 27 14 22 18C20 22 21 30 20 36Q17 43 14 36C13 30 13 27 10 27C7 28 7 34 6 44Q2 52 -2 44C-3 36 -3 30 -7 29C-11 28 -11 32 -12 38Q-15 44 -18 38C-19 30 -19 24 -22 21C-28 15 -31 8 -31 0Z", k.light);
    if (k.L) {
      k.tone("M-22 -13C-18 -24 -4 -28 4 -22C10 -17 2 -13 -3 -9C-7 -5 -1 0 -8 4C-16 7 -25 -4 -22 -13ZM11 -4C17 -9 25 -5 24 3C22 11 13 13 8 8C5 4 7 -1 11 -4Z", k.light[3], 0.6);
      k.tone(moonPath(31, 12, 32, -135), k.light[4], 0.45);
    }
    if (k.L > 1) k.tone("E-14 -13 4 2.6E15 2 3.4 2.4E2 15 3 2E-16 10 2 1.6E14 -18 2.4 1.7", k.light[3], 0.75);
  },
  // A bell struck through.
  // Pearl aegis: a scallop-shell shield cradling its pearl.
  aegis(k) {
    k.halo(0.36);
    k.piece("M-20 28L20 28L27 40Q14 49 0 50Q-14 49 -27 40Z");
    k.piece("M0 44C-12 40 -25 30 -36 14C-43 8 -48 -2 -45 -10Q-45 -21 -36 -24Q-34 -35 -23 -36Q-18 -46 -8 -43Q0 -50 8 -43Q18 -46 23 -36Q34 -35 36 -24Q45 -21 45 -10C48 -2 43 8 36 14C25 30 12 40 0 44Z", k.light);
    if (k.L) {
      k.tone("M8 -43Q18 -46 23 -36L4 40L0 44ZM36 -24Q45 -21 45 -10L8 38L5 40Z", k.light[3], 0.5);
      k.tone("M-8 -43Q-18 -46 -23 -36L-4 40L0 44ZM-36 -24Q-45 -21 -45 -10L-8 38L-5 40Z", k.light[0], 0.4);
    }
    k.cut(both("M-3 40L-8 -42M-6 38L-23 -35M-9 35L-36 -23M-13 32L-44 -8"), 1.8, k.light);
    // At icon size only three deep flutes survive, so the fan still reads.
    if (!k.L) k.tone(both("M-4 20L-14 -46L-20 -44ZM-7 22L-38 -28L-43 -20Z"), INK, 0.85);
    k.piece("O0 14 17", k.brass, 0.6);
    k.piece("O0 14 13", ["#ffffff", "#f4f6ff", "#cfd8ee", "#93a0c4", "#4a5578"], 0.8);
    if (k.L) k.tone("E-5 8 4.500 3.200", "#ffffff", 0.95);
    if (k.L > 1) k.cut("M-14 41Q0 46 14 41", 1.4);
  },
  // Silver stride: a winged boot stepping off a sliver of moon.
  stride(k) {
    k.halo(0.34);
    k.piece("M-6 0C-20 6 -36 2 -46 -8C-39 -8 -34 -9 -30 -11C-41 -15 -48 -24 -50 -34C-42 -31 -35 -30 -29 -31C-36 -37 -39 -43 -39 -50C-24 -37 -6 -36 6 -17Z", k.light);
    k.cut("M-38 -7C-28 -3 -18 -4 -10 -8M-42 -27C-32 -18 -20 -15 -8 -15M-32 -42C-24 -32 -12 -27 -2 -22", 1.6, k.light);
    k.piece("M-4 -40L22 -44C17 -26 17 -10 22 0C28 9 39 10 46 5Q53 3 49 11C45 24 34 29 20 28L2 24L-10 26C-15 14 -2 2 -1 -14C-1 -24 -2 -32 -4 -40Z", k.silver);
    if (k.L) k.tone("M12 -42L22 -44C17 -26 17 -10 22 0C28 9 39 10 46 5Q53 3 49 11C45 24 34 29 20 28L12 26C22 16 8 6 12 -42Z", k.silver[3], 0.42);
    k.piece("M-8 -47C4 -44 14 -47 26 -52L23 -38C12 -34 4 -34 -4 -35Z", k.brass, 0.7);
    k.piece("M-12 24C-4 21 4 23 10 26C24 30 40 27 48 14C48 27 36 36 20 35L6 32L2 45L-9 45Q-14 34 -12 24Z", k.brass, 0.7);
    k.cut("M0 2Q10 6 21 -1M-6 11Q12 14 27 6", 1.5, k.silver);
    if (k.L) k.piece("O3 -13 5", k.light, 0.5);
  },
  // Reaper's toll: the scythe, and the bell it rings with every harvest.
  toll(k) {
    k.halo(0.34);
    k.tube("M-28 47C-20 24 -8 8 4 -8C16 -24 19 -32 24 -44", k.L ? 6 : 7);
    k.piece("M30 -47C6 -52 -26 -42 -46 -10C-26 -26 -2 -30 23 -27Z", k.light);
    if (k.L) k.tone("M-46 -10C-28 -31 -2 -38 26 -37L23 -27C-2 -30 -26 -26 -46 -10Z", k.light[0], 0.6);
    k.piece("M17 -50L34 -47L28 -24L13 -28Z", k.brass, 0.7);
    if (k.L) k.tube("M-13 24L-1 29", 4.500);
    k.piece("O25 33 5", k.silver, 0.5);
    k.piece("M25 -8C35 -6 36 4 37 14Q39 23 45 29L5 29Q11 23 13 14C14 4 15 -6 25 -8Z", k.brass);
    k.cut("M11 21Q25 24 39 21", 1.5);
    if (k.L > 1) k.cut("M25 -24L25 -8", 1.8);
  },
  silence(k) {
    k.halo(0.3);
    k.piece("O0 35 9");
    k.piece(band(4, 10, 0, 360, 0, -40));
    k.piece("M0 -39C19 -37 22 -20 24 2C26 17 32 21 38 30L-38 30C-32 21 -26 17 -24 2C-22 -20 -19 -37 0 -39Z");
    k.cut("M-27 12Q0 18 27 12M-31 22L31 22M-17 -22Q0 -17 17 -22", 1.5);
    k.piece("M-49 41C-36 26 -20 13 -9 3L-13 -2C6 -13 28 -28 49 -43C36 -25 20 -11 8 0L13 5C-6 17 -29 30 -49 41Z", k.light);
    if (k.L) k.tone("M-49 41C-30 24 -8 6 10 -7C24 -18 38 -31 49 -43C32 -29 8 -14 -9 -1L-5 3C-20 14 -36 27 -49 41Z", "#ffffff", 0.65);
  },
  comet(k) {
    k.halo(0.5, -16, 16, 34);
    k.piece("M-41 -2C-26 -24 -6 -38 20 -45C4 -28 -10 -10 -24 10ZM2 41C24 26 38 6 45 -20C28 -4 10 10 -10 24Z");
    k.piece("M-38 6C-10 -18 18 -36 48 -48C36 -18 18 10 -6 38Z", k.light);
    if (k.L) k.tone("M-8 14C8 -8 26 -28 46 -46C28 -20 14 0 2 20Z", "#ffffff", 0.75);
    if (k.L > 1) k.cut("M-14 -6Q4 -22 24 -32M6 22Q20 6 30 -12", 1.4, k.light);
    k.piece("O-20 20 21", k.light);
    k.tone(starPath(4, k.L ? 18 : 17, 6, -20, 20), "#ffffff", 0.95);
  },
  // Hand glass, one half in shadow.
  mirror(k) {
    k.halo(0.34, 0, -10);
    k.piece("M-7 22L7 22L5 31L8 45Q0 52 -8 45L-5 31Z");
    k.piece("M0 -50Q7 -44 14 -44C27 -38 33 -26 33 -12C33 6 21 24 0 27C-21 24 -33 6 -33 -12C-33 -26 -27 -38 -14 -44Q-7 -44 0 -50Z");
    k.piece("E0 -11 22 27", k.light);
    k.tone("M0 -38C12 -38 22 -26 22 -11C22 4 12 16 0 16Z", k.light[4], k.L ? 0.62 : 0.8);
    if (k.L) k.tone("M-15 -16L-3 -32L-3 -22L-13 -8ZM-14 0L-3 -14L-3 -9L-11 4Z", "#ffffff", 0.75);
    if (k.L) k.tone("M15 -16L3 -32L3 -28L13 -12Z", k.light[2], 0.8);
    if (k.L > 1) k.tone("O0 -43 2.4O-28 -11 1.8O28 -11 1.8O0 22 2.2", k.brass[4], 0.9);
  },
  gale(k) {
    const w = k.L ? 5.6 : 7.2;
    k.halo(0.34);
    k.piece(gust(-46, 12, -28, 14, -1, w), k.light);
    k.piece(gust(-34, -4, 32, 11.5, 1, w), k.light);
    k.piece(gust(-48, 24, 16, 14.5, 1, w * 1.05), k.brass);
    k.cut("M-34 1.500L20 1.500", 1.2);
  },
  // Chalice running over with shards.
  abundance(k) {
    k.halo(0.42, 0, -20);
    k.piece(xf(gem(0, 0, 9, 15), -24, 1, -25, -24) + xf(gem(0, 0, 9, 15), 24, 1, 25, -24), k.light);
    k.piece(gem(0, -29, 12, 20), k.light);
    if (k.L) k.tone("M0 -49L12 -29L0 -9Z", k.light[3], 0.5);
    k.piece("M-31 -7L31 -7C31 13 15 21 6 24L6 33C8 38 18 39 23 48L-23 48C-18 39 -8 38 -6 33L-6 24C-15 21 -31 13 -31 -7Z");
    if (k.L) k.tone("M-26 -5L26 -5Q26 0 0 0Q-26 0 -26 -5Z", k.light[1]);
    k.cut("M-26 5Q0 13 26 5M-14 43L14 43M-7 28L7 28", 1.4);
    if (k.L > 1) k.tone(gem(-12, 10.5, 2.4, 3.6) + gem(0, 13, 2.8, 4.2) + gem(12, 10.5, 2.4, 3.6), k.light[2]);
  },
  // Laurel round a cut jewel.
  gilded(k) {
    k.halo(0.36);
    k.piece(both(wreath), k.brass, 0.7);
    k.piece(gem(0, 42, 5, 6), k.brass, 0.6);
    k.piece("M-11 -24L11 -24L21 -10L0 20L-21 -10Z", k.light);
    if (k.L) {
      k.tone("M-11 -24L11 -24L6 -10L-6 -10Z", "#ffffff", 0.65);
      k.tone("M11 -24L21 -10L0 20L6 -10Z", k.light[3], 0.6);
    }
    if (k.L > 1) k.cut("M-21 -10L21 -10M-6 -10L0 20L6 -10", 0.9, k.light);
  },
  // Three claw strokes torn through a brass ring.
  frenzied(k) {
    k.halo(0.4);
    k.piece(band(37, 47, -18, 108) + band(37, 47, 162, 288));
    k.cut(band(42, 42.5, -10, 100) + band(42, 42.5, 170, 280), 1.2);
    const gash = "M37 -45C24 -26 4 4 -31 46C-23 14 -2 -20 37 -45Z";
    k.piece(xf(gash, 0, 0.8, -18, -7) + xf(gash, 0, 0.8, 19, 9), k.light);
    k.piece(xf(gash, 0, 1.06), k.light);
    if (k.L) k.tone([[0.8, -18, -7], [1.06, 0, 0], [0.8, 19, 9]].map(([s, x, y]) => xf("M37 -45C24 -26 4 4 -31 46C-17 20 4 -14 37 -45Z", 0, s, x, y)).join(""), k.light[4], 0.6);
  },
  // Four plates standing guard round a core.
  warded(k) {
    const four = (f) => [0, 90, 180, 270].map(f).join("");
    k.halo(0.36);
    k.piece(four((a) => band(35, 47, a - 31, a + 31) + xf("M37 -9L27 0L37 9Z", a)));
    k.cut(four((a) => band(41, 41.5, a - 24, a + 24)), 1.3);
    k.piece(gem(0, 0, 19, 23), k.light);
    if (k.L) {
      k.tone("M0 -23L19 0L0 23Z", k.light[3], 0.5);
      k.tone(gem(-1, -1, 8, 10), k.light[0], 0.9);
    }
    if (k.L > 1) k.tone(four((a) => xf(gem(41, 0, 4, 2.4), a + 45)), k.light[1]);
  },
  kill(k) {
    k.halo(0.4, 0, -4, 40);
    for (const a of [-45, 45]) {
      const m = (p) => xf(p, a, 1.04, a / 11, 3);
      k.piece(m(blade), k.silver);
      if (k.L) k.tone(m(edge), k.silver[3], 0.55);
      k.piece(m(hilt));
    }
    if (k.L) k.piece(starPath(4, 17, 4.5, 0, -3), k.light, 0.6);
    else k.tone(gem(0, -3, 8, 8), k.light[1]);
  },
  crown(k) {
    k.halo(0.34);
    k.piece(crownPath);
    k.cut("M-34 19L-38 -6M34 19L38 -6M-12 18L0 -14L12 18", 1.3);
    k.piece(bandPath);
    k.piece(gem(0, -39, 6.5, 10) + gem(-44, -20, 5.5, 8.5) + gem(44, -20, 5.5, 8.5), k.light, 0.6);
    k.piece(gem(0, 10, 8, 13), k.light, 0.7);
    if (k.L > 1) k.tone("O-26 35 2.6O-13 36.6 2.6O0 37 2.6O13 36.6 2.6O26 35 2.6", k.light[2]);
  },
  skull(k) {
    k.halo(0.3);
    k.piece("M-21 24L21 24L18 47Q0 52 -18 47Z", k.silver);
    k.piece("M0 -48C27 -48 42 -31 41 -9C41 1 37 6 35 11C34 17 31 20 24 21L19 34L-19 34L-24 21C-31 20 -34 17 -35 11C-37 6 -41 1 -41 -9C-42 -31 -27 -48 0 -48Z", k.silver);
    k.tone(both("M-6 0C-7 10 -15 15 -24 13C-32 11 -34 1 -31 -6C-24 -8 -13 -6 -6 0Z"), INK);
    k.tone(both(k.L ? "M-10 4C-13 9 -20 11 -25 8C-28 5 -28 1 -27 -2C-21 -2 -15 0 -10 4Z" : "M-8 3C-12 12 -28 12 -29 -2C-22 -4 -13 -1 -8 3Z"), k.light[k.L ? 2 : 1]);
    if (k.L) k.tone(both("M-15 4C-17 7 -21 8 -23 6C-24 4 -24 2 -23 1C-20 1 -17 2 -15 4Z"), k.light[0]);
    k.tone(both("M-1 8C-6 13 -8 19 -5 22L-1 19Z"), INK);
    k.tone("M-19 33L19 33L17.500 37L-17.500 37Z", INK);
    if (k.L) k.cut("M-12 25L-12 33M-6 26L-6 33M0 26L0 33M6 26L6 33M12 25L12 33M-11 38L-10 47M-5 38L-5 48M1 38L1 48M7 38L7 48M12 38L11 47", 1.8, k.silver);
    if (k.L > 1) {
      k.cut("M10 -47L5 -35L12 -28L8 -19L13 -14M-34 -12Q-20 -16 -7 -6M34 -12Q20 -16 7 -6", 1.6, k.silver);
      k.tone("M41 -9C41 1 37 6 35 11C34 17 31 20 24 21L19 34L13 34L17 19C32 12 34 -22 22 -42C36 -35 42 -23 41 -9Z", k.silver[4], 0.38);
    }
  },
  // Dark disc over the last light.
  eclipse(k) {
    k.halo(0.55);
    k.piece([-45, 0, -90, 90, 180, 135].map((a, i) => xf(i ? "M24 -5L48 0L24 5Z" : "M24 -8L50 0L24 8Z", a)).join(""), k.brass, 0.7);
    k.piece(k.L ? "O0 0 36" : "O0 0 39", k.light);
    k.tone(k.L ? "O-4 4 30" : "O-6 6 27", INK);
    if (k.L) {
      k.tone(moonPath(30, 4, 29.4, -45, -4, 4), k.light[3], 0.9);
      k.glint(24, -24, 15);
    }
    if (k.L > 1) k.tone("E-14 -4 6 5E4 14 4 3E-6 20 3 2.4", "#1d2740", 0.8);
  },
  // The caster and two echoes left behind.
  blink(k) {
    const m = k.light;
    k.halo(0.4, 16);
    k.piece(echo(-32, 0.62));
    k.piece(echo(-10, 0.82), k.L ? [m[1], m[2], m[3], m[4], m[4]] : [m[2], m[2], m[3], m[3], m[4]]);
    k.piece(echo(20, 1.12), m);
    if (k.L) k.tone(xf("M26 0L-14 -34L-4 0Z", 0, 1.12, 20, 0), "#ffffff", 0.5);
    if (k.L > 1) k.cut("M16 0L45 0", 1, m);
  },
  nova(k) {
    k.halo(0.5);
    k.piece(ring("M20 -4L48 0L20 4Z", 4, -45), k.brass, 0.7);
    k.piece([-76, 14, 104, 194].map((a) => band(27, 36, a, a + 62)).join(""), k.light);
    k.piece(ring("M16 -7L49 0L16 7Z", 4), k.light);
    k.piece("O0 0 14", k.light);
    k.tone("O-1 -1 8", "#ffffff", 0.95);
    if (k.L > 1) k.tone(ring("M20 0L46 0L20 5Z", 4), k.light[3], 0.45);
  },
  shard(k) {
    k.halo(0.4);
    k.piece(xf(spar, -27, 0.7, -21, 11) + xf(spar, 27, 0.7, 21, 11), k.light);
    if (k.L) k.tone(xf(face, -27, 0.7, -21, 11) + xf(face, 27, 0.7, 21, 11), k.light[3], 0.6);
    k.piece(spar, k.light);
    if (k.L) {
      k.tone(face, k.light[3], 0.55);
      k.tone("M0 -50L3 -29L-13 -31Z", "#ffffff", 0.75);
    }
    k.piece("M-36 20L-19 30L-11 19L0 31L11 19L19 30L36 20L27 41L0 49L-27 41Z");
    k.cut("M-24 36L0 42L24 36", 1.4);
  },
  // Horned helm with lit eyes.
  warden(k) {
    k.halo(0.36);
    k.piece(both("M-14 -34C-32 -28 -44 -34 -43 -49C-51 -30 -48 -8 -22 -7Z"));
    k.cut(both("M-46 -26Q-38 -19 -24 -19"), 1.3);
    k.piece("M0 -41C18 -41 29 -28 29 -7C29 15 17 33 0 48C-17 33 -29 15 -29 -7C-29 -28 -18 -41 0 -41Z", k.steel);
    k.piece("M0 -45L7 -14L4 20L0 31L-4 20L-7 -14Z", k.brass, 0.7);
    k.piece(both("M-26 -10L-7 1L-8 12L-24 5Z"), k.light, 0.6);
    k.cut("M-19 18L-7 24M-14 26L-6 30M19 18L7 24M14 26L6 30", 1.8, k.steel);
    if (k.L > 1) k.tone(both("M-23 -5L-10 2L-10 6L-22 1Z"), "#ffffff", 0.8);
  },
};
// Anything unnamed becomes a cut stone in a claw, so nothing ever draws blank.
export function unknown(k) {
  k.halo(0.36);
  k.piece(gem(0, 0, 46, 46));
  k.piece(gem(0, 0, 31, 31), k.light);
  if (k.L) k.tone("M0 -31L31 0L0 31Z", k.light[3], 0.5);
  if (k.L > 1) k.tone("O0 -40 2O40 0 2O0 40 2O-40 0 2", k.brass[4]);
}
// Optical fit, [scale, dx, dy] per emblem, measured from pixels so every
// silhouette is centred and fills the same live area.
export const fit = {
  frost: [0.945, 0, 0],
  ember: [0.928, 0, -3.3],
  storm: [0.945, 0, 0],
  heal: [0.935, 0, -1.9],
  power: [0.959, 0, 1.4],
  ward: [0.924, 0, 0.9],
  swift: [0.969, 0, 6.9],
  split: [0.941, 0, 0],
  siphon: [0.928, 4.5, -0.6],
  haste: [0.926, 0, 0],
  star: [0.942, 1.7, -1.3],
  aegis: [0.901, 0, -1.1],
  stride: [0.93, 0, 2.6],
  toll: [0.932, -1.5, 1.6],
  bloodmoon: [0.922, 0, 2.3],
  silence: [0.934, -0.3, 2.2],
  comet: [0.98, -2.7, 2.8],
  mirror: [0.929, 0, 2.8],
  gale: [1.023, 1.5, -1.5],
  abundance: [0.953, 0, 0],
  gilded: [0.996, 0, -2.2],
  frenzied: [0.924, -0.4, -0.3],
  warded: [0.969, 0, 0],
  kill: [1.148, 0, -4.3],
  crown: [0.904, 0, -1],
  skull: [0.899, 0, 0.4],
  eclipse: [0.941, 0, 0],
  blink: [1.037, -3.9, 0],
  nova: [0.935, 0, 0],
  shard: [0.918, 0, -1.7],
  warden: [0.925, 0, 2.4],
};
