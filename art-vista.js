// Arena vistas and omen plates. Each scene is painted once per size as three
// plates (sky and distance, focal ground, foreground); mist and motes drift
// between them, so repeated calls with a moving `t` stay cheap.
import { canvas, cached, clamp, smooth, seeded, css, mix, blend, rgb, ramp } from "./art-kit.js";
import {
  noise, tones, knife, plate, rim, glowAt, bloom, sky, cloud, moonDisc, mist, ridgeLine, under, vertical,
  finish, lay, lava, cascade, courses, lancet, spire, tower, buttress, arcade, lights,
} from "./art-paint.js";

const TAU = Math.PI * 2;
const to = (o, a, k) => {
  o[0] += (a[0] - o[0]) * k;
  o[1] += (a[1] - o[1]) * k;
  o[2] += (a[2] - o[2]) * k;
};
const set = (o, a) => {
  o[0] = a[0];
  o[1] = a[1];
  o[2] = a[2];
};
const cl = [0, 0];

// Focal point and drawing unit for any crop.
function layout(w, h, drop = 0.665) {
  const tall = h > w;
  return { S: Math.min(h, w * (tall ? 1.05 : 0.8)), fx: w * (tall ? 0.52 : 0.56), hy: h * (tall ? 0.6 : drop) };
}
// Range of hills sinking into haze.
function range(c, w, h, S, r, o) {
  const step = Math.max(1.5, S / 150),
    line = ridgeLine(w, S, step, o.y, o.amp, o.seed, o.freq, o.peak),
    at = (x) => line[clamp((x / step) | 0, 0, line.length - 1)];
  c.save();
  under(c, line, step, h, w);
  c.fillStyle = css(o.top);
  c.fill();
  c.clip();
  const y0 = o.y - o.amp * 1.1;
  lay(c, [o.dark, o.top, o.lit], 0, y0, w, o.y + o.amp * 0.8, S * (o.grain || 0.42), (o.lx ?? 0) > w / 2 ? 1 : -1, o.relief ?? 0.8, 1.35);
  if (o.snow) spurs(c, r, S, line, step, o);
  c.fillStyle = vertical(c, y0, o.y + o.amp * 0.75, [css(o.low, 0), css(o.low, 0.3), css(o.low, 1)]);
  c.fillRect(0, 0, w, h);
  c.restore();
  return at;
}
// A polygon whose edges have been weathered.
function rough(c, r, pts, amp) {
  c.beginPath();
  pts.forEach(([x, y], i) => {
    const [a, b] = pts[(i + 1) % pts.length],
      n = 5;
    for (let k = 0; k < n; k++) c.lineTo(x + ((a - x) * k) / n + (k ? (r() - 0.5) * amp : 0), y + ((b - y) * k) / n + (k ? (r() - 0.5) * amp : 0));
  });
  c.fill();
}
// Snow peaks: every summit drops a jagged spine; the far side falls into shade
// and gullies branch down the lit side.
function spurs(c, r, S, line, step, o) {
  const n = Math.max(2, Math.round((S * 0.035) / step)),
    peaks = [];
  for (let i = 0; i < line.length; i++) {
    let top = true;
    for (let j = Math.max(0, i - n); j <= Math.min(line.length - 1, i + n); j++) if (line[j] < line[i] || (line[j] === line[i] && j < i)) top = false;
    if (top) peaks.push([i * step, line[i]]);
  }
  peaks.sort((a, b) => b[1] - a[1]);
  const foot = o.y + o.amp * 0.5;
  for (const [x, y] of peaks) {
    const H = foot - y,
      side = x < o.lx ? -1 : 1,
      spine = [[x, y]];
    for (let i = 1; i <= 9; i++) spine.push([x + side * -H * 0.05 * i * 0.5 + (r() - 0.5) * H * 0.13 + (i % 2 ? 1 : -1) * H * 0.035, y + (H * i) / 9]);
    c.fillStyle = css(o.shade, 0.8);
    const lee = [...spine, [x + side * H * 1.15, foot]];
    for (let i = 5; i > 0; i--) lee.push([x + side * H * (0.21 * i + (r() - 0.5) * 0.07), y + H * (0.17 * i + (r() - 0.5) * 0.06)]);
    rough(c, r, lee, H * 0.045);
    for (let i = 1; i < 8; i++) {
      // Gullies on the light side, snow tongues on the dark.
      const [sx, sy] = spine[i],
        l = H * (0.1 + r() * 0.22);
      for (const [d, col, a] of [[-side, o.shade, 0.55], [side, o.lit, 0.4]]) {
        c.fillStyle = css(col, a);
        rough(c, r, [[sx, sy], [sx + d * l * 0.5, sy + l * (0.45 + r() * 0.2)], [sx + d * l * (0.75 + r() * 0.3), sy + l * 1.2], [sx + d * l * 0.35, sy + l * 0.75]], l * 0.13);
        // Rock breaking through where the snow will not hold.
        c.fillStyle = css(o.rock, 0.5);
        const kx = sx + d * l * r(), ky = sy + l * r();
        rough(c, r, [[kx, ky], [kx + l * 0.07, ky + l * 0.12], [kx + d * l * 0.13, ky + l * 0.36]], l * 0.08);
      }
    }
  }
}
// Broken rock, built from knife facets over a jagged outline.
function rocks(c, r, S, pts, y1, pal, n, lightDir = -1, foot = null) {
  c.save();
  c.beginPath();
  let [px, py] = pts[0];
  const x0 = px;
  if (!foot) c.moveTo(px, y1);
  c.lineTo(px, py);
  for (const [x, y] of pts.slice(1)) {
    const m = 7;
    for (let i = 1; i <= m; i++) {
      const t = i / m,
        j = i < m ? S * 0.02 : 0,
        // Ledges: hold the height, then drop.
        e = Math.floor(t * 3 + 0.35) / 3;
      c.lineTo(px + (x - px) * t + (r() - 0.5) * j * 0.5, py + (y - py) * (t * 0.45 + Math.min(1, e) * 0.55) + (r() - 0.5) * j);
    }
    px = x;
    py = y;
  }
  if (foot) for (let i = 0; i <= 44; i++) c.lineTo(px + ((x0 - px) * i) / 44 + (r() - 0.5) * S * 0.008, foot(1 - i / 44, r));
  else c.lineTo(px, y1);
  c.closePath();
  const top = Math.min(...pts.map((p) => p[1]));
  c.fillStyle = css(pal[1]);
  c.fill();
  c.clip();
  lay(c, pal, x0, top, px, y1, S * 0.5, lightDir, 1, 1.25);
  lay(c, pal, x0 - S * 0.07, top - S * 0.11, px, y1, S * 0.21, lightDir, 0.35);
  c.fillStyle = vertical(c, top, y1, [css(pal[0], 0), css(pal[0], 0.22), css(pal[0], 0.7)]);
  c.fillRect(x0, top, px - x0, y1 - top);
  // A few loaded dabs on the lit ledges.
  knife(c, r, n * 0.25, [x0, top, px, top + (y1 - top) * 0.6], S * 0.018, S * 0.004, -lightDir * 0.4, tones([pal[1], pal[pal.length - 1]], 6, 0.35), () => 0.2 + r() * 0.7);
  c.restore();
}
// Ruined arcade running back in perspective over a row of columns [x, y, w, h].
function arches(S, w, h, r, cols, pal, side) {
  const p = plate(w, h),
    c = p.c,
    top = (o) => o[1] - o[3],
    crest = (o) => top(o) - o[3] * 0.44,
    a = cols[0],
    z = cols[cols.length - 1],
    ends = side > 0 ? -S * 0.5 : w + S * 0.5;
  c.beginPath();
  c.moveTo(ends, crest(a) - S * 0.1);
  let q = [ends, crest(a) - S * 0.1];
  for (const o of cols) {
    for (let i = 1; i <= 6; i++) c.lineTo(q[0] + ((o[0] - q[0]) * i) / 6, q[1] + ((crest(o) - q[1]) * i) / 6 + (r() - 0.35) * S * 0.028);
    q = [o[0], crest(o)];
  }
  for (const [u, k] of [[0.5, 0.05], [0.72, 0.3], [1.1, 0.36], [1.25, 0.66], [1.9, 0.78], [1.7, 0.98], [0.9, 1.03]]) c.lineTo(z[0] + side * z[2] * u, crest(z) + (top(z) - crest(z)) * k);
  c.lineTo(a[0], top(a) + 1);
  c.lineTo(ends, top(a) + S * 0.04);
  c.closePath();
  c.fillStyle = css(pal[1]);
  c.fill();
  c.save();
  c.clip();
  lay(c, pal, 0, 0, w, h, S * 0.3, side, 1, 0.8);
  c.restore();
  for (let i = 0; i < cols.length; i++) {
    const n = cols[i],
      f = cols[i - 1] || [n[0] - side * n[2] * 4.4, n[1] + S * 0.06, n[2] * 1.3, n[3] * 1.12],
      x0 = f[0] + side * f[2] * 0.5,
      x1 = n[0] - side * n[2] * 0.5,
      rise = Math.abs(x1 - x0) * 0.62,
      y0 = top(f),
      y1 = top(n),
      arc = () => {
        c.beginPath();
        c.moveTo(x0, y0 + S * 0.08);
        c.lineTo(x0, y0);
        c.bezierCurveTo(x0, y0 - rise * 1.05, x1, y1 - rise * 1.05, x1, y1);
        c.lineTo(x1, y1 + S * 0.08);
      };
    c.globalCompositeOperation = "source-atop";
    for (const [lw, col] of [[0.075, css(pal[0], 0.7)], [0.058, css(pal[2], 0.9)], [0.03, css(pal[0], 0.8)], [0.018, css(pal[3], 0.75)]]) {
      c.lineWidth = S * lw * (n[3] / S) * 1.5;
      c.strokeStyle = col;
      arc();
      c.stroke();
    }
    c.globalCompositeOperation = "destination-out";
    arc();
    c.fill();
  }
  c.globalCompositeOperation = "source-over";
  return p;
}
const jag = (r, x0, y0, x1, y1, n, amp) =>
  Array.from({ length: n + 1 }, (_, i) => [x0 + ((x1 - x0) * i) / n + (i && i < n ? (r() - 0.5) * ((x1 - x0) / n) * 0.7 : 0), y0 + ((y1 - y0) * i) / n - r() * amp]);

