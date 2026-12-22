// The heads-up display. paint() lays one frame over the arena: marks in the
// world first, then threats, panels and announcements. The parts live in
// hud-world.js, hud-panels.js, hud-layout.js, hud-kit.js and feed.js.
import { rad } from "./sim.js";
import { watch } from "./feed.js";
import { layout } from "./hud-layout.js";
import { K, begin, trace, solid, clamp, ease, txt, plate, measure, region, fit } from "./hud-kit.js";
import { survivors, boons, stack, minimap, killFeed, cluster, announce } from "./hud-panels.js";
import { targetOf, plates, self, reticle, numbers, arcs, edges, vignette, pointers } from "./hud-world.js";
export { sigil } from "./hud-panels.js";

if (typeof __TEST__ !== "undefined" && __TEST__) globalThis.hudTrace = { trace, solid, pointers, K };

export function paint(c, M, project, pad, mouse, F = null) {
  const W = c.canvas.width,
    H = c.canvas.height,
    L = layout(W, H, pad, M),
    U = L.U,
    m = M.me;
  c.clearRect(0, 0, W, H);
  K.min = L.min;
  begin(c, U, L.w, L.h, M.time);
  c.save();
  c.scale(U, U);
  // The outro is a clean frame: no panels, names or bars over the moment.
  if (F?.outro) {
    outro(c, F, L);
    c.restore();
    return;
  }
  const s = watch(M, !!L.coach),
    P = (o, y = 0) => {
      const p = project(o.x, y, o.z);
      p[0] /= U;
      p[1] /= U;
      return p;
    },
    view = (project(1, 0, 0)[0] - project(0, 0, 0)[0]) / U,
    at = mouse && [mouse[0] / U, mouse[1] / U],
    outside = m.hp > 0 && M.eclipse !== false && rad(m) > M.radius,
    vital = m.hp / m.max,
    frail = m.hp > 0 && vital < 0.3 ? 1 - vital / 0.3 : 0;
  // Red never flashes: hits fade over a third of a second and are capped, and
  // the low-vitality wash follows the heartbeat, at most twice a second.
  vignette(L, clamp((outside ? 0.36 : 0) + (F?.hurt || 0) * 0.26 + (F?.pulse || 0) * 0.12 + frail * 0.24, 0, 0.6), true);
  const rivals = plates(M, L, P, targetOf(M, P, at), view);
  self(M, L, P);
  numbers(M, L, P, s);
  reticle(M, L, P, at, view);
  arcs(M, L, P, s);

  // On low screens use the left column for the coach or the opening
  // explanation. Keep the ring and Warden visible above the player.
  const intro = L.phone && F?.banner;
  const side = L.phone && !L.portrait;
  if (!(side && intro && L.h < 370)) survivors(M, L);
  const top = side && L.coach ? L.left.y + L.left.h : stack(M, L);
  if (!L.coach && !intro) {
    const row = L.portrait ? top : L.left.y + L.left.h + 8;
    boons(M, L, row);
  }
  minimap(M, L);
  if (!intro) killFeed(M, L, s, rivals);
  cluster(M, L, s, pad);
  if (intro && (side || L.h < 640)) compactBanner(intro, L, top);
  else if (F?.banner) banner(c, F.banner, L, L.portrait && !L.phone ? 208 : top);
  announce(M, L, s, top, F?.banner);
  edges(M, L, P, outside);
  c.restore();
}

