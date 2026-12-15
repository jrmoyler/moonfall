import assert from "node:assert/strict";
import { moves, moveById, elements, elementSchool, starterLoadout, starterMoves } from "./moves.js";
import {
  KEY, blankProfile, loadProfile, level, record, recordSkirmish, completeTutorial, LEVEL_SHARDS,
} from "./profile.js";
import { stages } from "./campaign.js";
import {
  TIER_PRICE, TIER_LEVEL, SLOT_LEVEL, constellations, constellationOf, requiredPrev, canBuy, buy, slots, equip,
  loadoutMoves, talents, talentByKey, canTalent, buyTalent, talentMods, treeView, ownedCount, elementProgress,
} from "./skilltree.js";

const memory = (init = {}) => {
  const m = new Map(Object.entries(init));
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) };
};
// XP needed to reach level n.
const xpFor = (n) => { let xp = 0; for (let l = 1; l < n; l++) xp += 200 + 150 * (l - 1); return xp; };
for (const n of [1, 2, 4, 8, 15]) assert.equal(level(xpFor(n)).level, n);

// --- data ---
assert.deepEqual(TIER_PRICE, [0, 60, 120, 220, 380, 600]);
assert.deepEqual(TIER_LEVEL, [0, 1, 3, 6, 10, 15]);
assert.deepEqual(SLOT_LEVEL, [1, 1, 4, 8]);
assert.equal(constellations.length, 3);
{
  let n = 0;
  const seen = new Set();
  for (const s of constellations) for (const c of s.elements) {
    assert.equal(c.school, s.school);
    assert.equal(elementSchool[c.element], s.school);
    assert.equal(c.tiers.length, 5);
    c.tiers.forEach((ids, t) => {
      assert.ok(ids.length > 0, `${c.element} tier ${t + 1} empty`);
      for (const id of ids) {
        const m = moveById(id);
        assert.equal(m.element, c.element);
        assert.equal(m.tier, t + 1);
        seen.add(id), n++;
      }
      const names = ids.map((id) => moveById(id).name);
      assert.deepEqual(names, [...names].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0)));
    });
    assert.equal(constellationOf(c.element), c);
  }
  assert.equal(n, moves.length);
  assert.equal(seen.size, moves.length);
  assert.equal(constellations.reduce((a, s) => a + s.elements.length, 0), elements.length);
}

// --- starter state ---
const fresh = () => blankProfile();
{
  const p = fresh();
  assert.equal(p.shards, 0);
  assert.equal(ownedCount(p), 4);
  assert.deepEqual(p.owned, starterMoves);
  assert.deepEqual(p.loadout, [starterLoadout[0], starterLoadout[1], null, null]);
  assert.deepEqual(p.talents, {});
  assert.equal(slots(p), 2);
  const lm = loadoutMoves(p);
  assert.equal(lm.length, 4);
  assert.deepEqual(lm.map((m) => m && m.id), [starterLoadout[0], starterLoadout[1], null, null]);
  for (const id of starterMoves) assert.equal(moveById(id).tier, 1);
  assert.deepEqual(canBuy(p, starterMoves[0]), { ok: false, reason: "Owned" });
  assert.equal(buy(p, starterMoves[0]), false);
  assert.deepEqual(talentMods(p), { hp: 0, cdMul: 1, dmgMul: 1, speedMul: 1, chargeMul: 1, blinkCd: 0, novaCd: 0 });
  // round trip through storage keeps the shape
  const st = memory();
  assert.deepEqual(loadProfile(st), p);
}

// --- buying tier 1 ---
const tier1 = moves.find((m) => m.tier === 1 && !starterMoves.includes(m.id));
{
  const p = fresh();
  assert.deepEqual(canBuy(p, tier1.id), { ok: false, reason: "Need 60 ◈" });
  assert.equal(buy(p, tier1.id), false);
  p.shards = 59;
  assert.equal(buy(p, tier1.id), false);
  p.shards = 100;
  assert.deepEqual(canBuy(p, tier1.id), { ok: true, reason: "" });
  assert.equal(buy(p, tier1.id), true);
  assert.equal(p.shards, 40);
  assert.ok(p.owned.includes(tier1.id));
  assert.equal(ownedCount(p), 5);
  assert.equal(buy(p, tier1.id), false);
  assert.equal(p.shards, 40);
  assert.equal(canBuy(p, "no-such-move").ok, false);
}

