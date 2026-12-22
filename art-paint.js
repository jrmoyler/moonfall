// Painter's tools behind the vistas: tiling noise, a lit cloud field, palette
// knife strokes, silhouette rim light, mist, and gothic masonry.
import { canvas, cached, clamp, smooth, seeded, blend, css, mix, rgb, ramp } from "./art-kit.js";

const N = 256;
let tile;
// Tiling fractal value noise, 0..1 with its mean near .5.
export function noiseTile() {
  if (tile) return tile;
  const r = seeded(71),
    out = new Float32Array(N * N);
  let sum = 0;
  for (let o = 0, cells = 4, amp = 1; o < 6; o++, cells *= 2, amp *= 0.54) {
    const g = Float32Array.from({ length: cells * cells }, r),
      step = cells / N,
      m = cells - 1;
    sum += amp;
    for (let y = 0; y < N; y++) {
      const v = y * step,
        j = v | 0;
      let fy = v - j;
      fy *= fy * (3 - 2 * fy);
      const a = j * cells,
        b = ((j + 1) & m) * cells;
      for (let x = 0; x < N; x++) {
        const u = x * step,
          i = u | 0,
          k = (i + 1) & m;
        let fx = u - i;
        fx *= fx * (3 - 2 * fx);
        const p = g[a + i] + (g[a + k] - g[a + i]) * fx,
          q = g[b + i] + (g[b + k] - g[b + i]) * fx;
        out[y * N + x] += (p + (q - p) * fy) * amp;
      }
    }
  }
  for (let i = 0; i < out.length; i++) out[i] = clamp((out[i] / sum - 0.5) * 1.75 + 0.5);
  return (tile = out);
}
// Bilinear sample; the pattern repeats every 1 unit.
export const noise = (x, y) => sample(tile || noiseTile(), x, y);
function sample(t, x, y) {
  x = (x - Math.floor(x)) * N;
  y = (y - Math.floor(y)) * N;
  const i = x | 0,
    j = y | 0,
    fx = x - i,
    fy = y - j,
    a = (j & 255) << 8,
    b = ((j + 1) & 255) << 8,
    k = (i + 1) & 255,
    p = t[a + (i & 255)],
    q = t[b + (i & 255)];
  const top = p + (t[a + k] - p) * fx;
  return top + (q + (t[b + k] - q) * fx - top) * fy;
}

// Broken stone: two scales of tilted blocks, lit from the upper left, with
// dark joints. `lit` shades rock; `seam` (0 at a joint) also cracks lava.
let blocks;
function stoneField() {
  if (blocks) return blocks;
  noiseTile();
  const lit = new Float32Array(N * N),
    seam = new Float32Array(N * N),
    r = seeded(303);
  for (const [G, amp, crack] of [[6, 0.7, 0.07], [15, 0.22, 0.1]]) {
    const px = Float32Array.from({ length: G * G }, r),
      py = Float32Array.from({ length: G * G }, r),
      tone = Float32Array.from({ length: G * G }, r),
      tilt = Float32Array.from({ length: G * G }, r);
    for (let y = 0, i = 0; y < N; y++)
      for (let x = 0; x < N; x++, i++) {
        const u = (x / N) * G + (tile[i] - 0.5) * 0.9,
          v = (y / N) * G + (tile[(i + 26000) & 65535] - 0.5) * 0.8,
          cx = Math.floor(u),
          cy = Math.floor(v);
        let a = 9, b = 9, k = 0, dx = 0, dy = 0;
        for (let q = -1; q < 2; q++)
          for (let p = -1; p < 2; p++) {
            const j = ((((cy + q) % G) + G) % G) * G + ((((cx + p) % G) + G) % G),
              ex = u - cx - p - px[j],
              ey = (v - cy - q - py[j]) * 0.8,
              d = ex * ex + ey * ey;
            if (d < a) {
              b = a;
              a = d;
              k = j;
              dx = ex;
              dy = ey;
            } else if (d < b) b = d;
          }
        const e = Math.sqrt(b) - Math.sqrt(a),
          s = clamp(e / crack);
        lit[i] += amp * (tone[k] * 0.62 + 0.24 - dy * 0.62 - dx * (0.15 + tilt[k] * 0.5)) * (0.45 + 0.55 * s);
        if (G === 6) seam[i] = e;
      }
  }
  for (let i = 0; i < N * N; i++) lit[i] = clamp(lit[i] + (tile[(i * 3) & 65535] - 0.5) * 0.26 + (tile[i] - tile[(i + 514) & 65535]) * 1.1);
  return (blocks = { lit, seam });
}
const lut = (pal) =>
  Array.from({ length: 64 }, (_, i) => {
    const v = (i / 63) * (pal.length - 1),
      k = Math.min(pal.length - 2, v | 0);
    return blend(pal[k], pal[k + 1], v - k);
  });
