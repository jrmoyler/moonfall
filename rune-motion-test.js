import assert from "node:assert/strict";
import entries from "./grimoire.json" with { type: "json" };
import { motionScores } from "./rune-motion.js";
import { Match } from "./sim.js";
import { profile, inscribe } from "./inscription.js";
import { castRibbons } from "./ribbons.js";
import { Scene } from "three";

const scores = motionScores(entries);
assert.equal(scores.size, 722);
assert.equal(new Set([...scores.values()].map((s) => s.join(","))).size, 722);
assert.deepEqual(scores, motionScores([...entries].reverse()));
const scene = new Scene(),
  update = castRibbons(scene);
const attr = scene.children[0].geometry.attributes;
for (const entry of entries) {
  const match = new Match(0, () => 0.5);
  Object.assign(match.me, { x: 0, z: 0, rune: profile(entry), remaining: 1 });
  inscribe(match, match.me, 1, 0, 3);
  for (const reduced of [false, true]) {
    for (const age of [0, 0.11, 0.23]) {
      match.time = age;
      for (const e of [...match.fields, ...match.fx]) e.age = age;
      // Check the small-screen path with replacement packets as in a room.
      match.shots = match.shots.map((s) => ({ ...s }));
      const count = update(match, true, reduced);
      assert(count > 0, entry.uid);
      for (let i = 0; i < count; i++) {
        assert.deepEqual(
          Array.from(attr.score.array.slice(i * 4, i * 4 + 4)),
          scores.get(entry.uid),
        );
        assert(
          Math.abs(attr.motion.getW(i) - (reduced ? 0 : age)) < 0.00001,
          entry.uid,
        );
      }
    }
  }
}
console.log(
  "722 unique motion scores reached the arena across three frames and both motion settings.",
);
