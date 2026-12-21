// Vector artwork drawn at any size: emblems, crests and arena vistas.
// Pure canvas 2D. Importing this file needs no DOM.
import { drawings, kit, unknown, fit } from "./art-emblems.js";
import { canvas, cached } from "./art-kit.js";
export { medallion, frame, divider, crest } from "./art-ornament.js";
export { vista, omenPlate } from "./art-vista.js";
export { warm } from "./art-paint.js";

export const emblems = [
  // schools and shards
  "frost", "ember", "storm", "heal", "power", "ward", "swift",
  // relics (hunt.js keys)
  "split", "siphon", "haste", "star", "aegis", "stride", "toll",
  // omens (omens.js ids)
  "bloodmoon", "silence", "comet", "mirror", "gale", "abundance",
  // elites
  "gilded", "frenzied", "warded",
  // interface
  "kill", "crown", "skull", "eclipse", "blink", "nova", "shard", "warden",
];

// Draw emblem `id` centred on the current origin, `size` across.
export function emblem(c, id, size, tint = "#ffe1a0") {
  if (!(size > 0)) return;
  c.save();
  c.scale(size / 100, size / 100);
  // Overlapping pieces would show through a translucent draw, so fades use the sprite.
  const s = c.globalAlpha < 0.999 && emblemSprite(id, Math.min(512, Math.ceil(size)), tint);
  if (s) c.drawImage(s, -50, -50, 100, 100);
  else {
    c.globalAlpha = 1;
    c.globalCompositeOperation = "source-over";
    c.shadowBlur = 0;
    c.setLineDash([]);
    const known = Object.hasOwn(drawings, id),
      [scale, x, y] = (known && fit[id]) || [1, 0, 0];
    c.translate(x, y);
    c.scale(scale, scale);
    (known ? drawings[id] : unknown)(kit(c, size, tint));
  }
  c.restore();
}
const sprites = new Map();
// The same drawing as a cached canvas `size` pixels square, for per-frame use:
// c.drawImage(emblemSprite("frost", 36, tint), x - 18, y - 18). Null without a DOM.
export function emblemSprite(id, size, tint = "#ffe1a0") {
  size = Math.max(1, Math.round(size));
  return cached(sprites, id + "|" + size + "|" + tint, 240, () => {
    const k = canvas(size, size);
    if (!k) return null;
    const c = k.getContext("2d");
    c.translate(size / 2, size / 2);
    emblem(c, id, size, tint);
    return k;
  });
}

// Browser tab icon as a data URL: a gold crescent holding the frost star.
export function faviconHref() {
  return (
    "data:image/svg+xml," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#fff2c8"/><stop offset=".5" stop-color="#e2b264"/><stop offset="1" stop-color="#8a5628"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="#0b1424"/><path d="M37 8A25 25 0 1 0 56 41A21 21 0 0 1 37 8Z" fill="url(#g)"/><path d="M42 14L45.5 25.5L57 29L45.5 32.5L42 44L38.5 32.5L27 29L38.5 25.5Z" fill="#65eaff"/><path d="M42 21L43.8 27.2L50 29L43.8 30.8L42 37L40.2 30.8L34 29L40.2 27.2Z" fill="#fff"/></svg>',
    )
  );
}
