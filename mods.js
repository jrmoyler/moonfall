// Neutral modifier sheet. Every key here leaves the authored game unchanged at
// its base value, so quick play, daily trials and private rooms stay identical
// unless a relic, talent, mutator or ascension adds to it.
export const BASE = Object.freeze({
  dmg: 1, // primary damage multiplier
  cdr: 1, // primary cooldown multiplier (lower is faster)
  speed: 1, // movement multiplier
  shotSpeed: 1,
  range: 1,
  maxHp: 0, // flat vitality
  heal: 1, // green shard multiplier
  regen: 0, // vitality per second
  lifesteal: 0, // fraction of damage dealt returned as vitality
  crit: 0, // chance for a critical primary
  critMul: 1.75,
  combo: 0, // flat bonus damage on elemental reactions
  crownGain: 1,
  crownTime: 1,
  crownDmg: 1,
  novaCd: 1,
  novaDmg: 1,
  novaRadius: 1,
  blinkCd: 1,
  armor: 0, // fraction of incoming damage ignored (capped at 0.6)
  thorns: 0, // flat damage returned to an attacker
  execute: 0, // bonus damage against rivals below this health fraction
  burnDmg: 1,
  extraChain: 0,
  pierce: 0,
  killShield: 0, // guard seconds gained on a kill
  killHeal: 0,
  frenzy: 0, // damage fraction per kill this match
  berserk: 0, // damage fraction while below 35% vitality
  zoneResist: 0, // fraction of eclipse damage ignored
  echoDmg: 1,
  startCharge: 0,
  startRank: 0,
  magnet: 1, // pickup reach multiplier
  sealSpeed: 1,
  dodge: 0, // chance to ignore a projectile hit
  ember: 1, // run currency multiplier (Forty Nights only)
});

// Keys that combine multiplicatively when several sources stack.
const PRODUCT = new Set(["cdr", "novaCd", "blinkCd"]);

export function sheet(...sources) {
  const out = { ...BASE };
  for (const source of sources)
    for (const [k, v] of Object.entries(source || {})) {
      if (!(k in BASE)) continue;
      if (PRODUCT.has(k)) out[k] *= v;
      else out[k] += v;
    }
  out.armor = Math.min(0.6, out.armor);
  out.dodge = Math.min(0.5, out.dodge);
  out.cdr = Math.max(0.35, out.cdr);
  out.zoneResist = Math.min(0.85, out.zoneResist);
  return out;
}

// Apply a finished sheet to a mage at match start.
export function equip(m, mods) {
  m.mods = mods;
  m.max += mods.maxHp;
  m.hp = m.max;
  m.charge = Math.min(100, m.charge + mods.startCharge);
  m.level = Math.min(5, m.level + mods.startRank);
  m.frenzyStacks = 0;
  return m;
}

export const stat = (m, key) => (m?.mods ? m.mods[key] : BASE[key]);