// --- tier gating: level and two of the previous tier in the same element ---
{
  // pick an element whose tier 1 has ≥ 2 moves not in starters and tier 2 ≥ 1
  const c = constellations.flatMap((s) => s.elements).find((c) => c.tiers[0].length >= 2 && c.tiers[1].length >= 2);
  const E = c.element;
  const t2 = c.tiers[1][0], t3 = c.tiers[2][0];
  const p = fresh();
  p.shards = 100000;
  p.owned = [];
  assert.equal(canBuy(p, t2).reason, "Reach level 3");
  p.xp = xpFor(3);
  assert.equal(canBuy(p, t2).reason, `Own 2 tier-1 ${E} moves`);
  assert.equal(buy(p, c.tiers[0][0]), true);
  assert.equal(canBuy(p, t2).reason, `Own 2 tier-1 ${E} moves`);
  assert.equal(buy(p, c.tiers[0][1]), true);
  assert.deepEqual(canBuy(p, t2), { ok: true, reason: "" });
  // other elements' tier 1 moves don't count
  const other = constellations.flatMap((s) => s.elements).find((o) => o.element !== E);
  const q = { ...fresh(), shards: 100000, xp: xpFor(3), owned: [...other.tiers[0]] };
  assert.equal(canBuy(q, t2).ok, false);
  // tier 3 needs level 6 then 2 tier-2
  assert.equal(canBuy(p, t3).reason, "Reach level 6");
  p.xp = xpFor(6);
  assert.equal(canBuy(p, t3).reason, `Own ${requiredPrev(E, 3)} tier-2 ${E} move${requiredPrev(E, 3) > 1 ? "s" : ""}`);
  for (const id of c.tiers[1].slice(0, 2)) assert.equal(buy(p, id), true);
  assert.equal(canBuy(p, t3).ok, true);
  const before = p.shards;
  assert.equal(buy(p, t3), true);
  assert.equal(before - p.shards, 220);
  p.shards = 10;
  const t3b = c.tiers[2].find((id) => !p.owned.includes(id));
  if (t3b) assert.equal(canBuy(p, t3b).reason, "Need 220 ◈");
  assert.deepEqual(elementProgress(p, E), {
    owned: 5, total: c.tiers.reduce((a, t) => a + t.length, 0),
  });
  // a single-move previous tier needs just one
  for (const cc of constellations.flatMap((s) => s.elements))
    for (let t = 2; t <= 5; t++) assert.equal(requiredPrev(cc.element, t), Math.min(2, cc.tiers[t - 2].length));
}

// --- equip / swap / duplicates / closed slots ---
{
  const p = fresh();
  const [a, b] = starterLoadout;
  const [c, d] = starterMoves.filter((id) => !starterLoadout.includes(id));
  assert.equal(equip(p, 2, c), false); // closed slot at level 1
  assert.equal(equip(p, 0, c), true);
  assert.deepEqual(p.loadout, [c, b, null, null]);
  assert.equal(equip(p, 0, b), true); // move b from slot 1 into slot 0: swap
  assert.deepEqual(p.loadout, [b, c, null, null]);
  assert.equal(equip(p, 1, c), true); // no-op
  assert.deepEqual(p.loadout, [b, c, null, null]);
  assert.equal(equip(p, 1, tier1.id), false); // not owned
  assert.equal(equip(p, 1, "nope"), false);
  assert.equal(equip(p, -1, a), false);
  assert.equal(equip(p, 4, a), false);
  assert.equal(equip(p, 1, null), true);
  assert.deepEqual(p.loadout, [b, null, null, null]);
  assert.deepEqual(loadoutMoves(p).map((m) => m && m.id), [b, null, null, null]);
  // level 4 → 3 slots, level 8 → 4 slots
  p.xp = xpFor(4);
  assert.equal(slots(p), 3);
  assert.equal(equip(p, 2, d), true);
  assert.equal(equip(p, 3, a), false);
  p.xp = xpFor(8);
  assert.equal(slots(p), 4);
  assert.equal(equip(p, 3, a), true);
  assert.equal(equip(p, 1, a), true);
  assert.deepEqual(p.loadout, [b, a, d, null]);
  assert.equal(new Set(p.loadout.filter(Boolean)).size, p.loadout.filter(Boolean).length);
  // a closed slot's contents never show up in loadoutMoves
  const q = fresh();
  q.loadout = [a, b, c, d];
  assert.deepEqual(loadoutMoves(q).map((m) => m && m.id), [a, b, null, null]);
}

