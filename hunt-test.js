import { Hunt, relics } from "./hunt.js";
import { dist, rad } from "./sim.js";
import assert from "node:assert/strict";
const hunt = new Hunt(0, 0);
let seed = 1;
const rng = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
for (let round = 1; round <= 3; round++) {
  const M = hunt.enter(rng),
    m = M.me;
  assert.equal(M.arena, round - 1);
  assert.equal(M.mages[8].warden, round);
  for (let k = 0; k < 7200 && !M.place; k++) {
    const enemy = M.nearest(m);
    const d = dist(m, enemy);
    const retreat = rad(m) > M.radius - 2;
    M.tick(1 / 60, {
      x: retreat ? -m.x : Math.cos(k / 55),
      z: retreat ? -m.z : m.z > 3 ? -1 : Math.sin(k / 55),
      fire: true,
      blink: d < 7 && !m.guard && m.nova > 0,
      nova: d < 5 && !m.guard,
      swap: enemy.marked && enemy.mark === m.type && m.cd < 0.05 ? 1 : 0,
      crown: d < 9,
    });
    assert.equal(M.alive, M.mages.filter((a) => a.hp > 0).length);
  }
  console.log(
    "round",
    round,
    "rank",
    M.place,
    "kills",
    m.kills,
    "time",
    M.time.toFixed(1),
  );
  assert.equal(M.place, 1);
  if (round < 3) hunt.gifts.push(hunt.choices[0]);
}
const M = hunt.enter();
M.me.hp = 50;
M.tick(1 / 60, { fire: true });
assert.equal(M.shots.length, 3);
M.hurt(M.mages[2], 5, M.me, 0);
M.hurt(M.mages[2], 5, M.me, 1);
assert.equal(M.me.hp, 62);
const second = new Hunt(2, 1);
second.gifts = relics.slice(2);
const N = second.enter(),
  p = N.me;
assert.equal(p.charge, 100);
N.shots.push({
  x: p.x,
  z: p.z - 2,
  ax: 0,
  az: 1,
  type: 0,
  owner: N.mages[8],
  left: 10,
  speed: 5,
  damage: 10,
});
N.tick(1 / 60, { nova: true });
assert.equal(N.shots[0].owner, p);
assert.equal(N.shots[0].damage, 26);
N.tick(1 / 60, { blink: true, fire: true });
assert.equal(p.blink, 2);
assert(N.shots.some((s) => s.damage === 16));
