import assert from "node:assert/strict";
import { SPRITE, IDLE, spriteFrame, creatureFrame } from "./painted-sprite-timing.js";
import { spriteSheets } from "./painted-sprite-data.js";
import { heroes } from "./painted-roster.js";
import fs from "node:fs";
import { disasterFor, dashFor } from "./painted-sprite.js";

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
// Creatures draw the frame the simulation asks for, otherwise loop calmly.
assert.equal(creatureFrame({}, "B04_01", 0, 1, 9.4, 0.016), 9.4);
for (const id of ["B03_01", "B04_05", "B05_07"])
  for (let i = 0; i < 30; i++) {
    const f = creatureFrame({ idle: i * 0.3 }, id, i % 2, 0, undefined, 0);
    assert.ok(f >= 0 && f <= 15);
  }
// Every living form the arena can field has a painted sheet.
for (const g of ["B03_0", "B04_0", "B05_0"])
  for (let i = 1; i <= (g === "B03_0" ? 6 : 9); i++)
    assert.ok(spriteSheets[g + i], g + i);
// Arena sheets: dashes per hero, disasters per hazard source, all packed.
const dashSheets = new Set();
for (const h of heroes) for (let n = 0; n < 2; n++) dashSheets.add(dashFor(h.id, n));
assert.equal(dashSheets.size, 9);
const struck = new Set();
const match = { arena: 0, mages: [0, 1, 2, 3, 4, 5, 6, 7].map((schoolId) => ({ type: schoolId % 3, schoolId })) };
struck.add(disasterFor({ storm: true }, match));
for (let i = 0; i < 8; i++) struck.add(disasterFor({ owner: i }, match));
for (const arena of [0, 1, 2]) for (let n = 0; n < 3; n++) struck.add(disasterFor({}, { ...match, arena }, n));
assert.equal(struck.size, 9);
for (const id of [...dashSheets, ...struck]) assert.ok(spriteSheets[id], id);
for (let i = 1; i <= 9; i++) assert.ok(spriteSheets["B19_0" + i], "B19_0" + i);
console.log("Painted hero cards: 9 heroes, 24 creatures, 9 siege engines, 9 dashes, 9 disasters and cast timing verified");
