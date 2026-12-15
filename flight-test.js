import assert from "node:assert/strict";
import { Scene } from "three";
import { Match } from "./sim.js";
import { heroes } from "./painted-roster.js";
import { deploy } from "./expedition.js";
import { scenery } from "./expedition-view.js";

for (const hero of heroes) {
  for (const mode of ["default", "equipped", "standard"]) {
    const m = new Match(0, () => 0.5);
    const p = m.me;
    p.heroId = hero.id;
    const bolt = "B09_0" + (hero.index + 1);
    const expected = mode === "equipped" ? bolt : hero.id;
    if (mode !== "standard")
      deploy(m, null, false, mode === "equipped" ? { 9: bolt } : {});
    m.sites = [];
    m.walls = [];
    Object.assign(p, { x: 0, z: 0, casts: 3, cd: 0 });
    for (const b of m.mages.slice(1))
      Object.assign(b, { x: -14, z: -14, stun: 2, guard: 0 });
    const target = m.mages[1];
    Object.assign(target, { x: 4, z: 0, hp: 250, max: 250 });
    const scene = new Scene(),
      layer = scenery(scene, m);
    m.tick(1 / 60, { fire: true, ax: 1, az: 0 });
    const s = m.shots.find((x) => x.owner === p);
    assert.equal(s.flightArt, expected);
    assert.equal(s.imprint, mode === "standard" ? undefined : expected);
    assert.equal(s.x, 0);
    layer.update(m.time, 24, 24);
    assert(!scene.getObjectByName(expected)?.visible);
    for (let i = 0; i < 9; i++) m.tick(1 / 60, {});
    layer.update(m.time, 24, 24);
    assert(scene.getObjectByName(expected)?.visible, expected);
    assert(s.x > 0 && target.hp === 250);
    for (let i = 0; i < 13; i++) m.tick(1 / 60, {});
    layer.update(m.time, 24, 24);
    assert(target.hp < 250);
    assert(m.spellBursts.some((e) => e.id === expected && e.yaw != null));
    layer.dispose();
    assert.equal(scene.children.length, 0);
  }
}
console.log(
  "27 launches verified from wind-up to impact across native, equipped and standard modes",
);
