// Shared drawing kit for art.js: compact paths, colour, seeded noise, canvases.
// Nothing here touches the DOM until something is drawn.

// Paths are SVG-like strings with absolute commands: M L Q C Z, plus
// O x y r (circle), E x y rx ry (ellipse), A/B x y r a0 a1 (arc cw/ccw, degrees).
const arity = { M: 2, L: 2, Q: 4, C: 6, O: 3, E: 4, A: 5, B: 5, Z: 0 };
const parsed = new Map(),
  D = Math.PI / 180,
  n1 = (v) => +v.toFixed(1);
function parse(s) {
  let ops = parsed.get(s);
  if (ops) return ops;
  ops = [];
  const tokens = s.match(/[A-Z]|-?[\d.]+/g);
  for (let i = 0; i < tokens.length; ) {
    const k = tokens[i++],
      n = arity[k];
    do {
      ops.push([k, ...tokens.slice(i, i + n).map(Number)]);
      i += n;
    } while (n && i < tokens.length && !(tokens[i] in arity));
  }
  if (parsed.size > 900) parsed.clear();
  parsed.set(s, ops);
  return ops;
}
export function trace(c, s) {
  c.beginPath();
  for (const [k, a, b, d, e, f, g] of parse(s))
    if (k === "M") c.moveTo(a, b);
    else if (k === "L") c.lineTo(a, b);
    else if (k === "Q") c.quadraticCurveTo(a, b, d, e);
    else if (k === "C") c.bezierCurveTo(a, b, d, e, f, g);
    else if (k === "Z") c.closePath();
    else if (k === "O") {
      c.moveTo(a + d, b);
      c.arc(a, b, d, 0, 7);
      c.closePath();
    } else if (k === "E") {
      c.moveTo(a + d, b);
      c.ellipse(a, b, d, e, 0, 0, 7);
      c.closePath();
    } else c.arc(a, b, d, e * D, f * D, k === "B");
}
// Rotate (degrees), scale and move a path made of M L Q C Z O.
export function xf(s, rot = 0, sx = 1, dx = 0, dy = 0, sy = sx) {
  const q = Math.cos(rot * D),
    r = Math.sin(rot * D);
  return parse(s)
    .map(([k, ...v]) => {
      if (k === "Z") return k;
      const out = [];
      for (let i = 0; i + 1 < v.length; i += 2) {
        const x = v[i] * sx,
          y = v[i + 1] * sy;
        out.push(n1(x * q - y * r + dx), n1(x * r + y * q + dy));
      }
      if (k === "O") out.push(n1(v[2] * Math.abs(sx)));
      return k + out.join(" ");
    })
    .join("");
}
export const flip = (s) => xf(s, 0, -1, 0, 0, 1);
export const both = (s) => s + flip(s);
export const poly = (pts) => "M" + pts.map((p) => n1(p[0]) + " " + n1(p[1])).join("L") + "Z";
export const band = (r0, r1, a, b, x = 0, y = 0) =>
  `M${n1(x + r1 * Math.cos(a * D))} ${n1(y + r1 * Math.sin(a * D))}A${x} ${y} ${r1} ${a} ${b}B${x} ${y} ${r0} ${b} ${a}Z`;
// n copies of a path that points along +x.
export const ring = (s, n, from = -90, x = 0, y = 0) =>
  Array.from({ length: n }, (_, i) => xf(s, from + (i * 360) / n, 1, x, y)).join("");
export const starPath = (n, r, inner, x = 0, y = 0, from = -90) =>
  poly(
    Array.from({ length: n * 2 }, (_, i) => {
      const a = (from + (i * 180) / n) * D,
        q = i % 2 ? inner : r;
      return [x + q * Math.cos(a), y + q * Math.sin(a)];
    }),
  );
// Moon crescent: radius r, bitten by a circle r2 whose centre sits d away at `dir`.
export function moonPath(r, d, r2, dir, x = 0, y = 0) {
  const a = Math.acos(Math.max(-1, Math.min(1, (r * r + d * d - r2 * r2) / (2 * r * d)))),
    b = Math.atan2(r * Math.sin(a), r * Math.cos(a) - d) / D,
    e = a / D,
    ix = n1(x + d * Math.cos(dir * D)),
    iy = n1(y + d * Math.sin(dir * D));
  return `M${n1(x + r * Math.cos((dir + e) * D))} ${n1(y + r * Math.sin((dir + e) * D))}A${x} ${y} ${r} ${n1(dir + e)} ${n1(dir + 360 - e)}B${ix} ${iy} ${r2} ${n1(dir - b)} ${n1(dir + b - 360)}Z`;
}

// Colour.
const seen = new Map();
export function rgb(v) {
  if (Array.isArray(v)) return v;
  let c = seen.get(v);
  if (c) return c;
  const s = String(v).trim(),
    hex = /^#([\da-f]{3,8})$/i.exec(s)?.[1],
    num = /^rgba?\(([^)]+)\)$/i.exec(s)?.[1];
  if (hex && hex.length < 5) c = [0, 1, 2].map((i) => parseInt(hex[i] + hex[i], 16));
  else if (hex && hex.length > 5) c = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  else if (num) c = num.split(/[\s,/]+/).slice(0, 3).map(Number);
  if (!c || c.length < 3 || c.some((n) => !Number.isFinite(n))) c = [255, 225, 160];
  if (seen.size > 500) seen.clear();
  seen.set(v, c);
  return c;
}
export const blend = (a, b, t) => {
  a = rgb(a);
  b = rgb(b);
  return [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * t);
};
export const css = (v, a = 1) => {
  const [r, g, b] = rgb(v);
  return `rgba(${r | 0},${g | 0},${b | 0},${+a.toFixed(3)})`;
};
export const mix = (a, b, t, alpha) => css(blend(a, b, t), alpha);
export function ramp(g, stops) {
  for (const [p, col] of stops) g.addColorStop(p, col);
  return g;
}

export const seeded = (s) => () => {
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const smooth = (a, b, v) => {
  v = clamp((v - a) / (b - a));
  return v * v * (3 - 2 * v);
};

// Offscreen canvas, or null outside a browser.
export function canvas(w, h) {
  w = Math.max(1, Math.ceil(w));
  h = Math.max(1, Math.ceil(h));
  if (typeof document !== "undefined" && document.createElement) {
    const k = document.createElement("canvas");
    k.width = w;
    k.height = h;
    return k;
  }
  return typeof OffscreenCanvas === "undefined" ? null : new OffscreenCanvas(w, h);
}
// Small least-recently-used cache.
export function cached(map, key, limit, make) {
  let v = map.get(key);
  if (v === undefined) {
    v = make();
    if (!v) return null;
    if (map.size >= limit) map.delete(map.keys().next().value);
  } else map.delete(key);
  map.set(key, v);
  return v;
}
