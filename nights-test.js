import assert from "node:assert/strict";
import {
  Odyssey,
  RELICS,
  MUTATORS,
  WARDENS,
  NIGHTS,
  KINDS,
  seeded,
  relic,
} from "./odyssey.js";
import { Ledger, FEATS, TALENTS } from "./ledger.js";
import { sheet, BASE } from "./mods.js";
import { Match, dist, rad } from "./sim.js";

assert.equal(RELICS.length, 40);
assert.equal(FEATS.length, 40);
assert.equal(new Set(RELICS.map((r) => r.id)).size, 40);
assert.equal(new Set(FEATS.map((r) => r.id)).size, 40);
assert.equal(WARDENS.length, 8);
assert(MUTATORS.length >= 20);
for (const r of RELICS)
  for (const k of Object.keys(r.mods)) assert(k in BASE, r.id + " " + k);
for (const m of MUTATORS)
  for (const k of Object.keys(m.mods)) assert(k in BASE, m.id + " " + k);

// A scripted mage, like the Hunt test, that kites and casts.
function bot(M, k) {
  const m = M.me,
    enemy = M.nearest(m),
    d = enemy ? dist(m, enemy) : 99,
    retreat = rad(m) > M.radius - 2,
    seal =
      M.objective?.kind === "seals" &&
      M.seals.find((s) => !s.cooldown && rad(s) < M.radius - 1);
  const goal = seal ? [seal.x - m.x, seal.z - m.z] : null;
  return {
    x: retreat ? -m.x : goal ? goal[0] : Math.cos(k / 55),
    z: retreat ? -m.z : goal ? goal[1] : m.z > 3 ? -1 : Math.sin(k / 55),
    fire: true,
    blink: d < 7 && !m.guard && m.nova > 0,
    nova: d < 5 && !m.guard,
    swap: enemy?.marked && enemy.mark === m.type && m.cd < 0.05 ? 1 : 0,
    crown: d < 9,
  };
}
function play(M) {
  for (let k = 0; k < 9000 && !M.place; k++) {
    M.tick(1 / 60, bot(M, k));
    for (const a of M.mages)
      assert(
        Number.isFinite(a.hp) && Number.isFinite(a.x) && Number.isFinite(a.z),
        a.name,
      );
    assert.equal(M.alive, M.mages.filter((a) => a.hp > 0).length);
  }
  assert(M.place >= 1, "match finished");
  return M;
}

// Every warden technique, every mutator and every relic in live combat.
let seed = 7;
const rng = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
let cleared = 0,
  fights = 0;
const kinds = {};
for (let night = 1; night <= NIGHTS; night += 3) {
  const run = new Odyssey({
    seed: 1000 + night,
    school: night % 3,
    ascension: night % 11,
  });
  run.night = night;
  run.relics = RELICS.slice((night * 3) % 37, ((night * 3) % 37) + 3).map(
    (r) => r.id,
  );
  for (const node of run.options()) {
    kinds[node.kind] = (kinds[node.kind] || 0) + 1;
    if (!node.objective) continue;
    const M = run.enter(node, {}, rng);
    assert(M.objective && M.banner);
    if (node.kind === "warden")
      assert.equal(M.mages.filter((a) => a.warden).length, 1);
    if (node.kind === "elite")
      assert.equal(M.mages.filter((a) => a.warden).length, 2);
    play(M);
    fights++;
    if (M.cleared) cleared++;
    const before = run.embers;
    const res = run.resolve(node, M);
    assert(run.embers >= before && Number.isFinite(run.embers));
    assert.equal(res.cleared, !!M.cleared);
  }
}
console.log(
  "fights",
  fights,
  "cleared",
  cleared,
  "node kinds",
  JSON.stringify(kinds),
);
assert(cleared > 0 && cleared < fights + 1);
for (const k of ["skirmish", "trial", "elite", "warden", "shrine", "vault"])
  assert(kinds[k], k);

// Every pattern fires and produces something the renderer draws.
for (const p of [
  "radial",
  "spiral",
  "stream",
  "fan",
  "cross",
  "meteors",
  "ring",
  "field",
  "blink",
]) {
  const M = new Match(0, seeded(3));
  const w = M.mages[8];
  Object.assign(w, {
    warden: 2,
    power: 1,
    patterns: [p],
    patternIndex: -1,
    volleyAt: 0,
  });
  w.x = M.me.x + 6;
  w.z = M.me.z;
  const before = M.shots.length + M.hazards.length + M.fields.length;
  let seen = 0;
  for (let i = 0; i < 160; i++) {
    M.tick(1 / 60, {});
    seen = Math.max(seen, M.shots.length + M.hazards.length + M.fields.length);
  }
  assert(seen > before || p === "blink", p);
}

