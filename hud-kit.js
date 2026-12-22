// Drawing kit for the HUD: units, tokens, cached sprites, text and plates.
// Everything is drawn in layout units; one unit is a CSS pixel on a phone and
// grows with the window on a desktop (hud-layout.js).
import { settings } from "./settings.js";
import { emblemSprite } from "./art.js";
export const { PI, sin, cos, min, max, abs, floor, ceil, hypot, atan2 } = Math;
export const tau = 2 * PI;
export const clamp = (v, a = 0, b = 1) => min(b, max(a, v));
export const ease = (u) => 1 - (1 - clamp(u)) ** 3;

// Text tokens keep 4.5:1 on a plate laid over a white frame, and 7:1 in the
// contrast setting (Xbox Accessibility Guideline 102).
const normal = {
    ivory: "#fff4da",
    silver: "#c9d6e6",
    dim: "#a9b9cc",
    gold: "#ffe1a0",
    good: "#5cf5d0",
    warn: "#ffc766",
    bad: "#ff8f84",
    ward: "#b9d8ff",
    school: ["#65eaff", "#ff923e", "#be97ff"],
    plate: "#081222",
    alpha: 0.86,
  },
  strong = {
    ivory: "#ffffff",
    silver: "#eef4fb",
    dim: "#d5e0ec",
    gold: "#ffe9b5",
    good: "#7dffe0",
    warn: "#ffd68c",
    bad: "#ffb0a8",
    ward: "#d3e6ff",
    school: ["#8ff1ff", "#ffb478", "#d8c0ff"],
    plate: "#02050b",
    alpha: 1,
  };
export const K = { c: null, U: 1, w: 0, h: 0, min: 13, T: normal, strong: false, t: 0, still: false };
export const ink = (type) => K.T.school[type] ?? K.T.gold;

// Test hook: records what was drawn, where and in which colour.
export const trace = { on: false, text: [] };
// Panels drawn this frame; edge pointers steer around them.
export const solid = [];
export const region = (name, x, y, w, h) => {
  solid.push({ name, x, y, w, h });
};

const calm = globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");
let sprites = new Map(),
  built = "";
export function begin(c, U, w, h, t) {
  const key = U + "|" + settings.contrast;
  if (key !== built) {
    sprites.clear();
    built = key;
  }
  Object.assign(K, { c, U, w, h, t, strong: settings.contrast, T: settings.contrast ? strong : normal, still: !!calm?.matches });
  solid.length = 0;
  if (trace.on) trace.text.length = 0;
}
// Artwork that does not change is drawn once per scale and then blitted.
export function sprite(key, w, h, draw) {
  let s = sprites.get(key);
  if (!s) {
    if (sprites.size > 260) sprites.clear();
    s = document.createElement("canvas");
    s.width = max(1, ceil(w * K.U));
    s.height = max(1, ceil(h * K.U));
    const c = s.getContext("2d");
    c.scale(s.width / w, s.height / h);
    draw(c, w, h);
    sprites.set(key, s);
  }
  return s;
}
export function stamp(key, x, y, w, h, draw) {
  K.c.drawImage(sprite(key, w, h, draw), x, y, w, h);
}
// Artwork at device resolution, from the shared emblem cache.
export function icon(id, x, y, size, tint = K.T.gold) {
  const s = emblemSprite(id, size * K.U, tint);
  if (s) K.c.drawImage(s, x - size / 2, y - size / 2, size, size);
}

// ---------- text ----------
const widths = new Map();
export function measure(s, size, font = "S") {
  const key = font + s;
  let w = widths.get(key);
  if (w === undefined) {
    if (widths.size > 900) widths.clear();
    K.c.font = "100px " + font;
    widths.set(key, (w = K.c.measureText(s).width / 100));
  }
  // Match txt() so fit(), icon anchors and alignment use the rendered size.
  return w * max(size, K.min);
}
// Longest prefix that fits, with an ellipsis.
export function fit(s, width, size, font = "S") {
  if (measure(s, size, font) <= width) return s;
  let n = s.length;
  while (n > 1 && measure(s.slice(0, n).trimEnd() + "…", size, font) > width) n--;
  return s.slice(0, n).trimEnd() + "…";
}
// on: "plate" text sits on a panel; "world" text carries its own dark outline.
export function txt(s, x, y, size, col = K.T.ivory, { font = "S", align = "left", on = "plate", group = "" } = {}) {
  const c = K.c;
  size = max(size, K.min);
  c.font = size + "px " + font;
  c.textAlign = align;
  if (on === "world") {
    c.lineJoin = "round";
    c.lineWidth = K.strong ? 5 : 3.5;
    c.strokeStyle = K.strong ? "#000" : "#030912e6";
    c.strokeText(s, x, y);
  }
  c.fillStyle = col;
  c.fillText(s, x, y);
  if (trace.on) {
    const w = measure(s, size, font),
      x0 = align === "left" ? x : align === "right" ? x - w : x - w / 2;
    trace.text.push({ s, x: x0, y: y - size * 0.74, w, h: size * 0.96, size, col, on, group, alpha: c.globalAlpha });
  }
}

