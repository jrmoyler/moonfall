// The Arcanum: buying active moves with Moonshards (◈), equipping them into slots, and passive talents.
// Pure functions over a profile object (see profile.js); the UI (arcanum.js) and the sim read from here.
import { moves, moveById, elements, elementSchool } from "./moves.js";
import { level } from "./profile.js";

export const TIER_PRICE = [0, 60, 120, 220, 380, 600];
export const TIER_LEVEL = [0, 1, 3, 6, 10, 15];
export const SLOT_LEVEL = [1, 1, 4, 8];
export const SCHOOLS = ["Frost", "Ember", "Storm"];
export const SHARD = "◈";

const byName = (a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0);

// constellations[school] = { school, name, elements: [{ element, school, tiers: [[ids of tier 1], …, [tier 5]] }] }
export const constellations = SCHOOLS.map((name, school) => ({
  school, name,
  elements: elements
    .filter((e) => elementSchool[e] === school)
    .map((element) => ({
      element, school,
      tiers: [1, 2, 3, 4, 5].map((t) =>
        moves.filter((m) => m.element === element && m.tier === t).sort(byName).map((m) => m.id)),
    })),
}));
const constellationIndex = new Map();
for (const s of constellations) for (const c of s.elements) constellationIndex.set(c.element, c);
export const constellationOf = (element) => constellationIndex.get(element) || null;

const lv = (p) => level(p?.xp || 0).level;
const ownedSet = (p) => new Set(Array.isArray(p.owned) ? p.owned : []);
// Owned count of `tier` moves in `element`.
const ownedIn = (own, element, tier) => {
  const ids = constellationIndex.get(element)?.tiers[tier - 1] || [];
  let n = 0;
  for (const id of ids) if (own.has(id)) n++;
  return n;
};
// How many tier T−1 moves of the same element unlock tier T (2, or 1 when that tier holds a single move).
export const requiredPrev = (element, tier) =>
  tier <= 1 ? 0 : Math.min(2, constellationIndex.get(element)?.tiers[tier - 2].length || 0);

export const price = (id) => TIER_PRICE[moveById(id)?.tier] ?? Infinity;

function check(p, m, own) {
  if (!m) return { ok: false, reason: "Unknown move" };
  if (own.has(m.id)) return { ok: false, reason: "Owned" };
  if (lv(p) < TIER_LEVEL[m.tier]) return { ok: false, reason: `Reach level ${TIER_LEVEL[m.tier]}` };
  const need = requiredPrev(m.element, m.tier);
  if (ownedIn(own, m.element, m.tier - 1) < need)
    return { ok: false, reason: `Own ${need} tier-${m.tier - 1} ${m.element} move${need > 1 ? "s" : ""}` };
  const cost = TIER_PRICE[m.tier];
  if ((p.shards || 0) < cost) return { ok: false, reason: `Need ${cost} ${SHARD}` };
  return { ok: true, reason: "" };
}

export const canBuy = (p, id) => check(p, moveById(id), ownedSet(p));

export function buy(p, id) {
  if (!canBuy(p, id).ok) return false;
  p.shards -= TIER_PRICE[moveById(id).tier];
  if (!Array.isArray(p.owned)) p.owned = [];
  p.owned.push(id);
  return true;
}

export const ownedCount = (p) => ownedSet(p).size;
export function elementProgress(p, element) {
  const c = constellationIndex.get(element);
  const own = ownedSet(p);
  let owned = 0, total = 0;
  if (c) for (const ids of c.tiers) for (const id of ids) total++, owned += own.has(id) ? 1 : 0;
  return { owned, total };
}

// ---------- talents ----------
export const talents = [
  { key: "vitality", name: "Vitality", ranks: 5, requires: {}, cost: (r) => 150 * r,
    text: (r) => `+${8 * r} max health` },
  { key: "focus", name: "Focus", ranks: 5, requires: {}, cost: (r) => 200 * r,
    text: (r) => `−${5 * r}% move cooldowns` },
  { key: "potency", name: "Potency", ranks: 5, requires: {}, cost: (r) => 200 * r,
    text: (r) => `+${6 * r}% move damage` },
  { key: "swiftness", name: "Swiftness", ranks: 3, requires: {}, cost: (r) => 180 * r,
    text: (r) => `+${3 * r}% move speed` },
  { key: "attunement", name: "Attunement", ranks: 3, requires: {}, cost: (r) => 160 * r,
    text: (r) => `+${10 * r}% Crown charge` },
  { key: "phasestep", name: "Phase step", ranks: 3, requires: { swiftness: 1 }, cost: (r) => 250 * r,
    text: (r) => `−${(0.3 * r).toFixed(1)} s Blink cooldown` },
  { key: "starfall", name: "Starfall", ranks: 3, requires: { vitality: 2 }, cost: (r) => 250 * r,
    text: (r) => `−${(0.5 * r).toFixed(1)} s Nova cooldown` },
  { key: "fourfold", name: "Fourfold mind", ranks: 1, requires: { focus: 2, potency: 2 }, cost: () => 900,
    text: () => "Opens move slots 3 and 4 now" },
];
export const talentByKey = (key) => talents.find((t) => t.key === key) || null;
export const talentRank = (p, key) => Math.max(0, (p?.talents?.[key] | 0));

