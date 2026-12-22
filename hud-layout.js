// Where everything sits. Reads the page's own touch buttons and coach card so
// the canvas HUD never slides under them, whatever the stylesheet does.
import { settings } from "./settings.js";
import { min, max } from "./hud-kit.js";
const buttons = ["tf", "tn", "tb", "tr", "ts", "tp", "m0", "m1", "m2", "m3", "stick"];
let cache = null,
  at = 0;
const $ = (id) => globalThis.document?.getElementById(id);
export const hit = (a, b, gap = 0) =>
  a.x < b.x + b.w + gap && b.x < a.x + a.w + gap && a.y < b.y + b.h + gap && b.y < a.y + a.h + gap;

export function layout(W, H, pad, M) {
  const touch = $("touch"),
    coachEl = $("coach"),
    tactile = !pad && !!touch && !touch.hidden,
    coached = !!coachEl && !coachEl.hidden,
    kit = !!M.me.moves?.some?.(Boolean),
    key = [W, H, innerWidth, tactile, coached, kit, settings.hudScale].join(),
    now = performance.now();
  // Page rectangles are read twice a second, not every frame.
  if (cache && cache.key === key && now - at < 500) return cache;
  at = now;
  const k = W / innerWidth,
    iw = innerWidth,
    ih = H / k,
    phone = min(iw, ih) < 560 && (iw <= 1024 || tactile);
  const base = max(1, min(iw / 1262, ih / 710));
  // The HUD scale setting never pushes the layout past what the window holds.
  const least = !phone ? [1000, 568] : iw < ih ? [360, 700] : [780, 370];
  const room = max(1, min(iw / least[0], ih / least[1])),
    S = min(room, max(phone ? 1 : 0.85, base * settings.hudScale)),
    U = k * S,
    w = W / U,
    h = H / U,
    portrait = w < h;
  const rect = (el) => {
    if (!el || el.hidden) return null;
    const r = el.getBoundingClientRect();
    return r.width ? { id: el.id, x: r.left / S, y: r.top / S, w: r.width / S, h: r.height / S } : null;
  };
  const dom = tactile ? buttons.map((id) => rect($(id))).filter(Boolean) : [];
  const coach = coached ? rect(coachEl) : null;
  const small = phone || tactile,
    edge = small ? 10 : 16;
  const L = { key, U, S, k, w, h, portrait, tactile, phone, small, dom, coach, kit, edge, min: phone ? 16 : 13 };
  // Minimap, top right.
  L.map = { r: small ? 42 : 62 };
  L.map.x = w - edge - L.map.r - 4;
  L.map.y = edge + L.map.r + 4;
  // Survivors, top left. A coach card below it may ask it to shrink.
  L.left = { x: edge, y: edge, w: phone ? min(214, portrait ? w - 172 : w * 0.3) : portrait ? min(200, w - 190) : 214, h: 62 };
  const pause = dom.find((r) => r.id === "tp");
  if (pause && L.left.x + L.left.w > pause.x - 6 && pause.y < 76) L.left.w = pause.x - 6 - edge;
  if (coach && coach.x < L.left.w && coach.y < L.left.y + L.left.h + 6)
    L.left.h = 42;
  // Centre stack: ring, objective, warden. On a tall phone it joins the left.
  L.stack = portrait
    ? { x: edge, y: edge + 68, w: L.left.w }
    : { x: w / 2 - 132, y: small ? 8 : 14, w: 264 };
  if (phone && !portrait) {
    const a = L.left.x + L.left.w + 8, b = (pause?.x ?? L.map.x - L.map.r - 4) - 8;
    L.stack.w = min(264, b - a);
    L.stack.x = max(a, min(b - L.stack.w, (w - L.stack.w) / 2));
    if (coach) {
      L.left.x = coach.x + coach.w + 8;
      L.left.w = min(L.left.w, b - L.left.x);
    }
  }
  L.feed = {
    x: w - edge,
    y: L.map.y + L.map.r + (small ? 10 : 18),
    w: portrait ? min(phone ? 174 : 158, w - L.left.w - edge * 2 - 10) : small ? 186 : 252,
    row: phone ? 25 : small ? 20 : 24,
  };
  // Rows stop above any thumb button they would touch.
  const fx = { x: L.feed.x - L.feed.w, y: L.feed.y, w: L.feed.w, h: 5 * L.feed.row };
  const cap = min(
    L.feed.y + 5 * L.feed.row,
    ...dom.filter((r) => r.id !== "stick" && hit(fx, r, 5)).map((r) => r.y - 6),
    coach && hit(fx, coach, 5) ? coach.y - 6 : 1e9,
  );
  L.feed.n = max(0, Math.floor((cap - L.feed.y) / L.feed.row));
  // Bottom cluster.
  const B = (L.base = {});
  if (tactile) {
    // Between the stick and the lowest right-hand buttons, or under them all.
    // A floating stick follows the finger. Keep the tray fixed as it moves.
    const controls = dom.filter((r) => r.id !== "stick" || !phone);
    const low = max(0, ...controls.map((r) => r.y + r.h)),
      under = h - low > (phone ? 78 : 92);
    let a = phone && !portrait ? 28 + min(112, max(76, ih * 0.22)) / S : 8,
      b = w - 8;
    if (!under)
      for (const r of controls) {
        if (r.y + r.h < h - 92) continue;
        if (r.x + r.w < w / 2) a = max(a, r.x + r.w + 12);
        else b = min(b, r.x - 12);
      }
    const width = min(b - a, 372),
      half = width / 2;
    Object.assign(B, { mode: "touch", x: max(a + half, min(b - half, w / 2)), w: width, y: h - 36, top: h - 72 });
  } else if (w >= 752) Object.assign(B, { mode: "wide", x: w / 2, w: 736, y: h - 46, top: h - 94 });
  else Object.assign(B, { mode: "stacked", x: w / 2, w: min(w - 12, 372), y: h - 114, top: h - 150 });
  // Announcements stay out of the middle, where the player fights.
  L.call = portrait
    ? { x: edge, y: 276, w: 190 }
    : small
      ? { x: edge + 6, y: 116, w: 200 }
      : { x: edge + 8, y: h * 0.42, w: 270 };
  cache = L;
  return L;
}