const stones = new Map();
export const stone = (pal, key = pal.join()) =>
  cached(stones, key, 16, () => {
    const { lit } = stoneField(),
      p = plate(N, N),
      img = p.c.createImageData(N, N),
      ts = lut(pal);
    for (let i = 0, o = 0; i < N * N; i++, o += 4) {
      const t = ts[(lit[i] * 63) | 0];
      img.data[o] = t[0];
      img.data[o + 1] = t[1];
      img.data[o + 2] = t[2];
      img.data[o + 3] = 255;
    }
    p.c.putImageData(img, 0, 0);
    return p.k;
  });
// Builds the shared textures ahead of time, so the first vista is not the slow one.
export const warm = () => {
  if (canvas(1, 1)) stoneField();
};
// Lay that stone over whatever the context is clipped or composited to.
export function lay(c, pal, x0, y0, x1, y1, size, dir = -1, alpha = 1, tall = 1) {
  const k = stone(pal);
  c.save();
  c.globalAlpha *= alpha;
  if (dir > 0) {
    c.translate(x0 + x1, 0);
    c.scale(-1, 1);
  }
  for (let y = y0; y < y1; y += size * tall) for (let x = x0; x < x1; x += size) c.drawImage(k, x, y, size + 0.5, size * tall + 0.5);
  c.restore();
}
// Lava seen in perspective below y0: plates of crust parted by molten seams.
// mid(t) and half(t) give the river's centre and half width down the picture.
export function lava(c, w, h, y0, S, mid, half) {
  const { seam, lit } = stoneField(),
    H = h - y0,
    q = Math.min(1, Math.sqrt(70000 / (w * H))),
    bw = Math.max(1, Math.ceil(w * q)),
    bh = Math.max(1, Math.ceil(H * q)),
    p = plate(bw, bh),
    img = p.c.createImageData(bw, bh),
    d = img.data,
    hot = lut(["#1a090c", "#4a1511", "#b8341a", "#ff7a26", "#ffc258", "#fff3c4"]);
  for (let y = 0; y < bh; y++) {
    const t = (y + 0.5) / bh,
      z = 0.24 + 0.7 * t,
      m = mid(t),
      e = half(t),
      v = ((1.5 * H) / S) * Math.log(z) * 1.9;
    for (let x = 0; x < bw; x++) {
      const px = ((x + 0.5) / bw) * w,
        a = (px - m) / S / z,
        edge = Math.abs(px - m) / e + (noise(a * 0.9 + 0.2, v * 0.6) - 0.5) * 0.75;
      if (edge > 1.25) continue;
      const g = sample(seam, a * 1.35 + (noise(v * 0.35, 0.3) - 0.5) * 0.4, v),
        skin = smooth(0.02, 0.36, g + (noise(a * 3, v * 3) - 0.5) * 0.2 + (edge - 0.45) * 0.24),
        k = clamp((1 - skin) * (1.12 - edge * 0.42) + 0.16 * sample(lit, a * 2, v * 2) * skin),
        o = (y * bw + x) * 4,
        col = hot[(k * 63) | 0];
      d[o] = col[0];
      d[o + 1] = col[1];
      d[o + 2] = col[2];
      d[o + 3] = 255 * smooth(1.2, 1.02, edge) * smooth(0, 0.03, t);
    }
  }
  p.c.putImageData(img, 0, 0);
  c.drawImage(p.k, 0, y0, w, H);
}
// Anything that pours: a torn sheet of water or fire, pinched and split by the
// rock behind it. pal runs from its thin edge to its hottest strand.
export function cascade(c, x, y, l, q, pal, seed, fade = 1) {
  const W = q * 7,
    k = Math.min(1, Math.sqrt(26000 / (W * l))),
    bw = Math.max(5, Math.ceil(W * k)),
    bh = Math.max(8, Math.ceil(l * k)),
    p = plate(bw, bh),
    img = p.c.createImageData(bw, bh),
    d = img.data,
    ts = lut(pal);
  for (let j = 0, o = 0; j < bh; j++) {
    const v = (j + 0.5) / bh,
      ledge = noise(seed, v * 0.55),
      m = (noise(seed + 0.31, v * 0.42) - 0.5) * 2.6 * smooth(0, 0.2, v),
      wide = 0.55 + v * 0.75 + (ledge - 0.5) * 1.5;
    for (let i = 0; i < bw; i++, o += 4) {
      const u = ((i + 0.5) / bw - 0.5) * 7,
        s = noise(u * 0.16 + seed, v * 0.16 + seed),
        t = noise(u * 0.42 + seed, v * 0.3),
        e = 1 - Math.abs(u - m) / wide,
        heat = e * 0.9 + (s - 0.5) * 1.5 + (t - 0.5) * 0.9 - 0.12,
        col = ts[(clamp(heat * 1.05) * 63) | 0];
      d[o] = col[0];
      d[o + 1] = col[1];
      d[o + 2] = col[2];
      d[o + 3] = 255 * smooth(0, 0.22, heat) * smooth(-0.6, 0.25, e) * smooth(0, 0.05, v - (s - 0.4) * 0.1) * smooth(1.02, fade, v + (t - 0.5) * 0.3);
    }
  }
  p.c.putImageData(img, 0, 0);
  c.drawImage(p.k, x - W / 2, y, W, l);
}
// Dressed masonry: courses and staggered joints.
export function courses(c, x0, y0, x1, y1, d, dark, light) {
  c.lineWidth = Math.max(0.5, d * 0.07);
  for (const [o, col] of [[d * 0.07, light], [0, dark]]) {
    c.strokeStyle = col;
    c.beginPath();
    for (let y = y0, i = 0; y < y1; y += d, i++) {
      c.moveTo(x0, y + o);
      c.lineTo(x1, y + o);
      for (let x = x0 + (i % 2 ? d : 0) + noise(i * 0.17, 0.5) * d; x < x1; x += d * 2) {
        c.moveTo(x + o, y);
        c.lineTo(x + o, y + d);
      }
    }
    c.stroke();
  }
}