// --- talents ---
{
  assert.ok(talents.length >= 8);
  for (const t of talents) {
    assert.ok(t.key && t.name && t.ranks >= 1 && typeof t.text(1) === "string" && t.cost(1) > 0);
    for (const k of Object.keys(t.requires)) assert.ok(talentByKey(k), k);
  }
  const p = fresh();
  assert.equal(canTalent(p, "vitality").reason, "Need 150 ◈");
  assert.equal(canTalent(p, "phasestep").reason, "Requires Swiftness 1");
  assert.equal(canTalent(p, "starfall").reason, "Requires Vitality 2");
  assert.equal(canTalent(p, "fourfold").reason, "Requires Focus 2");
  assert.equal(canTalent(p, "bogus").ok, false);
  p.shards = 100000;
  const spent = (fn) => { const s = p.shards; assert.equal(fn(), true); return s - p.shards; };
  assert.equal(spent(() => buyTalent(p, "vitality")), 150);
  assert.equal(spent(() => buyTalent(p, "vitality")), 300);
  assert.equal(canTalent(p, "starfall").ok, true);
  for (let i = 0; i < 3; i++) buyTalent(p, "vitality");
  assert.equal(p.talents.vitality, 5);
  assert.equal(canTalent(p, "vitality").reason, "Maxed");
  assert.equal(buyTalent(p, "vitality"), false);
  buyTalent(p, "focus"), buyTalent(p, "focus");
  assert.equal(canTalent(p, "fourfold").reason, "Requires Potency 2");
  buyTalent(p, "potency"), buyTalent(p, "potency");
  assert.equal(slots(p), 2);
  assert.equal(spent(() => buyTalent(p, "fourfold")), 900);
  assert.equal(slots(p), 4); // still level 1
  assert.equal(level(p.xp).level, 1);
  assert.equal(equip(p, 3, starterMoves[2]), true);
  assert.equal(canTalent(p, "fourfold").reason, "Maxed");
  buyTalent(p, "swiftness");
  assert.equal(spent(() => buyTalent(p, "phasestep")), 250);
  buyTalent(p, "starfall"), buyTalent(p, "starfall"), buyTalent(p, "starfall");
  buyTalent(p, "attunement");
  assert.deepEqual(talentMods(p), {
    hp: 40, cdMul: 0.9, dmgMul: 1.12, speedMul: 1.03, chargeMul: 1.1, blinkCd: -0.3, novaCd: -1.5,
  });
  const full = fresh();
  full.talents = Object.fromEntries(talents.map((t) => [t.key, t.ranks]));
  assert.deepEqual(talentMods(full), {
    hp: 40, cdMul: 0.75, dmgMul: 1.3, speedMul: 1.09, chargeMul: 1.3, blinkCd: -0.9, novaCd: -1.5,
  });
  const total = talents.reduce((a, t) => { for (let r = 1; r <= t.ranks; r++) a += t.cost(r); return a; }, 0);
  assert.ok(total > 5000 && total < 20000, "talent total " + total);
}

// --- rewards grant Moonshards ---
{
  const p = fresh();
  let r = completeTutorial(p);
  assert.equal(r.xp, 100);
  assert.equal(r.shards, 150);
  assert.equal(p.shards, 150);
  assert.equal(completeTutorial(p).shards, 0);
  r = record(p, stages[0], { won: false, kills: 2, combo: 1 });
  assert.equal(r.shards, 15 + 6);
  // first clear of 1-1 with 3 stars: (60 + 25 + 60) × 2 = 290, plus a level-up bonus if any
  const lvA = level(p.xp).level;
  r = record(p, stages[0], { won: true, stars: 3, kills: 2 });
  const gained = level(p.xp).level - lvA;
  assert.equal(r.levelShards, LEVEL_SHARDS * gained);
  assert.equal(r.shards, 290 + LEVEL_SHARDS * gained);
  assert.ok(gained >= 1 && r.levelUp);
  // replay: no doubling
  r = record(p, stages[0], { won: true, stars: 1 });
  assert.equal(r.shards - r.levelShards, 60 + 25 + 20);
  // act 2 stage first clear, 2 stars: (60 + 50 + 40) × 2
  r = record(p, stages[4], { won: true, stars: 2 });
  assert.equal(r.shards - r.levelShards, 300);
  // skirmish: 25 + 40 + 5·3 + 2·2
  r = recordSkirmish(p, { won: true, kills: 3, combo: 2 });
  assert.equal(r.shards - r.levelShards, 84);
  r = recordSkirmish(p, {});
  assert.equal(r.shards - r.levelShards, 25);
  // level-up bonus: from just below level 2
  const q = fresh();
  q.xp = 190;
  r = recordSkirmish(q, { won: true });
  assert.equal(r.newLevel, 2);
  assert.equal(r.shards, 65 + 50);
  assert.equal(q.shards, 115);
  // multi-level jump grants per level
  const z = fresh();
  r = record(z, stages[11], { won: true, stars: 3 });
  const lv = level(z.xp).level;
  assert.equal(r.levelShards, 50 * (lv - 1));
  assert.equal(z.shards, (60 + 75 + 60) * 2 + 50 * (lv - 1));
}

