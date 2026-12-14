import { Match, spells, dist, rad } from "./sim.js";
import assert from "node:assert/strict";
import { spring, pose, union } from "./adapt.js";
import baked from "./baked.json" with { type: "json" };
let count = 0;
function check(c) {
  assert.ok(c);
  count++;
}
let rng = () => {
  let v = 14;
  return () => (v = (v * 16807) % 2147483647) / 2147483647;
};
for (let route of baked.routes)
  check(route.length >= 2 && Math.hypot(...route.at(-1)) < 1);
check(baked.frames.length === 54 && baked.frames[45].length === 16);
check(
  spring(0, 0, 1, 0.1, 0.1)[0] > 0 &&
    pose(0, 1, 0.4) === 0.5 &&
    union(-1, 1, 0.3) < 0,
);
for (let i = 0; i < 3; i++) {
  let M = new Match(i, rng()),
    m = M.me;
  M.tick(1 / 60, { fire: true });
  check(m.cd === spells[i].cooldown && M.shots.length === 1);
  M.tick(1 / 60, { fire: true });
  check(M.shots.length === 1);
  M.tick(1 / 60, { blink: true, z: -1 });
  check(m.guard > 0 && m.z < 20);
  check(!!M.echo);
  m.cd = 0;
  M.tick(1 / 60, { fire: true });
  check(M.shots.some((s) => s.damage === 8));
  M.tick(1 / 60, { nova: true });
  check(m.nova > 6 && m.guard > 1);
  let a = M.mages[1];
  M.hurt(a, 10, m, i);
  check(a.hp === 94);
  if (!i) check(a.slow > 0);
  if (i === 1) check(a.burn > 0);
  if (i === 2) {
    let b = M.mages[2];
    b.x = a.x;
    b.z = a.z + 2;
    M.hurt(a, 10, m, i);
    check(b.hp < 104);
  }
}
let wins = 0,
  losses = 0;
for (let trial = 0; trial < 6; trial++) {
  let M = new Match(trial % 3, rng()),
    m = M.me;
  for (let k = 0; k < 7200 && !M.place; k++) {
    let near = M.nearest(m),
      d = near ? dist(m, near) : 0;
    let move =
      trial >= 3
        ? {}
        : {
            x: rad(m) > M.radius - 2 ? -m.x : Math.cos(k / 55),
            z: rad(m) > M.radius - 2 ? -m.z : m.z > 3 ? -1 : Math.sin(k / 55),
            fire: true,
            nova: d < 4.4,
          };
    M.tick(1 / 60, move);
    assert.equal(M.alive, M.mages.filter((a) => a.hp > 0).length);
    assert(M.mages.every((a) => rad(a) <= 31.701));
  }
  console.log(
    trial,
    "rank",
    M.place,
    "kills",
    m.kills,
    "seconds",
    M.time.toFixed(1),
  );
  check(M.place >= 1 && M.place <= 16);
  if (M.place === 1) wins++;
  else losses++;
}
check(wins && losses);
console.log(count, "assertions plus per-tick checks passed");
