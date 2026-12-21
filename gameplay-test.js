import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { Match, dist, rad } from "./sim.js";
import { Hunt, relics, rareRelics } from "./hunt.js";
import { omens, omenById, affixes } from "./omens.js";
import { createStage, stages } from "./campaign.js";

const dt = 1 / 60;
const seeded = (v = 14) => () => (v = (v * 16807) % 2147483647) / 2147483647;
const near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) < e, `${a} != ${b}`);
const round = (n) => Math.round((n || 0) * 1e4) / 1e4;
const digest = (s) => createHash("sha1").update(s).digest("hex").slice(0, 16);
// The fields that existed before the living-sky systems. Keep the list fixed.
const old = "x z hp max type cd blink nova guard slow burn charge kills combo damage level place".split(" ");
const hash = (M) =>
  digest(
    JSON.stringify([
      round(M.time), M.alive, M.place || 0,
      M.mages.map((m) => old.map((k) => round(m[k]))),
      M.shots.map((s) => [s.x, s.z, s.ax, s.az, s.damage, s.left, s.owner.i].map(round)),
      M.loot.map((l) => [round(l.x), round(l.z), l.kind, !!l.used]),
      M.walls.map((w) => round(w.hp)),
      M.seals.map((s) => [round(s.progress), round(s.cooldown), s.owner]),
      M.fields.map((f) => [round(f.x), round(f.left), f.owner]),
    ]),
  );
const script = (k, M) => {
  const m = M.me, n = M.nearest(m), d = n ? dist(m, n) : 99, r = rad(m) > M.radius - 2;
  return {
    x: r ? -m.x : Math.cos(k / 55),
    z: r ? -m.z : m.z > 3 ? -1 : Math.sin(k / 55),
    fire: true,
    blink: k % 240 === 200,
    nova: d < 4.4,
    swap: k % 180 === 0 ? 1 : 0,
    crown: d < 9,
    move: k % 200 === 50 ? 0 : undefined,
  };
};
// Default opts: state hashes recorded from the sim before these systems existed.
{
  const golden = {
    plain0: "5c301e312c51d229",
    plain1: "d2abc42b3fd6e37d",
    plain2: "5f3cd75f6488f296",
    moves: "f4550f24e189a322",
    room: "307821b4d2ce73f0",
  };
  for (const [name, args, opts] of [
    ["plain0", [0, 14, 0]],
    ["plain1", [1, 99, 1]],
    ["plain2", [2, 7, 2]],
    ["moves", [1, 5, 0], { rivals: 9, rivalMoves: 2, rivalHp: 0.9, rivalTempo: 0.9, loadout: ["linear/meteor"], playerHp: 400 }],
  ]) {
    const M = new Match(args[0], seeded(args[1]), args[2], null, opts);
    let h = "";
    for (let k = 0; k < 3600 && !M.place; k++) {
      M.tick(dt, script(k, M));
      if (k % 600 === 599) h += hash(M);
    }
    assert.equal(digest(h + hash(M)), golden[name], name);
    assert.ok(!M.omen && !M.star && M.mages.every((m) => !m.elite && !m.ward && !m.style));
  }
  const M = new Match(0, seeded(3), 2, new Map([[0, 0], [8, 1]]));
  const inputs = new Map([[0, { fire: true, x: 1, blink: true }], [8, { fire: true, z: 1, nova: true }]]);
  for (let k = 0; k < 2400 && !M.ended; k++) M.tick(dt, inputs);
  assert.equal(hash(M), golden.room, "private rooms");
}

// A quiet stage: passive foe, no ring, only the named systems on.
const stage = (opts = {}, random = seeded()) => {
  const M = new Match(0, random, 0, null, { rivals: 3, passive: true, eclipse: false, ...opts });
  const foe = M.mages[8], other = M.mages[4];
  Object.assign(M.me, { x: 5, z: 0 });
  Object.assign(foe, { x: 5, z: -6 });
  Object.assign(other, { x: -20, z: 0 });
  M.loot = [];
  return { M, me: M.me, foe, other };
};
const kinds = (M, kind) => M.fx.filter((f) => f.kind === kind);
const wellFormed = (M) => {
  for (const f of M.fx)
    if (["ward-hit", "ward-break", "streak", "moonstep", "star-land"].includes(f.kind))
      for (const k of ["x", "z", "type", "size", "age", "life"])
        assert.ok(Number.isFinite(f[k]), f.kind + "." + k);
};