// --- migration of old saves ---
{
  const old = loadProfile(memory({ [KEY]: JSON.stringify({ v: 1, xp: 900, cleared: ["1-1"], wins: 3, played: 5 }) }));
  assert.equal(old.shards, 0);
  assert.deepEqual(old.owned, starterMoves);
  assert.deepEqual(old.loadout, [starterLoadout[0], starterLoadout[1], null, null]);
  assert.deepEqual(old.talents, {});
  assert.equal(old.xp, 900);
  const legacy = loadProfile(memory({ moonfall1: "[4,9]" }));
  assert.deepEqual(legacy.owned, starterMoves);
  assert.equal(legacy.shards, 0);
  // junk is cleaned: unknown ids dropped, unowned/duplicate loadout entries cleared, negative shards clamped
  const junk = loadProfile(memory({ [KEY]: JSON.stringify({
    shards: -5, owned: ["ghost", tier1.id], loadout: [tier1.id, tier1.id, "ghost", moves.at(-1).id, "extra"],
    talents: { vitality: 2.7, focus: -3 },
  }) }));
  assert.equal(junk.shards, 0);
  assert.deepEqual(junk.owned, [...starterMoves, tier1.id]);
  assert.deepEqual(junk.loadout, [tier1.id, null, null, null]);
  assert.deepEqual(junk.talents, { vitality: 2, focus: 0 });
  // a saved Arcanum state survives a round trip
  const p = fresh();
  p.shards = 77, p.owned.push(tier1.id), p.loadout[1] = tier1.id, p.talents.focus = 2;
  const st = memory({ [KEY]: JSON.stringify(p) });
  assert.deepEqual(loadProfile(st), p);
}

// --- treeView ---
{
  const p = fresh();
  p.shards = 60;
  const v = treeView(p);
  assert.equal(v.shards, 60);
  assert.equal(v.level, 1);
  assert.equal(v.slots, 2);
  assert.equal(v.owned, 4);
  assert.equal(v.total, moves.length);
  assert.equal(v.schools.length, 3);
  let n = 0;
  for (const s of v.schools) for (const e of s.elements) {
    assert.equal(e.tiers.length, 5);
    for (const tier of e.tiers) for (const x of tier) {
      n++;
      assert.equal(x.price, TIER_PRICE[x.tier]);
      assert.deepEqual(x.buy, canBuy(p, x.id));
      assert.equal(x.owned, p.owned.includes(x.id));
      assert.equal(x.equippedSlot, p.loadout.indexOf(x.id) >= 0 ? p.loadout.indexOf(x.id) : -1);
    }
  }
  assert.equal(n, moves.length);
  const flat = v.schools.flatMap((s) => s.elements.flatMap((e) => e.tiers.flat()));
  assert.equal(flat.find((x) => x.id === starterLoadout[0]).equippedSlot, 0);
  assert.equal(flat.find((x) => x.id === starterLoadout[1]).equippedSlot, 1);
  assert.equal(flat.find((x) => x.id === tier1.id).buy.ok, true);
}

// --- the whole tree is reachable ---
{
  const p = fresh();
  p.shards = 1e9;
  p.xp = xpFor(15);
  let bought = 0, cost = 0;
  for (let t = 1; t <= 5; t++)
    for (const s of constellations) for (const c of s.elements) for (const id of c.tiers[t - 1]) {
      if (p.owned.includes(id)) continue;
      const why = canBuy(p, id);
      assert.ok(why.ok, `${id}: ${why.reason}`);
      assert.equal(buy(p, id), true);
      bought++, cost += TIER_PRICE[t];
    }
  assert.equal(ownedCount(p), moves.length);
  assert.equal(bought, moves.length - 4);
  assert.equal(1e9 - p.shards, cost);
  for (const e of elements) {
    const pr = elementProgress(p, e);
    assert.equal(pr.owned, pr.total);
  }
  for (const t of talents) while (canTalent(p, t.key).ok) buyTalent(p, t.key);
  for (const t of talents) assert.equal(p.talents[t.key], t.ranks);
  console.log(`skilltree-test: ok — ${moves.length} moves, full tree ${cost} ◈`);
}
