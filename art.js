// Vector artwork drawn at any size: emblems, crests and arena vistas.
export const emblems = [
  // schools and shards
  "frost", "ember", "storm", "heal", "power", "ward", "swift",
  // relics (hunt.js keys)
  "split", "siphon", "haste", "star",
  // omens (omens.js ids)
  "bloodmoon", "silence", "comet", "mirror", "gale", "abundance",
  // elites
  "gilded", "frenzied", "warded",
  // interface
  "kill", "crown", "skull", "eclipse", "blink", "nova", "shard", "warden",
];
// Draw emblem `id` centred on the current origin, `size` across.
export function emblem(c, id, size, tint = "#ffe1a0") {
  const r = size / 2;
  c.save();
  c.strokeStyle = tint;
  c.lineWidth = Math.max(1, size / 24);
  c.beginPath();
  c.moveTo(0, -r);
  c.lineTo(r, 0);
  c.lineTo(0, r);
  c.lineTo(-r, 0);
  c.closePath();
  c.stroke();
  c.restore();
}
// A painted vista of arena 0..2 filling a w x h canvas context.
export function vista(c, arena, w, h) {
  c.fillStyle = ["#122437", "#1d4a63", "#4a1a20"][arena];
  c.fillRect(0, 0, w, h);
}