export function canTalent(p, key) {
  const t = talentByKey(key);
  if (!t) return { ok: false, reason: "Unknown talent" };
  const r = talentRank(p, key);
  if (r >= t.ranks) return { ok: false, reason: "Maxed" };
  for (const [k, need] of Object.entries(t.requires))
    if (talentRank(p, k) < need) return { ok: false, reason: `Requires ${talentByKey(k).name} ${need}` };
  const cost = t.cost(r + 1);
  if ((p.shards || 0) < cost) return { ok: false, reason: `Need ${cost} ${SHARD}` };
  return { ok: true, reason: "", cost };
}

export function buyTalent(p, key) {
  const c = canTalent(p, key);
  if (!c.ok) return false;
  p.shards -= c.cost;
  if (!p.talents || typeof p.talents !== "object") p.talents = {};
  p.talents[key] = talentRank(p, key) + 1;
  return true;
}

// Multipliers are ×; blinkCd / novaCd are second deltas (≤ 0) to add to the base cooldown.
export function talentMods(p) {
  const r = (k) => Math.min(talentRank(p, k), talentByKey(k).ranks);
  const round = (x) => Math.round(x * 1000) / 1000 + 0; // + 0 turns −0 into 0
  return {
    hp: 8 * r("vitality"),
    cdMul: round(1 - 0.05 * r("focus")),
    dmgMul: round(1 + 0.06 * r("potency")),
    speedMul: round(1 + 0.03 * r("swiftness")),
    chargeMul: round(1 + 0.1 * r("attunement")),
    blinkCd: round(-0.3 * r("phasestep")),
    novaCd: round(-0.5 * r("starfall")),
  };
}

// ---------- slots & loadout ----------
export function slots(p) {
  if (talentRank(p, "fourfold") >= 1) return 4;
  const L = lv(p);
  return SLOT_LEVEL.filter((need) => L >= need).length;
}

const loadoutOf = (p) => {
  if (!Array.isArray(p.loadout)) p.loadout = [null, null, null, null];
  while (p.loadout.length < 4) p.loadout.push(null);
  return p.loadout;
};

// Put `id` (or null to clear) in `slot`. If `id` already sits in another slot the two slots swap.
export function equip(p, slot, id) {
  if (!Number.isInteger(slot) || slot < 0 || slot >= slots(p)) return false;
  const lo = loadoutOf(p);
  if (id == null) {
    lo[slot] = null;
    return true;
  }
  if (!moveById(id) || !ownedSet(p).has(id)) return false;
  const j = lo.indexOf(id);
  if (j === slot) return true;
  if (j >= 0) lo[j] = j < slots(p) ? lo[slot] : null;
  lo[slot] = id;
  return true;
}

export function loadoutMoves(p) {
  const open = slots(p), lo = Array.isArray(p.loadout) ? p.loadout : [];
  return [0, 1, 2, 3].map((i) => (i < open && lo[i] ? moveById(lo[i]) || null : null));
}

// ---------- view model for the Arcanum UI ----------
export function treeView(p) {
  const own = ownedSet(p), lo = Array.isArray(p.loadout) ? p.loadout : [];
  const open = slots(p);
  const slotOf = (id) => {
    const i = lo.indexOf(id);
    return i >= 0 && i < open ? i : -1;
  };
  return {
    shards: p.shards || 0, level: lv(p), slots: open, owned: own.size, total: moves.length,
    schools: constellations.map((s) => ({
      school: s.school, name: s.name,
      elements: s.elements.map((c) => {
        let owned = 0, total = 0;
        const tiers = c.tiers.map((ids) => ids.map((id) => {
          const m = moveById(id), has = own.has(id);
          total++, owned += has ? 1 : 0;
          return {
            id, name: m.name, tier: m.tier, element: m.element, family: m.family, shape: m.shape, tint: m.tint,
            owned: has, equippedSlot: slotOf(id), buy: check(p, m, own), price: TIER_PRICE[m.tier],
          };
        }));
        return { element: c.element, school: c.school, owned, total, tiers };
      }),
    })),
  };
}
