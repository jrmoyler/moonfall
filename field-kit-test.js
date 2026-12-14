import assert from "node:assert/strict";
import { Match } from "./sim.js";
import { deploy, deployment } from "./expedition.js";
import { cleanKit, advance, empower, novaArt, strike } from "./field-kit.js";
import { Hunt } from "./hunt.js";
import { Odyssey } from "./odyssey.js";
import { Ledger } from "./ledger.js";
import sheets from "./sheets.json" with { type: "json" };
for (const s of sheets) assert.ok(deployment(s.id), s.id);
assert.deepEqual(cleanKit({ 5: "B14_02", 9: "B09_00", 14: "B14_06" }), {
  14: "B14_06",
});
const kit = { 5: "B05_01", 6: "B06_05", 13: "B13_03" };
for (let i = 1; i <= 9; i++) {
  const m = new Match(0);
  const p = m.me,
    a = m.mages[1];
  const load = {
    ...kit,
    8: "B08_0" + i,
    9: "B09_0" + i,
    12: "B12_0" + i,
    14: "B14_0" + i,
  };
  deploy(m, null, false, load);
  assert.deepEqual(m.kit, load);
  assert.equal(m.flare.id, load[14]);
  a.x = p.x + 2;
  a.z = p.z;
  const shot = {
    x: p.x,
    z: p.z,
    ax: 1,
    az: 0,
    type: 0,
    left: 14,
    speed: 20,
    damage: 20,
    owner: p,
  };
  empower(m, shot);
  assert.equal(shot.imprint, load[9]);
  strike(m, shot, a);
  assert.equal(m.flare.id, load[9]);
  p.fieldHits = 3;
  strike(m, shot, a);
  assert.equal(m.flare.id, load[8]);
  novaArt(m, 5);
  assert.equal(m.flare.id, load[12]);
  for (let j = 0; j < 220 && !m.place; j++)
    m.tick(1 / 60, {
      fire: true,
      x: 1,
      blink: j === 20,
      nova: j === 40,
      swap: j === 60,
    });
  assert.ok(m.lessons.complete);
  assert.ok(m.mages.every((a) => [a.hp, a.x, a.z].every(Number.isFinite)));
  p.charge = 0;
  advance(m);
  assert.equal(p.charge, 0);
}
for (const kind of ["warden", "elite", "trial", "hunt"]) {
  const m =
    kind === "hunt"
      ? new Hunt(0, 0).enter()
      : new Odyssey({ seed: 9 }).enter({
          kind,
          night: 5,
          act: 1,
          arena: 1,
          mutators: [],
          objective: { kind: "survive", target: 20 },
        });
  const bosses = () =>
    m.mages.filter((a) => a.warden).map((a) => [a.name, a.hp, a.patterns]);
  const before = bosses();
  deploy(m, null, false, kit);
  assert.deepEqual(bosses(), before);
  assert.equal(m.pet.id, kit[5]);
  assert.equal(m.me.gliderId, kit[6]);
  assert.equal(m.me.focusId, kit[13]);
}
const game = new Match(0);
deploy(game, "B03_01", true);
game.walls = [];
game.sites = [];
Object.assign(game.me, { x: 0, z: 0 });
const victim = game.mages[2];
Object.assign(victim, { x: 0, z: 6, guard: 0, stun: 2 });
game.tick(1 / 60, { nova: true, ax: 0, az: 1 });
const slam = game.beastQueue.find((q) => q.owner === game.me);
assert.equal(slam.shape, "slam");
assert.ok(slam.strong);
assert.equal(victim.hp, victim.max);
for (let i = 0; i < 34; i++) game.tick(1 / 60, {});
assert.ok(game.me.damage >= 20);
assert.ok(victim.hp < victim.max);
for (const a of game.mages.slice(1)) {
  a.guard = 0;
  game.hurt(a, 10000, game.me);
}
const ledger = new Ledger(null);
assert.equal(game.place, 1);
assert.ok(ledger.record(game, "quick", 0).stones > 0);
assert.equal(ledger.data.book.finishes, 1);
console.log(
  "154 deployments, 36 kit effects, field oath, campaign bosses and form victory passed",
);
