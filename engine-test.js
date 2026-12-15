import { Match, rad } from "./sim.js";
import assert from "node:assert/strict";
const rng = () => {
  let v = 14;
  return () => (v = (v * 16807) % 2147483647) / 2147483647;
};
const run = (M, seconds, input = {}) => {
  for (let i = 0; i < seconds * 60 && !M.ended && !M.place; i++)
    M.tick(1 / 60, input);
};

// Default match is unchanged.
{
  const M = new Match(0, rng());
  assert.equal(M.alive, 16);
  assert.ok(M.mages.every((m) => !m.absent && m.hp > 0));
  assert.equal(M.passive, false);
  assert.equal(M.eclipse, true);
  assert.equal(M.eclipseDelay, 9);
  assert.equal(M.me.max, 110);
  assert.ok(M.mages.slice(1).every((m) => m.max === 104));
  // Identical rng consumption: same opening state as an explicit empty opts.
  const A = new Match(1, rng(), 0),
    B = new Match(1, rng(), 0, null, {});
  run(A, 3, { fire: true });
  run(B, 3, { fire: true });
  assert.deepEqual(
    A.mages.map((m) => [m.x, m.z, m.hp]),
    B.mages.map((m) => [m.x, m.z, m.hp]),
  );
}

// Rival count.
{
  const M = new Match(0, rng(), 0, null, { rivals: 3 });
  assert.equal(M.alive, 4);
  const ai = M.mages.filter((m) => !m.human && !m.absent);
  assert.equal(ai.length, 3);
  assert.deepEqual(
    ai.map((m) => m.i),
    [4, 8, 12],
  );
  assert.ok(!M.mages[8].absent);
  for (const m of M.mages.filter((m) => m.absent))
    assert.ok(m.hp === 0 && m.max === 104 && m.place === 0);
  assert.equal(new Match(0, rng(), 0, null, { rivals: 0 }).alive, 1);
}

// Passive rivals stand still and never fire.
{
  const M = new Match(0, rng(), 0, null, {
    rivals: 4,
    passive: true,
    eclipse: false,
  });
  const before = M.mages.map((m) => [m.x, m.z]);
  run(M, 20, { fire: true });
  for (const m of M.mages)
    if (!m.human && !m.absent && m.hp)
      assert.deepEqual([m.x, m.z], before[m.i]);
  assert.ok(M.shots.every((s) => s.owner.human));
  assert.ok(M.fields.length === 0);
  M.passive = false;
  run(M, 6);
  assert.ok(
    M.mages.some(
      (m) =>
        !m.human && m.hp && (m.x !== before[m.i][0] || m.z !== before[m.i][1]),
    ),
  );
}

// No eclipse: ring holds and nobody burns.
{
  const M = new Match(0, rng(), 2, null, {
    rivals: 2,
    passive: true,
    eclipse: false,
  });
  const p = M.me;
  p.x = 30;
  p.z = 0;
  run(M, 60);
  assert.equal(M.radius, 32);
  assert.equal(p.hp, p.max);
  assert.equal(M.hazards.length, 0);
  // Flip it on at runtime: the ring closes.
  M.eclipse = true;
  M.eclipseDelay = M.time;
  run(M, 5);
  assert.ok(M.radius < 32);
}

// Custom eclipse delay.
{
  const M = new Match(0, rng(), 0, null, { eclipseDelay: 30, rivals: 0 });
  run(M, 20);
  assert.equal(M.radius, 32);
  assert.ok(rad(M.me) < 32);
}

// Multipliers.
{
  const M = new Match(0, rng(), 0, null, { rivalHp: 2, playerHp: 200 });
  assert.ok(M.mages.slice(1).every((m) => m.max === 208 && m.hp === 208));
  assert.ok(M.me.max === 200 && M.me.hp === 200);
}

// Killing every present rival wins; absent mages are untouchable.
{
  const M = new Match(0, rng(), 0, null, { rivals: 3 });
  const absent = M.mages.filter((m) => m.absent);
  for (const m of absent) M.hurt(m, 999, M.me, 0);
  assert.equal(M.alive, 4);
  assert.ok(absent.every((m) => m.hp === 0 && m.place === 0));
  assert.equal(M.me.kills, 0);
  const loot = M.loot.length;
  const rivals = M.mages.filter((m) => !m.human && !m.absent);
  for (const m of rivals) {
    m.hp = 1;
    m.guard = 0;
    M.hurt(m, 999, M.me, 0);
  }
  assert.equal(M.alive, 1);
  assert.equal(M.ended, true);
  assert.equal(M.place, 1);
  assert.equal(M.me.place, 1);
  assert.equal(M.me.kills, 3);
  assert.equal(M.loot.length, loot + 3);
  assert.deepEqual(rivals.map((m) => m.place).sort(), [2, 3, 4]);
  assert.ok(absent.every((m) => m.place === 0));
}

console.log("engine ok");
