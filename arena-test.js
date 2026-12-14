import { Match, crowns, dist } from "./sim.js";
import assert from "node:assert/strict";
import { MotionBuffer } from "./interpolate.js";
const create = (type = 0, arena = 0) => new Match(type, () => 0.41, arena);
for (const [first, second, amount] of [
  [0, 1, 14],
  [0, 2, 6],
  [1, 2, 8],
]) {
  for (const [x, y] of [
    [first, second],
    [second, first],
  ]) {
    const m = create(),
      a = m.mages[1],
      b = m.mages[2];
    b.x = a.x + 2;
    b.z = a.z;
    m.hurt(a, 10, m.me, x);
    m.hurt(a, 10, m.me, y);
    assert.equal(a.hp, 84 - amount);
    assert.equal(m.me.combo, 1);
    assert.equal(a.marked, 0);
    if (amount === 6) assert(a.stun > 0);
    if (amount === 8) assert(b.hp <= 83);
  }
}
for (let school = 0; school < 3; school++) {
  let m = create(school),
    a = m.me,
    s = m.seals[0];
  a.x = s.x;
  a.z = s.z;
  m.tick(1 / 60, { crown: true });
  assert.equal(m.fields.length, 0);
  for (let i = 0; i < 80; i++) m.advanceArena(1 / 60);
  assert.equal(a.charge, 100);
  assert(s.cooldown > 14);
  m.tick(1 / 60, { crown: true, az: -1 });
  let field = m.fields[0];
  assert.equal(field.type, school);
  assert.equal(field.radius, crowns[school].zoneRadius);
  assert.equal(a.charge, 0);
  let victim = m.mages[2];
  victim.x = field.x;
  victim.z = field.z;
  m.shots = [{ x: field.x, z: field.z, owner: victim }];
  m.advanceArena(0.02);
  assert(victim.hp < 104);
  if (school === 0) assert.equal(m.shots.length, 0);
  for (let i = 0; i < 181; i++) m.advanceArena(1 / 60);
  assert.equal(m.fields.length, 0);
}
{
  const m = create(),
    s = m.seals[0];
  for (let a of m.mages.slice(0, 2)) {
    a.x = s.x;
    a.z = s.z;
  }
  for (let i = 0; i < 90; i++) m.advanceArena(1 / 60);
  assert.equal(s.progress, 0);
  assert.equal(m.me.charge, 0);
  m.tick(1 / 60, { swap: -1 });
  assert.equal(m.me.type, 2);
  m.tick(1 / 60, { swap: 1 });
  assert.equal(m.me.type, 2);
}
{
  const ice = create(0, 1),
    fire = create(1, 2);
  let pool = ice.pools[0];
  ice.me.x = pool.x;
  ice.me.z = pool.z;
  ice.tick(1 / 60, { x: 1 });
  assert(dist(ice.me, pool) > 0.12);
  ice.hurt(ice.me, 10, ice.mages[1], 2);
  assert.equal(ice.me.hp, 93);
  fire.time = 5;
  fire.advanceArena(0.1);
  assert.equal(fire.hazards.length, 4);
  fire.advanceArena(1.7);
  assert.equal(fire.me.hp, 85);
}
{
  let buffer = new MotionBuffer(),
    a = { x: 1, z: 2, i: 3 };
  buffer.receive({ mages: [a], shots: [] }, 0);
  let b = { x: 3, z: 4, i: 3 };
  buffer.receive({ mages: [b], shots: [] }, 50);
  buffer.sample(75);
  assert.equal(b.x, 3);
  buffer.receive({ mages: [a], shots: [] }, 100);
  const c = { x: 2, z: 3, i: 3 };
  buffer.receive({ mages: [c], shots: [] }, 150);
  buffer.sample(175);
  assert.equal(c.x, 1.5);
  buffer.sample(200);
  assert.equal(c.x, 2);
}
console.log(
  "Combos in both orders, three Crowns, seals, cooldowns, pools, meteors and interpolation passed",
);
