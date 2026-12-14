import { instantiate, scenery } from "./expedition-view.js";
import { Box3, Scene } from "three";
import { Match } from "./sim.js";
import { deploy } from "./expedition.js";
import { empower, strike, novaArt } from "./field-kit.js";
import assert from "node:assert/strict";
for (let i = 1; i <= 9; i++) {
  const kit = { 8: "B08_0" + i, 9: "B09_0" + i, 12: "B12_0" + i };
  for (const id of Object.values(kit)) {
    const obj = instantiate(id);
    obj.userData.tick(0.3, 1, 0.2);
    const box = new Box3().setFromObject(obj);
    assert.ok(
      [...box.max.toArray(), ...box.min.toArray()].every(Number.isFinite),
      id,
    );
  }
  const M = new Match(0),
    scene = new Scene();
  deploy(M, null, false, kit);
  const actor = scenery(scene, M);
  const s = { owner: M.me, x: M.me.x, z: M.me.z, ax: 0, az: 1, damage: 2 };
  M.shots.push(s);
  empower(M, s);
  actor.update(0, 24, 24);
  assert.ok(scene.getObjectByName(kit[9]).visible);
  M.me.fieldHits = 3;
  const target = M.mages[1];
  target.hp = 120;
  target.guard = 0;
  strike(M, s, target);
  novaArt(M, 5);
  M.time = 0.2;
  M.shots = [];
  actor.update(0.2, 24, 24);
  for (const id of Object.values(kit))
    assert.ok(scene.getObjectByName(id).visible, id);
  M.time = 3;
  actor.update(3, 24, 24);
  for (const id of Object.values(kit))
    assert.ok(!scene.getObjectByName(id).visible, id);
  actor.dispose();
  assert.equal(scene.children.length, 0);
}
console.log(
  "27 field effects checked through flight, impact, concurrent procs and disposal",
);