export const tones = (stops, n = 10, alpha = 1) =>
  Array.from({ length: n }, (_, i) => {
    const v = (i / (n - 1)) * (stops.length - 1),
      k = Math.min(stops.length - 2, v | 0);
    return mix(stops[k], stops[k + 1], v - k, alpha);
  });

// Palette-knife strokes: tapered dabs whose tone comes from pick(x, y) in 0..1.
export function knife(c, r, n, [x0, y0, x1, y1], len, wid, angle, ts, pick) {
  const last = ts.length - 1;
  for (let i = 0; i < n; i++) {
    const x = x0 + (x1 - x0) * r(),
      y = y0 + (y1 - y0) * r(),
      v = pick(x, y);
    if (v < 0) continue;
    const a = (typeof angle === "number" ? angle : angle(x, y)) + (r() - 0.5) * 0.5,
      l = len * (0.45 + r()) * 0.5,
      w = wid * (0.4 + r() * 1.1) * 0.5,
      q = Math.cos(a),
      s = Math.sin(a);
    c.fillStyle = ts[Math.round(clamp(v + (r() - 0.5) * 0.16) * last)];
    c.beginPath();
    c.moveTo(x - l * q, y - l * s);
    c.lineTo(x - 0.45 * l * q + w * s, y - 0.45 * l * s - w * q);
    c.lineTo(x + 0.6 * l * q + 0.55 * w * s, y + 0.6 * l * s - 0.55 * w * q);
    c.lineTo(x + l * q, y + l * s);
    c.lineTo(x + 0.3 * l * q - w * s, y + 0.3 * l * s + w * q);
    c.closePath();
    c.fill();
  }
}