// Ward: soaked before vitality, breaks, never negative, no help against the eclipse.
{
  const { M, me, foe } = stage();
  foe.ward = 40;
  M.hurt(foe, 15, me, 0);
  assert.deepEqual([foe.hp, foe.ward, foe.slow], [104, 25, 0]);
  assert.equal(kinds(M, "ward-hit")[0].value, 15);
  assert.equal(me.damage, 15);
  M.hurt(foe, 30, me, 0);
  assert.deepEqual([foe.hp, foe.ward], [99, 0]);
  assert.equal(kinds(M, "ward-break").length, 1);
  assert.ok(foe.slow > 0);
  foe.ward = 20;
  M.hurt(foe, 10, null);
  assert.deepEqual([foe.hp, foe.ward], [89, 20]);
  // A second element shatters what is left.
  M.hurt(foe, 1, me, 1);
  assert.equal(foe.ward, 0);
  assert.equal(foe.hp, 74);
  wellFormed(M);
}
// Shards.
{
  const { M, me } = stage();
  M.loot = [{ x: me.x, z: me.z, kind: "ward" }, { x: me.x, z: me.z, kind: "swift" }];
  M.tick(dt, {});
  assert.equal(me.ward, 25);
  assert.equal(me.swift, 6);
  assert.ok(M.loot.every((l) => l.used));
  const slow = stage();
  const a = me.x;
  M.tick(dt, { x: 1 });
  slow.M.tick(dt, { x: 1 });
  near((me.x - a) / (slow.me.x - 5), 1.3, 1e-3);
  me.ward = 30;
  M.loot = [{ x: me.x, z: me.z, kind: "ward" }];
  M.tick(dt, {});
  assert.equal(me.ward, 40, "capped");
  M.loot = [{ x: me.x, z: me.z, kind: "ward" }];
  M.tick(dt, {});
  assert.ok(!M.loot[0].used, "a full ward leaves the shard");
}

// Feed, streaks and their expiry.
{
  const { M, me, foe, other } = stage({ mastery: true, rivals: 5 });
  me.hp = 50;
  M.hurt(foe, 999, me, 1);
  assert.deepEqual(
    [M.feed[0].killer, M.feed[0].victim, M.feed[0].type, M.feed[0].cause, M.feed[0].streak],
    [0, 8, 1, "bolt", 1],
  );
  M.hurt(other, 999, me, 2, true);
  assert.equal(M.feed[0].victim, 4);
  assert.equal(M.feed[0].cause, "field");
  assert.equal(me.streak, 2);
  assert.equal(kinds(M, "streak")[0].value, 2);
  assert.equal(me.hp, 54);
  M.time += 12.1;
  M.tick(dt, {});
  assert.equal(me.streak, 0);
  M.hurt(M.mages[12], 999, null);
  assert.deepEqual([M.feed[0].killer, M.feed[0].type, M.feed[0].cause], [-1, -1, "eclipse"]);
  M.hurt(M.mages[2], 999, null, -1, false, true);
  assert.equal(M.feed[0].cause, "meteor");
  const B = stage();
  Object.assign(B.foe, { hp: 0.01, burn: 1, source: B.me });
  B.M.tick(dt, {});
  assert.deepEqual([B.M.feed[0].cause, B.M.feed[0].type, B.M.feed[0].killer], ["burn", 1, 0]);
  const full = new Match(0, seeded());
  for (const m of full.mages.slice(1, 10)) full.hurt(m, 999, full.me, 0);
  assert.equal(full.feed.length, 6);
  assert.equal(full.feed[0].victim, 9);
  assert.equal(full.me.hp, 110);
  wellFormed(M);
}

