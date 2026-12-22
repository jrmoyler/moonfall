// Metalwork around the artwork: medallions, card frames, dividers and crests.
import { trace, xf, both, flip, band, starPath, moonPath, css, mix, ramp, clamp } from "./art-kit.js";
import { drawings, kit, unknown, fit, metals, gem, leaf, feather, shield, crownPath, bandPath, INK } from "./art-emblems.js";

const paintEmblem = (c, id, size, tint) => {
  const known = Object.hasOwn(drawings, id),
    [s, x, y] = (known && fit[id]) || [1, 0, 0];
  c.save();
  c.scale(size / 100, size / 100);
  c.translate(x, y);
  c.scale(s, s);
  (known ? drawings[id] : unknown)(kit(c, size, tint));
  c.restore();
};
function start(c) {
  c.save();
  c.globalAlpha = 1;
  c.globalCompositeOperation = "source-over";
  c.shadowBlur = 0;
  c.setLineDash([]);
}

// An emblem set in a struck metal ring. `ready` lights the ring; `frame` picks
// the metal: "brass" (default), "silver", "bronze" or "steel".
export function medallion(c, id, size, tint = "#ffe1a0", { ready = true, frame: metal = "brass" } = {}) {
  if (!(size > 0)) return;
  start(c);
  c.save();
  c.scale(size / 100, size / 100);
  const k = kit(c, size, tint),
    m = metals[metal] || metals.brass,
    dim = ready ? m : m.map((v) => mix(v, "#1b2536", 0.5));
  // Smoked glass with the tint pooled at its foot.
  trace(c, "O0 0 44");
  c.fillStyle = ramp(c.createRadialGradient(-10, -18, 4, 0, 0, 46), [
    [0, mix("#22344c", tint, ready ? 0.24 : 0.05)],
    [0.6, mix("#101c2e", tint, ready ? 0.1 : 0.02)],
    [1, "#060b15"],
  ]);
  c.fill();
  k.piece(band(40, 48.5, 0, 360), dim, 0.8);
  if (k.L > 1) {
    k.cut("O0 0 44.4", 0.9, dim);
    for (let i = 0; i < 24; i++) {
      const a = (i * Math.PI) / 12;
      if (i % 6) k.tone(`O${(44.3 * Math.cos(a)).toFixed(1)} ${(44.3 * Math.sin(a)).toFixed(1)} .9`, dim[4], 0.8);
    }
  }
  if (k.L) k.piece([0, 90, 180, 270].map((a) => xf("M42 -7L49.500 0L42 7L38 0Z", a)).join(""), dim, 0.6);
  if (ready) {
    trace(c, "O0 0 39");
    c.strokeStyle = css(tint, 0.95);
    c.lineWidth = k.L ? 1.8 : 3;
    c.stroke();
    if (k.L) {
      c.lineWidth = 5;
      c.strokeStyle = css(tint, 0.22);
      c.stroke();
    }
  }
  c.restore();
  paintEmblem(c, id, size * 0.64, ready ? tint : mix(tint, "#4a5870", 0.72));
  if (!ready) {
    c.fillStyle = css("#0a1220", 0.38);
    c.beginPath();
    c.arc(0, 0, size * 0.39, 0, 7);
    c.fill();
  }
  c.restore();
}

// Corner drawn for the top left, in 60-unit space; the others are reflections.
const scroll = "M0 0L44 0C38 3 33 4 27 4C31 8 31 15 25 17C20 18.500 16 15 17 11C18 8.500 21 8.500 22 10.500C19 11 20 14 22.500 13.500C26 12.500 25 7 19 6C12 5 7 7 6 12Z",
  spray = "M6 6C12 10 15 17 13 27C9 23 6 17 6 6Z",
  corner = [scroll, xf(scroll, 90, 1, 0, 0, -1), spray, xf(spray, 90, 1, 0, 0, -1)];
