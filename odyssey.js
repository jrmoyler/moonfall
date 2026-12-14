import { Match } from "./sim.js";
import { sheet } from "./mods.js";

// ─── Relics ────────────────────────────────────────────────────────────────
// Forty relics in three tiers. `mods` feed the neutral modifier sheet; `flag`
// switches on one of the four authored Eclipse Hunt behaviours in sim.js.
export const RELICS = [
  [
    "focus",
    "Whetted Focus",
    0,
    "Primary spells deal 15% more damage.",
    { dmg: 0.15 },
  ],
  ["quill", "Quickened Quill", 0, "Cast 12% faster.", { cdr: 0.88 }],
  ["boots", "Moonstep Boots", 0, "Move 10% faster.", { speed: 0.1 }],
  [
    "heartwood",
    "Heartwood Charm",
    0,
    "Gain 25 maximum vitality.",
    { maxHp: 25 },
  ],
  [
    "phial",
    "Verdant Phial",
    0,
    "Green shards restore 50% more.",
    { heal: 0.5 },
  ],
  [
    "lodestone",
    "Lodestone",
    0,
    "Collect shards from 60% farther.",
    { magnet: 0.6 },
  ],
  [
    "sight",
    "Long Sight",
    0,
    "Spell range +20% and bolt speed +15%.",
    { range: 0.2, shotSpeed: 0.15 },
  ],
  ["tithe", "Ember Tithe", 0, "Earn 35% more embers.", { ember: 0.35 }],
  [
    "mantle",
    "Warded Mantle",
    0,
    "Ignore 10% of incoming damage.",
    { armor: 0.1 },
  ],
  [
    "veil",
    "Eclipse Veil",
    0,
    "Take 40% less damage outside the circle.",
    { zoneResist: 0.4 },
  ],
  ["shard", "Crown Shard", 0, "Crown charges 25% faster.", { crownGain: 0.25 }],
  ["lens", "Nova Lens", 0, "Nova recharges 20% sooner.", { novaCd: 0.8 }],
  [
    "feather",
    "Blink Feather",
    0,
    "Blink recharges 25% sooner.",
    { blinkCd: 0.75 },
  ],
  ["kindling", "Kindling", 0, "Burns deal double damage.", { burnDmg: 1 }],
  [
    "sealbreaker",
    "Sealbreaker",
    0,
    "Claim seals 60% faster.",
    { sealSpeed: 0.6 },
  ],
  [
    "coil",
    "Spark Coil",
    0,
    "Storm chains jump one more time.",
    { extraChain: 1 },
  ],
  [
    "briar",
    "Briar Cloak",
    0,
    "Deal 8 damage back to attackers.",
    { thorns: 8 },
  ],
  [
    "wind",
    "Second Wind",
    0,
    "Regenerate 1.2 vitality each second.",
    { regen: 1.2 },
  ],
  [
    "choir",
    "Mirror Choir",
    1,
    "Each primary cast sends two weaker bolts to the sides.",
    {},
    "split",
  ],
  [
    "bloodmoon",
    "Blood Moon",
    1,
    "Recover 12 vitality per combo and 20 per kill.",
    {},
    "siphon",
  ],
  [
    "afterimage",
    "Afterimage",
    1,
    "Blink every two seconds. Echoes hit twice as hard.",
    {},
    "haste",
  ],
  [
    "startaker",
    "Star Eater",
    1,
    "Start charged. Each combo restores 35 Crown energy.",
    {},
    "star",
  ],
  [
    "assassin",
    "Assassin's Rune",
    1,
    "15% chance for primaries to strike for double.",
    { crit: 0.15, critMul: 0.25 },
  ],
  [
    "reaper",
    "Reaper's Mark",
    1,
    "Deal 50% more to rivals below 30% vitality.",
    { execute: 0.3 },
  ],
  [
    "leech",
    "Leech Sigil",
    1,
    "Recover 8% of all damage you deal.",
    { lifesteal: 0.08 },
  ],
  [
    "gaze",
    "Piercing Gaze",
    1,
    "Bolts pass through the first rival they strike.",
    { pierce: 1 },
  ],
  [
    "trophy",
    "Trophy Hunter",
    1,
    "Each kill adds 6% damage for the rest of the match.",
    { frenzy: 0.06 },
  ],
  [
    "laststand",
    "Last Stand",
    1,
    "Deal 45% more while below 35% vitality.",
    { berserk: 0.45 },
  ],
  [
    "killward",
    "Kill Ward",
    1,
    "Each kill grants a 1.2 second shield and 15 vitality.",
    { killShield: 1.2, killHeal: 15 },
  ],
  [
    "engine",
    "Reaction Engine",
    1,
    "Elemental reactions deal 12 more damage.",
    { combo: 12 },
  ],
  [
    "shadowstep",
    "Shadowstep",
    1,
    "15% chance to slip through incoming bolts.",
    { dodge: 0.15 },
  ],
  [
    "corona",
    "Grand Corona",
    1,
    "Crown fields last 60% longer and hit 30% harder.",
    { crownTime: 0.6, crownDmg: 0.3 },
  ],
  [
    "heart",
    "Heart of the Moon",
    2,
    "Gain 60 vitality and regenerate 2 each second.",
    { maxHp: 60, regen: 2 },
  ],
  [
    "tempo",
    "Archmage's Tempo",
    2,
    "Cast 30% faster with 10% more damage.",
    { cdr: 0.7, dmg: 0.1 },
  ],
  [
    "sunforged",
    "Sunforged Crown",
    2,
    "Start each match with a full Crown. Crown charges 50% faster.",
    { startCharge: 100, crownGain: 0.5 },
  ],
  [
    "twin",
    "Twin Eclipse",
    2,
    "Echoes strike 150% harder. Blink recharges 35% sooner.",
    { echoDmg: 1.5, blinkCd: 0.65 },
  ],
  [
    "rankzero",
    "Rank Zero",
    2,
    "Begin every match at spell rank three.",
    { startRank: 2 },
  ],
  [
    "supernova",
    "Supernova",
    2,
    "Nova reaches 60% farther and hits 80% harder.",
    { novaRadius: 0.6, novaDmg: 0.8 },
  ],
  [
    "sovereign",
    "Storm Sovereign",
    2,
    "Storm chains jump three more times. 10% critical chance.",
    { extraChain: 3, crit: 0.1 },
  ],
  [
    "will",
    "Last Magus's Will",
    2,
    "Ignore 25% of damage, 40% of the eclipse, and gain 2s shields on kills.",
    { armor: 0.25, zoneResist: 0.4, killShield: 2 },
  ],
].map(([id, name, tier, text, mods, flag]) => ({
  id,
  name,
  tier,
  text,
  mods,
  flag,
}));
export const TIERS = ["Common", "Rare", "Legendary"];
export const relic = (id) => RELICS.find((r) => r.id === id);

