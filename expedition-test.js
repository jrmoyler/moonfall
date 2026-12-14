import assert from "node:assert/strict";
import { Box3, Vector3 } from "three";
import { Match } from "./sim.js";
import { instantiate } from "./expedition-view.js";
import { deploy, beast, deployment, groupOf } from "./expedition.js";
import sheets from "./sheets.json" with { type: "json" };
let seed = 199;
const rng = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const entries = sheets.filter((s) => ![8, 9, 12, 14].includes(groupOf(s.id)));
assert.equal(entries.length, 118);
let forms = 0;
for (const { id } of entries) {
  assert.ok(deployment(id), id);
  const root = instantiate(id),
    twin = instantiate(id);
  assert.notEqual(root, twin);
  assert.notEqual(root.children[0], twin.children[0]);
  for (const t of [0, 0.35, 1]) {
    root.userData.tick(t, t, t);
    const box = new Box3().setFromObject(root, true).getSize(new Vector3());
    assert.ok(
      box.toArray().every((n) => n > 0.01 && Number.isFinite(n)),
      id,
    );
  }
  const match = new Match(0, rng, seed % 3);
  deploy(match, id);
  const p = match.me;
  assert.ok(
    [
      p.focusId,
      p.gliderId,
      match.pet.id,
      ...match.mages.map((m) => m.form),
      ...match.sites.map((s) => s.id),
    ].includes(id),
    id,
  );
  const s = match.sites.find((s) => s.id === id);
  if (s) {
    p.x = s.x;
    p.z = s.z;
    p.charge = 100;
    // A beacon needs two uninterrupted seconds. Keep its activation test
    // independent of rival displacement and contest timing.
    if (id === "B17_08")
      for (const rival of match.mages) if (rival !== p) rival.stun = 2.1;
  }
  // Hold blink until it can fire. A stunned mage ignores a one-tick tap.
  for (let frame = 0; frame < 185; frame++)
    match.tick(1 / 60, {
      fire: true,
      blink: frame >= 140 && !(p.glideUntil > 2),
    });
  if (s) assert.ok(s.activated != null || s.hp === 0, id);
  for (const m of match.mages)
    assert.ok([m.hp, m.x, m.z].every(Number.isFinite), id);
  assert.ok(p.glideUntil > 2, id);
  if (beast(id)) {
    forms++;
    const game = new Match(0, rng);
    deploy(game, id, true);
    assert.equal(game.me.form, id);
    game.tick(1 / 60, { x: 1, nova: true, fire: true });
    assert.ok(game.me.x > 0 && game.me.cd > 0 && game.me.nova > 0, id);
    if (groupOf(id) === 3) assert.equal(game.me.patternIndex, 1);
  }
}
assert.equal(forms, 24);
console.log(
  entries.length,
  "independent 3D deployments,",
  forms,
  "controllable forms passed",
);