function spaced(c, s, x, y, size, col, font, track, alpha = 1) {
  size = Math.max(K.min, size);
  c.font = size + "px " + font;
  c.textAlign = "center";
  if ("letterSpacing" in c) c.letterSpacing = track + "px";
  c.globalAlpha = clamp(alpha);
  c.lineJoin = "round";
  c.lineWidth = 5;
  c.strokeStyle = "#030912d0";
  c.strokeText(s, x + track / 2, y);
  c.fillStyle = col;
  c.fillText(s, x + track / 2, y);
  const wide = trace.on && c.measureText(s).width;
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  c.globalAlpha = 1;
  if (trace.on) trace.text.push({ s, x: x - wide / 2, y: y - size * 0.74, w: wide, h: size * 0.96, size, col, on: "world", group: "banner", alpha });
}
function rule(c, x, y, len, col, alpha) {
  const g = c.createLinearGradient(x - len, y, x + len, y);
  g.addColorStop(0, col + "00");
  g.addColorStop(0.5, col);
  g.addColorStop(1, col + "00");
  c.globalAlpha = clamp(alpha);
  c.fillStyle = g;
  c.fillRect(x - len, y, len * 2, 1.2);
  c.translate(x, y + 0.6);
  c.rotate(Math.PI / 4);
  c.fillStyle = col;
  c.fillRect(-3, -3, 6, 6);
  c.rotate(-Math.PI / 4);
  c.translate(-x, -y - 0.6);
  c.globalAlpha = 1;
}
// A 16 px caption spanning a short landscape screen would cover the mage.
function compactBanner(b, L, top) {
  const x = L.edge, w = L.portrait ? L.w - x * 2 : L.left.w;
  const y = L.portrait ? top : L.h < 370 ? L.edge : L.left.y + L.left.h + 8;
  const lines = [""];
  for (const word of b.sub.split(" ")) {
    const next = (lines.at(-1) + " " + word).trim();
    if (lines.at(-1) && measure(next, 16) > w - 16) lines.push(word);
    else lines[lines.length - 1] = next;
  }
  plate("banner", x, y, w, 34 + lines.length * 18, b.tint);
  txt(b.title, x + 8, y + 20, 17, K.T.gold, { font: "C" });
  lines.forEach((line, i) => txt(line, x + 8, y + 41 + i * 18, 16));
}

// Story beats sit under the ring, above the fight.
function banner(c, b, L, top) {
  const a = ease(b.age / 0.35) * (1 - ease((b.age - 2.7) / 0.7)),
    size = L.portrait ? 25 : L.small ? 24 : 32,
    room = L.w - 24,
    y = top + size,
    x = L.w / 2;
  c.font = size + "px C";
  const fitted = Math.min(size, (size * room) / (c.measureText(b.title).width + b.title.length * 5));
  spaced(c, b.title, x, y, fitted, "#fff1cf", "C", K.still ? 4 : 2 + 3 * ease(b.age / 1.2), a);
  rule(c, x, y + 9, 40 + 120 * ease(b.age / 0.8), b.tint || "#ffe1a0", a);
  // Long lines break into balanced rows instead of shrinking out of reach.
  const small = L.small ? L.min : 14,
    widest = Math.min(room, L.portrait ? 330 : L.small ? 380 : 460);
  c.font = small + "px S";
  const words = b.sub.split(" "),
    count = Math.ceil((c.measureText(b.sub).width + b.sub.length * 0.4) / widest),
    rows = [""];
  for (const word of words) {
    const next = (rows.at(-1) + " " + word).trim();
    const full = c.measureText(next).width + next.length * 0.4;
    if (rows.at(-1) && (full > widest || (rows.length < count && rows.join(" ").length > (b.sub.length * rows.length) / count))) rows.push(word);
    else rows[rows.length - 1] = next;
  }
  L.bannerEnd = y + 34 + rows.length * (small + 5);
  if (L.phone) region("banner", x - widest / 2, top, widest, L.bannerEnd - top - 18);
  rows.forEach((row, i) => spaced(c, row, x, y + 28 + i * (small + 5), small, "#fff4da", "S", 0.4, a));
}
function outro(c, F, L) {
  const { w, h } = L,
    u = F.phase,
    shade = ease(u * 2.4) * h * 0.1,
    a = ease((u - 0.12) * 3),
    col = F.win ? "#ffe6a8" : "#ffb3a6",
    // Touch controls stay mounted until the result screen appears.
    y = h * (L.phone ? 0.31 : 0.8);
  c.fillStyle = "#02050c";
  c.fillRect(0, 0, w, shade);
  c.fillRect(0, h - shade, w, shade);
  const title = F.title.toUpperCase();
  c.font = "50px C";
  const track = L.phone ? 3 : K.still ? 10 : 6 + 10 * a;
  const size = L.phone
    ? Math.min(40, 50 * (w - 30 - title.length * track) / c.measureText(title).width)
    : Math.min(50, (50 * (w - 30)) / (c.measureText(title).width + title.length * 16));
  spaced(c, title, w / 2, y, size, col, "C", track, a);
  rule(c, w / 2, y + 20, 60 + 160 * a, col, a);
  const sub = F.sub || "";
  spaced(c, L.phone ? fit(sub, w - 30, K.min) : sub, w / 2, y + 46, 15, F.win ? "#cfe8ff" : "#e9bccb", "S", L.phone ? 0 : 2, a);
}