// ─── Mutators ──────────────────────────────────────────────────────────────
export const MUTATORS = [
  [
    "glass",
    "Glass Moon",
    "Every mage enters with 60% vitality.",
    { glass: true },
  ],
  [
    "haste",
    "Hastened Eclipse",
    "The circle closes 60% faster.",
    { shrink: 1.6 },
  ],
  [
    "starfall",
    "Starfall",
    "Meteors fall every four seconds in any arena.",
    { meteors: 4 },
  ],
  [
    "stormfront",
    "Stormfront",
    "Lightning strikes beside a random mage every 1.5 seconds.",
    { storms: 1.5 },
  ],
  ["drought", "Drought", "No green shards spawn.", { noHeal: true }],
  ["iron", "Iron Rivals", "Rivals have 40% more vitality.", { enemyHp: 1.4 }],
  [
    "sharp",
    "Sharpened Rivals",
    "Rivals deal 30% more damage.",
    { enemyDmg: 1.3 },
  ],
  [
    "frenzied",
    "Frenzied Rivals",
    "Rivals cast 30% faster.",
    { enemyCast: 0.7 },
  ],
  ["swift", "Swift Rivals", "Rivals move 25% faster.", { enemySpeed: 1.25 }],
  [
    "crowned",
    "Crowned Rivals",
    "Rivals begin with 70 Crown energy.",
    { aiCharge: 70 },
  ],
  [
    "brittle",
    "Brittle Stone",
    "Pillars have 40% of their strength.",
    { wallHp: 0.4 },
  ],
  [
    "bloodlust",
    "Bloodlust",
    "Every kill restores 30 vitality to the killer.",
    { vampire: 30 },
  ],
  ["quicksilver", "Quicksilver", "Everyone moves 20% faster.", { haste: 1.2 }],
  [
    "searing",
    "Searing Eclipse",
    "The eclipse burns twice as hard.",
    { zoneDmg: 2 },
  ],
  [
    "tempest",
    "Meteor Tempest",
    "Six meteors every three seconds.",
    { meteors: 3, meteorCount: 6 },
  ],
  ["fragile", "Fragile Ward", "You take 20% more damage.", {}, { armor: -0.2 }],
  ["robes", "Heavy Robes", "You move 12% slower.", {}, { speed: -0.12 }],
  [
    "dull",
    "Dull Focus",
    "Your primaries deal 15% less damage.",
    {},
    { dmg: -0.15 },
  ],
  ["hands", "Slow Hands", "You cast 20% slower.", {}, { cdr: 1.2 }],
  [
    "golden",
    "Golden Hour",
    "Embers earned this night rise by 60%.",
    { ember: 0.6 },
  ],
].map(([id, name, text, rules = {}, mods = {}]) => ({
  id,
  name,
  text,
  rules,
  mods,
}));
export const mutator = (id) => MUTATORS.find((m) => m.id === id);

