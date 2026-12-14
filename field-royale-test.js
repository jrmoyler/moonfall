import { Match, dist, rad } from "./sim.js";
import { beast, deploy } from "./expedition.js";
import { seeded } from "./odyssey.js";
import assert from "node:assert/strict";
import sheets from "./sheets.json" with { type: "json" };
import { Ledger } from "./ledger.js";
import { install } from "./mastery.js";
const ledger = new Ledger(null);
let n = 0;
for (const { id } of sheets.filter((s) => beast(s.id))) {
  const g = new Match(n % 3, seeded(20261214 + n), n % 3),
    p = g.me;
  install(p, ledger.data.book.slots, ledger.data.book);
  deploy(
    g,
    id,
    true,
    Object.fromEntries(
      [5, 6, 8, 9, 12, 13, 14].map((v) => [
        v,
        "B" + String(v).padStart(2, "0") + "_0" + (((n + v) % 9) + 1),
      ]),
    ),
  );
  for (let k = 0; k < 9000 && !g.place; k++) {
    const a = g.nearest(p),
      d = a ? dist(p, a) : 99,
      r = rad(p) > g.radius - 2;
    g.tick(1 / 60, {
      x: r ? -p.x : Math.cos(k / 55),
      z: r ? -p.z : p.z > 3 ? -1 : Math.sin(k / 55),
      fire: true,
      blink: d < 7 && !p.guard && p.nova > 0,
      nova: d < 5 && !p.guard,
      swap: a?.marked && a.mark === p.type && p.cd < 0.05 ? 1 : 0,
      crown: d < 9,
    });
    assert.equal(g.alive, g.mages.filter((m) => m.hp > 0).length);
  }
  assert.ok(g.place && Number.isFinite(p.damage), id);
  ledger.record(g, "quick", n % 3);
  console.log(++n, id, g.place, p.kills, Math.round(g.time));
}
console.log(
  ledger.life.matches,
  ledger.life.wins,
  ledger.life.kills,
  ledger.stones,
);
assert.equal(ledger.life.matches, 24);