// Round fluted column standing on `y`. side = +1 when the light is to its right.
function column(c, r, S, x, y, w, h, pal, side, broken = 0) {
  const n = 9,
    ts = tones(pal, 12),
    cap = w * 0.62,
    body = h - cap * (broken ? 0 : 1),
    slab = (yy, ww, hh, v) => {
      const g = c.createLinearGradient(x - ww / 2, 0, x + ww / 2, 0);
      ramp(g, side > 0 ? [[0, ts[1]], [0.55, ts[3]], [0.86, ts[Math.min(11, 7 + v)]], [1, ts[Math.min(11, 9 + v)]]] : [[0, ts[Math.min(11, 9 + v)]], [0.14, ts[Math.min(11, 7 + v)]], [0.45, ts[3]], [1, ts[1]]]);
      c.fillStyle = g;
      c.fillRect(x - ww / 2, yy - hh, ww, hh);
      c.fillStyle = ts[0];
      c.fillRect(x - ww / 2, yy - Math.max(0.6, hh * 0.14), ww, Math.max(0.6, hh * 0.14));
    };
  // A snapped shaft shears on a slant, with one bite out of the high side.
  const snap = [0.95, 1, 0.62, 0.5, 0.56, 0.3, 0.1, 0.22, 0.04, 0],
    prof = Array.from({ length: n + 1 }, (_, i) => y - body + (broken ? snap[side > 0 ? i : n - i] * h * broken : 0));
  for (let i = 0; i < n; i++) {
    const a0 = -Math.cos((i / n) * Math.PI),
      a1 = -Math.cos(((i + 1) / n) * Math.PI),
      m = ((a0 + a1) / 2) * side,
      v = clamp(0.12 + smooth(0.1, 0.95, m) * 0.75 - smooth(0.93, 1, m) * 0.2 + (i % 2 ? -0.05 : 0.04)),
      e = 0.9;
    c.fillStyle = ts[Math.round(v * 11)];
    c.beginPath();
    c.moveTo(x + (a0 * w) / 2 - 0.3, y);
    c.lineTo(x + (a0 * w * e) / 2 - 0.3, prof[i]);
    c.lineTo(x + (a1 * w * e) / 2 + 0.3, prof[i + 1]);
    c.lineTo(x + (a1 * w) / 2 + 0.3, y);
    c.fill();
  }
  // Weathering across the flutes.
  c.save();
  c.beginPath();
  c.moveTo(x - w * 0.46, y);
  prof.forEach((t, i) => c.lineTo(x - Math.cos((i / n) * Math.PI) * w * 0.45, t + 1));
  c.lineTo(x + w * 0.46, y);
  c.clip();
  c.globalCompositeOperation = "soft-light";
  lay(c, ["#000000", "#707070", "#ffffff"], x - w / 2, y - body, x + w / 2, y, S * 0.24, side, 0.6);
  c.globalCompositeOperation = "source-over";
  knife(c, r, Math.min(90, 14 + w * 1.2), [x - w / 2, y - body, x + w / 2, y], w * 0.7, w * 0.09, 1.5, tones(pal, 12, 0.45),
    (px, py) => 0.12 + smooth(0, 1, ((px - x) / w) * 2 * side) * 0.6 + (noise(px / S * 2, py / S * 1.2) - 0.5) * 0.7);
  c.restore();
  if (broken) {
    // The raw break, catching light on its far lip.
    c.fillStyle = ts[8];
    c.beginPath();
    for (let i = 0; i <= n; i++) c.lineTo(x - Math.cos((i / n) * Math.PI) * w * 0.45, prof[i] + 0.5);
    for (let i = n; i >= 0; i--) c.lineTo(x - Math.cos((i / n) * Math.PI) * w * 0.44, prof[i] - Math.sin((i / n) * Math.PI) * w * (0.16 + 0.12 * noise(i * 0.31, 0.7)));
    c.fill();
    c.fillStyle = css(ts[3], 0.7);
    c.beginPath();
    for (let i = 2; i < n; i++) c.lineTo(x - Math.cos((i / n) * Math.PI) * w * 0.4, prof[i] - w * 0.02);
    for (let i = n - 1; i > 1; i--) c.lineTo(x - Math.cos((i / n) * Math.PI) * w * 0.4, prof[i] - Math.sin((i / n) * Math.PI) * w * 0.12);
    c.fill();
  }
  slab(y + w * 0.02, w * 1.34, w * 0.2, 0);
  slab(y - w * 0.18, w * 1.16, w * 0.16, 1);
  if (broken) return;
  slab(y - body - 1 + w * 0.1, w * 1.04, w * 0.1, 1);
  const t = y - body;
  c.fillStyle = c.createLinearGradient(x - w * 0.7, 0, x + w * 0.7, 0);
  ramp(c.fillStyle, side > 0 ? [[0, ts[0]], [0.6, ts[3]], [1, ts[10]]] : [[0, ts[10]], [0.4, ts[3]], [1, ts[0]]]);
  c.beginPath();
  c.moveTo(x - w * 0.45, t);
  c.quadraticCurveTo(x - w * 0.5, t - cap * 0.5, x - w * 0.72, t - cap * 0.66);
  c.lineTo(x + w * 0.72, t - cap * 0.66);
  c.quadraticCurveTo(x + w * 0.5, t - cap * 0.5, x + w * 0.45, t);
  c.fill();
  // Acanthus: overlapping leaves catching light on one lip.
  for (let i = -2; i <= 2; i++) {
    const lx = x + i * w * 0.21,
      v = clamp(0.35 + i * side * 0.15);
    c.fillStyle = ts[Math.round(v * 11)];
    c.beginPath();
    c.moveTo(lx - w * 0.1, t);
    c.quadraticCurveTo(lx - w * 0.12, t - cap * 0.45, lx + i * w * 0.05, t - cap * 0.6);
    c.quadraticCurveTo(lx + w * 0.14, t - cap * 0.4, lx + w * 0.1, t);
    c.fill();
  }
  slab(y - h + cap * 0.38, w * 1.5, cap * 0.38, 2);
}
// Torn banner hanging from (x, y).
function cloth(c, r, S, x, y, w, h, dark, lit, gold, side) {
  const n = 10,
    edge = Array.from({ length: n + 1 }, (_, i) => [x + (w * i) / n + side * h * 0.05 * Math.sin(i * 0.7), y + h * (0.8 + 0.2 * Math.sin(i * 1.1 + 1)) - r() * h * 0.17]);
  c.save();
  c.beginPath();
  c.moveTo(x, y);
  c.quadraticCurveTo(x + w / 2, y + h * 0.05, x + w, y);
  c.quadraticCurveTo(x + w + side * h * 0.06, y + h * 0.5, edge[n][0], edge[n][1]);
  for (let i = n - 1; i >= 0; i--) c.lineTo(edge[i][0] + (i % 2 ? 0 : w * 0.03), edge[i][1] + (i % 2 ? -h * 0.05 : 0));
  c.quadraticCurveTo(x + side * h * 0.04, y + h * 0.5, x, y);
  c.closePath();
  c.fillStyle = css(dark);
  c.fill();
  c.clip();
  const ts = tones([dark, blend(dark, lit, 0.45), lit], 8, 0.75);
  knife(c, r, 60, [x, y, x + w, y + h], h * 0.42, w * 0.13, 1.5, ts, (px) => 0.5 + 0.48 * Math.sin(((px - x) / w) * 11 + 0.6) * (0.5 + (side * (px - x)) / w * 0.5));
  c.strokeStyle = css(gold, 0.85);
  c.lineWidth = Math.max(0.6, w * 0.035);
  c.beginPath();
  c.arc(x + w * 0.5, y + h * 0.36, w * 0.24, 0.6, 5.1);
  c.moveTo(x, y + h * 0.05);
  c.quadraticCurveTo(x + w / 2, y + h * 0.1, x + w, y + h * 0.05);
  c.stroke();
  c.restore();
}
// Hanging ice along a run of points.
function icicles(c, r, pts, len, w, lit, body) {
  for (const [x, y] of pts) {
    const l = len * (0.25 + r() * r() * 1.1),
      q = w * (0.5 + r() * 0.8);
    c.fillStyle = body;
    c.beginPath();
    c.moveTo(x - q, y - q);
    c.quadraticCurveTo(x - q * 0.35, y + l * 0.4, x, y + l);
    c.quadraticCurveTo(x + q * 0.45, y + l * 0.4, x + q, y - q);
    c.fill();
    c.fillStyle = lit;
    c.beginPath();
    c.moveTo(x - q * 0.75, y - q);
    c.quadraticCurveTo(x - q * 0.25, y + l * 0.35, x, y + l * 0.92);
    c.quadraticCurveTo(x - q * 0.05, y + l * 0.3, x - q * 0.15, y - q);
    c.fill();
  }
}
// The great house shared by all three arenas: spires, flying arches, arcades.
function citadel(c, r, S, x, y, pal, glass, plan) {
  for (const [dx, dy, l, hh] of plan.flying || []) buttress(c, pal, x + dx * S, y + dy * S, l * S, hh * S);
  for (const [dx, dy, ww, hh, roof, rows] of plan.towers) tower(c, r, pal, glass, x + dx * S, y + dy * S, ww * S, hh * S, roof * S, rows);
  for (const [a, b, dy, hh, n] of plan.arcades || []) arcade(c, pal, x + a * S, x + b * S, y + dy * S, hh * S, n);
}