// ─── Wardens ───────────────────────────────────────────────────────────────
// `armor` selects one of the three rigs that sim.js and world.js can dress.
export const WARDENS = [
  {
    name: "Ashkeeper",
    armor: 1,
    school: 1,
    patterns: ["radial", "fan", "meteors"],
  },
  {
    name: "Hoarfrost Oracle",
    armor: 3,
    school: 0,
    patterns: ["field", "spiral", "cross"],
  },
  {
    name: "Cinder Matriarch",
    armor: 1,
    school: 1,
    patterns: ["meteors", "ring", "fan", "stream"],
  },
  {
    name: "Gloam Sovereign",
    armor: 2,
    school: 2,
    patterns: ["blink", "stream", "ring", "cross"],
  },
  {
    name: "Selene Unbound",
    armor: 3,
    school: 2,
    patterns: [
      "spiral",
      "blink",
      "meteors",
      "cross",
      "field",
      "stream",
      "ring",
    ],
  },
  {
    name: "Nightweaver",
    armor: 2,
    school: 2,
    patterns: ["spiral", "stream", "field"],
  },
  {
    name: "Eclipse Regent",
    armor: 3,
    school: 0,
    patterns: ["cross", "ring", "blink", "spiral"],
  },
  {
    name: "The Hollow Moon",
    armor: 2,
    school: 1,
    patterns: ["ring", "meteors", "spiral", "blink"],
  },
];

export function crownWarden(m, def, power, hp) {
  Object.assign(m, {
    name: def.name,
    warden: def.armor,
    type: def.school,
    baseType: def.school,
    patterns: def.patterns,
    patternIndex: -1,
    power,
    cadence: Math.max(2.6, 5.4 - power),
    tell: Math.max(0.6, 1.05 - power * 0.12),
    volleyAt: 4,
    max: hp,
    hp,
    level: Math.min(5, 1 + Math.round(power * 2)),
    charge: 30,
  });
  return m;
}

