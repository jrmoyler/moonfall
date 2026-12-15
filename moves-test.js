import assert from "node:assert/strict";
import grimoire from "./grimoire.json" with { type: "json" };
import { Match } from "./sim.js";
import {
  moves,
  moveById,
  tierOf,
  elements,
  elementSchool,
  starterLoadout,
  starterMoves,
  castMove,
  effects,
} from "./moves.js";

const seeded = (v = 7) => () => (v = (v * 16807) % 2147483647) / 2147483647;
const dt = 1 / 60;

// Data
assert.equal(moves.length, 722);
assert.equal(new Set(moves.map((m) => m.id)).size, 722);
assert.equal(elements.length, 23);
moves.forEach((m, i) => {
  assert.equal(m.id, grimoire[i].uid);
  assert.equal(m.tier, tierOf(grimoire[i]));
  assert.equal(moveById(m.id), m);
  assert.ok(m.tier >= 1 && m.tier <= 5);
  assert.ok(m.cooldown >= 3 && m.cooldown <= 14, m.id);
  assert.ok(["cast_projectile", "cast_aoe", "roar"].includes(m.clip), m.id);
  assert.ok([0, 1, 2].includes(m.type));
  assert.equal(m.type, elementSchool[m.element]);
  assert.ok(m.name && m.tint && m.shape && m.range > 0 && m.radius > 0);
  assert.ok(Math.abs(m.power - (1.6 + 0.4 * (m.tier - 1))) < 1e-9);
  assert.ok(m.description.startsWith("Tier " + m.tier + " · "), m.id);
  assert.ok(m.description.includes(effects[m.element]), m.id);
});
for (const e of elements)
  for (let t = 1; t <= 5; t++)
    assert.ok(
      moves.some((m) => m.element === e && m.tier === t),
      `${e} lacks tier ${t}`,
    );
assert.equal(starterLoadout.length, 2);
assert.equal(starterMoves.length, 4);
for (const id of starterMoves) assert.equal(moveById(id)?.tier, 1, id);
assert.ok(starterLoadout.every((id) => starterMoves.includes(id)));
assert.deepEqual(
  starterLoadout.map((id) => moveById(id).type).sort(),
  [0, 1],
);

function arena(loadout, opts = {}) {
  const M = new Match(0, seeded(), 0, null, {
    rivals: 3,
    passive: true,
    eclipse: false,
    loadout,
    ...opts,
  });
  const me = M.me,
    foe = M.mages.find((m) => !m.human && !m.absent);
  Object.assign(me, { x: 5, z: 0 });
  Object.assign(foe, { x: 5, z: -6 });
  return { M, me, foe };
}

// Every move casts on demand.
let shotCasts = 0,
  fieldCasts = 0,
  supportCasts = 0;
for (const move of moves) {
  const { M, me } = arena([move, null, null, null]);
  me.hp = 50;
  const shots = M.shots.length,
    fields = M.fields.length;
  M.tick(dt, { move: 0, ax: 0, az: -1 });
  const newShots = M.shots.slice(shots),
    newFields = M.fields.slice(fields);
  const produced =
    newShots.length > 0 ||
    newFields.length > 0 ||
    !!me.echo ||
    me.guard > 0 ||
    me.hp > 50;
  assert.ok(produced, move.id + " produced nothing");
  if (newShots.length) shotCasts++;
  else if (newFields.length) fieldCasts++;
  else supportCasts++;
  for (const s of newShots) {
    assert.equal(s.element, move.element, move.id);
    assert.equal(s.tint, move.tint);
    assert.ok(s.damage > 6, move.id);
  }
  for (const f of newFields) {
    assert.equal(f.element, move.element, move.id);
    assert.equal(f.engraving, move.engraving);
    assert.ok(f.damage > 9 * 1.5);
  }
  const cast = M.fx.filter((f) => f.kind === "cast");
  assert.equal(cast.length, 1, move.id);
  assert.equal(cast[0].element, move.element);
  assert.equal(cast[0].owner, 0);
  assert.equal(M.fx.some((f) => f.kind === "shake"), move.tier >= 4);
  assert.equal(me.casting?.id, move.id);
  assert.equal(me.casting.clip, move.clip);
  assert.equal(me.events[0].text, move.name);
  assert.ok(Math.abs(me.moveCd[0] - (move.cooldown - 0)) < 1e-9);
  // A second press during cooldown does nothing.
  const s2 = M.shots.length,
    f2 = M.fields.length;
  M.tick(dt, { move: 0, ax: 0, az: -1 });
  assert.equal(M.fx.filter((f) => f.kind === "cast").length, 1, move.id);
  assert.ok(M.shots.length <= s2 && M.fields.length === f2, move.id);
  assert.ok(me.moveCd[0] > 0 && me.moveCd[0] < move.cooldown);
}

// Empty slots and out-of-range input are ignored.
{
  const { M, me } = arena([null, null, null, null]);
  M.tick(dt, { move: 0 });
  M.tick(dt, { move: 7 });
  assert.equal(M.shots.length + M.fields.length, 0);
  assert.equal(me.casting, null);
}

