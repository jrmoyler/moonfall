import assert from "node:assert/strict";
import { Match } from "./sim.js";
import entries from "./grimoire.json" with { type: "json" };
import { profile, imprint } from "./inscription.js";
assert.equal(new Set(entries.map((e) => e.uid)).size, 722);
for (const entry of entries) {
  const game = new Match(0, () => 0.5);
  const m = game.me;
  m.rune = profile(entry);
  assert(m.rune.description && Number.isFinite(m.rune.period), entry.uid);
  m.remaining = 1;
  game.tick(1 / 60, { fire: true });
  assert.equal(m.remaining, m.rune.period, entry.uid);
  assert(
    m.events.some((e) => e.text === entry.label),
    entry.uid,
  );
  assert(
    game.fields.length || game.shots.length > 1 || m.guard || m.echo,
    entry.uid,
  );
  for (const s of [...game.fields, ...game.shots])
    assert([s.x, s.z, s.left].every(Number.isFinite), entry.uid);
  imprint(game, m, game.mages[1], entry.element);
  game.tick(1 / 60, {});
  for (const a of game.mages)
    assert([a.x, a.z, a.hp, a.cd, a.charge].every(Number.isFinite), entry.uid);
}
console.log("722 inscription triggers and elemental payload checks passed");

import { optionName } from "./book.js";
import { inscribe } from "./inscription.js";
assert.equal(new Set(entries.map(optionName)).size, entries.length);
const expectedShots = {
  needle: 1,
  line: 1,
  drain: 1,
  weave: 2,
  fan: 3,
  rush: 3,
  convergence: 3,
  ring: 8,
  orbit: 8,
};
const expectedFields = { zone: 1, worldshape: 1, scribe: 1, rain: 3, fault: 3 };
const groups = new Map();
for (const entry of entries) {
  const game = new Match(0, () => 0.5),
    m = game.me;
  m.rune = profile(entry);
  const { shape, period } = m.rune;
  m.hp = m.max - 10;
  if (shape === "counter") {
    game.shots.push({ x: m.x, z: m.z, owner: game.mages[1] });
  }
  for (let i = 1; i < period; i++) inscribe(game, m, 1, 0, 8);
  assert.equal(m.remaining, 1);
  assert.equal(game.fields.length, 0);
  assert.equal(game.shots.length, shape === "counter" ? 1 : 0);
  inscribe(game, m, 1, 0, 8);
  assert.equal(game.shots.length, expectedShots[shape] ?? 0, entry.uid);
  assert.equal(game.fields.length, expectedFields[shape] ?? 0, entry.uid);
  assert.equal(!!m.echo, ["summon", "gate"].includes(shape));
  assert.equal(m.guard > 0, ["counter", "stance", "self"].includes(shape));
  const casts = [
    ...game.fields,
    ...game.shots,
    ...game.fx.filter((f) => f.element),
  ];
  assert(casts.length > 0, entry.uid);
  for (const c of casts) {
    assert.equal(c.element, entry.element, entry.uid);
    assert.equal(c.tint, entry.accent, entry.uid);
  }
  if (["foundry", "metamorphosis", "catalyst"].includes(entry.family)) {
    const key = entry.family + "/" + entry.element;
    const group = groups.get(key) ?? new Set();
    assert(!group.has(shape), entry.uid);
    group.add(shape);
    groups.set(key, group);
  }
}
assert.equal(groups.size, 69);
console.log(
  "722 unambiguous options and cast patterns verified across all 69 adapted family/element groups",
);

for (const shape of ["summon", "gate"]) {
  const game = new Match(0, () => 0.5),
    m = game.me;
  m.rune = profile(entries.find((e) => profile(e).shape === shape));
  Object.assign(m, { x: 0, z: 0, remaining: 1 });
  inscribe(game, m, 1, 0, 7);
  assert.equal(Math.abs(game.echo.z), 2.65);
  const blocked = game.echo.z;
  game.walls.push({ x: 0, z: blocked, hp: 1 });
  m.remaining = 1;
  inscribe(game, m, 1, 0, 7);
  assert.equal(game.echo.z, -blocked);
}