// ─── Acts ──────────────────────────────────────────────────────────────────
export const ACTS = [
  { name: "The Mooncourt", arenas: [0], warden: 0, forced: [] },
  { name: "The Rime Gardens", arenas: [1], warden: 1, forced: [] },
  { name: "The Caldera", arenas: [2], warden: 2, forced: [] },
  {
    name: "The Shattered Court",
    arenas: [0, 2],
    warden: 3,
    forced: ["starfall"],
  },
  {
    name: "The Eclipse Throne",
    arenas: [0, 1, 2],
    warden: 4,
    forced: ["stormfront"],
  },
];
export const NIGHTS = 40;
const PER_ACT = NIGHTS / ACTS.length;

export const KINDS = {
  skirmish: {
    name: "Skirmish",
    text: "A full royale with one goal. Clear it to move on.",
    ember: 30,
  },
  trial: {
    name: "Trial",
    text: "Two mutators bend the rules. Win a relic.",
    ember: 45,
  },
  elite: {
    name: "Elite",
    text: "Two lesser Wardens hunt the field. Slay both for a relic.",
    ember: 60,
  },
  shrine: { name: "Shrine", text: "No fight. Pray for one gift.", ember: 0 },
  vault: {
    name: "Vault",
    text: "No fight. Spend embers on relics and moons.",
    ember: 0,
  },
  warden: {
    name: "Warden",
    text: "The act's Warden waits in the arena.",
    ember: 110,
  },
};

export const ASCENSIONS = [
  "The base eclipse.",
  "Rivals have 10% more vitality.",
  "Rivals deal 10% more damage.",
  "Begin with one fewer moon.",
  "The circle closes 15% faster.",
  "Wardens have 25% more vitality.",
  "Rivals cast 10% faster.",
  "Every fight carries one extra mutator.",
  "Vault prices rise 25%.",
  "Rivals deal a further 15% more damage.",
  "Eclipse Eternal. Selene gains half again her vitality and calls lightning.",
];

