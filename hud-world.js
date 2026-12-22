// Marks that live in the arena: plates over mages, damage numbers, the
// reticle, and pointers to everything that is about to matter.
import { rad, dist } from "./sim.js";
import { settings } from "./settings.js";
import {
  K, PI, sin, cos, min, max, abs, ceil, hypot, atan2, tau, clamp, ease, ink, pip, icon, txt, measure, fit,
  stamp, disc, ring, line, poly, solid,
} from "./hud-kit.js";
import { hit } from "./hud-layout.js";
import { callName, eliteInk, star } from "./hud-panels.js";

// The rival the next cast will most likely reach.
export function targetOf(M, P, mouse) {
  const m = M.me;
  let best = null,
    score = Infinity;
  for (const a of M.mages) {
    if (a === m || !a.hp || a.absent) continue;
    const d = dist(m, a);
    if (d > 17) continue;
    let q = d;
    if (M.aim != null) {
      const turn = abs(atan2(sin(atan2(a.x - m.x, a.z - m.z) - M.aim), cos(atan2(a.x - m.x, a.z - m.z) - M.aim)));
      if (turn > 0.5) continue;
      q = d * 0.35 + turn * 22;
      if (mouse) {
        const [x, y] = P(a, 1.2);
        if (hypot(x - mouse[0], y - mouse[1]) < 46) q -= 20;
      }
    }
    if (q < score) {
      score = q;
      best = a;
    }
  }
  return best;
}
const taken = [];
// Where each mage's plate ends, so damage numbers start clear of it.
const sides = new Map();
export function plates(M, L, P, target, view) {
  const m = M.me,
    T = K.T,
    c = K.c;
  taken.length = 0;
  sides.clear();
  const seen = M.mages.filter((a) => a.hp > 0 && !a.absent && a !== m).sort((a, b) => (b === target) - (a === target) || b.z - a.z);
  for (const a of seen) {
    let [x, y] = P(a, a.warden ? 4.2 : 3.4);
    if (x < -30 || x > L.w + 30 || y < -10 || y > L.h + 60) continue;
    const special = eliteInk(a),
      focus = a === target,
      named = focus || special || M.network || typeof M.tick !== "function",
      w = a.warden ? 88 : focus ? 66 : special ? 56 : 44,
      h = focus || a.warden ? 6 : 4,
      size = focus || a.warden ? max(K.min, 14) : K.min;
    // Plates that would cover each other step up out of the way.
    const box = { x: x - w / 2 - 8, y: y - (named ? 18 : 4), w: w + 20, h: named ? 26 : 12 };
    for (let i = 0; i < 4; i++) {
      const other = taken.find((o) => hit(o, box));
      if (!other) break;
      y -= box.y + box.h - other.y + 2;
      box.y = other.y - box.h - 2;
    }
    if (L.phone && named) {
      const half = max(w / 2 + 16, measure(fit(callName(M, a), 140, size), size) / 2 + (special ? 20 : 4));
      box.x = x - half;
      box.w = half * 2;
      box.y -= 4;
      box.h += focus ? 24 : 4;
    }
    taken.push(box);
    if (a.windup) {
      const [cx, cy] = P(a, 0);
      c.beginPath();
      c.ellipse(cx, cy, view * (1.1 + max(0, a.windup - M.time) * 3), view * (1.1 + max(0, a.windup - M.time) * 3) * 0.668, 0, 0, tau);
      c.strokeStyle = "#ffb27c";
      c.lineWidth = 3;
      c.stroke();
    }
    c.fillStyle = "#01040a";
    c.fillRect(x - w / 2 - 2, y - 2, w + 4, h + 4);
    if (special || focus || K.strong) {
      c.strokeStyle = special || "#fff4da";
      c.lineWidth = K.strong ? 2 : 1.2;
      c.strokeRect(x - w / 2 - 2.5, y - 2.5, w + 5, h + 5);
    }
    c.fillStyle = "#ff7368";
    c.fillRect(x - w / 2, y, (w * a.hp) / a.max, h);
    if (a.ward > 0) {
      c.fillStyle = T.ward;
      c.fillRect(x - w / 2, y - 2, w * min(1, a.ward / 40), 2);
    }
    let half = 0;
    pip(a.type, x - w / 2 - 8, y + h / 2, focus ? 5.5 : 4.4);
    if (named) {
      const text = fit(callName(M, a), 140, size);
      half = measure(text, size) / 2;
      txt(text, x, y - 7, size, special || T.ivory, { align: "center", on: "world", group: "name" });
      if (a.warden || a.elite) icon(a.warden ? "warden" : a.elite, x - measure(text, size) / 2 - 11, y - 12, 14, special);
    }
    // The elemental mark counts down beside the bar; strike with another school.
    let X = x + w / 2 + 9;
    if (a.marked > 0) {
      pip(a.mark, X, y + h / 2, 4.6);
      ring(X, y + h / 2, 8, ink(a.mark), 2, -PI / 2, -PI / 2 + (tau * a.marked) / 3);
      X += 14;
    }
    sides.set(a.i, [max(X, x + half + 4), y, min(x - w / 2 - 18, x - half - 4)]);
    if (focus) {
      let k = 0;
      for (const [on, text, tint] of [
        [a.stun > 0, "Stunned", T.warn],
        [a.burn > 0, "Burning", ink(1)],
        [a.slow > 0, "Slowed", ink(0)],
        [a.guard > 0, "Guarded", T.ward],
      ])
        if (on && k++ < 1) txt(text, x, y + h + 15, K.min, tint, { align: "center", on: "world", group: "status" });
    }
  }
  return taken;
}
export function self(M, L, P) {
  const m = M.me,
    T = K.T,
    c = K.c;
  if (!(m.hp > 0)) return;
  const [x, y] = P(m, 3.5),
    w = 54,
    v = m.hp / m.max;
  if (v < 1 || m.ward > 0 || M.time < 6) {
    c.fillStyle = "#01040a";
    c.fillRect(x - w / 2 - 2, y - 2, w + 4, 8);
    c.fillStyle = v < 0.3 ? "#ff7468" : "#41e8c2";
    c.fillRect(x - w / 2, y, w * v, 4);
    if (m.ward > 0) {
      c.fillStyle = T.ward;
      c.fillRect(x - w / 2, y - 3, w * min(1, m.ward / 40), 2.4);
    }
  }
  if (M.time < 5) txt("You", x, y - 7, 13, T.good, { align: "center", on: "world", group: "you" });
  for (const s of M.seals)
    if (s.owner === m.i && !s.cooldown) {
      const [X, Y] = P(s, 0);
      txt("Claiming " + Math.floor(s.progress * 80) + "%", X, Y + 34, 14, T.gold, { align: "center", on: "world", group: "seal" });
    }
}
export function reticle(M, L, P, mouse, view) {
  const m = M.me,
    c = K.c,
    col = ink(m.type);
  if (M.aim != null && m.hp > 0) {
    const [x, y] = P(m, 1.12),
      u = sin(M.aim),
      v = cos(M.aim) * 0.668;
    c.setLineDash([5, 9]);
    if (K.strong) line(x + u * view, y + v * view, x + u * view * 4.5, y + v * view * 4.5, "#000", 4);
    line(x + u * view, y + v * view, x + u * view * 4.5, y + v * view * 4.5, col + "a0", 1.5);
    c.setLineDash([]);
  }
  if (!mouse) return;
  const [x, y] = mouse,
    wait = clamp(1 - m.cd / 0.5),
    r = 11 + (K.still ? 0 : 3 * (1 - wait));
  ring(x, y, r, "#01040ab0", 4);
  ring(x, y, r, "#fff6d5", 1.6);
  for (let i = 0; i < 4; i++) {
    const a = (i * PI) / 2;
    line(x + cos(a) * (r - 4), y + sin(a) * (r - 4), x + cos(a) * (r + 5), y + sin(a) * (r + 5), "#01040a", 4);
    line(x + cos(a) * (r - 4), y + sin(a) * (r - 4), x + cos(a) * (r + 5), y + sin(a) * (r + 5), col, 1.8);
  }
  disc(x, y, 2.6, "#01040a");
  disc(x, y, 1.6, "#fff");
}
export function numbers(M, L, P, s) {
  const c = K.c;
  // The victim sinks into a small skull when the player lands the last blow.
  for (const f of s.fallen) {
    const [x, y] = P(f, 1.4 + (K.still ? 0 : f.age));
    c.globalAlpha = 1 - ease((f.age - 0.5) / 0.4);
    icon("skull", x, y, 30, K.T.gold);
    c.globalAlpha = 1;
  }
  if (!settings.numbers) return;
  const heights = new Map();
  for (const n of s.numbers) {
    // Newest at the bottom; older ones for the same mage ride up above it.
    const big = n.value >= 26,
      size = n.own || n.by ? (big ? 25 : 19) : K.min,
      base = heights.get(n.victim) || 0,
      tall = size * 0.92 + (n.label ? K.min + 2 : 0);
    heights.set(n.victim, base + tall);
    n.lift += (base - n.lift) * min(1, s.dt * 16);
    const [px, py] = P(n, n.own ? 3.5 : 2.6),
      at = !n.own && sides.get(n.victim),
      text = (n.own ? "−" : "") + n.value,
      wide = max(measure(text, size), n.label ? measure(n.label, K.min) : 0) / 2,
      x = n.own ? px - 33 - wide : !at ? px + 30 : at[0] + wide * 2 < L.w - 4 ? at[0] + wide : at[2] - wide,
      y = at ? at[1] + 12 : py + 10,
      pop = K.still ? 1 : 1 + 0.4 * max(0, 1 - n.age / 0.13) ** 2,
      Y = y - n.lift - n.age * 14;
    c.globalAlpha = min(1, 3.4 * (1 - n.age / 0.95)) * (n.own || n.by ? 1 : 0.72);
    txt(text, x, Y, size * pop, n.own ? K.T.bad : n.type >= 0 ? ink(n.type) : K.T.ivory, { align: "center", on: "world", group: "number" });
    if (n.label) txt(n.label, x, Y - size * 0.86, K.min, K.T.ivory, { align: "center", on: "world", group: "number" });
    c.globalAlpha = 1;
  }
}