// Combo chains pay more inside five seconds, and only with mastery on.
for (const mastery of [true, false]) {
  const { M, me, foe } = stage({ mastery });
  foe.hp = foe.max = 900;
  const combo = () => {
    const hp = foe.hp;
    M.hurt(foe, 10, me, 0);
    M.hurt(foe, 10, me, 1);
    return hp - foe.hp;
  };
  assert.equal(combo(), 34);
  assert.equal(combo(), mastery ? 37 : 34);
  assert.equal(me.chain, 2);
  for (let i = 0; i < 6; i++) combo();
  assert.equal(combo(), mastery ? 46 : 34, "bonus is capped");
  M.time += 5.1;
  assert.equal(combo(), 34);
  assert.equal(me.chain, 1);
}

// Moonstep: only a closing bolt, near, on line, with mastery.
{
  const attempt = (z, az, opts = { mastery: true }, x = 0) => {
    const { M, me, foe } = stage(opts);
    M.shots.push({ id: 1, x: me.x + x, z: me.z + z, ax: 0, az, type: 1, owner: foe, left: 15, speed: 13, damage: 14 });
    M.tick(dt, { blink: true, x: 1 });
    return { M, me };
  };
  const hit = attempt(-2, 1);
  assert.equal(hit.me.moonsteps, 1);
  near(hit.me.blink, 3.3 * 0.3);
  assert.ok(hit.me.charge >= 14);
  assert.equal(kinds(hit.M, "moonstep").length, 1);
  wellFormed(hit.M);
  for (const miss of [attempt(-4, 1), attempt(-2, -1), attempt(-1, 1, { mastery: true }, 1.6), attempt(-2, 1, {})]) {
    assert.equal(miss.me.moonsteps, 0);
    near(miss.me.blink, 3.3);
  }
}

// Input buffering: a press just before the cooldown ends still lands, once.
{
  const press = (left, opts = { mastery: true }) => {
    const { M, me } = stage(opts);
    me.blink = left;
    M.tick(dt, { blink: true });
    let blinks = 0, last = me.blink;
    for (let i = 0; i < 30; i++) {
      M.tick(dt, {});
      if (me.blink > last) blinks++;
      last = me.blink;
    }
    return blinks;
  };
  assert.equal(press(0.12), 1);
  assert.equal(press(0.4), 0);
  assert.equal(press(0.12, {}), 0);
  const { M, me } = stage({ mastery: true, loadout: ["linear/meteor"] });
  M.tick(dt, { swap: 1 });
  M.tick(dt, { move: 0 });
  assert.equal(me.moveCd[0], 0);
  for (let i = 0; i < 16; i++) M.tick(dt, {});
  assert.ok(me.moveCd[0] > 0, "a move pressed mid-swap follows the swap");
  me.stun = 0.1;
  me.nova = 0;
  M.tick(dt, { nova: true });
  for (let i = 0; i < 10; i++) M.tick(dt, {});
  assert.ok(me.nova > 6, "a Nova pressed at the end of a stun lands");
}

// Starfall: four seconds of warning, lands in the light, drops contested shards.
for (let seed = 1; seed < 9; seed++) {
  const M = new Match(0, seeded(seed * 991), seed % 3, null, { starfall: true, passive: true, eclipse: seed % 2 > 0 });
  Object.assign(M.me, { max: 1e6, hp: 1e6 });
  let seen = 0;
  for (let k = 0; k < 60 * 20 && !M.place; k++) {
    const before = M.star;
    M.tick(dt, {});
    if (M.star && !before) {
      seen++;
      assert.equal(M.star.left, 4);
      assert.equal(M.star.landed, false);
      assert.ok(rad(M.star) <= 7.01);
      M.announced = M.time;
    }
    if (M.star?.landed && !M.star.checked) {
      M.star.checked = true;
      near(M.time - M.announced, 4, 0.04);
      assert.ok(rad(M.star) < M.radius);
      const drop = M.loot.filter((l) => dist(l, M.star) < 3.2);
      for (const kind of ["ward", "swift", "heal", "power"]) assert.ok(drop.some((l) => l.kind === kind));
      for (const l of drop) assert.ok(M.walls.every((w) => w.hp <= 0 || dist(w, l) > 1.3));
      assert.equal(kinds(M, "star-land").length, 1);
    }
  }
  assert.ok(seen >= 1);
}
{
  // Standing under it hurts; a guard answers it.
  const { M, me, foe } = stage({ starfall: true });
  M.star = { x: 5, z: 0, left: 0.01, landed: false };
  Object.assign(foe, { x: 6, z: 0, guard: 1 });
  M.tick(dt, {});
  assert.equal(me.hp, 92);
  assert.equal(foe.hp, 104);
}

