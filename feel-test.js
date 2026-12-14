// Gameplay added with the feel pass: empowered fourth cast, perfect blink,
// kill streaks, shot clashes, second wind and fx ids for the renderer.
import assert from "node:assert/strict";
import { Match, STREAKS } from "./sim.js";
let v = 31;
const rng = () => (v = (v * 16807) % 2147483647) / 2147483647;

// Every fourth human cast is empowered.
{
  const M = new Match(0, rng),
    me = M.me;
  const damage = [];
  for (let i = 0; i < 4; i++) {
    me.cd = 0;
    M.tick(1 / 60, { fire: true, ax: 0, az: -1 });
    damage.push(M.shots.at(-1));
  }
  assert(!damage[2].empowered && damage[3].empowered);
  assert(Math.abs(damage[3].damage - damage[2].damage * 1.5) < 1e-9);
  assert.equal(damage[3].pierce, 1);
  assert(M.fx.some((e) => e.kind === "empower"));
}

// Perfect blink: an incoming bolt within reach refunds 60% of the cooldown.
{
  const M = new Match(1, rng),
    me = M.me,
    foe = M.mages[3];
  const plain = new Match(1, rng);
  plain.tick(1 / 60, { blink: true, z: -1 });
  M.shots.push({
    id: 1,
    x: me.x,
    z: me.z - 1.2,
    ax: 0,
    az: 1,
    type: 0,
    owner: foe,
    left: 10,
    speed: 4,
    damage: 10,
  });
  M.tick(1 / 60, { blink: true, x: 1 });
  assert.equal(me.perfects, 1);
  assert(me.blink < plain.me.blink * 0.45, "cooldown refunded");
  assert(me.charge >= 20 && me.guard >= 0.59);
  assert(M.fx.some((e) => e.kind === "perfect"));
  // A bolt moving away does not count.
  const N = new Match(1, rng);
  N.shots.push({
    id: 1,
    x: N.me.x,
    z: N.me.z - 1.2,
    ax: 0,
    az: -1,
    type: 0,
    owner: N.mages[3],
    left: 10,
    speed: 4,
    damage: 10,
  });
  N.tick(1 / 60, { blink: true, x: 1 });
  assert(!N.me.perfects);
}

// Kill streaks inside five seconds feed the Crown and are announced.
{
  const M = new Match(2, rng),
    me = M.me;
  for (const i of [1, 2, 3]) M.hurt(M.mages[i], 500, me, 2);
  assert.equal(me.streak, 3);
  assert.equal(me.bestStreak, 3);
  assert(me.events.some((e) => e.text === STREAKS[3]));
  assert(M.fx.filter((e) => e.kind === "streak").length === 2);
  M.time += 6;
  M.hurt(M.mages[4], 500, me, 2);
  assert.equal(me.streak, 1, "streak window expires");
  // Bots do not streak.
  M.hurt(M.mages[6], 500, M.mages[5], 0);
  M.hurt(M.mages[7], 500, M.mages[5], 0);
  assert(!M.mages[5].streak);
}

// A human bolt meeting a rival bolt destroys both, unless it is empowered.
{
  const M = new Match(0, rng),
    me = M.me,
    foe = M.mages[2];
  M.shots.push(
    {
      id: 1,
      x: 0,
      z: 0,
      ax: 0,
      az: 1,
      type: 0,
      owner: me,
      left: 10,
      speed: 0,
      damage: 18,
    },
    {
      id: 2,
      x: 0,
      z: 0.3,
      ax: 0,
      az: -1,
      type: 1,
      owner: foe,
      left: 10,
      speed: 0,
      damage: 18,
    },
    {
      id: 3,
      x: 5,
      z: 5,
      ax: 0,
      az: 1,
      type: 1,
      owner: foe,
      left: 10,
      speed: 0,
      damage: 18,
    },
  );
  M.clash();
  assert.deepEqual(
    M.shots.map((s) => s.id),
    [3],
  );
  assert.equal(me.clashes, 1);
  assert(M.fx.some((e) => e.kind === "clash"));
  M.shots.push({
    id: 4,
    x: 5,
    z: 5.2,
    ax: 0,
    az: 1,
    type: 0,
    owner: me,
    left: 10,
    speed: 0,
    damage: 27,
    empowered: true,
  });
  M.clash();
  assert.deepEqual(
    M.shots.map((s) => s.id),
    [4],
    "empowered bolt survives",
  );
  // Two bot bolts pass through each other as before.
  M.shots = [
    {
      id: 5,
      x: 0,
      z: 0,
      ax: 0,
      az: 1,
      type: 0,
      owner: foe,
      left: 10,
      speed: 0,
      damage: 1,
    },
    {
      id: 6,
      x: 0,
      z: 0.1,
      ax: 0,
      az: 1,
      type: 0,
      owner: M.mages[4],
      left: 10,
      speed: 0,
      damage: 1,
    },
  ];
  M.clash();
  assert.equal(M.shots.length, 2);
}

// Second wind triggers once, crossing 22% vitality.
{
  const M = new Match(0, rng),
    me = M.me;
  me.hp = 30;
  M.hurt(me, 10, null);
  assert(me.secondWind && me.guard >= 1.09 && me.hp === 20);
  me.guard = 0;
  me.hp = 30;
  M.hurt(me, 10, null);
  assert(me.guard === 0, "once per match");
}

// Every renderer-facing fx carries a unique id.
{
  const M = new Match(1, rng);
  for (let k = 0; k < 1200 && !M.place; k++)
    M.tick(1 / 60, { fire: true, nova: k % 300 === 0 });
  const ids = M.fx.map((e) => e.id);
  assert(ids.every((x) => Number.isInteger(x)));
  assert.equal(new Set(ids).size, ids.length);
}
console.log(
  "Feel pass: empowered cast, perfect blink, streaks, clashes, second wind and fx ids passed",
);