export function plate(w, h) {
  const k = canvas(w, h);
  return { k, c: k.getContext("2d") };
}

// Edges facing the light: the silhouette minus itself pushed away from the light.
let edge = null;
export function rim(p, w, h, dx, dy, paint, alpha = 1) {
  // One scratch canvas serves every rim.
  if (!edge || edge.k.width !== w || edge.k.height !== h) edge = plate(w, h);
  const m = edge,
    c = m.c;
  c.globalCompositeOperation = "copy";
  c.drawImage(p.k, 0, 0);
  c.globalCompositeOperation = "destination-out";
  c.drawImage(p.k, dx, dy);
  c.globalCompositeOperation = "source-in";
  c.fillStyle = paint;
  c.fillRect(0, 0, w, h);
  p.c.globalAlpha = alpha;
  p.c.drawImage(m.k, 0, 0);
  p.c.globalAlpha = 1;
}
export const glowAt = (c, x, y, r, col, a = 1, mid = 0.35) =>
  ramp(c.createRadialGradient(x, y, 0, x, y, r), [
    [0, css(col, a)],
    [mid, css(col, a * 0.36)],
    [1, css(col, 0)],
  ]);
export function bloom(c, x, y, r, col, a, mode = "lighter") {
  c.save();
  c.globalCompositeOperation = mode;
  c.fillStyle = glowAt(c, x, y, r, col, a);
  c.fillRect(x - r, y - r, r * 2, r * 2);
  c.restore();
}

// Sky: a small shaded buffer stretched over the plate, then worked with strokes.
// shade(u, v, out) writes 0..255 rgb; u, v are in units of S from the light.
export function sky(c, w, h, S, lx, ly, r, shade, strokes = 900) {
  const q = Math.min(1, Math.sqrt(42000 / (w * h))),
    bw = Math.max(2, Math.ceil(w * q)),
    bh = Math.max(2, Math.ceil(h * q)),
    p = plate(bw, bh),
    img = p.c.createImageData(bw, bh),
    d = img.data,
    out = [0, 0, 0];
  for (let y = 0, i = 0; y < bh; y++)
    for (let x = 0; x < bw; x++, i += 4) {
      shade((((x + 0.5) / bw) * w - lx) / S, (((y + 0.5) / bh) * h - ly) / S, out);
      d[i] = out[0];
      d[i + 1] = out[1];
      d[i + 2] = out[2];
      d[i + 3] = 255;
    }
  p.c.putImageData(img, 0, 0);
  c.imageSmoothingQuality = "medium";
  c.drawImage(p.k, 0, 0, w, h);
  c.imageSmoothingQuality = "low";
  // Strokes pick their colour straight from the buffer, like loading a brush.
  for (let i = 0; i < strokes; i++) {
    const x = r() * w,
      y = r() * h,
      o = (Math.min(bh - 1, (y * bh / h) | 0) * bw + Math.min(bw - 1, (x * bw / w) | 0)) * 4,
      gain = 0.86 + r() * 0.34,
      a = (noise(x / S * 0.5 + 0.3, y / S * 0.5) - 0.5) * 5 + (r() - 0.5) * 0.4,
      l = S * (0.012 + r() * r() * 0.05),
      t = S * (0.002 + r() * 0.006),
      cs = Math.cos(a) * l,
      sn = Math.sin(a) * l,
      nx = (-Math.sin(a)) * t,
      ny = Math.cos(a) * t;
    c.fillStyle = `rgba(${Math.min(255, d[o] * gain) | 0},${Math.min(255, d[o + 1] * gain) | 0},${Math.min(255, d[o + 2] * gain) | 0},.4)`;
    c.beginPath();
    c.moveTo(x - cs, y - sn);
    c.quadraticCurveTo(x + nx * 2.4, y + ny * 2.4, x + cs, y + sn);
    c.quadraticCurveTo(x - nx, y - ny, x - cs, y - sn);
    c.fill();
  }
}
// Lit cloud density for sky shaders: [coverage, silver lining].
export function cloud(u, v, seed, sx = 0.34, sy = 0.62, out) {
  const wx = noise(u * 0.23 + seed, v * 0.31) - 0.5,
    x = u * sx + seed + wx * 0.42,
    y = v * sy + seed * 0.7 + wx * 0.3,
    d = noise(x, y),
    b = 1 - Math.abs(2 * noise(x * 2.1 + 0.4, y * 2.1) - 1),
    f = noise(x * 5.3, y * 5.3 + 0.2) - 0.5,
    l = Math.hypot(u, v) + 0.001,
    e = noise(x - (u / l) * 0.026, y - (v / l) * 0.042);
  out[0] = d * 0.7 + b * 0.3 + f * 0.13;
  out[1] = clamp((d - e) * 5.5 + f * 0.45);
}

