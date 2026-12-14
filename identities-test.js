import catalog from "./catalog.json" with { type: "json" };
import assert from "node:assert/strict";
import { signature, identities } from "./identities.js";
import { schoolForRig } from "./schools.js";
const roster = Array.from({ length: 15 }, (_, i) => i);
assert.equal(
  new Set(roster.map((i) => schoolForRig(i) + "/" + signature(i))).size,
  15,
);
for (const rig of roster)
  for (const players of [1, 2, 8, 16]) {
    const room = Array.from({ length: 16 }, (_, i) => ({
      i,
      rig,
      human: i < players,
    }));
    const looks = identities(room);
    assert.equal(new Set(looks.map((m) => m.house + "/" + m.variant)).size, 16);
    assert.equal(looks[0].variant, signature(rig));
    assert.deepEqual(looks, identities(room));
  }
console.log("15 signatures and 60 collision-free rooms passed");
assert.equal(new Set(catalog.roster.map((a) => a.name)).size, 15);

// A Warden occupies a creature slot and does not consume a costume.
const hunt = identities([
  { i: 0, human: true, schoolId: 0 },
  { i: 1, warden: 1 },
  { i: 2 },
]);
assert.equal(hunt[0].rig, 1);
assert.equal(hunt[1], undefined);
assert.equal(hunt[2].variant, 1);