// Ornate border filling 0,0 to w,h. opts: tint, metal, size (corner reach),
// fill (background, or false), jewel (corner stones), crown (top centrepiece).
export function frame(c, w, h, { tint = "#65eaff", metal = "brass", size, fill = true, jewel = true, crown = true } = {}) {
  if (!(w > 0 && h > 0)) return;
  start(c);
  const m = metals[metal] || metals.brass,
    s = size || clamp(Math.min(w, h) * 0.24, 14, 64),
    u = s / 44,
    e = Math.max(1, 3.2 * u),
    metalFill = ramp(c.createLinearGradient(0, 0, w * 0.6, h), [
      [0, m[0]],
      [0.2, m[1]],
      [0.45, m[2]],
      [0.6, m[1]],
      [0.8, m[2]],
      [1, m[3]],
    ]);
  if (fill) {
    c.fillStyle = typeof fill === "string" ? fill : ramp(c.createLinearGradient(0, 0, 0, h), [
      [0, css("#1a2c42", 0.96)],
      [0.5, css("#0e1a2b", 0.96)],
      [1, css("#080f1c", 0.96)],
    ]);
    c.fillRect(0, 0, w, h);
    if (fill === true) {
      c.fillStyle = ramp(c.createRadialGradient(w / 2, 0, 0, w / 2, 0, Math.max(w, h) * 0.7), [
        [0, css(tint, 0.16)],
        [1, css(tint, 0)],
      ]);
      c.fillRect(0, 0, w, h);
    }
  }
  const box = (d) => {
    c.beginPath();
    c.rect(d, d, w - 2 * d, h - 2 * d);
  };
  // Raised outer rail: seat, body, lit upper lip.
  c.lineJoin = "miter";
  for (const [d, lw, col] of [[e * 0.5, e * 1.7, INK], [e * 0.5, e, metalFill], [e * 0.25, e * 0.3, css(m[0], 0.75)]]) {
    box(d);
    c.lineWidth = lw;
    c.strokeStyle = col;
    c.stroke();
  }
  // Fine inner rail that stops short of the corners.
  const q = 5.6 * u + e,
    g = s * 1.02;
  if (w > g * 2.4 && h > g * 2.4) {
    c.beginPath();
    for (const y of [q, h - q]) {
      c.moveTo(g, y);
      c.lineTo(w - g, y);
    }
    for (const x of [q, w - q]) {
      c.moveTo(x, g);
      c.lineTo(x, h - g);
    }
    c.lineWidth = Math.max(0.6, 0.7 * u);
    c.strokeStyle = css(m[2], 0.75);
    c.stroke();
  }
  c.lineJoin = "round";
  for (const [x, y, sx, sy] of [[0, 0, 1, 1], [w, 0, -1, 1], [0, h, 1, -1], [w, h, -1, -1]]) {
    c.save();
    c.translate(x, y);
    c.scale(u * sx, u * sy);
    for (const p of corner) {
      trace(c, p);
      c.lineWidth = 2.6;
      c.strokeStyle = INK;
      c.stroke();
    }
    for (const p of corner) {
      trace(c, p);
      c.fillStyle = ramp(c.createLinearGradient(0, 0, 30, 30), [
        [0, m[sy > 0 ? 0 : 1]],
        [0.4, m[1]],
        [0.75, m[2]],
        [1, m[3]],
      ]);
      c.fill();
      if (s > 20) {
        c.lineWidth = 0.7;
        c.strokeStyle = css(m[sy > 0 ? 0 : 4], 0.8);
        c.stroke();
      }
    }
    if (jewel) {
      trace(c, gem(7, 7, 5, 5));
      c.lineWidth = 1.8;
      c.strokeStyle = INK;
      c.stroke();
      c.fillStyle = css(tint);
      c.fill();
      trace(c, "M7 2L2 7L7 7Z");
      c.fillStyle = css("#ffffff", 0.85);
      c.fill();
    }
    c.restore();
  }
  // Centrepiece: a crescent on the top rail when there is room for one.
  if (crown && w > s * 4) {
    c.save();
    c.translate(w / 2, e * 0.6);
    c.scale(u * 0.36, u * 0.36);
    const k = kit(c, 60, tint);
    k.piece(both("M10 -6C34 -14 50 -4 78 0C50 5 34 12 10 6Z"), m, 0.7);
    k.piece(moonPath(17, 8, 15, -90), m, 0.7);
    k.piece(gem(0, -1, 6, 8), k.light, 0.5);
    c.restore();
  }
  c.restore();
}

