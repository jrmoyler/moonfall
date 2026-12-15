import assert from "node:assert/strict";
import { Match } from "./sim.js";
import { Ledger } from "./ledger.js";
import { heroes } from "./painted-roster.js";
import { deploy } from "./expedition.js";
import { teams, settle, record } from "./squads.js";
import { applyForge, train, purchase, item } from "./forge.js";
import sheets from "./sheets.json" with { type: "json" };
import { slots } from "./field-kit.js";
let saved;
const storage = { getItem: () => saved, setItem: (_, s) => (saved = s) };
const ledger = new Ledger(storage);
assert(!purchase(ledger, "B05_01"));
ledger.grant(9999);
for (const { id } of sheets.filter((s) => slots[+s.id.slice(1, 3)])) {
  const before = ledger.stones;
  assert(purchase(ledger, id));
  assert(!purchase(ledger, id, "invalid"));
  assert(purchase(ledger, id, "Moon"));
  assert(purchase(ledger, id, "Sun"));
  assert(!purchase(ledger, id));
  assert.equal(item(ledger.data, id).path, "Moon");
  assert.equal(before - ledger.stones, 42);
}
for (const h of heroes) {
  const m = new Match(0);
  m.me.heroId = ledger.data.book.heroId = h.id;
  deploy(m);
  applyForge(m, ledger.data);
  assert.equal(m.bond.reasons.length, 3);
  assert(m.pet.power > 1);
  m.place = 1;
  const prev = m.bond.xp;
  train(ledger.data, m);
  train(ledger.data, m);
  assert.equal(ledger.data.bonds[m.pet.id], prev + 1);
}
for (const size of [1, 3]) {
  const m = new Match(0);
  teams(m, size);
  const [me, rival, ally] = m.mages;
  if (ally) {
    ally.x = me.x;
    ally.z = me.z;
    assert.equal(m.nearest(me).side, 1);
    m.hurt(ally, 1000, me, 1);
    assert.equal(ally.hp, ally.max);
    m.tick(1 / 60, { nova: true });
    assert.equal(ally.hp, ally.max);
    m.hurt(me, 1000, rival);
    assert(!m.place && !m.ended);
  }
  for (const enemy of m.mages.filter((a) => a.side))
    m.hurt(enemy, 1000, ally ?? me);
  assert.equal(m.place, 1);
  assert(m.ended);
  assert.equal(settle(ledger, m).r.rating, 1024);
  assert.equal(settle(ledger, m), undefined);
  const rematch = new Match(1);
  teams(rematch, size);
  assert.equal(settle(ledger, rematch, true).r.rating, 1006);
  assert.equal(record(new Ledger(storage).data, size).rating, 1006);
  for (let i = 0; i < 3; i++) {
    const fight = new Match(0, Math.random, i);
    teams(fight, size);
    for (let j = 0; j < 10000 && !fight.ended; j++)
      fight.tick(1 / 60, { fire: true, nova: true, crown: true });
    assert(fight.ended && fight.place);
  }
}
console.log(
  "63 purchases and branching upgrades, nine hero bonds, team safety, rating and six live simulations passed",
);