// Full moon with maria, craters and a warm limb, painted once per size.
const moons = new Map();
export function moonDisc(radius, warm = "#f6e8c4", cool = "#8c9aa0") {
  const R = Math.min(150, Math.max(12, Math.round(radius)));
  return cached(moons, R + warm + cool, 6, () => {
    const n = R * 2,
      p = plate(n, n),
      img = p.c.createImageData(n, n),
      a = rgb(warm),
      b = rgb(cool),
      r = seeded(9),
      pits = Array.from({ length: 15 }, () => {
        const q = r() * 6.28,
          l = Math.sqrt(r()) * 0.86;
        return [Math.cos(q) * l, Math.sin(q) * l, 0.02 + r() * r() * 0.075];
      });
    for (let y = 0, i = 0; y < n; y++)
      for (let x = 0; x < n; x++, i += 4) {
        const u = (x + 0.5) / R - 1,
          v = (y + 0.5) / R - 1,
          l = Math.hypot(u, v);
        if (l > 1.01) continue;
        const z = Math.sqrt(Math.max(0, 1 - l * l)),
          m = noise(u * 0.21 + 0.62, v * 0.21 + 0.17),
          f = noise(u * 0.9 + 0.1, v * 0.9);
        let k = smooth(0.42, 0.66, m + (f - 0.5) * 0.3) * 0.62 + (f - 0.5) * 0.75 + (noise(u * 2.3, v * 2.3 + 0.4) - 0.5) * 0.5,
          s = 0.8 + 0.2 * z;
        for (const [px, py, pr] of pits) {
          const e = Math.hypot(u - px, v - py) / pr;
          if (e < 1.25) {
            const lit = ((u - px) * -0.7 + (v - py) * -0.7) / pr;
            k += e < 0.8 ? 0.14 : 0;
            s += (e < 0.95 ? -lit : lit) * 0.08 * smooth(1.25, 0.8, e);
          }
        }
        k = clamp(k);
        for (let j = 0; j < 3; j++) img.data[i + j] = Math.min(255, (a[j] + (b[j] - a[j]) * k) * s * 1.04);
        img.data[i + 3] = 255 * clamp((1 - l) * R + 0.5);
      }
    p.c.putImageData(img, 0, 0);
    return p.k;
  });
}

// A horizontally tiling bank of mist, 512 x 128.
const banks = new Map();
export const bank = (col, seed = 0) =>
  cached(banks, col + seed, 14, () => {
    const p = plate(512, 128),
      img = p.c.createImageData(512, 128),
      [a, b, g] = rgb(col);
    for (let y = 0, i = 0; y < 128; y++) {
      const v = y / 128,
        fall = smooth(0, 0.45, v) * smooth(1, 0.55, v);
      for (let x = 0; x < 512; x++, i += 4) {
        const u = x / 512,
          q = noise(u + seed * 0.37, v * 0.34 + seed * 0.21 + (noise(u * 2, v * 0.5) - 0.5) * 0.08);
        img.data[i] = a;
        img.data[i + 1] = b;
        img.data[i + 2] = g;
        img.data[i + 3] = 255 * fall * smooth(0.3, 0.82, q);
      }
    }
    p.c.putImageData(img, 0, 0);
    return p.k;
  });
export function mist(c, w, y, h, col, alpha, shift = 0, seed = 0, wide = h * 5) {
  const k = bank(col, seed);
  c.globalAlpha = alpha;
  // Whole-pixel tiles, or the joins show as hairlines.
  wide = Math.max(2, Math.round(wide));
  for (let x = Math.round(-(((shift % wide) + wide) % wide)); x < w; x += wide) c.drawImage(k, x, y, wide, h);
  c.globalAlpha = 1;
}

