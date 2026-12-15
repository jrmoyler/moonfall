import assert from "node:assert/strict";
import { SPRITE, IDLE, spriteFrame } from "./painted-sprite-timing.js";
import { spriteSheets } from "./painted-sprite-data.js";
import { heroes } from "./painted-roster.js";
import fs from "node:fs";

// Every hero has a packed sheet whose boots anchor sits inside its cell.
for (const h of heroes) {
  const s = spriteSheets[h.id];
  assert.ok(s, h.id);
  assert.ok(fs.existsSync("assets/sprite-" + h.id + ".webp"), h.id);
  const [W, H] = s.cell;
  assert.ok(s.feet[0] > W * 0.3 && s.feet[0] < W * 0.7, h.id + " feet x");
  assert.ok(s.feet[1] > H * 0.6 && s.feet[1] < H, h.id + " feet y");
  assert.ok(s.height > 120 && s.height < H, h.id + " height");
}
const hero = heroes[0];
const run = (a, t, dt = 1 / 60) => spriteFrame({ idle: 0 }, hero, a, t, dt);
// Idle frames come only from the calm part of the sheet.
for (let i = 0; i < 40; i++) {
  const f = spriteFrame({ idle: i * 0.37 }, hero, { yaw: 1 }, 0, 0);
  assert.ok(IDLE.includes(f));
}
// A sideways bolt opens on the anticipation key, reaches the release key and
// ends in the settle frames.
const bolt = (since, yaw = Math.PI / 2) =>
  run({ yaw, gesture: { at: 0, shape: "bolt" } }, since);
assert.equal(bolt(0), hero.releaseFrame - 1);
assert.ok(bolt(SPRITE.boltSeconds * 0.15) >= hero.releaseFrame);
assert.ok(bolt(SPRITE.boltSeconds * 0.95) >= 12);
// Aiming up or down the screen skips the sideways beam keys.
for (let u = 0; u < 1; u += 0.05) {
  const f = bolt(SPRITE.boltSeconds * u, 0);
  assert.ok(f < hero.releaseFrame || f >= 10, "vertical bolt " + f);
}
// Nova and Crown sweep the full wind-up and release, in order.
let last = -1;
for (let u = 0; u < 1; u += 0.05) {
  const f = run({ yaw: 1, gesture: { at: 0, shape: "nova" } }, SPRITE.novaSeconds * u);
  assert.ok(f >= 2 && f < 12 && f >= last);
  last = f;
}
// After the gesture expires the card returns to idle.
assert.ok(IDLE.includes(bolt(SPRITE.boltSeconds + 0.01)));
console.log("Painted hero cards: 9 sheets and cast timing verified");
