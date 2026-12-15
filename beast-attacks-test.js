import assert from "node:assert/strict";
import { Match } from "./sim.js";
import { beastAttack, tickAttacks } from "./beast-attacks.js";
import { bossModel } from "./boss-models.js";
import { creatureModel } from "./creature-models.js";
import { Box3, Vector3 } from "three";
function duel(id, mode = "player") {
  const M = new Match(0, () => 0.72);
  M.walls = [];
  for (const [i, m] of M.mages.entries())
    Object.assign(m, {
      x: i === 0 ? 0 : i === 1 ? 4 : 22,
      z: 0,
      hp: 100,
      max: 100,
      guard: 0,
      stun: 0,
      cd: 0.38,
    });
  const [a, b] = M.mages;
  const m =
    mode === "pet" ? (M.pet = { x: 0, z: 0, id }) : mode === "enemy" ? b : a;
  if (mode !== "pet") m.form = id;
  const target = mode === "enemy" ? a : b;
  assert(beastAttack(M, m, mode === "enemy" ? -1 : 1, 0, 12, mode === "enemy"));
  return { M, m, target };
}
let count = 0;
for (let group = 3; group <= 5; group++)
  for (let i = 1; i <= (group === 3 ? 6 : 9); i++) {
    const id = "B0" + group + "_0" + i;
    const model = (group === 3 ? bossModel : creatureModel)(id);
    const poses = new Set();
    for (let j = 0; j < 16; j++) {
      model.userData.frame(j);
      const size = new Box3()
        .setFromObject(model, true)
        .getSize(new Vector3())
        .toArray();
      assert(size.every(Number.isFinite), id);
      poses.add(size.join());
    }
    assert.equal(poses.size, 16, id);
    for (const mode of group === 5
      ? ["player", "enemy", "pet"]
      : ["player", "enemy"]) {
      const { M, m, target } = duel(id, mode);
      tickAttacks(M, m.actionHit - 0.001);
      assert.equal(target.hp, 100, id + " windup");
      tickAttacks(M, 0.001);
      assert.equal(target.hp, 88, id + " " + mode);
      assert.equal(M.beastQueue.length, 0);
      tickAttacks(M, 2);
      assert.equal(target.hp, 88, id + " repeat");
      assert.equal(M.shots.length, 0);
      if (mode === "pet") assert.equal(M.me.damage, 12);
      count++;
    }
    for (const avoid of ["wall", "stone", "guard", "move", "death"]) {
      const { M, m, target } = duel(id);
      if (avoid === "wall") M.walls = [{ x: 2, z: 0, hp: 80 }];
      if (avoid === "stone") M.sites = [{ x: 2, z: 0, hp: 80, solid: true }];
      if (avoid === "guard") target.guard = 0.8;
      if (avoid === "move") target.z = 11;
      if (avoid === "death") m.hp = 0;
      tickAttacks(M, 0.71);
      assert.equal(target.hp, 100, id + " " + avoid);
    }
  }
console.log(
  count + " contacts across 24 forms, 384 poses, 120 avoided/cancelled hits",
);