// Active shots land with their element payload (gravity pulls, earth slows).
{
  const grav = moves.find((m) => m.element === "gravity" && m.shape === "line");
  const { M, foe } = arena([grav]);
  const before = foe.hp;
  M.tick(dt, { move: 0, ax: 0, az: -1 });
  for (let i = 0; i < 40 && foe.hp === before; i++) M.tick(dt, {});
  assert.ok(foe.hp < before - 16 * 1.5 + 1, "lance damage scaled by power");
  assert.ok(foe.z > -6, "gravity imprint pulled the target");
  const earth = moves.find((m) => m.element === "earth" && m.shape === "zone");
  const b = arena([earth]);
  b.M.tick(dt, { move: 0, ax: 0, az: -1 });
  b.M.tick(dt, {});
  assert.ok(b.foe.hp < b.foe.max && b.foe.slow > 0, "field imprint slowed");
}

// Tiers add more of the pattern.
const count = (move) => {
  const { M, me } = arena([]);
  castMove(M, me, move, 0, -1, 6);
  return M.shots.length + M.fields.length;
};
for (const shape of ["fan", "ring", "orbit", "rain", "fault", "rush", "line", "needle", "zone", "worldshape", "weave", "convergence", "drain"]) {
  const base = moves.find((m) => m.shape === shape);
  assert.ok(base, shape);
  assert.ok(
    count({ ...base, tier: 5 }) > count({ ...base, tier: 1 }),
    shape + " scales with tier",
  );
  const own = moves.filter((m) => m.shape === shape).sort((a, b) => a.tier - b.tier);
  if (own[0].tier !== own.at(-1).tier)
    assert.ok(count(own.at(-1)) >= count(own[0]), shape);
}
assert.equal(count({ ...moves.find((m) => m.shape === "fan"), tier: 5 }), 7);
assert.equal(count({ ...moves.find((m) => m.shape === "ring"), tier: 5 }), 16);
{
  const self = moves.find((m) => m.shape === "stance");
  const lo = arena([]),
    hi = arena([]);
  lo.me.hp = hi.me.hp = 20;
  castMove(lo.M, lo.me, { ...self, tier: 1 }, 0, -1, 6);
  castMove(hi.M, hi.me, { ...self, tier: 5 }, 0, -1, 6);
  assert.ok(hi.me.hp > lo.me.hp && hi.me.guard > lo.me.guard);
  const gate = moves.find((m) => m.shape === "gate");
  castMove(lo.M, lo.me, { ...gate, tier: 1 }, 0, -1, 6);
  castMove(hi.M, hi.me, { ...gate, tier: 5 }, 0, -1, 6);
  assert.ok(hi.me.echo.until > lo.me.echo.until);
}

// Talents (player only).
{
  const lance = moveById("linear/meteor");
  const { M, me } = arena([lance], {
    talents: { hp: 20, cdMul: 0.5, dmgMul: 1.5, speedMul: 1.2, chargeMul: 2, blinkCd: 1, novaCd: 2 },
  });
  assert.equal(me.max, 130);
  assert.equal(me.hp, 130);
  M.tick(dt, { move: 0, ax: 0, az: -1 });
  assert.ok(Math.abs(me.moveCd[0] - lance.cooldown * 0.5) < 1e-9);
  assert.ok(Math.abs(M.shots.at(-1).damage - 16 * lance.power * 1.5) < 1e-9);
  assert.ok(M.mages.filter((m) => !m.human).every((m) => m.max === 104));
  const x0 = me.x;
  M.tick(dt, { x: 1 });
  const plain = arena([]);
  plain.M.tick(dt, { x: 1 });
  assert.ok(me.x - x0 > (plain.me.x - 5) * 1.15);
  M.tick(dt, { blink: true, z: 1 });
  assert.ok(Math.abs(me.blink - 2.3) < 0.05);
  M.tick(dt, { nova: true });
  assert.ok(Math.abs(me.nova - 5) < 0.05);
}

// Rival skills.
{
  const M = new Match(1, seeded(3), 0, null, {
    rivals: 3,
    rivalMoves: 2,
    eclipse: false,
    playerHp: 5000,
  });
  const rivals = M.mages.filter((m) => !m.human && !m.absent);
  assert.equal(rivals.length, 3);
  for (const r of rivals) {
    assert.equal(r.moves.filter(Boolean).length, 2);
    assert.ok(r.moves.filter(Boolean).every((v) => v.tier <= 3));
  }
  assert.ok(M.mages.filter((m) => m.absent).every((m) => !m.moves.some(Boolean)));
  let casts = 0;
  const seen = new Map();
  for (let i = 0; i < 30 * 60 && !M.ended; i++) {
    M.tick(dt, {});
    for (const r of rivals)
      if (r.casting && seen.get(r) !== r.casting) {
        seen.set(r, r.casting);
        casts++;
        assert.ok(r.moves.some((v) => v?.id === r.casting.id));
      }
  }
  assert.ok(casts >= 1, "rivals cast at least one move");
  // Passive matches never arm rivals.
  const P = new Match(0, seeded(3), 0, null, { rivals: 3, rivalMoves: 4, passive: true });
  assert.ok(P.mages.every((m) => !m.moves.some(Boolean)));
  console.log(`rivals cast ${casts} moves in 30s`);
}

console.log(
  `moves-test: 722 moves cast (${shotCasts} volleys, ${fieldCasts} fields, ${supportCasts} stances/echoes), tiers, talents and rival skills ok`,
);