// Ridge line as an array of heights, one per `step` pixels.
export function ridgeLine(w, S, step, base, amp, seed, freq = 0.3, peak = null) {
  const out = [];
  for (let x = 0; x <= w + step; x += step) {
    const u = x / S,
      n = noise(u * freq + seed, seed * 3.1),
      s = 1 - Math.abs(2 * noise(u * freq * 1.9 + seed, 0.37 + seed) - 1),
      f = noise(u * 3 + seed, seed) - 0.5;
    let y = base - amp * (0.5 * n + 0.55 * s * s + 0.16 * f);
    if (peak) y -= peak(x);
    out.push(y);
  }
  return out;
}
export function under(c, line, step, h, w) {
  c.beginPath();
  c.moveTo(-2, h + 2);
  line.forEach((y, i) => c.lineTo(i * step, y));
  c.lineTo(w + step, h + 2);
  c.closePath();
}
export const vertical = (c, y0, y1, stops) =>
  ramp(c.createLinearGradient(0, y0, 0, y1), stops.map((s, i) => [i / (stops.length - 1), s]));

// Final surface: canvas tooth and a vignette that seats the edges.
let tooth;
export function finish(c, w, h, S, dark, fx, fy, strength = 0.7) {
  const g = c.createRadialGradient(fx, fy, S * 0.35, fx, fy, Math.hypot(w, h) * 0.66);
  ramp(g, [
    [0, css(dark, 0)],
    [0.5, css(dark, strength * 0.2)],
    [1, css(dark, strength)],
  ]);
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  if (!tooth) {
    const p = plate(N, N),
      img = p.c.createImageData(N, N),
      r = seeded(5);
    for (let i = 0; i < N * N; i++) {
      const v = r() + r() - 1 + (noise(((i & 255) / N) * 3, (i >> 8) / N) - 0.5) * 0.7,
        o = i * 4;
      img.data[o] = img.data[o + 1] = img.data[o + 2] = v > 0 ? 255 : 0;
      img.data[o + 3] = Math.min(30, Math.abs(v) * (v > 0 ? 15 : 20));
    }
    p.c.putImageData(img, 0, 0);
    tooth = p.k;
  }
  c.globalAlpha = clamp(S / 620, 0.22, 0.75);
  for (let y = 0; y < h; y += N) for (let x = 0; x < w; x += N) c.drawImage(tooth, x, y);
  c.globalAlpha = 1;
}

