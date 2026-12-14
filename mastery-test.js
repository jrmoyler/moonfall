import assert from "node:assert/strict";
import { Match } from "./sim.js";
import { Ledger } from "./ledger.js";
import {
  catalog,
  rank,
  advance,
  award,
  dailySlots,
  install,
  restoreBook,
} from "./mastery.js";
let stored = JSON.stringify({
  stones: 25,
  talents: { vigor: 1 },
  life: { wins: 3 },
  run: { seed: 17 },
});
const storage = { getItem: () => stored, setItem: (_, s) => (stored = s) };
const L = new Ledger(storage),
  book = L.data.book;
assert.equal(book.keys, 3);
assert.equal(L.life.wins, 3);
assert.equal(L.rank("vigor"), 1);
assert.equal(L.data.run.seed, 17);
assert(!advance(L, "__proto__"));
assert(!advance(L, "bogus"));
const ids = [...catalog.keys()];
assert.equal(ids.length, 722);
for (let i = 0; i < 3; i++) assert(advance(L, ids[i]));
assert.equal(L.stones, 25);
assert.equal(book.keys, 0);
L.data.stones = 0;
assert(!advance(L, ids[3]));
assert(!advance(L, ids[0]));
const loans = dailySlots("2026-12-14");
const daily = new Match(0, () => 0.42);
install(daily.me, loans);
daily.me.charge = 25;
daily.tick(1 / 60, { invoke: true });
daily.place = 12;
L.record(daily, "daily", 0);
assert.equal(rank(book, loans[0]), 1);
assert.equal(book.keys, 1);
const practice = restoreBook();
for (let n = 1; n <= 40; n++) {
  award(practice, { runeUses: { [ids[0]]: 1 } });
  assert.equal(
    rank(practice, ids[0]),
    1 + [4, 12, 24, 40].filter((x) => n >= x).length,
  );
}
const allDays = new Set();
for (let i = 0; i < 241; i++)
  for (const id of dailySlots(
    new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10),
  ))
    allDays.add(id);
assert.equal(allDays.size, 722);
L.data.stones = 99999;
let checks = 0;
for (const [i, id] of ids.entries()) {
  const slot = i % 3;
  book.slots[slot] = id;
  let lastPower = 0,
    basePeriod;
  for (let r = 1; r <= 5; r++) {
    if (rank(book, id) < r) assert(advance(L, id));
    L.save();
    const saved = new Ledger(storage).data.book;
    assert.equal(rank(saved, id), r);
    const game = new Match(slot, () => 0.42);
    const m = game.me;
    install(m, saved.slots, saved);
    assert.equal(m.rune.uid, id);
    assert.equal(m.rune.rank, r);
    basePeriod ??= m.rune.period;
    assert.equal(m.remaining, basePeriod - (r === 5 ? 1 : 0));
    m.charge = 24;
    game.tick(1 / 60, { invoke: true });
    assert.equal(m.runeUses[id], undefined);
    m.charge = 100;
    game.tick(1 / 60, { invoke: true, ax: 1 });
    assert.equal(m.charge, 75);
    assert.equal(m.runeUses[id], 1);
    const power =
      game.fields[0]?.power ??
      game.shots[0]?.damage ??
      (m.echo ? m.echo.until - game.time : m.guard);
    assert(power > lastPower, id + " rank " + r);
    lastPower = power;
    game.tick(1 / 60, { invoke: true });
    assert.equal(m.runeUses[id], 1);
    for (let j = 0; j < m.rune.period; j++) {
      m.cd = 0;
      game.tick(1 / 60, { fire: true, ax: 1 });
    }
    assert.equal(m.runeUses[id], 2, id);
    checks++;
  }
  assert(!advance(L, id));
}
const room = new Match(0, () => 0.42),
  m = room.me;
install(m, book.slots);
assert.equal(m.rune.rank, 1);
room.tick(1 / 60, { fire: true });
const left = m.remaining;
room.tick(1 / 60, { swap: 1 });
assert.equal(m.remaining, m.rune.period);
m.swapping = 0;
room.tick(1 / 60, { swap: -1 });
assert.equal(m.remaining, left);
m.charge = 25;
m.remaining = 1;
m.cd = 0;
room.tick(1 / 60, { fire: true, invoke: true });
assert.equal(m.remaining, m.rune.period);
assert.equal(m.runeUses[m.rune.uid], 1);
console.log(
  checks,
  "saved rank and gameplay checks passed, including direct and automatic casts, daily coverage and slot restoration",
);