// ---- 0. Mooncourt: an observatory under a moon too near the world.
function mooncourt(w, h) {
  const r = seeded(11),
    { S, fx, hy } = layout(w, h),
    mr = S * 0.265,
    my = hy - S * 0.37,
    back = plate(w, h),
    mid = plate(w, h),
    front = plate(w, h);
  const deep = rgb("#07111f"), night = rgb("#0f2a3c"), teal = rgb("#2f7285"), under1 = rgb("#0a1826"),
    belly = rgb("#235468"), lining = rgb("#cfe3da");
  let c = back.c;
  sky(c, w, h, S, fx, my, r, (u, v, o) => {
    const l = Math.hypot(u, v),
      near = Math.exp(-l * 1.75);
    cloud(u, v, 0.13, 0.34, 0.62, cl);
    const cov = smooth(0.36, 0.6, cl[0]);
    set(o, deep);
    to(o, night, clamp(1.15 - l * 0.8));
    to(o, teal, clamp(near * 1.1));
    to(o, under1, cov * 0.75);
    to(o, belly, cov * clamp(near * 0.9 + cl[1] * 0.45));
    to(o, lining, cov * cl[1] * clamp(0.2 + near * 1.5));
  }, 1100);
  for (let i = 0; i < 70; i++) {
    const x = r() * w, y = r() * hy * 0.8, q = r();
    if (noise(x / S * 0.34, y / S * 0.62) > 0.48) continue;
    c.fillStyle = css("#dcecf0", 0.25 + q * 0.5);
    c.fillRect(x, y, S * 0.0016 + q * S * 0.0022, S * 0.0016 + q * S * 0.0022);
  }
  bloom(c, fx, my, mr * 3.1, "#7fc0c4", 0.5, "screen");
  c.drawImage(moonDisc(mr), fx - mr, my - mr, mr * 2, mr * 2);
  bloom(c, fx - mr * 0.2, my - mr * 0.2, mr * 1.5, "#ffe9b8", 0.2, "screen");
  // Astrolabe drawn on the sky, as on the title plate.
  c.lineWidth = Math.max(0.5, S * 0.0022);
  for (const [k, a0, a1] of [[1.2, 2.5, 6.1], [1.42, 2.75, 6.6], [1.68, 3.2, 6.25]]) {
    c.strokeStyle = css("#d9b06a", 0.5);
    c.beginPath();
    c.arc(fx, my, mr * k, a0, a1);
    c.stroke();
    for (let a = a0; a < a1; a += 0.52) {
      const px = fx + Math.cos(a) * mr * k, py = my + Math.sin(a) * mr * k;
      c.fillStyle = css("#f3cf86", 0.85);
      c.beginPath();
      c.arc(px, py, S * (0.0025 + 0.004 * noise(a, k)), 0, TAU);
      c.fill();
    }
  }
  // Cloud shelves crossing the moon's foot.
  mist(c, w, my + mr * 0.25, S * 0.36, "#4d8d9c", 0.55, S * 0.4, 1);
  mist(c, w, my + mr * 0.1, S * 0.2, "#dbe8dc", 0.5, S * 0.9, 23, S * 1.5);
  mist(c, w, my + mr * 0.7, S * 0.3, "#143546", 0.8, S * 1.2, 2);
  range(c, w, h, S, r, { y: hy + S * 0.02, amp: S * 0.2, seed: 0.21, freq: 0.42, top: "#1f4a5c", low: "#3a7284", dark: "#173a4a", lit: "#4f8b99", strokes: 260, lx: fx });
  mist(c, w, hy - S * 0.09, S * 0.24, "#5b97a4", 0.5, 0, 3);
  const at = range(c, w, h, S, r, { y: hy + S * 0.12, amp: S * 0.2, seed: 0.55, freq: 0.6, top: "#13303f", low: "#2a5a6c", dark: "#0c2230", lit: "#2f6172", strokes: 420, lx: fx });
  // Little keeps on the far ridges give the eye a scale.
  for (const [u, k] of [[-0.62, 1], [0.66, 0.8], [-1.2, 0.9], [1.25, 0.7]]) {
    const x = fx + u * S, y = at(x) + S * 0.012;
    const p = { lit: "#214759", body: "#16333f", shade: "#11293a", dark: "#0e2231" };
    for (const [dx, a, b] of [[-0.02, 0.012, 0.035], [0, 0.016, 0.055], [0.022, 0.011, 0.03]]) tower(c, r, p, [], x + dx * S * k, y, a * S * k, b * S * k, b * S * 0.8 * k, 1);
  }

  // The observatory on its crag.
  c = mid.c;
  const pal = { lit: "#6c93a1", body: "#35586a", shade: "#1f3a4b", dark: "#0e1f2d" },
    glass = [];
  const crag = ["#0a1824", "#18323f", "#35606c", "#86adb0"];
  // It hangs over the valley, roots of broken stone trailing below.
  rocks(c, r, S, [[fx - S * 0.5, hy + S * 0.05], [fx - S * 0.42, hy + S * 0.02], [fx - S * 0.3, hy - S * 0.012], [fx + S * 0.3, hy - S * 0.012], [fx + S * 0.4, hy + S * 0.025], [fx + S * 0.48, hy + S * 0.05]], hy + S * 0.36, crag, 200, -1, (t, q) => {
    const e = Math.sin(Math.PI * t);
    return hy + S * (0.06 + e * 0.1 + 0.13 * noise(t * 0.9 + 0.3, 0.6) * e + q() ** 3 * 0.13 * e);
  });
  citadel(c, r, S, fx, hy, pal, glass, {
    flying: [[-0.11, 0, -0.1, 0.17], [0.13, 0, 0.1, 0.15]],
    towers: [[-0.255, 0.005, 0.034, 0.1, 0.1, 2], [0.285, 0.01, 0.03, 0.085, 0.09, 2], [-0.165, 0, 0.044, 0.17, 0.14, 3], [0.2, 0, 0.04, 0.15, 0.13, 3], [-0.095, 0, 0.05, 0.25, 0.19, 4], [0.125, 0, 0.046, 0.215, 0.17, 4]],
    arcades: [[-0.4, -0.24, 0.03, 0.075, 5], [0.27, 0.4, 0.035, 0.07, 4], [-0.2, 0.22, 0.004, 0.062, 9]],
  });
  dome(c, S, fx + S * 0.012, hy - S * 0.055, S * 0.088, pal, glass);
  c.globalCompositeOperation = "source-atop";
  knife(c, r, 420, [fx - S * 0.42, hy - S * 0.45, fx + S * 0.42, hy + S * 0.02], S * 0.026, S * 0.006, 1.55, tones(["#0f2230", "#2d4f60", "#7ea6ae"], 9, 0.42), (x, y) => 0.2 + noise(x / S * 2.4, y / S * 1.3) * 0.75 - (x - fx) / S * 0.4);
  lay(c, ["#0c1b27", "#38596a", "#a6c6c8"], fx - S * 0.45, hy - S * 0.5, fx + S * 0.45, hy, S * 0.16, -1, 0.3);
  c.globalCompositeOperation = "source-over";
  // Boulders bed the walls into the crag.
  rocks(c, r, S, [[fx - S * 0.47, hy + S * 0.05], [fx - S * 0.39, hy + S * 0.03], [fx - S * 0.25, hy + S * 0.01], [fx - S * 0.12, hy + S * 0.025], [fx + S * 0.05, hy + S * 0.01], [fx + S * 0.2, hy + S * 0.025], [fx + S * 0.33, hy + S * 0.018], [fx + S * 0.45, hy + S * 0.05]], hy + S * 0.13, crag, 120, -1, (t, q) => hy + S * (0.05 + 0.05 * Math.sin(Math.PI * t) + q() * 0.03));
  // Broken pieces adrift.
  for (const [u, d, k] of [[-0.61, 0.12, 0.034], [-0.54, 0.24, 0.02], [0.57, 0.16, 0.03], [0.5, 0.27, 0.018], [-0.36, 0.33, 0.016]]) {
    const x = fx + u * S, y = hy + d * S, q = k * S;
    rocks(c, r, S * 0.5, [[x - q, y], [x - q * 0.4, y - q * 0.45], [x + q * 0.5, y - q * 0.4], [x + q, y]], y + q * 1.8, crag, 6, -1, (t, z) => y + q * (0.2 + 1.5 * Math.sin(Math.PI * t) ** 2 * (0.6 + z() * 0.5)));
  }
  // Falls spilling off the terrace.
  for (const [u, l, q] of [[-0.29, 0.3, 0.014], [0.315, 0.27, 0.012], [-0.245, 0.2, 0.007]]) {
    c.globalAlpha = 0.8;
    cascade(c, fx + u * S, hy + S * 0.028, l * S, q * S, ["#5f94a2", "#93c0c6", "#d3e9e4", "#f4faf0"], r(), 0.1);
    c.globalAlpha = 1;
  }
  rim(mid, w, h, 0, Math.max(0.8, S * 0.0034), glowAt(c, fx, my, S * 0.8, "#fff3cf", 1, 0.55));
  c.globalCompositeOperation = "source-atop";
  c.fillStyle = vertical(c, hy + S * 0.05, hy + S * 0.4, [css("#2f6476", 0), css("#4d8896", 0.85)]);
  c.fillRect(0, hy + S * 0.05, w, S);
  c.globalCompositeOperation = "source-over";
  lights(c, glass, "#ffd98a", "#f08a35", S);

  // The court: colonnade, moonlit floor, broken stone.
  c = front.c;
  const fy = h * (h > w ? 0.83 : 0.865),
    stone = ["#050b14", "#0d1b2a", "#1d3646", "#3f6775", "#9fc2c2"];
  const g = vertical(c, fy - S * 0.01, h, [css("#1f4353"), css("#12293a"), css("#070f1b")]);
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(0, fy + S * 0.012);
  for (let x = 0; x <= w + S * 0.03; x += S * 0.03) c.lineTo(x, fy + (noise(x / S * 2, 0.2) - 0.5) * S * 0.012);
  c.lineTo(w, h);
  c.lineTo(0, h);
  c.fill();
  c.save();
  c.globalCompositeOperation = "source-atop";
  knife(c, r, 380, [0, fy, w, h], S * 0.09, S * 0.008, 0, tones(["#081320", "#1b3949", "#4b7d89"], 9, 0.5), (x, y) => 0.55 - Math.abs(x - fx) / S * 0.55 + (noise(x / S * 1.2, y / S * 4) - 0.5) * 0.9);
  // Moon path on wet marble.
  for (let i = 0; i < 90; i++) {
    const t = r(), y = fy + t * (h - fy), q = S * (0.03 + t * 0.13);
    c.fillStyle = css("#e6f0dc", 0.09 + r() * 0.2);
    c.fillRect(fx + (r() + r() - 1) * q - q * 0.3, y, q * (0.2 + r() * 0.7), Math.max(0.6, S * 0.003 * (0.5 + t)));
  }
  inlay(c, S, fx, fy + (h - fy) * 0.62, S * 0.62, (h - fy) * 0.52, "#e3b566");
  c.restore();
  const wide = Math.max(0, w - S * 0.9) / 2,
    left = [];
  for (let i = 0; i < 4; i++) {
    const k = [1, 0.72, 0.55, 0.44][i];
    left.push([Math.min(fx - S * 0.36, wide * 0.42 + S * 0.05) - S * 0.12 + S * [0, 0.27, 0.45, 0.575][i], fy + S * 0.13 * k * k, S * 0.092 * k, S * 0.68 * k]);
  }
  const shift = Math.min(0, fx - S * 0.36 - left[3][0]);
  for (const o of left) o[0] += shift;
  const wall = arches(S, w, h, r, left, stone, 1);
  c.drawImage(wall.k, 0, 0);
  for (let i = 3; i >= 0; i--) {
    const [x, y, ww, hh] = left[i];
    column(c, r, S, x, y, ww, hh, stone.map((s) => blend(s, "#31606f", i * 0.11)), 1);
    if (i === 1) cloth(c, r, S, x + ww * 0.6, y - hh + S * 0.02, S * 0.075, S * 0.27, "#3b0b14", "#c2333a", "#e8b765", 1);
  }
  // Right: one broken shaft and the fallen drum of another.
  const rx = Math.min(w - S * 0.06, fx + S * 0.62);
  column(c, r, S, rx, fy + S * 0.06, S * 0.085, S * 0.34, stone, -1, 0.2);
  if (w - rx > S * 0.25) column(c, r, S, rx + S * 0.26, fy + S * 0.09, S * 0.1, S * 0.62, stone, -1);
  rocks(c, r, S, [[rx - S * 0.34, h + S * 0.03], ...jag(r, rx - S * 0.24, h, w + S * 0.05, fy + S * 0.03, 7, S * 0.06)], h + 4, ["#050b14", "#13283a", "#335767", "#93b7b8"], 260, -1);
  rocks(c, r, S, [...jag(r, -S * 0.05, fy + S * 0.07, Math.max(S * 0.1, left[1][0] + S * 0.02), h, 5, S * 0.04), [Math.max(S * 0.1, left[1][0] + S * 0.02) + S * 0.1, h + S * 0.03]], h + 4, ["#050b14", "#10222f", "#274957", "#7aa3a8"], 160, 1);
  rim(front, w, h, 0, Math.max(0.8, S * 0.003), glowAt(c, fx, my, S * 1.25, "#eaf4e2", 0.95, 0.6), 0.85);
  finish(c, w, h, S, "#040912", fx, my + S * 0.2, 0.72);
  return {
    S, fx, hy, plates: [back.k, mid.k, front.k],
    banks: [[hy + S * 0.13, S * 0.26, "#7fb4bb", 0.5, 7, 4], [fy - S * 0.13, S * 0.17, "#9cc7c8", 0.4, -11, 5]],
    motes: { n: 34, col: "#d8f0ea", hot: "#ffe2a0", rise: 4, sway: 0.02, size: 0.0026 },
  };
}
function dome(c, S, x, y, R, pal, glass) {
  // Drum
  c.fillStyle = pal.body;
  c.fillRect(x - R * 1.06, y - R * 0.55, R * 1.2, R * 1.2);
  c.fillStyle = pal.shade;
  c.fillRect(x + R * 0.1, y - R * 0.55, R * 0.96, R * 1.2);
  c.fillStyle = pal.lit;
  c.fillRect(x - R * 1.14, y - R * 0.6, R * 2.28, R * 0.09);
  c.fillStyle = pal.dark;
  c.fillRect(x - R * 1.14, y - R * 0.51, R * 2.28, R * 0.06);
  for (let i = -3; i <= 3; i++) glass.push([x + i * R * 0.29, y + R * 0.3, R * 0.13, R * 0.62]);
  const ty = y - R * 0.6;
  const g = c.createRadialGradient(x - R * 0.45, ty - R * 0.75, R * 0.05, x, ty - R * 0.3, R * 1.25);
  ramp(g, [[0, "#c79a5a"], [0.3, "#7d6242"], [0.62, "#34434a"], [1, "#13232f"]]);
  c.fillStyle = g;
  c.beginPath();
  c.ellipse(x, ty, R, R * 1.02, 0, Math.PI, TAU);
  c.fill();
  c.strokeStyle = css("#0e1c27", 0.75);
  c.lineWidth = Math.max(0.5, R * 0.03);
  c.beginPath();
  for (const k of [0.3, 0.62, 0.88]) c.ellipse(x, ty, R * k, R * 1.02, 0, Math.PI, TAU);
  for (const k of [0.35, 0.68]) {
    const e = Math.sqrt(1 - k * k) * R;
    c.moveTo(x - e, ty - R * k);
    c.quadraticCurveTo(x, ty - R * k + R * 0.06, x + e, ty - R * k);
  }
  c.stroke();
  // Open slit with the great telescope run out toward the moon.
  c.fillStyle = "#0a141d";
  c.beginPath();
  c.moveTo(x - R * 0.06, ty);
  c.quadraticCurveTo(x - R * 0.02, ty - R * 0.75, x + R * 0.1, ty - R * 1.03);
  c.lineTo(x + R * 0.36, ty - R * 0.95);
  c.quadraticCurveTo(x + R * 0.36, ty - R * 0.5, x + R * 0.3, ty);
  c.fill();
  c.save();
  c.translate(x + R * 0.12, ty - R * 0.42);
  c.rotate(-0.95);
  const t = c.createLinearGradient(0, -R * 0.13, 0, R * 0.13);
  ramp(t, [[0, "#ffe3a4"], [0.4, "#c18a45"], [1, "#4a2c18"]]);
  c.fillStyle = t;
  c.beginPath();
  for (const s of [-1, 1]) for (const [a, b] of s < 0 ? [[-0.1, 0.05], [0.36, 0.07], [0.36, 0.095], [0.82, 0.115], [0.82, 0.14], [1.2, 0.17]] : [[1.2, 0.17], [0.82, 0.14], [0.82, 0.115], [0.36, 0.095], [0.36, 0.07], [-0.1, 0.05]]) c.lineTo(a * R, s * b * R);
  c.fill();
  c.fillStyle = "#ffe9b0";
  for (const [a, b] of [[0.36, 0.105], [0.8, 0.15], [1.15, 0.185]]) c.fillRect(a * R, -b * R, R * 0.035, b * 2 * R);
  c.fillStyle = "#3a2315";
  for (const [a, b] of [[0.4, 0.105], [0.84, 0.15], [1.19, 0.185]]) c.fillRect(a * R, -b * R, R * 0.03, b * 2 * R);
  c.restore();
}
// Gold astrolabe set into the floor, seen in perspective.
function inlay(c, S, x, y, rx, ry, col) {
  c.save();
  c.translate(x, y);
  c.scale(1, ry / rx);
  c.strokeStyle = css(col, 0.55);
  c.lineWidth = S * 0.0055;
  c.beginPath();
  for (const k of [0.36, 0.7, 0.76, 1]) {
    c.moveTo(rx * k, 0);
    c.arc(0, 0, rx * k, 0, TAU);
  }
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * TAU,
      q = i % 6 ? 0.82 : 0.36;
    c.moveTo(Math.cos(a) * rx * q, Math.sin(a) * rx * q);
    c.lineTo(Math.cos(a) * rx * 0.98, Math.sin(a) * rx * 0.98);
  }
  c.stroke();
  c.restore();
}

