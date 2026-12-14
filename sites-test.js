import assert from "node:assert/strict";
import { Match } from "./sim.js";
import { siteHint, tickSite } from "./sites.js";
import sheets from "./sheets.json" with { type: "json" };

function setup(id) {
  const g = new Match(0, () => 0.5);
  const s = { id, hp: 100, ready: 0, x: g.me.x, z: g.me.z };
  const step = (seconds = 1 / 60) => {
    g.time += seconds;
    tickSite(g, s, seconds);
  };
  return { g, s, step };
}
const sites = sheets.filter((s) =>
  /^B(01|02|07|11|15|16|17|18)_|^B03_0[789]$/.test(s.id),
);
assert.equal(sites.length, 67);
for (const { id } of sites) {
  assert.ok(siteHint(id), id);
  const { g, s, step } = setup(id);
  g.me.charge = 50;
  for (let i = 0; i < 130 && !s.activated; i++) step();
  const first = s.activated;
  assert.ok(first, id);
  step();
  assert.equal(s.activated, first, id);
  assert.ok(!s.hp || s.ready > first, id);
  assert.ok(Number.isFinite(g.me.x + g.me.z + g.me.charge + g.me.hp), id);
}
{
  const { g, s, step } = setup("B17_01");
  const rival = g.mages[1],
    saved = { x: rival.x, z: rival.z };
  step(1);
  Object.assign(rival, { x: s.x, z: s.z });
  step(0.5);
  assert.equal(s.progress, 0);
  Object.assign(rival, saved);
  step(0.5);
  assert.equal(g.me.charge, 0);
  step(0.75);
  assert.equal(g.me.charge, 100);
}
{
  const { g, s, step } = setup("B18_08");
  g.me.hp = 40;
  step();
  assert.equal(g.me.hp, 40);
  assert.equal(s.ready, 0);
  g.me.charge = 30;
  step();
  assert.equal(g.me.hp, 80);
  assert.equal(g.me.charge, 5);
}
{
  const { g, s, step } = setup("B15_05");
  const rival = g.mages[1];
  const enemyShot = { x: s.x, z: s.z, owner: rival, id: ++g.projectile };
  const ownShot = { x: s.x, z: s.z, owner: g.me, id: ++g.projectile };
  g.shots = [enemyShot, ownShot];
  step();
  assert.equal(enemyShot.owner, g.me);
  assert.equal(ownShot.id, 2);
  assert.ok(Math.abs(Math.hypot(enemyShot.ax, enemyShot.az) - 1) < 1e-6);
}
{
  const { g, s, step } = setup("B02_01");
  step();
  assert.equal(g.me.hp, 94);
  const second = { ...s, ready: 0, x: g.me.x, z: g.me.z };
  tickSite(g, second, 1 / 60);
  assert.equal(g.me.hp, 78);
}
console.log(
  "All 67 sites activate. Cooldowns, contested capture, payment, reflection and independent traps verified.",
);
