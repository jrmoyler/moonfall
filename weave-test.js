import assert from "node:assert/strict";
import { Match } from "./sim.js";
const make = () => new Match(0, () => 0.4);
for (const order of [
  [0, 1, 2],
  [0, 2, 1],
  [1, 0, 2],
  [1, 2, 0],
  [2, 0, 1],
  [2, 1, 0],
]) {
  const M = make(),
    [me, a, b] = M.mages;
  me.blink = 2;
  Object.assign(a, { x: 0, z: 0 });
  Object.assign(b, { x: 3.9, z: 0 });
  for (const school of order) M.hurt(a, 1, me, school);
  assert.equal(me.convergences, 1);
  assert.equal(me.weave, null);
  assert.equal(me.blink, 0.5);
  assert.equal(b.hp, b.max - 12 - 9 /* Storm chain */);
  assert.equal(M.fx.filter((e) => e.kind === "convergence").length, 1);
}
{
  const M = make(),
    [me, a, b] = M.mages;
  M.hurt(a, 1, me, 0);
  M.time = 2;
  M.hurt(a, 1, me, 0);
  assert.equal(me.weave.until, 3);
  M.time = 3;
  M.hurt(a, 1, me, 1);
  M.hurt(a, 1, me, 2);
  assert.equal(me.weave.mask, 6);
  M.hurt(a, 1, me, 0, true);
  a.guard = 1;
  M.hurt(a, 1, me, 0);
  M.hurt(b, 1, me, 0);
  assert.equal(me.weave.mask, 1);
  assert.equal(me.convergences, undefined);
}
for (const expired of [false, true]) {
  const M = make(),
    [me, a, b] = M.mages;
  M.walls = [];
  Object.assign(me, {
    x: 0,
    z: 0,
    echo: { x: 6, z: 0, until: expired ? 0 : 2 },
  });
  Object.assign(a, { x: 4, z: 0 });
  Object.assign(b, { x: 7, z: 0 });
  M.tick(1 / 60, { nova: true });
  assert.equal(a.hp, a.max - 34);
  assert.equal(b.hp, b.max - (expired ? 0 : 22));
  assert.equal(me.echo, null);
}
console.log(
  "Convergence orders, targeting, timer, guard, field exclusion and echo overlap passed",
);
{
  const M = new Match(
    0,
    () => 0.4,
    0,
    new Map([
      [0, 0],
      [1, 2],
    ]),
  );
  const [host, guest, target] = M.mages;
  M.hurt(target, 1, host, 0);
  M.hurt(target, 1, guest, 2);
  M.hurt(target, 1, host, 1);
  assert.equal(host.weave.mask, 3);
  assert.equal(guest.weave.mask, 4);
  M.hurt(target, 1, host, 2);
  assert.equal(host.convergences, 1);
  assert.equal(guest.weave.mask, 4);
  M.tick(1 / 60, new Map([[1, { blink: true, x: 1 }]]));
  M.tick(1 / 60, new Map([[1, { nova: true }]]));
  assert.equal(guest.echoNovas, 1);
  assert.equal(host.echoNovas, undefined);
  console.log("Room players keep independent sequences and echo inputs");
}
