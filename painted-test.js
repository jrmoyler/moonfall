import assert from "node:assert/strict";
import { Scene, Vector3 } from "three";
import { heroActor } from "./expedition-view.js";
import { heroes, heroKit } from "./painted-roster.js";
import { deploy } from "./expedition.js";
import { Ledger } from "./ledger.js";
import { Match } from "./sim.js";
import { inscribe, profile } from "./inscription.js";
import entries from "./grimoire.json" with { type: "json" };
const scene = new Scene();
let raw;
const store = { getItem: () => raw, setItem: (_, s) => (raw = s) };
assert.equal(heroes.length, 9);
for (const h of heroes) {
  const l = new Ledger(store);
  l.data.book.heroId = h.id;
  l.save();
  assert.equal(new Ledger(store).data.book.heroId, h.id);
  const m = new Match(0);
  const p = m.me;
  p.heroId = h.id;
  deploy(m);
  for (const [slot, id] of Object.entries(heroKit(h.id)))
    assert.equal(m.kit[slot], id);
  m.tick(1 / 60, { fire: true, ax: 1, az: 0 });
  const opening = m.shots.find((s) => s.owner === p);
  assert.equal(opening.flightArt, h.id);
  assert.equal(opening.imprint, undefined);
  const actor = heroActor(scene, p);
  assert.equal(actor.body.name, h.id);
  const hands = [-1, 1].map((s) => actor.body.getObjectByName("Hand" + s));
  const traces = new Set();
  for (const e of entries) {
    const game = new Match(0, () => 0.5);
    Object.assign(game.me, { rune: profile(e), remaining: 1 });
    inscribe(game, game.me, 1, 0, 3);
    const trace = [];
    for (const time of [0.09, 0.14, 0.21, 0.32]) {
      actor.animate(game.me, time, 1 / 60);
      for (const hand of hands) {
        const v = hand.getWorldPosition(new Vector3());
        assert(v.toArray().every(Number.isFinite));
        trace.push(...v.toArray().map((n) => n.toFixed(3)));
      }
    }
    traces.add(trace.join());
  }
  assert.equal(traces.size, 722, h.id);
  actor.dispose();
  assert.equal(scene.children.length, 0);
}
console.log(
  "Nine saved heroes, default disciplines and 6,498 distinct hero/inscription hand paths passed",
);
