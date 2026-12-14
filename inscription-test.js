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