// ---------- shapes ----------
export function disc(x, y, r, col) {
  const c = K.c;
  c.beginPath();
  c.arc(x, y, r, 0, tau);
  c.fillStyle = col;
  c.fill();
}
export function ring(x, y, r, col, w = 1, a = 0, b = tau) {
  const c = K.c;
  c.beginPath();
  c.arc(x, y, r, a, b);
  c.strokeStyle = col;
  c.lineWidth = w;
  c.stroke();
}
export function line(x, y, X, Y, col, w = 1) {
  const c = K.c;
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(X, Y);
  c.strokeStyle = col;
  c.lineWidth = w;
  c.stroke();
}
export function poly(points, col, edge, w = 1.5) {
  const c = K.c;
  c.beginPath();
  for (let i = 0; i < points.length; i += 2) c.lineTo(points[i], points[i + 1]);
  c.closePath();
  if (edge) {
    c.lineJoin = "round";
    c.lineWidth = w * 2;
    c.strokeStyle = edge;
    c.stroke();
  }
  c.fillStyle = col;
  c.fill();
}
// Schools differ by shape as well as hue: hexagon, flame wedge, lozenge.
const shapes = [
  [0, -1, 0.87, -0.5, 0.87, 0.5, 0, 1, -0.87, 0.5, -0.87, -0.5],
  [0, -1.15, 1, 0.75, -1, 0.75],
  [0, -1.2, 0.85, 0, 0, 1.2, -0.85, 0],
];
export function pip(type, x, y, r, col = ink(type), edge = "#030912") {
  const s = shapes[type] ?? shapes[2],
    p = [];
  for (let i = 0; i < s.length; i += 2) p.push(x + s[i] * r, y + s[i + 1] * r);
  poly(p, col, edge, K.strong ? 2 : 1.2);
}
// A dark glass plate: chamfered corners, moonlit upper rim, faint metal edge.
export function plate(name, x, y, w, h, tone = "#dcc48c") {
  const pad = 8,
    cut = min(9, h / 3);
  stamp(["p", w, h, tone].join(), x - pad, y - pad, w + pad * 2, h + pad * 2, (c) => {
    c.translate(pad, pad);
    c.beginPath();
    for (const [a, b] of [[cut, 0], [w - cut, 0], [w, cut], [w, h - cut], [w - cut, h], [cut, h], [0, h - cut], [0, cut]]) c.lineTo(a, b);
    c.closePath();
    c.globalAlpha = K.T.alpha;
    c.shadowColor = "#000812";
    c.shadowBlur = 6 * K.U;
    c.fillStyle = K.T.plate;
    c.fill();
    c.shadowBlur = 0;
    c.globalAlpha = 1;
    c.lineWidth = K.strong ? 2 : 1;
    c.strokeStyle = tone + (K.strong ? "ff" : "70");
    c.stroke();
    const g = c.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, "#dcebff00");
    g.addColorStop(0.3, "#f3f8ffd0");
    g.addColorStop(1, "#dcebff00");
    c.fillStyle = g;
    c.fillRect(cut, -0.5, w - cut * 2, 1.4);
  });
  region(name, x, y, w, h);
}
export function bar(x, y, w, h, f, col, back = "#2a3346") {
  const c = K.c;
  c.fillStyle = "#01040a";
  c.fillRect(x - 1.5, y - 1.5, w + 3, h + 3);
  c.fillStyle = back;
  c.fillRect(x, y, w, h);
  c.fillStyle = col;
  c.fillRect(x, y, w * clamp(f), h);
  if (K.strong) {
    c.strokeStyle = "#fff";
    c.lineWidth = 1;
    c.strokeRect(x - 2, y - 2, w + 4, h + 4);
  }
}
// A prompt chip: what to press, drawn as a key cap.
export function chip(s, x, y, lit = false) {
  const size = K.min,
    w = max(19, measure(s, size, "J") + 9),
    h = size + 5;
  const c = K.c;
  c.beginPath();
  if (c.roundRect) c.roundRect(x - w / 2, y - h / 2, w, h, 4);
  else c.rect(x - w / 2, y - h / 2, w, h);
  c.fillStyle = lit ? K.T.gold : "#0c1729";
  c.fill();
  c.lineWidth = 1;
  c.strokeStyle = lit ? "#fff6dd" : K.strong ? "#fff" : "#8d9db3";
  c.stroke();
  txt(s, x, y + size * 0.35, size, lit ? "#141008" : K.T.ivory, { font: "J", align: "center", on: lit ? "gold" : "plate" });
  return w;
}