// ---- 1. Rime Gardens: a frozen fountain burning cold under the aurora.
function rime(w, h) {
  const r = seeded(23),
    { S, fx, hy } = layout(w, h, 0.64),
    ly = hy - S * 0.13,
    back = plate(w, h),
    mid = plate(w, h),
    front = plate(w, h);
  const deep = rgb("#081527"), low = rgb("#2c6c86"), green = rgb("#6df5cf"), cyan = rgb("#4cc3e8"), violet = rgb("#7a5fd0"),
    cloudy = rgb("#1b3f59");
  let c = back.c;
  sky(c, w, h, S, fx, ly, r, (u, v, o) => {
    const up = clamp(-v / 0.62);
    set(o, low);
    to(o, deep, smooth(0.02, 0.8, up));
    cloud(u, v, 0.61, 0.3, 0.8, cl);
    to(o, cloudy, smooth(0.45, 0.75, cl[0]) * 0.55 * (1 - up * 0.5));
    // Curtains: a wandering hem, sharp below, combed upward into rays.
    for (let i = 0; i < 3; i++) {
      const wave = (noise(u * 0.2 + i * 0.37, 0.13 + i * 0.29) - 0.5) * 0.62 + Math.sin(u * 2.1 + i * 2) * 0.05,
        hem = -0.2 - i * 0.13 + wave,
        d = hem - v;
      if (d < -0.02) continue;
      const ray = noise(u * 1.9 + wave * 2 + i * 0.3, 0.4 + i * 0.1 + v * 0.05),
        fold = noise(u * 0.55 + i * 0.21, 0.77),
        k = smooth(-0.02, 0.025, d) * Math.exp(-d * (4.2 - fold * 2)) * (0.25 + ray * 1.15) * smooth(0.25, 0.7, fold) * (1 - i * 0.2);
      to(o, green, clamp(k * Math.exp(-d * 5) * 0.95));
      to(o, cyan, clamp(k * 0.55 * Math.exp(-d * 1.6)));
      to(o, violet, clamp(k * smooth(0.05, 0.26, d) * 1.5));
    }
  }, 900);
  for (let i = 0; i < 110; i++) {
    const q = r();
    c.fillStyle = css("#e8f6ff", 0.2 + q * 0.6);
    const s = S * (0.0014 + q * q * 0.003);
    c.fillRect(r() * w, r() * hy * 0.75, s, s);
  }
  // Snow peaks take the aurora on one flank.
  range(c, w, h, S, r, { y: hy + S * 0.03, amp: S * 0.36, seed: 0.44, freq: 0.36, top: "#a9d3dc", low: "#7fb7c6", dark: "#7fb2c2", lit: "#eefcfb", shade: "#3d7390", rock: "#2b566f", snow: true, grain: 0.5, relief: 0.7, lx: fx });
  mist(c, w, hy - S * 0.1, S * 0.2, "#9fd0da", 0.6, 0, 6);
  // Palace, sunk in the haze behind the garden.
  const far = { lit: "#a9d5de", body: "#5c91a8", shade: "#41738d", dark: "#315f79" },
    glow = [];
  citadel(c, r, S, fx, hy + S * 0.02, far, glow, {
    flying: [[-0.08, 0, -0.08, 0.13], [0.08, 0, 0.08, 0.13]],
    towers: [[-0.27, 0, 0.026, 0.09, 0.12, 2], [0.27, 0, 0.026, 0.09, 0.12, 2], [-0.17, 0, 0.034, 0.15, 0.17, 3], [0.17, 0, 0.034, 0.15, 0.17, 3], [-0.075, 0, 0.036, 0.2, 0.2, 3], [0.075, 0, 0.036, 0.2, 0.2, 3], [0, 0, 0.056, 0.27, 0.25, 4]],
    arcades: [[-0.34, 0.34, 0.01, 0.06, 13]],
  });
  lights(c, glow, "#f2ffff", "#8fe6f0", S);
  mist(c, w, hy - S * 0.1, S * 0.2, "#a8d8df", 0.75, S * 0.7, 7);

  // Garden floor, clipped yews and the fountain.
  c = mid.c;
  c.fillStyle = vertical(c, hy, h, [css("#8fc3cf"), css("#4f8aa3"), css("#1f4a68"), css("#0f2a45")]);
  c.beginPath();
  c.moveTo(0, h);
  for (let x = 0; x <= w + S * 0.03; x += S * 0.03) c.lineTo(x, hy + S * 0.035 + (noise(x / S * 1.1, 0.8) - 0.5) * S * 0.03);
  c.lineTo(w, h);
  c.fill();
  c.globalCompositeOperation = "source-atop";
  knife(c, r, 620, [0, hy, w, h], S * 0.12, S * 0.012, (x, y) => (noise(x / S * 0.7, y / S * 2) - 0.5) * 0.8, tones(["#173c5a", "#4d8ba5", "#c9eef0"], 10, 0.5), (x, y) => 0.62 - ((y - hy) / (h - hy)) * 0.42 - Math.abs(x - fx) / S * 0.22 + (noise(x / S * 1.1, y / S * 2.6) - 0.5) * 1.1);
  // Light from the crystal runs down the wind-polished ice.
  for (let i = 0; i < 260; i++) {
    const t = r() ** 0.8,
      y = hy + S * 0.1 + t * (h - hy - S * 0.1),
      q = S * (0.05 + t * 0.2),
      x = fx + (r() + r() + r() - 1.5) * q * 1.1,
      l = q * (0.12 + r() * 0.4);
    c.fillStyle = css(r() < 0.4 ? "#eaffff" : "#8fe2ee", (0.1 + r() * 0.32) * (1 - t * 0.5));
    c.beginPath();
    c.ellipse(x, y, l, Math.max(0.5, S * 0.0022 * (0.6 + t)), (r() - 0.5) * 0.1, 0, TAU);
    c.fill();
  }
  c.globalCompositeOperation = "source-over";
  for (let i = 0; i < 5; i++)
    for (const s of [-1, 1]) {
      const k = 0.3 + i * i * 0.05 + i * 0.075,
        x = fx + s * S * (0.16 + i * 0.085 + i * i * 0.028),
        y = hy + S * (0.055 + i * 0.03 + i * i * 0.012);
      yew(c, r, S, x, y, S * 0.15 * k, S * 0.42 * k, i / 4, s);
    }
  fountain(c, r, S, fx, hy + S * 0.155, S * 0.2);
  bloom(c, fx, ly, S * 0.4, "#5fdcf5", 0.28);
  bloom(c, fx, hy + S * 0.19, S * 0.3, "#6fe0f5", 0.22);

  // Foreground arcade framing the view.
  c = front.c;
  const half = Math.min(S * 0.56, w * 0.43),
    pier = S * 0.14,
    spring = hy - S * 0.13,
    crown = Math.max(S * 0.045, spring - half * 0.95),
    span = half * 2 + pier;
  c.fillStyle = "#12273b";
  c.fillRect(0, 0, w, h);
  c.globalCompositeOperation = "destination-out";
  const arches = [];
  for (let i = -3; i <= 3; i++) {
    const x = fx + i * span;
    if (x + half < 0 || x - half > w) continue;
    arches.push(x);
    c.beginPath();
    pointed(c, x, spring, half, crown, h + 9);
    c.fill();
  }
  c.globalCompositeOperation = "source-atop";
  lay(c, ["#081320", "#15304a", "#2f5a76", "#7fb6c8"], 0, 0, w, h, S * 0.34, -1, 1, 0.7);
  courses(c, 0, 0, w, h, S * 0.05, css("#06101c", 0.7), css("#7fb4c8", 0.22));
  c.fillStyle = vertical(c, 0, spring + S * 0.2, [css("#07111e", 0.65), css("#07111e", 0.1), css("#07111e", 0.3)]);
  c.fillRect(0, 0, w, h);
  // Moulded orders round each opening.
  for (const x of arches)
    for (const [k, col, a, lw] of [[0.016, "#0a1522", 0.9, 0.012], [0.032, "#4d7d95", 0.75, 0.012], [0.05, "#0b1725", 0.9, 0.012], [0.07, "#3c6a83", 0.7, 0.016], [0.092, "#0a1522", 0.8, 0.01]]) {
      c.strokeStyle = css(col, a);
      c.lineWidth = S * lw;
      c.beginPath();
      pointed(c, x, spring, half + S * k, crown - S * k * 1.5, h + 20);
      c.stroke();
    }
  for (const x of [...arches, arches[0] - span]) {
    // Every pier is a cluster of round shafts, lit from the fountain.
    const px = x + half + pier / 2,
      to = px < fx ? 1 : -1;
    c.fillStyle = "#081422";
    c.fillRect(px - pier / 2 - 1, spring, pier + 2, h);
    for (const [u, q] of [[-0.41, 0.17], [0.41, 0.17], [-0.23, 0.22], [0.23, 0.22], [0, 0.34]]) {
      const a = px + (u - q / 2) * pier,
        k = clamp(0.6 + u * to),
        shaft = c.createLinearGradient(to > 0 ? a : a + q * pier, 0, to > 0 ? a + q * pier : a, 0);
      ramp(shaft, [[0, "#07121f"], [0.35, css(blend("#0f2436", "#1f4660", k))], [0.74, css(blend("#1d4058", "#7fb6c8", k))], [0.88, css(blend("#2b5870", "#a9d9e2", k))], [1, "#16344b"]]);
      c.fillStyle = shaft;
      c.fillRect(a, spring, q * pier, h);
    }
    c.fillStyle = vertical(c, spring, spring + S * 0.12, [css("#050d18", 0.8), css("#050d18", 0)]);
    c.fillRect(px - pier / 2 - 1, spring, pier + 2, S * 0.12);
    c.fillStyle = "#0c1a29";
    c.fillRect(px - pier * 0.56, spring + S * 0.012, pier * 1.12, S * 0.02);
    c.fillStyle = "#5b8ea4";
    c.fillRect(px - pier * 0.56, spring - S * 0.012, pier * 1.12, S * 0.022);
  }
  c.globalCompositeOperation = "source-atop";
  lay(c, ["#050d18", "#1c3c56", "#8ab9c8"], 0, 0, w, h, S * 0.26, 1, 0.26);
  c.globalCompositeOperation = "source-over";
  rim(front, w, h, 0, -Math.max(1, S * 0.0042), glowAt(c, fx, ly, S * 1.1, "#c9fbff", 1, 0.6), 0.9);
  const lit = css("#eaffff", 0.95),
    body = css("#5fa6bf", 0.9);
  for (const x of arches) {
    const pts = [];
    for (let i = 0; i < 46; i++) {
      const t = 0.03 + 0.94 * r(),
        s = r() < 0.5 ? -1 : 1,
        q = 1 - t,
        // quadratic from spring to crown
        qx = q * q * half + 2 * q * t * half * 0.94 + 0,
        qy = q * q * spring + 2 * q * t * (crown + (spring - crown) * 0.3) + t * t * crown;
      pts.push([x + s * qx, qy + S * 0.004]);
    }
    icicles(c, r, pts, S * 0.17, S * 0.0075, lit, body);
    // Snow lying on the capitals.
    for (const px of [x - half - pier / 2, x + half + pier / 2]) {
      c.fillStyle = vertical(c, spring - S * 0.035, spring, ["#e6f8f8", "#8fc3d0"]);
      c.beginPath();
      c.moveTo(px - pier * 0.6, spring - S * 0.008);
      for (let i = 0; i <= 14; i++) {
        const t = i / 14;
        c.lineTo(px + pier * (t * 1.2 - 0.6), spring - S * (0.008 + 0.03 * Math.sin(Math.PI * t) ** 0.6 * (0.45 + noise(px * 0.013 + t * 0.8, 0.4))));
      }
      c.lineTo(px + pier * 0.6, spring - S * 0.004);
      c.fill();
    }
  }
  // Drifted snow and rose canes along the sill.
  const sill = h - S * 0.05;
  for (const s of [-1, 1]) cane(c, r, S, fx + s * half * 0.93, h - S * 0.02, -s);
  c.fillStyle = vertical(c, sill - S * 0.05, h, ["#a9d9e2", "#4a86a1", "#16354f"]);
  c.beginPath();
  c.moveTo(0, h);
  for (let x = 0; x <= w + 4; x += 4) {
    const d = Math.abs(x - fx) / half;
    c.lineTo(x, sill + S * 0.05 - S * 0.1 * smooth(0.35, 1.05, d) + (noise(x / S, 0.3) - 0.5) * S * 0.04);
  }
  c.lineTo(w, h);
  c.fill();
  finish(c, w, h, S, "#050c18", fx, ly + S * 0.1, 0.55);
  return {
    S, fx, hy, plates: [back.k, mid.k, front.k],
    banks: [[hy - S * 0.03, S * 0.13, "#c8eef2", 0.5, 6, 8], [h - S * 0.24, S * 0.2, "#bfe9f0", 0.26, -9, 9]],
    motes: { n: 70, col: "#f2ffff", hot: "#9ff0ff", rise: -13, sway: 0.03, size: 0.0032 },
  };
}
function pointed(c, x, spring, half, crown, y) {
  const k = crown + (spring - crown) * 0.3;
  c.moveTo(x - half, y);
  c.lineTo(x - half, spring);
  c.quadraticCurveTo(x - half * 0.94, k, x, crown);
  c.quadraticCurveTo(x + half * 0.94, k, x + half, spring);
  c.lineTo(x + half, y);
  c.closePath();
}
// Clipped yew under snow: dark needles, loaded boughs, cold light on one side.
function yew(c, r, S, x, y, w, h, near, side) {
  const base = blend("#2b5f74", "#071a29", near),
    ts = tones([blend(base, "#000814", 0.3), base, blend(base, "#4c8ca0", 0.55), blend("#9fcfd8", "#dff8f8", near)], 12, 0.92);
  for (let i = 0; i < 9; i++) {
    // Shadow raked away from the crystal across the snow.
    const t = i / 8;
    c.fillStyle = css("#0a2236", 0.13);
    c.beginPath();
    c.ellipse(x + side * w * (0.1 + t * 0.75), y + w * (0.03 + t * 0.1) * (0.5 + r()), w * (0.62 - t * 0.3), w * (0.1 - t * 0.05), side * 0.13, 0, TAU);
    c.fill();
  }
  const tiers = 9,
    n = Math.round(12 + near * 16 + w / 7);
  for (let i = 0; i <= tiers; i++) {
    const t = (i + 0.4) / (tiers + 0.4),
      py = y - h * (1 - t),
      e = w * 0.52 * t ** 0.8 * (0.86 + 0.28 * noise(x * 0.13 + i * 0.31, 0.2)),
      d = (h / tiers) * 0.95;
    // Needles sweep out and down; snow loads the top of each bough.
    for (let pass = 0; pass < 2; pass++)
      for (let j = 0; j < n; j++) {
        const u = r() * 2 - 1,
          sx = x + u * e * 0.5,
          l = d * (0.5 + r() * 0.75) * (pass ? 0.62 : 1),
          ex = sx + u * e * 0.75,
          ey = py + l * (0.55 + Math.abs(u) * 0.5) - pass * d * 0.12,
          v = pass ? 0.62 - u * side * 0.3 + (r() - 0.5) * 0.5 : 0.26 - u * side * 0.2 + (r() - 0.5) * 0.3,
          q = w * (pass ? 0.05 : 0.035) * (0.6 + r()) * (0.25 + 0.75 * t);
        if (pass && r() < 0.35) continue;
        c.fillStyle = ts[Math.round(clamp(v) * 11)];
        c.beginPath();
        c.moveTo(sx, Math.max(y - h * 1.04 + Math.abs(sx - x) * 2, py - d * 0.35));
        c.quadraticCurveTo((sx + ex) / 2 + q, py - pass * d * 0.05, ex, ey);
        c.quadraticCurveTo((sx + ex) / 2 - q, py + d * 0.18, sx - q, py - d * 0.2);
        c.fill();
      }
  }
}
function fountain(c, r, S, x, y, R) {
  const lit = css("#f0ffff", 0.95),
    body = css("#58a9c4", 0.92);
  const bowl = (yy, rx, d) => {
    const g = c.createLinearGradient(x - rx, 0, x + rx, 0);
    ramp(g, [[0, "#1c425c"], [0.3, "#4d8aa2"], [0.5, "#9fdbe5"], [0.68, "#4d8aa2"], [1, "#173a54"]]);
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(x - rx, yy);
    c.bezierCurveTo(x - rx * 0.8, yy + d, x - rx * 0.24, yy + d, x - rx * 0.16, yy + d * 1.5);
    c.lineTo(x + rx * 0.16, yy + d * 1.5);
    c.bezierCurveTo(x + rx * 0.24, yy + d, x + rx * 0.8, yy + d, x + rx, yy);
    c.fill();
    c.fillStyle = "#c9f5f8";
    c.beginPath();
    c.ellipse(x, yy, rx, rx * 0.13, 0, 0, TAU);
    c.fill();
    c.fillStyle = "#6fc6da";
    c.beginPath();
    c.ellipse(x, yy + rx * 0.02, rx * 0.86, rx * 0.085, 0, 0, TAU);
    c.fill();
    const pts = Array.from({ length: 22 }, () => {
      const a = r() * Math.PI;
      return [x + Math.cos(a) * rx * 0.97, yy + Math.sin(a) * rx * 0.13];
    });
    icicles(c, r, pts, d * 2.6, rx * 0.028, lit, body);
  };
  c.fillStyle = "#1c425c";
  c.beginPath();
  c.ellipse(x, y + R * 0.1, R * 1.25, R * 0.2, 0, 0, TAU);
  c.fill();
  c.fillStyle = "#8fd2de";
  c.beginPath();
  c.ellipse(x, y + R * 0.04, R * 1.25, R * 0.19, 0, 0, TAU);
  c.fill();
  c.fillStyle = "#3f87a0";
  c.beginPath();
  c.ellipse(x, y + R * 0.055, R * 1.1, R * 0.145, 0, 0, TAU);
  c.fill();
  const shaft = c.createLinearGradient(x - R * 0.24, 0, x + R * 0.24, 0);
  ramp(shaft, [[0, "#1c425c"], [0.38, "#8fd0dc"], [0.5, "#d9f8f8"], [0.62, "#5f9fb5"], [1, "#143650"]]);
  c.fillStyle = shaft;
  c.beginPath();
  c.moveTo(x - R * 0.26, y + R * 0.06);
  c.bezierCurveTo(x - R * 0.22, y - R * 0.12, x - R * 0.07, y - R * 0.1, x - R * 0.12, y - R * 0.3);
  c.lineTo(x - R * 0.1, y - R * 0.9);
  c.lineTo(x + R * 0.1, y - R * 0.9);
  c.lineTo(x + R * 0.12, y - R * 0.3);
  c.bezierCurveTo(x + R * 0.07, y - R * 0.1, x + R * 0.22, y - R * 0.12, x + R * 0.26, y + R * 0.06);
  c.fill();
  bowl(y - R * 0.52, R * 0.82, R * 0.17);
  bowl(y - R * 0.98, R * 0.48, R * 0.12);
  // The burning crystal: the brightest thing in the garden.
  bloom(c, x, y - R * 1.4, R * 1.25, "#5fdcf5", 0.5);
  for (const [a, l, q, dx] of [[-0.62, 0.34, 0.06, -0.13], [0.7, 0.28, 0.055, 0.14], [0.3, 0.52, 0.07, 0.12], [-0.33, 0.6, 0.075, -0.1], [0.1, 0.86, 0.085, 0.07], [-0.12, 0.74, 0.08, -0.05], [-0.02, 1.2, 0.1, 0]]) {
    c.save();
    c.translate(x + dx * R, y - R * 0.96);
    c.rotate(a);
    c.scale(R, R);
    const face = (pts, top, foot) => {
      c.fillStyle = vertical(c, -l, 0.05, [top, foot]);
      c.beginPath();
      pts.forEach((p) => c.lineTo(p[0], p[1]));
      c.fill();
    };
    face([[-q, -l * 0.74], [-q * 0.25, -l], [q * 0.1, -l * 0.68], [q * 0.05, 0.06], [-q * 0.7, 0]], "#ffffff", "#54bcd8");
    face([[q * 0.1, -l * 0.68], [-q * 0.25, -l], [q, -l * 0.78], [q * 0.75, 0], [q * 0.05, 0.06]], "#8fe6f4", "#1d6f98");
    c.strokeStyle = css("#ffffff", 0.75);
    c.lineWidth = 0.008;
    c.beginPath();
    c.moveTo(-q * 0.25, -l);
    c.lineTo(q * 0.1, -l * 0.68);
    c.lineTo(q * 0.05, 0.02);
    c.stroke();
    c.restore();
  }
  bloom(c, x, y - R * 1.5, R * 0.55, "#bff4ff", 0.28);
}
// Frozen briar with a few blood-red roses: the one warm note in the garden.
function cane(c, r, S, x, y, dir) {
  const berries = [],
    grow = (px, py, a, l, q) => {
      const ex = px + Math.cos(a) * l,
        ey = py + Math.sin(a) * l,
        mx = (px + ex) / 2 + Math.sin(a) * l * (r() - 0.5) * 0.5,
        my = (py + ey) / 2 - Math.cos(a) * l * (r() - 0.5) * 0.5;
      for (const [o, col, k] of [[0, "#07131f", 1], [-q * 0.3, "#7fb3c4", 0.4]]) {
        c.strokeStyle = col;
        c.lineWidth = q * k;
        c.beginPath();
        c.moveTo(px, py + o);
        c.quadraticCurveTo(mx, my + o, ex, ey + o);
        c.stroke();
      }
      if (l < S * 0.035) return void berries.push([ex, ey]);
      if (r() < 0.55) berries.push([mx + (r() - 0.5) * q * 3, my + q]);
      grow(ex, ey, a + 0.25 + r() * 0.4, l * (0.62 + r() * 0.14), q * 0.68);
      grow(ex, ey, a - 0.2 - r() * 0.45, l * (0.6 + r() * 0.16), q * 0.66);
    };
  c.lineCap = "round";
  grow(x, y, -Math.PI / 2 + dir * 0.35, S * 0.09, S * 0.009);
  grow(x + dir * S * 0.05, y, -Math.PI / 2 + dir * 0.75, S * 0.075, S * 0.007);
  for (const [bx, by] of berries) {
    const q = S * (0.0045 + r() * 0.003);
    for (const [dx, dy, k, col] of [[0, 0, 1, "#5d0d1a"], [-0.12, -0.14, 0.78, "#b8222e"], [-0.3, -0.36, 0.3, "#ffb9ac"]]) {
      c.fillStyle = col;
      c.beginPath();
      c.arc(bx + dx * q, by + dy * q, q * k, 0, TAU);
      c.fill();
    }
  }
}

