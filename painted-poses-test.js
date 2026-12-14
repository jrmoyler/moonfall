import assert from "node:assert/strict";
import { Vector3 } from "three";
import { heroes } from "./painted-roster.js";
import { paintedHero } from "./painted-hero.js";

for (const hero of heroes) {
  const body = paintedHero(hero.id);
  const hands = [-1, 1].map((s) => body.getObjectByName("Hand" + s));
  const trace = () =>
    hands
      .flatMap((h) =>
        h
          .getWorldPosition(new Vector3())
          .toArray()
          .map((n) => n.toFixed(5)),
      )
      .join();
  const poses = [];
  for (let f = 0; f < 16; f++) {
    body.userData.frame(f);
    body.updateMatrixWorld(true);
    body.traverse((n) =>
      assert(
        n.matrixWorld.elements.every(Number.isFinite),
        hero.id + " " + n.name,
      ),
    );
    poses.push(trace());
  }
  assert.equal(new Set(poses).size, 16, hero.name);
  for (let f = 15; f >= 0; f--) {
    body.userData.tick((f / 15) * 0.48, 0, 0, {
      gesture: { at: 0, shape: "inscription" },
    });
    assert.equal(trace(), poses[f], hero.id + " " + f);
  }
  body.traverse((n) => {
    n.geometry?.dispose();
    n.material?.dispose();
  });
}
console.log(
  "144 finite B14 key poses match arena gestures and support reverse seeking",
);
