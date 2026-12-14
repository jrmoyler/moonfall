import assert from "node:assert/strict";
import {
  schools,
  enroll,
  unlocked,
  schoolForRig,
  schoolForElement,
} from "./schools.js";
import { Ledger } from "./ledger.js";
import { catalog, install } from "./mastery.js";
import { Match, roster } from "./sim.js";
let raw = null;
const store = { getItem: () => raw, setItem: (_, v) => (raw = v) };
const load = () => new Ledger(store);
const ledger = load(),
  data = ledger.data.book;
assert.equal(schools.filter((_, i) => unlocked(data, i)).length, 3);
assert(!enroll(data, 3));
assert.equal(new Set(schools.flatMap((s) => s.elements)).size, 23);
for (const e of catalog.values()) assert(schoolForElement(e.element) >= 0);
for (const i of roster.keys()) assert(schools[schoolForRig(i)]);
for (let n = 0; n <= 12; n++) {
  const match = new Match(0);
  for (const [i, s] of schools.entries()) {
    assert.equal(enroll(data, i), n >= s.at);
    if (n < s.at) continue;
    assert.equal(schoolForRig(data.rig), i);
    assert.deepEqual(data.slots, s.ids);
    install(match.me, data.slots, data);
    assert(match.me.runes.every((r) => r && schoolForElement(r.element) === i));
  }
  if (n < 12) {
    match.place = 2;
    ledger.record(match, "quick", 0);
  }
}
assert(enroll(data, 4, 14));
data.slots[1] = "linear/ice";
enroll(data, 6);
data.slots[2] = null;
ledger.save();
const again = load().data.book;
assert.equal(again.school, 6);
assert.equal(again.slots[2], null);
enroll(again, 4);
assert.equal(again.rig, 14);
assert.equal(again.slots[1], "linear/ice");
raw = JSON.stringify({
  life: { matches: 1 },
  book: {
    rig: 3,
    xp: { "codex/absence": 16 },
    slots: ["codex/absence", null, null],
  },
});
const legacy = load().data.book;
enroll(legacy, legacy.school);
assert.equal(legacy.school, 3);
assert.equal(legacy.xp["codex/absence"], 16);
assert.equal(legacy.slots[0], "codex/absence");
console.log(
  "All school unlocks, 23 element affiliations, 15 wizards, deck switching and legacy save passed",
);