// ---- 2. Caldera: a black citadel at the mouth of the fire.
function caldera(w, h) {
  const r = seeded(37),
    { S, fx, hy } = layout(w, h, 0.62),
    ly = hy + S * 0.02,
    back = plate(w, h),
    mid = plate(w, h),
    front = plate(w, h);
  const soot = rgb("#120a12"), ash = rgb("#3a1820"), fire = rgb("#e8622a"), gold = rgb("#ffc46a"), smoke = rgb("#1c1018");
  let c = back.c;
  sky(c, w, h, S, fx, ly, r, (u, v, o) => {
    const l = Math.hypot(u * 0.75, v),
      near = Math.exp(-l * 2.1);
    set(o, soot);
    to(o, ash, clamp(1.1 - l * 0.95));
    to(o, fire, clamp(near * 1.05));
    to(o, gold, clamp(near * near * 1.1));
    cloud(u, v, 0.37, 0.36, 0.52, cl);
    const cov = smooth(0.38, 0.62, cl[0]);
    to(o, smoke, cov * clamp(0.92 - near * 0.55));
    to(o, fire, cov * cl[1] * clamp(0.18 + near * 1.3));
    to(o, gold, cov * cl[1] * cl[1] * clamp(near * 1.8 - 0.1));
  }, 1100);
  // A dead sun behind the keep.
  const sr = S * 0.17,
    sy = hy - S * 0.36;
  bloom(c, fx, sy, sr * 2.6, "#ff7a38", 0.7);
  c.save();
  c.globalCompositeOperation = "lighter";
  for (let i = 0; i < 240; i++) {
    // Corona: fine plumes, longest along the equator.
    const a = r() * TAU,
      l = sr * (1.08 + (0.16 + 0.75 * Math.cos(a) ** 2 * r()) * r() * 1.5),
      e = 0.01 + r() * 0.035,
      b = a + (r() - 0.5) * 0.16;
    c.fillStyle = css(r() < 0.5 ? "#ffb45e" : "#e85a24", 0.025 + r() * 0.06);
    c.beginPath();
    c.moveTo(fx + Math.cos(a - e) * sr * 0.98, sy + Math.sin(a - e) * sr * 0.98);
    c.quadraticCurveTo(fx + Math.cos(a) * sr * 1.2, sy + Math.sin(a) * sr * 1.2, fx + Math.cos(b) * l, sy + Math.sin(b) * l);
    c.lineTo(fx + Math.cos(a + e) * sr * 0.98, sy + Math.sin(a + e) * sr * 0.98);
    c.fill();
  }
  c.restore();
  c.fillStyle = "#ffe2a4";
  c.beginPath();
  c.arc(fx - sr * 0.008, sy - sr * 0.012, sr * 1.008, 0, TAU);
  c.fill();
  bloom(c, fx - sr * 0.64, sy - sr * 0.78, sr * 0.75, "#fff1cf", 1);
  c.fillStyle = "#1d0c12";
  c.beginPath();
  c.arc(fx + sr * 0.015, sy + sr * 0.03, sr * 0.985, 0, TAU);
  c.fill();
  mist(c, w, sy - sr * 0.1, S * 0.3, "#7a2a22", 0.55, S * 0.5, 11);
  range(c, w, h, S, r, { y: hy + S * 0.03, amp: S * 0.26, seed: 0.83, freq: 0.55, top: "#5a2524", low: "#b04a28", dark: "#3f181d", lit: "#d2672f", lx: fx });
  mist(c, w, hy - S * 0.12, S * 0.24, "#e07a3a", 0.42, 0, 12);

  // Crater floor and river, then the spire of rock that carries the keep.
  c.fillStyle = "#1a0c12";
  c.fillRect(0, hy + S * 0.02, w, h);
  for (let i = 0, y = hy + S * 0.02; y < h; i++) {
    // Cracked floor, its slabs growing toward the viewer.
    const d = S * (0.05 + i * 0.035);
    lay(c, ["#0a0509", "#241016", "#5a2820", "#b3552e"], -i * S * 0.13 - S * 0.2, y, w + S * 0.4, y + d, S * (0.24 + i * 0.13), -1, 1, d / (S * (0.24 + i * 0.13)));
    y += d;
  }
  c.fillStyle = vertical(c, hy + S * 0.02, h, [css("#b04a28", 0.85), css("#5a2018", 0.3), css("#0a0509", 0.55)]);
  c.fillRect(0, hy + S * 0.02, w, h);
  mist(c, w, hy - S * 0.07, S * 0.16, "#d9783e", 0.75, S * 0.3, 15);
  river(c, r, S, w, h, fx, hy);
  c = mid.c;
  const pal = { lit: "#7a3a30", body: "#2c161c", shade: "#190c13", dark: "#0a0509" },
    glass = [];
  rocks(c, r, S, [[fx - S * 0.36, hy + S * 0.13], [fx - S * 0.27, hy + S * 0.02], [fx - S * 0.21, hy - S * 0.07], [fx - S * 0.1, hy - S * 0.1], [fx + S * 0.12, hy - S * 0.1], [fx + S * 0.2, hy - S * 0.06], [fx + S * 0.29, hy + S * 0.03], [fx + S * 0.37, hy + S * 0.13]], hy + S * 0.16, ["#0a0509", "#1d0e14", "#4a2020", "#c65b30"], 220, -1, (t, q) => hy + S * (0.115 + 0.03 * Math.sin(Math.PI * t) + q() * 0.018));
  citadel(c, r, S, fx, hy - S * 0.09, pal, glass, {
    flying: [[-0.05, 0, -0.08, 0.15], [0.055, 0, 0.085, 0.14]],
    towers: [[-0.17, 0.02, 0.03, 0.1, 0.12, 2], [0.175, 0.025, 0.028, 0.085, 0.11, 2], [-0.108, 0, 0.038, 0.17, 0.17, 3], [0.112, 0, 0.036, 0.15, 0.16, 3], [-0.05, 0, 0.04, 0.23, 0.2, 4], [0.056, 0, 0.038, 0.21, 0.19, 4], [0.002, 0, 0.056, 0.3, 0.27, 5]],
    arcades: [[-0.2, 0.2, 0.012, 0.055, 9]],
  });
  c.globalCompositeOperation = "source-atop";
  c.fillStyle = vertical(c, hy - S * 0.5, hy + S * 0.16, [css("#120910", 0.35), css("#120910", 0), css("#a83c20", 0.22), css("#d2552a", 0.5)]);
  c.fillRect(0, hy - S * 0.5, w, S * 0.7);
  c.globalCompositeOperation = "source-over";
  // Fire falling from the gate.
  for (const [u, y0, l, q] of [[-0.004, -0.085, 0.215, 0.034], [-0.135, -0.05, 0.16, 0.013], [0.15, -0.04, 0.16, 0.016]]) fall(c, r, fx + u * S, hy + y0 * S, l * S, q * S);
  // Crater walls close in on both sides.
  for (const s of [-1, 1]) {
    const x0 = fx + s * S * 0.5,
      x1 = s < 0 ? -S * 0.05 : w + S * 0.05,
      pts = [[x0, hy + S * 0.16], [x0 + s * S * 0.05, hy + S * 0.02], [x0 + s * S * 0.13, hy - S * 0.1], [x0 + s * S * 0.2, hy - S * 0.13], [x0 + s * S * 0.27, hy - S * 0.27], [x0 + s * S * 0.4, hy - S * 0.36]].filter((p) => (s < 0 ? p[0] > x1 : p[0] < x1));
    pts.push([x1, hy - S * (0.2 + pts.length * 0.045)]);
    if (s < 0) pts.reverse();
    rocks(c, r, S, pts, hy + S * 0.24, ["#0b060a", "#1d0e14", "#4b2021", "#d06433"], 260, s, (t, q) => hy + S * (0.17 + 0.05 * noise(t * 1.3, 0.3) + q() * 0.02));
    for (const [u, y0, l, q] of [[0.16, -0.1, 0.27, 0.02], [0.33, -0.3, 0.47, 0.026]]) if (x0 + s * u * S > 0 && x0 + s * u * S < w) fall(c, r, x0 + s * u * S, hy + y0 * S, l * S, q * S);
  }
  rim(mid, w, h, 0, Math.max(0.8, S * 0.0034), glowAt(c, fx, hy - S * 0.25, S * 0.8, "#ffb869", 1, 0.55), 0.95);
  lights(c, glass, "#fff0b4", "#ff7a2c", S);
  bloom(c, fx, hy + S * 0.11, S * 0.42, "#ff7a30", 0.5);

  // Foreground: black glass rock, lit from below by the river.
  c = front.c;
  const fy = h - S * 0.17,
    pr = ["#050307", "#140a10", "#34161a", "#e0692f"];
  rocks(c, r, S, [...jag(r, -S * 0.05, fy - S * 0.24, fx - S * 0.3, h - S * 0.02, 7, S * 0.06), [fx - S * 0.16, h + S * 0.03]], h + 5, pr, 330, 1);
  rocks(c, r, S, [[fx + S * 0.16, h + S * 0.03], ...jag(r, fx + S * 0.3, h - S * 0.02, w + S * 0.05, fy - S * 0.16, 7, S * 0.06)], h + 5, pr, 330, -1);
  // A dead brazier-pylon with the court's crimson still flying.
  const bx = Math.max(S * 0.12, fx - S * 0.68);
  column(c, r, S, bx, fy + S * 0.02, S * 0.07, S * 0.52, ["#060308", "#170b11", "#34171b", "#8a3a28", "#ff9d55"], 1);
  cloth(c, r, S, bx + S * 0.045, fy - S * 0.44, S * 0.1, S * 0.3, "#3a070d", "#d5312c", "#ffbf66", 1);
  c.fillStyle = "#120a0e";
  c.beginPath();
  c.moveTo(bx - S * 0.075, fy - S * 0.54);
  c.quadraticCurveTo(bx, fy - S * 0.43, bx + S * 0.075, fy - S * 0.54);
  c.fill();
  flame(c, r, bx, fy - S * 0.525, S * 0.12);
  const rx = Math.min(w - S * 0.09, fx + S * 0.66);
  column(c, r, S, rx, fy + S * 0.05, S * 0.08, S * 0.36, ["#060308", "#170b11", "#34171b", "#8a3a28", "#ff9d55"], -1, 0.2);
  rim(front, w, h, 0, Math.max(0.8, S * 0.0036), glowAt(c, fx, hy + S * 0.15, S * 1.05, "#ff9a4a", 1, 0.45), 0.55);
  finish(c, w, h, S, "#080408", fx, hy - S * 0.12, 0.72);
  return {
    S, fx, hy, plates: [back.k, mid.k, front.k],
    banks: [[hy + S * 0.05, S * 0.17, "#f08a48", 0.34, 8, 13], [h - S * 0.3, S * 0.24, "#5a1f1f", 0.42, -12, 14]],
    motes: { n: 90, col: "#e8622a", hot: "#ffc069", rise: 22, sway: 0.04, size: 0.0022, add: true },
  };
}
function fall(c, r, x, y, l, q) {
  bloom(c, x, y + l * 0.7, l * 0.6, "#ff6a26", 0.36);
  cascade(c, x, y, l, q * 1.25, ["#5a130e", "#a82c14", "#ec5a1e", "#ff9d3c", "#ffd27a", "#fff0bd"], r());
  bloom(c, x, y + l, q * 4, "#ffb050", 0.75);
  bloom(c, x, y + l * 0.97, q * 1.8, "#fff0c0", 0.6);
}
function river(c, r, S, w, h, fx, hy) {
  const y0 = hy + S * 0.1,
    mid = (t) => fx + S * (0.2 * Math.sin(t * 4.4 + 0.2) * (0.35 + t) - 0.02),
    half = (t) => S * (0.075 + 0.02 * Math.sin(t * 9) + t * t * 0.27),
    body = (k, wob) => {
      c.beginPath();
      for (const s of [-1, 1])
        for (let i = 0; i <= 40; i++) {
          const t = (s < 0 ? i : 40 - i) / 40;
          c.lineTo(mid(t) + s * half(t) * k + (noise(t * 2.2 + wob, 0.35 + s * 0.25) - 0.5) * S * 0.07 * (0.3 + t), y0 + t * (h - y0 + 4));
        }
      c.closePath();
    };
  // Heat on the banks, then the river itself.
  for (const [k, a] of [[1.9, 0.1], [1.5, 0.14], [1.2, 0.2]]) {
    body(k, 7);
    c.fillStyle = css("#e0561f", a);
    c.fill();
  }
  lava(c, w, h, y0, S, mid, half);
  c.save();
  c.globalCompositeOperation = "lighter";
  body(0.55, 7.4);
  c.fillStyle = css("#ff7a2a", 0.16);
  c.fill();
  c.restore();
}
function flame(c, r, x, y, s) {
  bloom(c, x, y - s * 0.45, s * 2.3, "#ff7a2c", 0.65);
  c.save();
  for (let i = 0; i < 60; i++) {
    const f = i / 60,
      e = (r() + r() - 1) * s * 0.46 * (1 - f * 0.55),
      l = s * (0.4 + r() * 0.85) * (1 - Math.abs(e / s) * 1.1) * (1.15 - f * 0.55),
      n = s * (0.03 + r() * 0.05),
      b = (r() - 0.35) * s * 0.3;
    c.fillStyle = css(["#a82c14", "#e85a1e", "#ff8f34", "#ffc869", "#fff4cf"][Math.min(4, (f * 5) | 0)], 0.62);
    c.beginPath();
    c.moveTo(x + e - n, y);
    c.bezierCurveTo(x + e - n * 2.2, y - l * 0.4, x + e * 0.4 + b * 0.2, y - l * 0.6, x + e * 0.5 + b, y - l);
    c.bezierCurveTo(x + e * 0.6 + b * 0.7 + n, y - l * 0.6, x + e + n * 2.4, y - l * 0.35, x + e + n, y);
    c.fill();
  }
  c.restore();
}