// Horizontal rule centred on the origin, `w` across.
export function divider(c, w, tint = "#f3cf86") {
  if (!(w > 0)) return;
  start(c);
  const s = clamp(w * 0.05, 5, 15),
    t = Math.max(0.6, s * 0.08);
  for (const d of [-1, 1]) {
    const x = (d * w) / 2;
    c.fillStyle = ramp(c.createLinearGradient(0, 0, x, 0), [
      [0, css(metals.brass[1])],
      [0.55, css(metals.brass[2], 0.85)],
      [1, css(metals.brass[2], 0)],
    ]);
    c.beginPath();
    c.moveTo(d * s * 1.2, -t);
    c.lineTo(x, 0);
    c.lineTo(d * s * 1.2, t);
    c.fill();
  }
  c.scale(s / 24, s / 24);
  const k = kit(c, 60, tint);
  k.piece(both("M18 0C26 -9 38 -11 50 -4C44 -5 40 -2 41 1C36 6 26 7 18 0Z"), k.brass, 0.7);
  k.piece(both(xf(gem(0, 0, 6, 4), 0, 1, 62, 0)), k.brass, 0.6);
  k.piece(gem(0, 0, 14, 17), k.brass, 0.8);
  k.piece(gem(0, 0, 7.5, 9.5), k.light, 0.5);
  c.restore();
}

const sprig = Array.from({ length: 8 }, (_, i) => {
  const a = 98 + i * 17,
    q = (a * Math.PI) / 180,
    r = 40;
  return xf(leaf, a + 58, 0.92 - i * 0.045, r * Math.cos(q), r * Math.sin(q) + 4) + xf(leaf, a + 118, 0.72 - i * 0.04, 34 * Math.cos(q), 34 * Math.sin(q) + 4);
}).join("");
const numerals = { 1: "M-3.500 -11L3.500 -11L3.500 11L-3.500 11ZM-7 -13L7 -13L7 -10L-7 -10ZM-7 10L7 10L7 13L-7 13Z" };
numerals[2] = xf("M-2.800 -11L2.800 -11L2.800 11L-2.800 11Z", 0, 1, -5.6) + xf("M-2.800 -11L2.800 -11L2.800 11L-2.800 11Z", 0, 1, 5.6) + "M-12 -13L12 -13L12 -10L-12 -10ZM-12 10L12 10L12 13L-12 13Z";
numerals[3] = [-9, 0, 9].map((x) => xf("M-2.600 -11L2.600 -11L2.600 11L-2.600 11Z", 0, 1, x)).join("") + "M-15 -13L15 -13L15 -10L-15 -10ZM-15 10L15 10L15 13L-15 13Z";
const ribbon = "M-34 30Q0 42 34 30L36 43Q0 55 -36 43Z",
  tail = "M-31 33L-49 26L-44 35L-51 43L-31 44Z";