// Omens.
assert.deepEqual(omens.map((o) => o.id), ["bloodmoon", "silence", "comet", "mirror", "gale", "abundance"]);
for (const o of omens) {
  assert.ok(o.name && /^#[0-9a-f]{6}$/.test(o.tint) && o.text.length < 90 && !o.text.includes("\n"));
  assert.equal(new Match(0, seeded(), 0, null, { omen: o.id }).omen, o);
}
assert.equal(omenById("nope"), null);
assert.equal(new Set(Array.from({ length: 60 }, (_, i) => new Match(0, seeded(i * 77777 + 5), 0, null, { omen: true }).omen.id)).size, 6);
{
  const { M, me, foe } = stage({ omen: "bloodmoon" });
  me.hp = foe.hp = 50;
  M.hurt(foe, 20, me, 0);
  near(me.hp, 54);
  M.hurt(me, 20, foe, 0);
  near(foe.hp, 34);
  M.loot = [{ x: me.x, z: me.z, kind: "heal" }];
  M.tick(dt, {});
  near(me.hp, 51);
}
{
  const { M, me, foe } = stage({ omen: "silence", loadout: ["linear/meteor"] });
  const plain = stage({ loadout: ["linear/meteor"] });
  for (const s of [{ M, me, foe }, plain]) {
    s.M.hurt(s.foe, 10, s.me, 0);
    s.M.hurt(s.me, 10, s.foe, 0);
    s.M.tick(dt, { move: 0 });
  }
  near(me.charge, plain.me.charge * 2);
  near(foe.charge, plain.foe.charge * 2);
  near(me.moveCd[0], plain.me.moveCd[0] * 2);
}
{
  const { M } = stage({ omen: "comet" });
  for (let k = 0; k < 60 * 7.2; k++) M.tick(dt, {});
  assert.equal(M.hazards.length, 3);
  assert.ok(M.hazards.every((h) => h.left > 1.4));
}
{
  // Off a pillar, then gone: one rebound only.
  const { M, me } = stage({ omen: "mirror" });
  M.walls = [{ x: 5, z: -4, hp: 60 }, { x: 5, z: 4, hp: 60 }];
  M.mages[8].x = 20;
  M.tick(dt, { fire: true, ax: 0, az: -1 });
  let turned = false;
  for (let k = 0; k < 60 && M.shots.length; k++) {
    M.tick(dt, {});
    if (M.shots[0]?.az > 0) turned = true;
  }
  assert.ok(turned);
  assert.equal(M.shots.length, 0);
  assert.equal(M.walls[0].hp, 60);
  assert.equal(M.walls[1].hp, 42);
  // Off the rim, back into the arena.
  M.shots.push({ id: 9, x: 0, z: 31, ax: 0, az: 1, type: 0, owner: me, left: 4, speed: 20, damage: 1 });
  for (let k = 0; k < 6; k++) M.tick(dt, {});
  assert.ok(M.shots[0].az < 0 && rad(M.shots[0]) < 31.9);
}
{
  const { M, me, foe } = stage({ omen: "gale" });
  Object.assign(foe, { x: 5, z: -9 });
  M.walls = [];
  M.tick(dt, { fire: true });
  near(Math.hypot(M.wind.x, M.wind.z), 2.6);
  for (let k = 0; k < 40; k++) M.tick(dt, {});
  assert.ok(foe.hp < 104, "auto-aim allows for the wind");
}
{
  const { M, me, foe } = stage({ omen: "abundance" });
  for (let k = 0; k < 60 * 13; k++) M.tick(dt, {});
  assert.ok(M.loot.length >= 3);
  const n = M.loot.length;
  M.hurt(foe, 999, me, 0);
  assert.equal(M.loot.length, n + 2);
}

// Elites.
{
  const seen = new Set();
  for (let i = 1; i < 60; i++) {
    const M = new Match(0, seeded(i * 4241), 0, null, { elites: 2 });
    const list = M.mages.filter((m) => m.elite);
    assert.equal(list.length, 2);
    for (const m of list) {
      assert.ok(!m.human && !m.absent && ![1, 8, 15].includes(m.i));
      assert.ok(affixes.includes(m.elite) && m.hp === m.max && m.name.toLowerCase().startsWith(m.elite));
      seen.add(m.elite);
    }
  }
  assert.equal(seen.size, 3);
}
{
  const { M, me, foe } = stage();
  M.anoint(foe, "warded");
  M.hurt(foe, 40, me, 0);
  assert.equal(foe.ward, 0);
  for (let k = 0; k < 60 * 6.8; k++) M.tick(dt, {});
  assert.equal(foe.ward, 0);
  for (let k = 0; k < 60 * 0.4; k++) M.tick(dt, {});
  assert.equal(foe.ward, 40);
  me.charge = 0;
  const loot = M.loot.length;
  M.hurt(foe, 999, me, 2);
  assert.equal(M.loot.length, loot + 3);
  assert.ok(me.charge >= 40);
  assert.equal(M.feed[0].elite, "warded");
  const g = stage();
  g.M.anoint(g.foe, "gilded");
  assert.equal(g.foe.max, 140);
  const f = stage();
  f.M.anoint(f.foe, "frenzied");
  assert.equal(f.foe.max, 88);
}
{
  // Frenzy speeds a rival up; any slow quells it.
  const step = (elite, slow) => {
    const M = new Match(0, seeded(5), 0, null, { rivals: 1, eclipse: false });
    const foe = M.mages[8];
    if (elite) M.anoint(foe, "frenzied");
    M.walls = [];
    M.loot = [];
    foe.slow = slow;
    const { x, z } = foe;
    M.tick(dt, {});
    return Math.hypot(foe.x - x, foe.z - z);
  };
  near(step(true, 0) / step(false, 0), 1.15, 1e-6);
  near(step(true, 1) / step(false, 1), 1, 1e-6);
}

// Rivals.
{
  const M = new Match(0, seeded(21), 0, null, { tactics: true, eclipse: false, playerHp: 1e6 });
  const styles = new Set(M.mages.map((m) => m.style).filter(Boolean));
  assert.ok(styles.size >= 3);
  let worst = 0;
  Object.assign(M.me, { x: 0, z: 0 });
  for (let k = 0; k < 60 * 25 && M.alive > 5; k++) {
    M.tick(dt, {});
    if (k % 30 === 0) worst = Math.max(worst, M.hunters(M.me));
  }
  assert.ok(worst <= 5, "rivals share their attention: " + worst);
  // A rival's Nova is foretold by half a second.
  const N = new Match(0, seeded(4), 0, null, { rivals: 1, tactics: true, eclipse: false });
  const foe = N.mages[8];
  N.walls = [];
  Object.assign(N.me, { x: 5, z: 0 });
  Object.assign(foe, { x: 5, z: -3, nova: 0 });
  N.tick(dt, {});
  assert.equal(kinds(N, "warning").length, 1);
  assert.equal(foe.nova, 0);
  let wait = 0;
  while (!foe.nova && wait < 60) N.tick(dt, {}), wait++;
  assert.ok(wait >= 28 && wait <= 32, "wind-up " + wait);
  // Sharp rivals read more bolts than dull ones, and neither reads them all.
  const D = new Match(0, seeded(6), 0, null, { rivals: 1, tactics: true, eclipse: false });
  const r = D.mages[8];
  D.walls = [];
  D.loot = [];
  Object.assign(D.me, { x: 0, z: 6 });
  const reads = (skill) => {
    let n = 0;
    for (let id = 1; id <= 200; id++) {
      Object.assign(r, { x: 0, z: 0, skill, dodgeUntil: 0 });
      D.shots = [{ id, x: 0, z: 4, ax: 0, az: -1, owner: D.me }];
      const p = D.plan(r, D.me, 6, dt);
      if (r.dodgeUntil > 0) {
        n++;
        assert.ok(Math.abs(p.x) > 0.7, "steps across the bolt");
      }
    }
    return n;
  };
  const dull = reads(0.05), sharp = reads(0.95);
  assert.ok(dull > 5 && dull < 40 && sharp > 70 && sharp < 130, `dull ${dull} sharp ${sharp}`);
}

// Relics and the draft.
for (let i = 1; i < 40; i++) {
  const h = new Hunt(0, 0, seeded(i * 7919));
  assert.equal(h.choices.length, 4);
  assert.deepEqual(h.choices, h.choices, "stable");
  assert.equal(h.choices[1].key, "siphon");
  h.gifts.push(h.choices[i % 4]);
  assert.equal(h.choices.length, 3);
  assert.ok(!h.choices.includes(h.gifts[0]));
  assert.equal(new Set(h.omens).size, 3);
}
assert.equal(relics.length, 4);
{
  const h = new Hunt(0, 0, seeded(3));
  h.gifts = [rareRelics.find((r) => r.key === "aegis")];
  const M = h.enter(seeded(5), {});
  assert.equal(M.me.ward, 40);
  assert.ok(M.omen && M.starfall && M.tactics && M.mastery);
  assert.ok(!M.mages[8].elite);
  const { M: T, me, foe } = stage({ loadout: ["linear/meteor"] });
  Object.assign(me, { toll: true, nova: 5 });
  me.moveCd[0] = 6;
  T.hurt(foe, 999, me, 0);
  assert.deepEqual([me.nova, me.moveCd[0]], [0, 3]);
  const S = stage({ mastery: true });
  S.me.stride = true;
  S.M.shots.push({ id: 1, x: 5, z: -2, ax: 0, az: 1, type: 1, owner: S.foe, left: 15, speed: 13, damage: 14 });
  S.M.tick(dt, { blink: true, x: 1 });
  assert.ok(S.me.blink <= 0.25 && S.me.swift > 2.9);
}
assert.ok(stages.slice(0, 5).every((s) => !s.omen && !s.starfall && !s.elites && !s.tactics));
assert.equal(createStage(stages[10], 0, seeded()).omen.id, "silence");

// Whole matches with everything on: repeatable, finite and consistent.
{
  const all = { omen: true, starfall: true, elites: 3, tactics: true, mastery: true, rivalMoves: 2, rivalMoveTier: 5, loadout: ["handcast/glacial", "linear/meteor"] };
  const play = (seed, omen = true, ticks = 900) => {
    const M = new Match(seed % 3, seeded(seed * 104729 + 7), seed % 3, null, { ...all, omen });
    let trail = "";
    for (let k = 0; k < ticks && !M.place; k++) {
      M.tick(dt, script(k, M));
      if (k % 120 === 0) trail += hash(M);
      assert.equal(M.alive, M.mages.filter((a) => a.hp > 0).length);
      for (const a of M.mages) {
        assert.ok([a.x, a.z, a.hp, a.charge, a.ward, a.swift, a.cd, a.yaw].every(Number.isFinite), "finite");
        assert.ok(rad(a) <= 31.701 && a.ward >= 0 && a.ward <= 40 && a.hp <= a.max);
      }
      for (const s of M.shots) assert.ok([s.x, s.z, s.ax, s.az].every(Number.isFinite));
    }
    if (ticks > 900) assert.ok(M.place >= 1);
    return digest(trail + hash(M) + JSON.stringify([M.feed, M.star, M.omen?.id, M.mages.map((m) => [m.elite, m.style, m.skill, m.ward])]));
  };
  for (const [i, o] of omens.entries()) assert.equal(play(i + 1, o.id), play(i + 1, o.id), o.id);
  assert.notEqual(play(3), play(4));
  play(5, true, 7200);
}
console.log("gameplay-test: shards, feed, chains, Moonstep, buffering, starfall, 6 omens, elites, rivals, relics and determinism ok");