const paint = [mooncourt, rime, caldera];
const scenes = new Map();
// Drifting motes: a pure function of t, so a still frame is always the same.
function motes(c, w, h, S, m, t) {
  const r = seeded(97),
    ts = [css(m.col, 0.35), css(m.col, 0.65), css(m.hot, 0.9)];
  c.save();
  if (m.add) c.globalCompositeOperation = "lighter";
  for (let i = 0; i < m.n; i++) {
    const z = r(),
      speed = m.rise * (0.4 + z) * (S / 360),
      span = h * 1.1,
      y0 = r() * span - speed * t,
      y = (((y0 % span) + span) % span) - h * 0.05,
      x = ((r() * w + Math.sin(t * (0.3 + z * 0.5) + i) * S * m.sway + t * 3 * (S / 360) * z) % w + w) % w,
      q = Math.max(0.5, S * m.size * (0.3 + z * z * 1.3));
    c.fillStyle = ts[(z * 2.99) | 0];
    c.beginPath();
    c.ellipse(x, y, q, m.add ? q * 2.2 : q, 0.5 + z, 0, TAU);
    c.fill();
  }
  c.restore();
}
// A painted vista of arena 0..2 filling a w x h canvas context.
// `t` in seconds drifts the mist, snow and embers; the painting itself is cached.
export function vista(c, arena, w, h, t = 0) {
  arena = paint[arena] ? arena : 0;
  w = Math.max(1, Math.round(w));
  h = Math.max(1, Math.round(h));
  c.save();
  c.beginPath();
  c.rect(0, 0, w, h);
  c.clip();
  if (!canvas(1, 1)) {
    c.fillStyle = vertical(c, 0, h, [["#07111f", "#2f7285", "#0d1b2a"], ["#081527", "#5f93ac", "#0f2a45"], ["#120a12", "#c2502a", "#0d070d"]][arena]);
    c.fillRect(0, 0, w, h);
    return void c.restore();
  }
  // Very large requests are painted at a sane size and scaled.
  const q = Math.min(1, Math.sqrt(900000 / (w * h))),
    W = Math.round(w * q),
    H = Math.round(h * q),
    s = cached(scenes, arena + "|" + W + "|" + H, 6, () => paint[arena](W, H));
  c.scale(w / W, h / H);
  s.plates.forEach((p, i) => {
    c.drawImage(p, 0, 0);
    const b = s.banks[i];
    if (b) mist(c, W, b[0], b[1], b[2], b[3], (b[4] * t * s.S) / 360 + s.S * i, b[5]);
    if (i === 1) motes(c, W, H, s.S, s.plates.length > 2 ? s.motes : s.motes, t);
  });
  c.restore();
}