// Results crest centred on the origin: 1st, 2nd and 3rd, top eight, fallen.
export function crest(c, placement, size) {
  if (!(size > 0)) return;
  start(c);
  c.scale(size / 112, size / 112);
  const first = placement <= 1,
    podium = placement <= 3,
    top = placement <= 8,
    m = first ? metals.brass : placement <= 2 ? metals.silver : podium ? metals.bronze : top ? metals.steel : metals.steel.map((v) => mix(v, "#141019", 0.35)),
    tint = first ? "#ffd070" : podium ? (placement <= 2 ? "#a9dcf5" : "#ffb27a") : top ? "#65eaff" : "#a5283a",
    red = ["#ffb3a4", "#e0483f", "#b0242c", "#6d111f", "#36070f"],
    k = kit(c, size, tint);
  if (first) {
    k.halo(0.55, 0, 0, 56);
    // Glory: long and short rays in cast light.
    k.piece(Array.from({ length: 24 }, (_, i) => xf(`M22 -${i % 2 ? 1.8 : 3}L${i % 2 ? 44 : 53} 0L22 ${i % 2 ? 1.8 : 3}Z`, i * 15 - 90, 1, 0, -4)).join(""), k.light, 0.5);
    k.piece(both(sprig), m, 0.6);
    k.piece(moonPath(33, 9, 29, -90, 0, -3), m);
    k.piece("O0 -3 22", m);
    k.tone("O0 -3 18", "#0e1a2c");
    k.piece(xf(numerals[1], 0, 0.95, 0, -3), k.light, 0.5);
    k.piece(xf(crownPath, 0, 0.42, 0, -39) + xf(bandPath, 0, 0.42, 0, -39), m, 0.7);
    k.tone(gem(0, -35, 3.2, 5) + "O0 -56 2.4O-19 -48 2O19 -48 2", red[1]);
    k.piece(both(tail), red.slice(1).concat(red[4]));
    k.piece(ribbon, red);
    k.piece(starPath(5, 6, 2.6, 0, 41.5) + starPath(5, 4, 1.7, -14, 40) + starPath(5, 4, 1.7, 14, 40), metals.brass, 0.4);
  } else if (podium) {
    k.halo(0.36, 0, 0, 54);
    k.piece(both(sprig), m, 0.6);
    k.piece(moonPath(33, 9, 29, -90, 0, -3), m);
    k.piece("O0 -3 22", m);
    k.tone("O0 -3 18", "#0e1a2c");
    k.piece(xf(numerals[placement <= 2 ? 2 : 3], 0, 0.95, 0, -3), k.light, 0.5);
    k.piece(starPath(4, 15, 4.6, 0, -38), k.light, 0.6);
    k.glint(0, -38, 7);
    k.piece(ribbon, red);
    k.piece(starPath(5, 6, 2.6, 0, 41.5), m, 0.4);
  } else if (top) {
    k.halo(0.28, 0, 0, 54);
    const wing = xf(feather, 8, 0.6, 33, -9);
    k.piece(both(wing), metals.silver, 0.7);
    k.cut(both(xf("M27 -23C12 -20 -4 -14 -16 0M18 -4C5 -2 -8 4 -18 14", 8, 0.6, 33, -9)), 1.1, metals.silver);
    k.piece(xf(shield, 0, 0.86, 0, 2), m);
    k.piece(xf(shield, 0, 0.68, 0, 2), ["#5b86a0", "#2f536c", "#1a3348", "#0e2032", "#081220"]);
    k.piece(starPath(8, 21, 7, 0, -1), k.light, 0.7);
    k.piece(gem(0, -1, 5, 6), metals.brass, 0.5);
  } else {
    // Fallen: the shield split, a crimson thread of light in the break.
    k.halo(0.3, 0, 2, 50);
    const l = "M-6 -42C-14 -37 -26 -34 -40 -35C-42 0 -31 29 -9 43L-4 30L-12 18L-1 6L-10 -8L0 -20Z",
      q = "M7 -44C15 -38 27 -35 41 -36C43 -1 32 30 4 46L7 31L-1 19L10 7L2 -7L12 -20Z",
      a = xf(l, -7, 0.94, -5, 3),
      b = xf(q, 8, 0.94, 5, 5);
    k.piece(a + b, m);
    k.cut(xf("M-12 -34C-19 -31 -26 -29 -33 -29C-34 -2 -26 20 -12 33", -7, 0.94, -5, 3) + xf("M16 -36C22 -32 28 -30 35 -30C36 -2 28 22 11 37", 8, 0.94, 5, 5), 1.6, m);
    k.cut("M-34 -14L-22 -6L-26 6M30 -20L20 -8L27 2L21 14M-22 22L-14 16", 1.2, m);
    k.piece("M1 -30L6 -20L0 -8L8 6L0 18L4 34L-3 20L3 6L-5 -8L1 -20Z", k.light, 0.4);
    c.save();
    c.translate(0, 0.5);
    c.scale(0.46, 0.46);
    drawings.skull(kit(c, size * 0.46, "#ff4a40"));
    c.restore();
  }
  c.restore();
}