// All mutators run without breaking the simulation.
for (const mu of MUTATORS) {
  const run = new Odyssey({ seed: 9 });
  const node = {
    kind: "trial",
    night: 5,
    act: 1,
    arena: 1,
    mutators: [mu.id],
    objective: { kind: "survive", target: 20, label: "x" },
  };
  const M = run.enter(node, {}, seeded(11));
  for (let k = 0; k < 1500 && !M.place; k++) M.tick(1 / 60, bot(M, k));
  assert(
    M.mages.every((a) => Number.isFinite(a.hp)),
    mu.id,
  );
}

// Relic hooks change outcomes where expected.
{
  const M = new Match(0, seeded(5)).setup({
    mods: sheet({ dmg: 0.5, pierce: 1, maxHp: 30 }),
  });
  assert.equal(M.me.max, 140);
  M.tick(1 / 60, { fire: true });
  assert(Math.abs(M.shots[0].damage - 27) < 1e-9 && M.shots[0].pierce === 1);
  const thorn = new Match(0, seeded(5)).setup({
    mods: sheet({ thorns: 10, armor: 0.5 }),
  });
  const foe = thorn.mages[3];
  thorn.hurt(thorn.me, 20, foe, 1);
  assert.equal(thorn.me.hp, 100);
  assert.equal(foe.hp, foe.max - 10);
  const chain = new Match(2, seeded(5)).setup({
    mods: sheet({ extraChain: 2 }),
  });
  const [a, b, c, d] = chain.mages.slice(1, 5);
  Object.assign(a, { x: 0, z: 0 });
  Object.assign(b, { x: 2, z: 0 });
  Object.assign(c, { x: 4, z: 0 });
  Object.assign(d, { x: 6, z: 0 });
  chain.hurt(a, 10, chain.me, 2);
  assert(b.hp < b.max && c.hp < c.max && d.hp < d.max);
}

// The neutral sheet changes nothing.
{
  const plain = new Match(1, seeded(21)),
    neutral = new Match(1, seeded(21)).setup({ mods: sheet() });
  for (let k = 0; k < 1200; k++) {
    plain.tick(1 / 60, { fire: true, x: 1 });
    neutral.tick(1 / 60, { fire: true, x: 1 });
  }
  assert.deepEqual(
    plain.mages.map((a) => Math.round(a.hp * 100)),
    neutral.mages.map((a) => Math.round(a.hp * 100)),
  );
}

// A whole run, start to finish, through every node type with scripted results.
{
  const store = new Map();
  const storage = {
    getItem: (k) => store.get(k) ?? null,
    setItem: (k, v) => store.set(k, v),
  };
  const ledger = new Ledger(storage);
  let run = new Odyssey({
    seed: 4242,
    school: 2,
    talents: ledger.runTalents(),
  });
  let guard = 0;
  while (!run.done && guard++ < 400) {
    const opts = run.options();
    assert(opts.length >= 1 && opts.length <= 3);
    const node = opts[guard % opts.length];
    if (node.kind === "shrine") {
      const gifts = run.shrine();
      const draft = run.pray(gifts[guard % gifts.length].id);
      if (draft?.length) run.take(draft[0].id);
    } else if (node.kind === "vault") {
      const stock = run.stock();
      for (const item of stock) run.buy(item);
      run.buy("moon");
      run.leaveVault();
    } else {
      const fake = {
        cleared: guard % 7 !== 3,
        place: 2,
        me: { kills: 4, combo: 3, seals: 1, damage: 300, hp: 50, max: 110 },
        mages:
          node.kind === "warden"
            ? [{ warden: 3, hp: 0, name: WARDENS[node.act].name }]
            : [],
      };
      const res = run.resolve(node, fake);
      if (res.draft?.length) run.take(res.draft[0].id);
      ledger.recordNight(run, node, res);
    }
    ledger.saveRun(run);
    run = Odyssey.restore(JSON.parse(store.get("moonfall.ledger")).run);
  }
  assert(run.won, "scripted run reaches night forty");
  assert.equal(run.night, NIGHTS);
  assert(run.relics.length >= 10);
  assert(new Ledger(storage).life.odysseys === 1);
  assert(new Ledger(storage).life.acts.length === 5);
  const l2 = new Ledger(storage);
  l2.data.stones = 99999;
  for (const t of TALENTS) while (l2.buy(t.id));
  assert(TALENTS.every((t) => l2.rank(t.id) === t.ranks));
  const cm = l2.combatMods();
  assert(cm.maxHp === 40 && Math.abs(cm.cdr - 0.97 ** 5) < 1e-9);
  console.log(
    "scripted run: score",
    run.score,
    "relics",
    run.relics.length,
    "feats",
    Object.keys(l2.data.feats).length,
  );
}
console.log(
  "Forty Nights: relics, mutators, wardens, objectives, run, ledger and feats passed",
);
