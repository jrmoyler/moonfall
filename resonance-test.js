import assert from "node:assert/strict";
import { Match } from "./sim.js";
import { catalog, install } from "./mastery.js";
import { passives, combination, inscribe } from "./inscription.js";
import { schools } from "./schools.js";

const lance = "codex/absence";
const three = [lance, "linear/ice", "casting/dragon"];
const game = new Match(0, () => 0.5);
const m = game.me;
const [, foe, warded, distant] = game.mages;
function prepare(schoolId, slots = three) {
  game.shots = [];
  game.fields = [];
  Object.assign(m, {
    schoolId,
    hp: 90,
    charge: 30,
    blink: 1,
    nova: 1,
    guard: 0,
    slow: 1,
    burn: 1,
    x: 0,
    z: 0,
    echo: null,
  });
  for (const a of game.mages.slice(1))
    Object.assign(a, { x: 20, z: 0, charge: 7, slow: 0, burn: 0, guard: 0 });
  foe.x = 5;
  Object.assign(warded, { x: 1, guard: 1 });
  distant.x = 10.1;
  install(m, slots);
  m.remaining = 1;
}
const cast = () => inscribe(game, m, 1, 0, 7);
assert.equal(passives.length, 8);
for (const [id, school] of schools.entries()) {
  prepare(id);
  cast();
  assert.equal(foe.slow, +(id === 0));
  assert.equal(foe.burn, +(id === 1));
  if (id === 1) assert.equal(foe.source, m);
  for (const a of [warded, distant]) {
    assert.equal(a.burn + a.slow, 0);
    assert.equal(a.charge, 7);
  }
  assert.equal(m.blink, id === 2 ? 0.6 : 1);
  assert.equal(m.burn + m.slow, id === 3 ? 0 : 2);
  assert.equal(m.guard, id === 4 ? 0.16 : 0);
  assert.equal(m.hp, id === 5 ? 92 : 90);
  assert.equal(m.charge, id === 6 ? 35 : id === 7 ? 37 : 32);
  assert.equal(foe.charge, id === 7 ? 2 : 7);
  assert.equal(m.runeUses[lance], 1);
  cast();
  assert.equal(m.runeUses[lance], 1);
  assert.equal(m.hp, id === 5 ? 92 : 90);

  for (const uid of catalog.keys()) {
    prepare(id, [uid, ...school.ids.slice(1)]);
    cast();
    assert.equal(m.runeUses[uid], 1);
    assert(m.gesture.shape === m.rune.shape);
    assert(game.shots.length || game.fields.length || m.echo || m.guard);
    assert(
      [
        m.hp,
        m.charge,
        m.nova,
        m.guard,
        ...game.shots.map((s) => s.damage),
        ...game.fields.map((f) => f.power),
      ].every(Number.isFinite),
    );
  }
}
prepare(2, [lance, lance, lance]);
assert.match(combination(m.runes), /10%/);
cast();
assert.equal(game.shots[0].damage, 16 * 1.1);
prepare(2, [lance, lance, three[1]]);
assert.match(combination(m.runes), /Nova/);
cast();
assert.equal(m.nova, 0.7);
prepare(2, [lance, null, null]);
cast();
assert.equal(m.charge, 30);
assert.equal(game.shots[0].damage, 16);
prepare(undefined);
cast();
assert.equal(m.charge, 30);
prepare(7);
m.charge = 99;
cast();
assert.equal(m.charge, 100);
assert.equal(foe.charge, 6);
// A server-side swap and an Invoke can land in the same frame. Neither
// primary fire nor the old channel may trigger a second passive.
const room = new Match(
  0,
  () => 0.5,
  0,
  new Map([
    [0, 0],
    [1, 1],
  ]),
);
const caster = room.mages[1];
install(caster, three);
caster.schoolId = 6;
caster.charge = 25;
room.tick(1 / 60, new Map([[1, { swap: 1, fire: true, invoke: true }]]));
assert.equal(caster.type, 2);
assert.deepEqual(caster.runeUses, { [three[2]]: 1 });
assert.equal(caster.charge, 5);
assert.equal(caster.schoolId, 6);
console.log("8 schools × 722 activations, passives and loadout bonuses passed");