// Deterministic generator so a saved run rebuilds the same map.
export function seeded(seed) {
  let v = (seed >>> 0) % 2147483646 || 1;
  return () => (v = (v * 16807) % 2147483647) / 2147483647;
}
const pick = (rng, list) => list[Math.floor(rng() * list.length)];
function shuffle(rng, list) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// ─── Run ───────────────────────────────────────────────────────────────────
export class Odyssey {
  constructor({
    seed = Date.now(),
    school = 0,
    ascension = 0,
    talents = {},
  } = {}) {
    this.seed = seed >>> 0;
    this.school = school;
    this.ascension = ascension;
    this.talents = talents; // { moons, ember, seer, discount }
    this.night = 1;
    this.moons = Math.max(
      1,
      3 + (talents.moons || 0) - (ascension >= 3 ? 1 : 0),
    );
    this.maxMoons = this.moons;
    this.embers = 0;
    this.earned = 0;
    this.relics = [];
    this.history = [];
    this.lostThisAct = false;
    this.flawless = [];
    this.slain = [];
    this.done = false;
    this.won = false;
  }
  static restore(data) {
    return Object.assign(new Odyssey({ seed: data.seed }), data);
  }
  save() {
    const {
      seed,
      school,
      ascension,
      talents,
      night,
      moons,
      maxMoons,
      embers,
      earned,
      relics,
      history,
      lostThisAct,
      flawless,
      slain,
      done,
      won,
    } = this;
    return {
      seed,
      school,
      ascension,
      talents,
      night,
      moons,
      maxMoons,
      embers,
      earned,
      relics,
      history,
      lostThisAct,
      flawless,
      slain,
      done,
      won,
    };
  }
  get act() {
    return Math.min(ACTS.length - 1, Math.floor((this.night - 1) / PER_ACT));
  }
  get step() {
    return ((this.night - 1) % PER_ACT) + 1;
  }
  rng(salt = 0) {
    return seeded(this.seed + this.night * 7919 + salt * 104729);
  }
  // Two or three paths for the coming night.
  options() {
    const rng = this.rng(1),
      step = this.step,
      act = this.act;
    if (step === PER_ACT) return [this.node("warden", rng)];
    let kinds;
    if (step === PER_ACT - 1)
      kinds = ["vault", pick(rng, ["skirmish", "trial", "shrine"])];
    else {
      const pool = [
        "skirmish",
        "skirmish",
        "skirmish",
        "trial",
        "trial",
        "shrine",
        "vault",
      ];
      if (step >= 3 || act > 0) pool.push("elite", "elite");
      if (this.night === 1) kinds = ["skirmish", "trial"];
      else kinds = shuffle(rng, pool).slice(0, rng() < 0.5 ? 2 : 3);
      if (kinds.every((k) => k === "shrine" || k === "vault"))
        kinds[0] = "skirmish";
    }
    // Two identical paths would be no choice at all.
    const seen = new Set();
    return kinds
      .filter((k) => (seen.has(k) && k !== "skirmish" ? false : seen.add(k)))
      .map((k, i) =>
        this.node(k, seeded(this.seed + this.night * 31 + i * 977)),
      );
  }
  node(kind, rng) {
    const act = this.act,
      a = ACTS[act];
    const node = {
      kind,
      night: this.night,
      act,
      arena: pick(rng, a.arenas),
      mutators: [...a.forced],
    };
    if (kind === "shrine" || kind === "vault") return node;
    const extra =
      (kind === "trial" ? 2 : 0) +
      (this.ascension >= 7 ? 1 : 0) +
      (act === 4 ? 1 : 0);
    const pool = MUTATORS.filter(
      (m) => !node.mutators.includes(m.id) && m.id !== "golden",
    );
    for (const m of shuffle(rng, pool).slice(0, extra))
      node.mutators.push(m.id);
    if (kind === "trial" && rng() < 0.35) node.mutators.push("golden");
    if (kind === "warden")
      node.objective = {
        kind: "warden",
        target: 1,
        label: "Slay " + WARDENS[a.warden].name,
      };
    else if (kind === "elite")
      node.objective = {
        kind: "warden",
        target: 2,
        label: "Slay both Wardens",
      };
    else {
      const scale = act / (ACTS.length - 1);
      const goals = [
        {
          kind: "top",
          target: Math.round(5 - 2 * scale),
          label: "Reach the final " + Math.round(5 - 2 * scale),
        },
        {
          kind: "kills",
          target: Math.round(3 + 3 * scale),
          label: "Defeat " + Math.round(3 + 3 * scale) + " rivals",
        },
        {
          kind: "combos",
          target: Math.round(3 + 3 * scale),
          label: "Trigger " + Math.round(3 + 3 * scale) + " reactions",
        },
        {
          kind: "seals",
          target: 2 + (scale > 0.5 ? 1 : 0),
          label: "Claim " + (2 + (scale > 0.5 ? 1 : 0)) + " seals",
        },
        {
          kind: "survive",
          target: Math.round(40 + 15 * scale),
          label: "Survive " + Math.round(40 + 15 * scale) + " seconds",
        },
        {
          kind: "damage",
          target: Math.round(320 + 280 * scale),
          label: "Deal " + Math.round(320 + 280 * scale) + " damage",
        },
      ];
      node.objective = pick(rng, goals);
    }
    return node;
  }
  mods(talentMods = {}, node) {
    const sources = [talentMods];
    for (const id of this.relics) sources.push(relic(id)?.mods);
    for (const id of node?.mutators || []) sources.push(mutator(id)?.mods);
    return sheet(...sources);
  }
  rules(node) {
    const A = this.ascension,
      act = node.act,
      night = node.night;
    const r = {
      enemyHp: 1 + 0.11 * act + 0.012 * (night - 1) + (A >= 1 ? 0.1 : 0),
      enemyDmg: 1 + 0.07 * act + (A >= 2 ? 0.1 : 0) + (A >= 9 ? 0.15 : 0),
      shrink: A >= 4 ? 1.15 : 1,
      enemyCast: A >= 6 ? 0.9 : 1,
    };
    for (const id of node.mutators) {
      for (const [k, v] of Object.entries(mutator(id)?.rules || {})) {
        if (typeof v === "boolean") r[k] = v;
        else if (["meteors", "storms"].includes(k))
          r[k] = r[k] ? Math.min(r[k], v) : v;
        else if (["vampire", "aiCharge", "ember"].includes(k))
          r[k] = (r[k] || 0) + v;
        else if (k === "meteorCount") r[k] = Math.max(r[k] || 4, v);
        else r[k] = (r[k] ?? 1) * v;
      }
    }
    if (A >= 10 && node.kind === "warden" && act === ACTS.length - 1)
      r.storms = Math.min(r.storms || 9, 1.2);
    return r;
  }
  // Build the live match for a combat node.
  enter(node, talentMods = {}, random = Math.random) {
    const match = new Match(this.school, random, node.arena);
    const rules = this.rules(node);
    const mods = this.mods(talentMods, node);
    match.setup({ rules, mods, objective: node.objective });
    const me = match.me;
    for (const id of this.relics) {
      const flag = relic(id)?.flag;
      if (flag) me[flag] = true;
    }
    if (me.star) me.charge = 100;
    const act = node.act,
      A = this.ascension,
      bossHp = A >= 5 ? 1.25 : 1;
    if (node.kind === "warden") {
      const def = WARDENS[ACTS[act].warden];
      let hp = (170 + 70 * act) * bossHp * (A >= 10 && act === 4 ? 1.5 : 1);
      crownWarden(match.mages[8], def, 0.9 + act * 0.25, Math.round(hp));
    } else if (node.kind === "elite") {
      const rng = seeded(this.seed + node.night * 13);
      const pair = shuffle(
        rng,
        WARDENS.filter((_, i) => i !== ACTS[act].warden),
      ).slice(0, 2);
      [4, 12].forEach((slot, i) =>
        crownWarden(
          match.mages[slot],
          pair[i],
          0.7 + act * 0.18,
          Math.round((110 + 40 * act) * bossHp),
        ),
      );
    }
    match.round = null;
    match.night = node.night;
    match.banner =
      "NIGHT " +
      node.night +
      " / " +
      NIGHTS +
      "  ·  " +
      KINDS[node.kind].name.toUpperCase();
    match.event(KINDS[node.kind].name + " · " + node.objective.label);
    return match;
  }
  // Resolve a combat node from the finished match. Returns a reward summary.
  resolve(node, match) {
    const me = match.me;
    const cleared = !!match.cleared;
    const rule = this.rules(node),
      mods = this.mods({}, node);
    const multiplier =
      (rule.ember || 0) + mods.ember + (this.talents.ember || 0);
    const base = cleared ? KINDS[node.kind].ember : 8;
    const embers = Math.round(
      (base + me.kills * 5 + me.combo * 3 + (me.seals || 0) * 4) * multiplier,
    );
    this.embers += embers;
    this.earned += embers;
    const wardens = match.mages
      .filter((a) => a.warden && !a.hp)
      .map((a) => a.name);
    for (const w of wardens) if (!this.slain.includes(w)) this.slain.push(w);
    const result = { cleared, embers, wardens, draft: null, lostMoon: false };
    this.history.push({
      night: node.night,
      kind: node.kind,
      cleared,
      place: match.place,
      kills: me.kills,
    });
    if (!cleared) {
      this.moons--;
      this.lostThisAct = true;
      result.lostMoon = true;
      if (this.moons <= 0) {
        this.done = true;
        return result;
      }
      // A failed night must be retried.
      return result;
    }
    if (
      node.kind === "elite" ||
      node.kind === "trial" ||
      node.kind === "warden"
    )
      result.draft = this.draft(
        node.kind === "warden" ? 1 : 0,
        node.kind === "trial" ? 2 : 3,
      );
    this.advance();
    return result;
  }
  advance() {
    if (this.step === PER_ACT) {
      if (!this.lostThisAct) this.flawless.push(this.act);
      this.lostThisAct = false;
      // A new act restores one moon.
      this.moons = Math.min(this.maxMoons, this.moons + 1);
    }
    if (this.night >= NIGHTS) {
      this.done = this.won = true;
      return;
    }
    this.night++;
  }
  // Relic choices. `floor` raises the lowest tier offered.
  draft(floor = 0, count = 3, salt = 2) {
    const rng = this.rng(salt + this.relics.length);
    const owned = new Set(this.relics);
    const out = [];
    count += this.talents.seer || 0;
    for (let i = 0; i < count; i++) {
      const roll = rng() + this.act * 0.04;
      let tier = roll > 0.9 ? 2 : roll > 0.58 ? 1 : 0;
      tier = Math.max(floor, tier);
      const pool = RELICS.filter(
        (r) => r.tier === tier && !owned.has(r.id) && !out.includes(r),
      );
      const choice = pool.length
        ? pick(rng, pool)
        : RELICS.find((r) => !owned.has(r.id) && !out.includes(r));
      if (choice) out.push(choice);
    }
    return out;
  }
  take(id) {
    if (id && !this.relics.includes(id)) this.relics.push(id);
  }
  // Non-combat nodes.
  shrine() {
    const gifts = [
      { id: "mend", name: "Mend", text: "Restore a moon." },
      { id: "offering", name: "Offering", text: "Receive a random relic." },
      {
        id: "ritual",
        name: "Ritual",
        text: "Gain " + (50 + this.act * 15) + " embers.",
      },
    ];
    if (this.moons > 1)
      gifts.push({
        id: "gamble",
        name: "Blood pact",
        text: "Give a moon. Choose a legendary relic.",
      });
    return gifts;
  }
  pray(id) {
    let draft = null;
    if (id === "mend") {
      this.maxMoons = Math.max(this.maxMoons, this.moons + 1);
      this.moons++;
    }
    if (id === "offering") this.take(this.draft(0, 1, 9)[0]?.id);
    if (id === "ritual") {
      const n = 50 + this.act * 15;
      this.embers += n;
      this.earned += n;
    }
    if (id === "gamble") {
      this.moons--;
      draft = this.draft(2, 3, 11);
    }
    this.history.push({
      night: this.night,
      kind: "shrine",
      cleared: true,
      gift: id,
    });
    this.advance();
    return draft;
  }
  price(r) {
    const base = [60, 110, 190][r.tier];
    return Math.round(
      base *
        (this.ascension >= 8 ? 1.25 : 1) *
        (1 - 0.08 * (this.talents.discount || 0)),
    );
  }
  stock(rerolls = 0) {
    return this.draft(0, 4, 20 + rerolls * 3).map((r) => ({
      ...r,
      price: this.price(r),
    }));
  }
  get moonPrice() {
    return Math.round(
      80 *
        (this.ascension >= 8 ? 1.25 : 1) *
        (1 - 0.08 * (this.talents.discount || 0)),
    );
  }
  buy(item) {
    if (item === "moon") {
      if (this.embers < this.moonPrice) return false;
      this.embers -= this.moonPrice;
      this.moons++;
      this.maxMoons = Math.max(this.maxMoons, this.moons);
      return true;
    }
    if (item === "reroll") {
      if (this.embers < 20) return false;
      this.embers -= 20;
      return true;
    }
    if (this.embers < item.price || this.relics.includes(item.id)) return false;
    this.embers -= item.price;
    this.take(item.id);
    return true;
  }
  leaveVault() {
    this.history.push({ night: this.night, kind: "vault", cleared: true });
    this.advance();
  }
  get score() {
    const cleared = this.history.filter((h) => h.cleared).length;
    return (
      cleared * 100 +
      this.earned +
      this.slain.length * 400 +
      (this.won ? 2000 * (1 + this.ascension * 0.25) : 0)
    );
  }
}