// ---------- threats ----------
// Arcs around the player open toward whoever just landed a hit.
export function arcs(M, L, P, s) {
  if (!s.arcs.length) return;
  const c = K.c,
    m = M.me,
    [x, y] = P(m, 1),
    r = L.small ? 62 : 82;
  for (const a of s.arcs) {
    const [X, Y] = P(a, 1),
      angle = atan2(Y - y, X - x),
      half = 0.3 + 0.2 * a.power,
      fade = 1 - ease((a.age - 0.7) / 0.7);
    c.globalAlpha = fade;
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    ring(0, 0, r, "#01040ad0", 11, -half, half);
    ring(0, 0, r, "#ff7468", 6.5, -half, half);
    ring(0, 0, r - 1.6, "#ffd9d2", 1.6, -half * 0.8, half * 0.8);
    poly([r + 16, 0, r + 4, -7, r + 4, 7], "#ff7468", "#01040a", 2);
    c.restore();
    c.globalAlpha = 1;
  }
}
// Slide a point along its ray until it clears every panel and button.
function place(L, X, Y, size) {
  const cx = L.w / 2,
    cy = L.h / 2,
    a = atan2(Y - cy, X - cx),
    u = cos(a),
    v = sin(a);
  let d = min((cx - size - 6) / max(1e-4, abs(u)), (cy - size - 6) / max(1e-4, abs(v)));
  for (let i = 0; i < 26; i++) {
    const box = { x: cx + u * d - size, y: cy + v * d - size, w: size * 2, h: size * 2 };
    if (!solid.some((q) => hit(q, box, 3)) && !L.dom.some((q) => hit(q, box, 3)) && !(L.coach && hit(L.coach, box, 3))) break;
    d -= 12;
  }
  return [cx + u * d, cy + v * d, a];
}
const used = [];
function free(x, y, r) {
  if (used.some((p) => hypot(p[0] - x, p[1] - y) < r)) return false;
  used.push([x, y]);
  return true;
}
export const pointers = [];
export function edges(M, L, P, outside) {
  const m = M.me,
    T = K.T,
    c = K.c,
    off = ([x, y], q = 0) => x < q || x > L.w - q || y < q || y > L.h - q;
  used.length = pointers.length = 0;
  if (!(m.hp > 0)) return;
  const arrow = (x, y, a, r, col) => {
    const u = cos(a),
      v = sin(a);
    poly([x + u * r, y + v * r, x - u * r * 0.5 - v * r * 0.7, y - v * r * 0.5 + u * r * 0.7, x - u * r * 0.5 + v * r * 0.7, y - v * r * 0.5 - u * r * 0.7], col, "#01040a", 2.2);
  };
  const badge = (at, size, col, draw, text) => {
    const [x, y, a] = place(L, at[0], at[1], size + (text ? 8 : 0));
    if (!free(x, y, size * 1.7)) return;
    pointers.push({ x: x - size, y: y - size, w: size * 2, h: size * 2 });
    arrow(x + cos(a) * (size * 0.55), y + sin(a) * (size * 0.55), a, size * 0.62, col);
    disc(x - cos(a) * 2, y - sin(a) * 2, size * 0.68, "#071020");
    ring(x - cos(a) * 2, y - sin(a) * 2, size * 0.68, col, 1.8);
    draw(x - cos(a) * 2, y - sin(a) * 2);
    if (text) txt(text, x, y + size + 10, K.min, T.ivory, { align: "center", on: "world", group: "edge" });
  };
  // Meteors first: they kill, and they are often beyond the frame.
  for (const h of M.hazards) {
    const at = P(h, 0);
    if (off(at) && dist(h, m) < 15) badge(at, 15, "#ff9a5c", (x, y) => icon("comet", x, y, 15, "#ffb98a"));
  }
  // Bolts on course for the player that have not entered the frame yet.
  for (const s of M.shots) {
    const owner = typeof s.owner === "number" ? s.owner : s.owner?.i;
    if (owner === m.i) continue;
    const at = P(s, 1);
    if (!off(at, -4)) continue;
    const dx = m.x - s.x,
      dz = m.z - s.z,
      along = dx * s.ax + dz * s.az;
    if (along < 0 || along > 22 || abs(dx * s.az - dz * s.ax) > 1.7) continue;
    const [x, y, a] = place(L, at[0], at[1], 13);
    if (!free(x, y, 20)) continue;
    pointers.push({ x: x - 13, y: y - 13, w: 26, h: 26 });
    const col = ink(s.type);
    // Double chevron pointing inward, along the line of flight.
    for (const q of [0, 8]) arrow(x + cos(a) * (q - 4), y + sin(a) * (q - 4), a + PI, 8, q ? "#ffffff" : col);
  }
  if (M.star) {
    const at = P(M.star, 0);
    if (off(at, 8)) badge(at, 17, "#fff1c4", (x, y) => star(x, y, 8, "#fff1c4"), M.star.landed ? "" : ceil(M.star.left) + "s");
  }
  for (const a of M.mages) {
    if (a === m || !a.hp || a.absent) continue;
    const at = P(a, 1),
      d = dist(m, a);
    if (!off(at) || d > (a.warden || a.elite ? 22 : 14)) continue;
    const special = eliteInk(a);
    badge(at, special ? 15 : clamp(16 - d * 0.35, 10, 14), special || "#ff8a80", (x, y) => pip(a.type, x, y, special ? 5.5 : 4.5));
  }
  if (outside) {
    // Lost ground hurts: one large arrow, always beside the player, points home.
    const [x, y] = P(m, 0.6),
      [X, Y] = P({ x: 0, z: 0 }, 0.6),
      a = atan2(Y - y, X - x),
      r = (L.small ? 66 : 88) + (K.still ? 0 : 5 * sin(K.t * 6));
    c.save();
    c.translate(x, y);
    c.rotate(a);
    for (const [q, col] of [[0, "#ffe1a0"], [-17, "#ffc766"]]) poly([r + 26 + q, 0, r + 6 + q, -15, r + 11 + q, 0, r + 6 + q, 15], col, "#01040a", 2.6);
    c.restore();
    const text = ceil(rad(m) - M.radius) + " m to safety",
      wide = measure(text, 14) / 2,
      tx = clamp(x + cos(a) * (r + 38 + wide), wide + 8, L.w - wide - 8),
      ty = y + sin(a) * (r + 46) + 5;
    // The ring plate already gives the exact distance. Repeat it near the
    // arrow only when it won't obscure the feed, coach or thumb controls.
    const label = { x: tx - wide, y: ty - K.min, w: wide * 2, h: K.min + 4 };
    if (!L.phone || !(solid.some((r) => hit(r, label, 3)) || L.dom.some((r) => hit(r, label, 3))))
      txt(text, tx, ty, 14, T.gold, { align: "center", on: "world", group: "home" });
  }
}
// The frame of the screen: cool dusk normally, red when hurt or outside.
export function vignette(L, danger, base) {
  const c = K.c;
  const wash = (key, col, alpha, inner) => {
    if (alpha < 0.01) return;
    c.globalAlpha = alpha;
    c.drawImage(edgeArt(key, col, inner), 0, 0, L.w, L.h);
    c.globalAlpha = 1;
  };
  if (base) wash("dusk", "#02041280", 1, 0.2);
  wash("red", "#ff1e3c", danger, 0.62);
}
const washes = {};
function edgeArt(key, col, inner) {
  if (washes[key]) return washes[key];
  const e = (washes[key] = document.createElement("canvas"));
  e.width = 160;
  e.height = 90;
  const g = e.getContext("2d");
  g.scale(1.6, 0.9);
  const q = g.createRadialGradient(50, 50, 50 * inner, 50, 50, 70);
  q.addColorStop(0, col.slice(0, 7) + "00");
  q.addColorStop(1, col);
  g.fillStyle = q;
  g.fillRect(0, 0, 100, 100);
  return e;
}