// ---- Omen plates: one small painting each, sharing a ridge and a lake of mist.
const omens = {
  bloodmoon: { seed: 0.2, sky: ["#12060d", "#5a1420", "#e2543f"], hills: ["#4a1a22", "#1c0a12"], light: "#ff8d6a" },
  silence: { seed: 0.7, sky: ["#0c1420", "#33475a", "#a9bcc6"], hills: ["#3d5262", "#121c28"], light: "#dfeaf0" },
  comet: { seed: 0.35, sky: ["#070d1f", "#1b3a68", "#7fc4ea"], hills: ["#23466a", "#0a1526"], light: "#e6f8ff" },
  mirror: { seed: 0.52, sky: ["#0a1022", "#3a3d74", "#b9b2ee"], hills: ["#41477a", "#121630"], light: "#f0ecff" },
  gale: { seed: 0.9, sky: ["#08161c", "#1f5a5c", "#9fe0cc"], hills: ["#28605f", "#0a1d20"], light: "#e2fff2" },
  abundance: { seed: 0.08, sky: ["#160f0c", "#6b4a22", "#ffd98a"], hills: ["#6a4a28", "#1f140e"], light: "#fff0c0" },
};
const plates = new Map();
export function omenPlate(c, id, w, h) {
  w = Math.max(1, Math.round(w));
  h = Math.max(1, Math.round(h));
  const o = Object.hasOwn(omens, id) ? omens[id] : omens.comet;
  c.save();
  c.beginPath();
  c.rect(0, 0, w, h);
  c.clip();
  if (!canvas(1, 1)) {
    c.fillStyle = vertical(c, 0, h, o.sky);
    c.fillRect(0, 0, w, h);
  } else c.drawImage(cached(plates, id + "|" + w + "|" + h, 14, () => paintOmen(id, o, w, h)), 0, 0);
  c.restore();
}
function paintOmen(id, o, w, h) {
  const r = seeded(o.seed * 1000),
    p = plate(w, h),
    c = p.c,
    S = Math.min(h * 1.25, w * 0.8),
    lx = w * 0.7,
    ly = h * 0.42,
    [a, b, g] = o.sky.map(rgb),
    dark = blend(a, "#000000", 0.2);
  const stretch = id === "gale" ? [0.12, 1.1] : id === "silence" ? [0.14, 0.9] : [0.36, 0.62];
  sky(c, w, h, S, lx, ly, r, (u, v, out) => {
    const near = Math.exp(-Math.hypot(u, v) * 1.9);
    cloud(u, v + (id === "gale" ? Math.sin(u * 2.6) * 0.09 : 0), o.seed, stretch[0], stretch[1], cl);
    const cov = smooth(0.4, 0.66, cl[0]);
    set(out, a);
    to(out, b, clamp(near * 1.7));
    to(out, g, clamp(near * near * 0.8));
    to(out, dark, cov * 0.7 * (1 - near * 0.6));
    to(out, g, cov * cl[1] * clamp(0.14 + near));
  }, 420);
  const base = h * 0.8;
  if (id === "bloodmoon" || id === "mirror" || id === "silence") {
    const R = S * (id === "bloodmoon" ? 0.33 : id === "mirror" ? 0.2 : 0.15),
      my = id === "bloodmoon" ? h * 0.44 : h * 0.34;
    bloom(c, lx, my, R * 2.8, g, 0.55, "screen");
    c.drawImage(id === "bloodmoon" ? moonDisc(R, "#f2694c", "#6e1420") : moonDisc(R), lx - R, my - R, R * 2, R * 2);
    if (id === "bloodmoon") mist(c, w, my, h * 0.4, "#2c0a13", 0.8, S * 0.3, 21);
  }
  if (id === "comet") {
    const hx = w * 0.62, hy = h * 0.52, tx = w * 1.04, ty = -h * 0.35;
    c.save();
    c.globalCompositeOperation = "lighter";
    for (let i = 0; i < 46; i++) {
      const e = (r() + r() - 1) * S * 0.2, k = 0.35 + r() * 0.75;
      const grad = c.createLinearGradient(hx, hy, hx + (tx - hx) * k, hy + (ty - hy) * k);
      ramp(grad, [[0, css(r() < 0.4 ? "#ffffff" : g, 0.32)], [1, css(b, 0)]]);
      c.fillStyle = grad;
      c.beginPath();
      c.moveTo(hx - S * 0.02 + e * 0.12, hy + e * 0.12);
      c.lineTo(hx + (tx - hx) * k + e, hy + (ty - hy) * k + e * 0.6);
      c.lineTo(hx + S * 0.025 + e * 0.12, hy + S * 0.015 + e * 0.1);
      c.fill();
    }
    c.restore();
    bloom(c, hx, hy, S * 0.34, "#bfeaff", 0.9);
    c.fillStyle = "#ffffff";
    c.beginPath();
    c.arc(hx, hy, S * 0.035, 0, TAU);
    c.fill();
  }
  if (id === "abundance") {
    c.save();
    c.globalCompositeOperation = "lighter";
    for (let i = 0; i < 15; i++) {
      const q = Math.PI * (0.06 + (0.88 * (i + r() * 0.6)) / 15), l = S * 1.5, e = 0.018 + r() * 0.03;
      c.fillStyle = glowAt(c, lx, ly, l, g, 0.16 + r() * 0.2, 0.5);
      c.beginPath();
      c.moveTo(lx, ly);
      c.lineTo(lx + Math.cos(q - e) * l, ly + Math.sin(q - e) * l);
      c.lineTo(lx + Math.cos(q + e) * l, ly + Math.sin(q + e) * l);
      c.fill();
    }
    c.restore();
    bloom(c, lx, ly, S * 0.4, "#fff2c4", 0.8);
  }
  range(c, w, h, S, r, { y: base - h * 0.04, amp: h * 0.34, seed: o.seed + 0.3, freq: 0.5, top: o.hills[0], low: mix(o.hills[0], g, 0.4), dark: mix(o.hills[0], "#000000", 0.4), lit: mix(o.hills[0], o.light, 0.5), strokes: 160, lx });
  mist(c, w, base - h * 0.2, h * 0.34, mix(b, g, 0.45), 0.6, 0, 22);
  // The near bank is its own plate so its edge takes the light.
  const n = plate(w, h),
    d = n.c,
    near = o.hills[1],
    pal = { lit: mix(near, o.light, 0.4), body: mix(near, o.hills[0], 0.35), shade: near, dark: mix(near, "#000000", 0.5) },
    glass = [];
  if (id === "mirror") {
    // The same hall above and below the water line.
    citadel(d, r, S * 0.95, w * 0.7, base, pal, glass, { towers: [[-0.16, 0, 0.04, 0.12, 0.14, 2], [0.16, 0, 0.04, 0.12, 0.14, 2], [-0.08, 0, 0.045, 0.19, 0.18, 3], [0.08, 0, 0.045, 0.19, 0.18, 3], [0, 0, 0.06, 0.26, 0.24, 4]], arcades: [[-0.22, 0.22, 0, 0.06, 9]] });
  } else if (id === "silence") {
    // A bell hung silent in an empty arch.
    const x = lx, q = h * 0.36, y = base + h * 0.07;
    d.fillStyle = pal.body;
    d.beginPath();
    d.moveTo(x - q * 0.78, y);
    d.lineTo(x - q * 0.7, y - q * 1.45);
    d.lineTo(x - q * 0.46, y - q * 1.62);
    d.lineTo(x, y - q * 1.98);
    d.lineTo(x + q * 0.46, y - q * 1.62);
    d.lineTo(x + q * 0.7, y - q * 1.45);
    d.lineTo(x + q * 0.78, y);
    d.fill();
    d.globalCompositeOperation = "source-atop";
    lay(d, [pal.dark, pal.body, pal.lit], x - q, y - q * 2, x + q, y, q * 0.7, -1, 0.9);
    courses(d, x - q, y - q * 2, x + q, y, q * 0.11, css("#0a121c", 0.55), css("#c8d8e2", 0.15));
    d.globalCompositeOperation = "source-over";
    for (const s of [-1, 1]) spire(d, pal, x + s * q * 0.62, y - q * 1.42, q * 0.2, q * 0.42, 3);
    d.globalCompositeOperation = "destination-out";
    d.beginPath();
    lancet(d, x, y, q * 0.92, q * 1.62);
    d.fill();
    d.globalCompositeOperation = "source-over";
    d.fillStyle = pal.dark;
    d.fillRect(x - q * 0.47, y - q * 1.2, q * 0.94, q * 0.07);
    const by = y - q * 1.14, z = q * 0.44, bronze = d.createLinearGradient(x - z, 0, x + z, 0);
    ramp(bronze, [[0, "#5d3a1e"], [0.28, "#e8bd78"], [0.42, "#b27c40"], [0.75, "#5a371d"], [1, "#2a1810"]]);
    d.fillStyle = "#2a1810";
    d.beginPath();
    d.arc(x, by + z * 1.28, z * 0.15, 0, TAU);
    d.fill();
    d.fillStyle = bronze;
    d.beginPath();
    d.moveTo(x - z * 0.14, by);
    d.lineTo(x + z * 0.14, by);
    d.bezierCurveTo(x + z * 0.52, by + z * 0.08, x + z * 0.4, by + z * 0.72, x + z * 0.68, by + z * 1.12);
    d.lineTo(x + z * 0.72, by + z * 1.24);
    d.quadraticCurveTo(x, by + z * 1.36, x - z * 0.72, by + z * 1.24);
    d.lineTo(x - z * 0.68, by + z * 1.12);
    d.bezierCurveTo(x - z * 0.4, by + z * 0.72, x - z * 0.52, by + z * 0.08, x - z * 0.14, by);
    d.fill();
    d.strokeStyle = css("#2a1810", 0.7);
    d.lineWidth = z * 0.035;
    d.beginPath();
    for (const [k, e] of [[0.3, 0.41], [0.95, 0.55], [1.12, 0.66]]) {
      d.moveTo(x - z * e, by + z * k);
      d.quadraticCurveTo(x, by + z * (k + 0.12), x + z * e, by + z * k);
    }
    d.stroke();
  } else if (id === "gale") {
    // Pines flagged by the wind: long torn boughs to leeward, stubs to windward.
    const trees = Array.from({ length: 11 }, (_, i) => [w * (0.03 + 0.95 * ((i + r() * 0.9) / 11)), h * (0.2 + r() * 0.16)]);
    trees.push([w * 0.7, h * 0.66], [w * 0.77, h * 0.5], [w * 0.85, h * 0.56], [w * 0.22, h * 0.42]);
    trees.sort((m, o) => m[1] - o[1]);
    for (const [x, hh] of trees) {
      const near = clamp(hh / h * 2.2 - 0.35);
      d.save();
      d.translate(x, base + h * 0.09);
      d.transform(1, 0, 0.3 + r() * 0.16, 1, 0, 0);
      yew(d, r, S, 0, 0, hh * 0.46, hh, near, -1);
      d.restore();
    }
    // Storm light takes the colour out of them.
    d.globalCompositeOperation = "source-atop";
    d.fillStyle = vertical(d, h * 0.1, base + h * 0.1, [css(near, 0.35), css(near, 0.62)]);
    d.fillRect(0, 0, w, h);
    d.globalCompositeOperation = "source-over";
  } else if (id === "abundance") {
    // Clusters of ripe crystal along the near bank, turned to the light.
    for (let i = 0; i < 8; i++) {
      const cx = w * (0.05 + (0.93 * (i + r() * 0.6)) / 8),
        big = S * (0.08 + 0.17 * r()) * (1.15 - Math.abs(cx - lx) / w * 0.7),
        n = 4 + ((r() * 3) | 0),
        s = cx < lx ? 1 : -1;
      bloom(d, cx, base + h * 0.05, big * 0.8, "#ffb84a", 0.22);
      for (let j = 0; j < n; j++) {
        const f = (j - (n - 1) / 2) / n,
          l = big * (1.05 - Math.abs(f) * 1.1) * (0.75 + r() * 0.4),
          q = l * (0.1 + r() * 0.06),
          tip = (r() - 0.5) * q * 0.9,
          ridge = s * q * (0.15 + r() * 0.3),
          sh = l * (0.72 + r() * 0.1),
          face = (pts, top, low) => {
            d.fillStyle = vertical(d, -l, l * 0.1, [top, low, "#3a2110"]);
            d.beginPath();
            for (const [px, py] of pts) d.lineTo(px, py);
            d.fill();
          };
        d.save();
        d.translate(cx + f * big * 0.75, base + h * 0.08);
        d.rotate(f * 0.95 + (r() - 0.5) * 0.16);
        face([[-q, 0], [-q, -sh], [tip, -l], [q, -sh * 0.94], [q, 0]], "#c98a3c", "#7d4b1f");
        face([[s * q, 0], [s * q, -sh * (s > 0 ? 0.94 : 1)], [tip, -l], [ridge, -sh * 0.9], [ridge, 0]], "#fff2c0", "#d79a48");
        d.strokeStyle = css("#fffbe6", 0.75);
        d.lineWidth = Math.max(0.5, l * 0.012);
        d.beginPath();
        d.moveTo(tip, -l);
        d.lineTo(ridge, -sh * 0.9);
        d.lineTo(ridge, -l * 0.25);
        d.stroke();
        d.restore();
      }
    }
  }
  if (id === "mirror") {
    d.save();
    d.translate(0, base * 2);
    d.scale(1, -1);
    d.globalAlpha = 0.6;
    d.drawImage(n.k, 0, 0);
    d.restore();
    c.fillStyle = vertical(c, base, h, [mix(b, g, 0.55), css(a)]);
    c.fillRect(0, base, w, h);
    c.save();
    c.beginPath();
    c.rect(0, base, w, h);
    c.clip();
    for (let i = 0; i < 60; i++) {
      const y = base + r() * (h - base), q = S * (0.02 + r() * 0.12);
      c.fillStyle = css(o.light, 0.08 + r() * 0.3);
      c.fillRect(lx + (r() + r() - 1) * S * 0.18 - q / 2, y, q, Math.max(0.6, h * 0.006));
    }
    c.restore();
  } else rocks(d, r, S, jag(r, -4, base + h * 0.05, w + 4, base + h * 0.02, 9, h * 0.07), h + 4, [mix(near, "#000000", 0.5), near, mix(near, o.hills[0], 0.6), mix(near, o.light, 0.55)], 220, 1);
  rim(n, w, h, 0, Math.max(0.8, S * 0.005), glowAt(d, lx, ly, S * 1.2, o.light, 1, 0.55), 0.9);
  c.drawImage(n.k, 0, 0);
  if (glass.length) lights(c, glass, "#fff3c8", "#f0a24a", S);
  if (id === "bloodmoon")
    for (let i = 0; i < 7; i++) {
      // Carrion birds against the disc.
      const x = lx + (r() - 0.5) * S * 0.8, y = h * (0.2 + r() * 0.35), q = S * (0.018 + r() * 0.02);
      c.fillStyle = "#1a060b";
      c.beginPath();
      c.moveTo(x - q * 1.6, y - q * 0.5);
      c.quadraticCurveTo(x - q * 0.5, y - q * 0.7, x, y);
      c.quadraticCurveTo(x + q * 0.5, y - q * 0.8, x + q * 1.6, y - q * 0.3);
      c.quadraticCurveTo(x + q * 0.6, y - q * 0.3, x, y + q * 0.35);
      c.quadraticCurveTo(x - q * 0.6, y - q * 0.2, x - q * 1.6, y - q * 0.5);
      c.fill();
    }
  finish(c, w, h, S, dark, lx, ly, 0.6);
  return p.k;
}
