import assert from "node:assert/strict";
import { Match } from "./sim.js";
import { createTutorial, Coach } from "./tutorial.js";

const seeded =
  (v = 14) =>
  () =>
    (v = (v * 16807) % 2147483647) / 2147483647;

// Every step has non-empty copy for every device.
const ids = [
  "move",
  "cast",
  "switch",
  "combo",
  "blink",
  "nova",
  "moves",
  "shards",
  "crown",
  "fight",
];
const probe = new Coach();
assert.deepEqual(
  probe.steps.map((s) => s.id),
  ids,
);
for (const step of probe.steps)
  for (const device of ["keyboard", "pad", "touch"]) {
    const text = step.text(device);
    assert.ok(
      typeof text === "string" && text.length > 10,
      `${step.id}/${device}`,
    );
  }

const { match, coach } = createTutorial(Match, seeded());
assert.equal(match.coach, coach);
assert.equal(match.tutorial, true);
assert.equal(match.banner, "TRAINING GROUNDS");
assert.equal(match.passive, true);
assert.equal(match.eclipse, false);
const dummies = match.mages.filter((m) => m.i && !m.absent);
assert.equal(dummies.length, 3);
assert.equal(match.alive, 4);
for (const d of dummies) {
  const r = Math.hypot(d.x - match.me.x, d.z - match.me.z);
  assert.ok(r >= 6.9 && r <= 9.1, "dummy range " + r);
  assert.ok(match.walls.every((w) => Math.hypot(w.x - d.x, w.z - d.z) > 1.6));
}
// Undefined input / missing match fields must not throw.
let p = coach.update(match, undefined, "touch");
assert.equal(p.id, "move");
assert.equal(p.total, 10);

const order = [];
let frames = 0,
  prev = -1,
  last = null,
  swapAt = -1,
  hitDummy = null;
const towards = (a, b) => ({ x: b.x - a.x, z: b.z - a.z });
const live = () => match.mages.filter((m) => m.i && !m.absent && m.hp > 0);
const nearest = () =>
  live().sort(
    (a, b) =>
      Math.hypot(a.x - match.me.x, a.z - match.me.z) -
      Math.hypot(b.x - match.me.x, b.z - match.me.z),
  )[0];

while (!coach.done && match.time < 300) {
  const me = match.me,
    step = coach.current.id,
    target = nearest(),
    aim = target ? towards(me, target) : { x: 0, z: -1 };
  const input = { ax: aim.x, az: aim.z };
  frames++;
  if (step === "move") Object.assign(input, { x: frames % 240 < 120 ? 1 : -1 });
  if (step === "cast") input.fire = true;
  if (step === "switch" && frames % 30 === 0) input.swap = 1;
  if (step === "combo") {
    // Mark the nearest dummy, switch once the mark lands, then hit again.
    hitDummy ??= target;
    Object.assign(input, { ax: hitDummy.x - me.x, az: hitDummy.z - me.z });
    if (hitDummy.marked > 0 && hitDummy.mark === me.type && swapAt < 0) {
      input.swap = 1;
      swapAt = match.time;
    } else input.fire = true;
    if (swapAt >= 0 && match.time - swapAt > 2.5) swapAt = -1;
  }
  if (step === "blink" && frames % 20 === 0) input.blink = true;
  if (step === "nova" && frames % 20 === 0) input.nova = true;
  if (step === "shards") {
    const shard = match.loot.find(
      (l) =>
        !l.used && l.kind === "power" && Math.hypot(l.x - me.x, l.z - me.z) < 6,
    );
    if (shard) Object.assign(input, { x: shard.x - me.x, z: shard.z - me.z });
  }
  if (step === "crown" && frames % 20 === 0) input.crown = true;
  if (step === "fight" && target) {
    input.fire = true;
    const d = Math.hypot(aim.x, aim.z);
    // Close in to ~6 m, dodge sideways, Nova when crowded.
    Object.assign(input, {
      x: d > 6 ? aim.x : -aim.z,
      z: d > 6 ? aim.z : aim.x,
    });
    if (d < 4) input.nova = true;
    if (me.charge >= 100) input.crown = true;
  }
  match.tick(1 / 60, input);
  last = coach.update(match, input, "keyboard");
  assert.equal(typeof last.text, "string");
  if (last.index !== prev) {
    if (prev >= 0) assert.ok(last.justAdvanced, "justAdvanced on step change");
    order.push(last.id);
    prev = last.index;
    if (last.id !== "combo") hitDummy = null;
  }
  if (step !== "fight") {
    assert.ok(me.hp >= me.max * 0.5 - 1e-9, "player kept alive before fight");
    assert.ok(live().length === 3, "dummies survive before the fight");
  }
}

assert.deepEqual(order, ids, "all steps advance in order: " + order.join(","));
assert.ok(coach.done, "tutorial finished at t=" + match.time.toFixed(1));
assert.ok(last.done && last.celebrate);
assert.equal(match.place, 1);
assert.equal(match.passive, false);
assert.equal(match.me.combo >= 1, true);

// Skip marks the tutorial complete immediately.
const other = createTutorial(Match, seeded(99));
other.coach.skip();
assert.ok(other.coach.done && other.coach.update(other.match, {}, "pad").done);

console.log(
  `tutorial-test: ${order.length} steps in ${match.time.toFixed(1)}s of play, ok`,
);