// ---- Masonry. `pal` = {lit, body, shade, dark}; windows collect in `glass`.
export function lancet(c, x, y, w, h) {
  c.moveTo(x - w / 2, y);
  c.lineTo(x - w / 2, y - h * 0.6);
  c.quadraticCurveTo(x - w / 2, y - h * 0.86, x, y - h);
  c.quadraticCurveTo(x + w / 2, y - h * 0.86, x + w / 2, y - h * 0.6);
  c.lineTo(x + w / 2, y);
  c.closePath();
}
export function spire(c, pal, x, y, w, h, crockets = 0) {
  const half = (s, col) => {
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + s * w * 0.5, y);
    c.quadraticCurveTo(x + s * w * 0.14, y - h * 0.34, x, y - h);
    c.closePath();
    c.fill();
  };
  half(-1, pal.body);
  half(1, pal.shade);
  c.fillRect(x - w * 0.025, y - h * 1.14, Math.max(0.5, w * 0.05), h * 0.18);
  c.fillRect(x - w * 0.08, y - h * 1.06, w * 0.16, Math.max(0.5, w * 0.05));
  c.beginPath();
  for (let i = 1; i <= crockets; i++) {
    const t = i / (crockets + 1),
      e = w * 0.5 * (1 - t) * (1 - t * 0.55),
      yy = y - h * t * 0.86;
    for (const s of [-1, 1]) {
      c.moveTo(x + s * e * 0.7, yy + w * 0.06);
      c.lineTo(x + s * (e + w * 0.1), yy - w * 0.05);
      c.lineTo(x + s * e * 0.6, yy - w * 0.08);
    }
  }
  c.fill();
}
export function tower(c, r, pal, glass, x, y, w, h, roof, rows = 3) {
  const top = y - h,
    l = x - w / 2;
  c.fillStyle = pal.body;
  c.fillRect(l, top, w * 0.58, h);
  c.fillStyle = pal.shade;
  c.fillRect(l + w * 0.56, top, w * 0.44, h);
  // Corner shafts and string courses.
  c.fillStyle = pal.lit;
  c.fillRect(l, top, w * 0.09, h);
  c.fillStyle = pal.dark;
  c.fillRect(l + w * 0.91, top, w * 0.09, h);
  for (let i = 0; i < rows; i++) {
    const yy = top + (h * i) / rows,
      m = w * (i ? 0.06 : 0.1);
    c.fillStyle = pal.lit;
    c.fillRect(l - m, yy, w * 0.6 + m, Math.max(0.6, w * 0.05));
    c.fillStyle = pal.dark;
    c.fillRect(l - m, yy + w * 0.05, w + m * 2, Math.max(0.6, w * 0.06));
    const n = w > 26 ? 3 : 2;
    for (let j = 0; j < n; j++) {
      const wx = l + (w * (j + 0.75)) / (n + 0.5),
        ww = (w / n) * 0.36,
        wh = Math.min(h / rows * 0.66, ww * 4);
      c.beginPath();
      lancet(c, wx, yy + (h / rows) * 0.9, ww * 1.5, wh * 1.12);
      c.fillStyle = pal.dark;
      c.fill();
      if (r() < 0.62) glass.push([wx, yy + (h / rows) * 0.88, ww, wh]);
    }
  }
  for (const s of [-0.5, 0.5]) spire(c, pal, x + s * w, top + w * 0.1, w * 0.26, roof * 0.42);
  spire(c, pal, x, top, w * 1.06, roof, w > 9 ? 4 : 2);
}
// Pier and flying arch leaning on a wall at (x, y).
export function buttress(c, pal, x, y, dx, h) {
  const px = x + dx,
    w = Math.abs(dx) * 0.2;
  c.strokeStyle = pal.body;
  c.lineWidth = w * 0.7;
  c.beginPath();
  c.moveTo(x, y - h);
  c.quadraticCurveTo(px, y - h * 0.94, px, y - h * 0.4);
  c.stroke();
  c.fillStyle = pal.shade;
  c.fillRect(px - w / 2, y - h * 0.62, w, h * 0.66);
  c.fillStyle = pal.lit;
  c.fillRect(px - w / 2, y - h * 0.62, w * 0.25, h * 0.66);
  spire(c, pal, px, y - h * 0.62, w * 1.3, h * 0.4);
}
// Wall pierced by pointed arches; openings cut right through the plate.
export function arcade(c, pal, x0, x1, y, h, n) {
  c.fillStyle = vertical(c, y - h, y, [pal.body, pal.shade]);
  c.fillRect(x0, y - h, x1 - x0, h);
  c.fillStyle = pal.lit;
  c.fillRect(x0 - h * 0.04, y - h, x1 - x0 + h * 0.08, Math.max(0.7, h * 0.06));
  c.save();
  c.globalCompositeOperation = "destination-out";
  c.beginPath();
  const s = (x1 - x0) / n;
  for (let i = 0; i < n; i++) lancet(c, x0 + s * (i + 0.5), y + 1, s * 0.66, h * 0.84);
  c.fill();
  c.restore();
}
export function lights(c, glass, hot, warm, S) {
  for (const [x, y, w, h] of glass) {
    c.beginPath();
    lancet(c, x, y, w, h);
    c.fillStyle = vertical(c, y - h, y, [warm, hot, warm]);
    c.fill();
  }
  c.save();
  c.globalCompositeOperation = "lighter";
  for (let i = 0; i < glass.length; i += 2) {
    const [x, y, w, h] = glass[i],
      r = Math.max(S * 0.012, w * 3.4);
    c.fillStyle = glowAt(c, x, y - h / 2, r, warm, 0.4);
    c.fillRect(x - r, y - h / 2 - r, r * 2, r * 2);
  }
  c.restore();
}
export { blend };
