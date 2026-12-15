import assert from "node:assert/strict";
import { Match } from "./sim.js";
import { siteHint, tickSite } from "./sites.js";
import arena from "./sheets-arena.json" with { type: "json" };

// Every arcane siege engine fires one volley at the nearest rival in range,
// applies its own after-effect and reloads; with no rival it banks Crown.
const engines = arena.filter((s) => s.id.startsWith("B19_"));
assert.equal(engines.length, 9);
for (const { id } of engines) {
  assert.ok(siteHint(id), id);
  const g = new Match(0, () => 0.5);
  const s = { id, hp: 100, ready: 0, x: g.me.x, z: g.me.z };
  const rival = g.mages.find((a) => a !== g.me);
  for (const a of g.mages) if (a !== g.me && a !== rival) a.x = a.z = 200;
  Object.assign(rival, { x: s.x + 6, z: s.z });
  const shots = g.shots.length;
  g.time += 1 / 60;
  tickSite(g, s, 1 / 60);
  assert.ok(s.activated, id);
  assert.ok(g.shots.length > shots, id + " fired");
  const shot = g.shots.at(-1);
  assert.ok(shot.ax > 0.9, id + " aimed at the rival");
  assert.ok([0, 1, 2].includes(shot.type), id + " fires a spell element");
  assert.ok(s.ready > g.time && s.hp > 0, id + " reloads");
  // the volley flies and lands through the normal simulation
  for (let i = 0; i < 240; i++) g.tick(1 / 60, {});
  // out of range: no volley, a little Crown instead
  const lone = new Match(0, () => 0.5);
  for (const a of lone.mages) if (a !== lone.me) a.x = a.z = 200;
  const s2 = { id, hp: 100, ready: 0, x: lone.me.x, z: lone.me.z };
  const before = lone.me.charge;
  lone.time += 1 / 60;
  tickSite(lone, s2, 1 / 60);
  assert.equal(lone.shots.length, 0, id);
  assert.ok(lone.me.charge > before, id);
}
// The 27 arena sheets carry 16-cell grids inside their plates.
for (const s of arena) {
  assert.equal(s.grid.length, 6, s.id);
  assert.ok(s.grid[0] + 3 * s.grid[2] + s.grid[4] < 2336, s.id);
  assert.ok(s.grid[1] + 3 * s.grid[3] + s.grid[5] < 1752, s.id);
}
console.log("9 siege engines fire, aim, reload and bank Crown; 27 arena sheets registered");
