import { settleTrials } from "./trials.js";
import { restoreSchools } from "./schools.js";
// Persistent progress: moonstones, Observatory talents, lifetime statistics and
// the forty feats. Storage is optional; the game runs when it is blocked.
const KEY = "moonfall.ledger";

export const TALENTS = [
  {
    id: "vigor",
    name: "Vigor",
    text: "+8 maximum vitality",
    ranks: 5,
    cost: 12,
    mods: (r) => ({ maxHp: 8 * r }),
  },
  {
    id: "focus",
    name: "Focus",
    text: "+4% primary damage",
    ranks: 5,
    cost: 14,
    mods: (r) => ({ dmg: 0.04 * r }),
  },
  {
    id: "celerity",
    name: "Celerity",
    text: "Cast 3% faster",
    ranks: 5,
    cost: 14,
    mods: (r) => ({ cdr: 0.97 ** r }),
  },
  {
    id: "fleet",
    name: "Fleetfoot",
    text: "+3% movement",
    ranks: 3,
    cost: 10,
    mods: (r) => ({ speed: 0.03 * r }),
  },
  {
    id: "corona",
    name: "Starlit Crown",
    text: "Begin with 15 Crown energy",
    ranks: 3,
    cost: 12,
    mods: (r) => ({ startCharge: 15 * r }),
  },
  {
    id: "mending",
    name: "Mending",
    text: "Green shards restore 15% more",
    ranks: 3,
    cost: 9,
    mods: (r) => ({ heal: 0.15 * r }),
  },
  {
    id: "warding",
    name: "Warding",
    text: "Ignore 3% of damage",
    ranks: 5,
    cost: 15,
    mods: (r) => ({ armor: 0.03 * r }),
  },
  {
    id: "walker",
    name: "Eclipse Walker",
    text: "Take 10% less eclipse damage",
    ranks: 3,
    cost: 9,
    mods: (r) => ({ zoneResist: 0.1 * r }),
  },
  {
    id: "moonsilver",
    name: "Moonsilver",
    text: "Forty Nights: +10% embers",
    ranks: 5,
    cost: 10,
    run: "ember",
    per: 0.1,
  },
  {
    id: "moons",
    name: "Extra Moon",
    text: "Forty Nights: begin with one more moon",
    ranks: 2,
    cost: 40,
    run: "moons",
    per: 1,
  },
  {
    id: "seer",
    name: "Seer",
    text: "Forty Nights: one more relic in every draft",
    ranks: 1,
    cost: 60,
    run: "seer",
    per: 1,
  },
  {
    id: "patron",
    name: "Patron",
    text: "Forty Nights: Vault prices fall 8%",
    ranks: 3,
    cost: 16,
    run: "discount",
    per: 1,
  },
];
export const talentCost = (t, rank) => t.cost * (rank + 1);

import { restoreBook, award } from "./mastery.js";
const fresh = () => ({
  book: restoreBook(),
  stones: 0,
  talents: {},
  feats: {},
  run: null,
  life: {
    matches: 0,
    wins: 0,
    kills: 0,
    combos: 0,
    damage: 0,
    nights: 0,
    trials: 0,
    elites: 0,
    wardens: [],
    acts: [],
    odysseys: 0,
    ascension: -1,
    unlocked: 0,
    stonesEarned: 0,
    schoolWins: [0, 0, 0],
    dailies: 0,
    hunts: 0,
    ranks: 0,
  },
});

export class Ledger {
  constructor(storage) {
    if (arguments.length === 0)
      try {
        storage = globalThis.localStorage;
      } catch {}
    this.storage = storage;
    this.temporary = !storage;
    this.data = fresh();
    let previousBook;
    try {
      const saved = JSON.parse(storage?.getItem(KEY) || "null");
      if (saved) {
        const base = fresh();
        previousBook = saved.book;
        this.data = {
          ...base,
          ...saved,
          book: restoreBook(saved.book),
          life: { ...base.life, ...saved.life },
        };
      }
    } catch {}
    restoreSchools(this.data.book, previousBook, this.life.matches);
  }
  save() {
    try {
      this.storage?.setItem(KEY, JSON.stringify(this.data));
      this.temporary = !this.storage;
    } catch {
      this.temporary = true;
    }
  }
  get stones() {
    return this.data.stones;
  }
  get life() {
    return this.data.life;
  }
  rank(id) {
    return this.data.talents[id] || 0;
  }
  // Talents that change combat. Daily trials and private rooms never call this.
  combatMods() {
    const out = {};
    for (const t of TALENTS) {
      const r = this.rank(t.id);
      if (!r || !t.mods) continue;
      for (const [k, v] of Object.entries(t.mods(r)))
        out[k] = k === "cdr" ? (out[k] ?? 1) * v : (out[k] || 0) + v;
    }
    return out;
  }
  runTalents() {
    const out = {};
    for (const t of TALENTS)
      if (t.run) out[t.run] = (this.rank(t.id) || 0) * t.per;
    return out;
  }
  buy(id) {
    const t = TALENTS.find((x) => x.id === id);
    const r = this.rank(id);
    if (!t || r >= t.ranks) return false;
    const cost = talentCost(t, r);
    if (this.data.stones < cost) return false;
    this.data.stones -= cost;
    this.data.talents[id] = r + 1;
    this.data.life.ranks++;
    this.save();
    return true;
  }
  grant(n) {
    n = Math.max(0, Math.round(n));
    this.data.stones += n;
    this.data.life.stonesEarned += n;
    return n;
  }
  // Record any finished solo match. `kind`: quick, daily, hunt, night.
  record(match, kind, school) {
    const L = this.data.life,
      me = match.me,
      win = match.place === 1;
    L.matches++;
    this.data.book.finishes = L.matches;
    if (win) {
      L.wins++;
      L.schoolWins[school] = (L.schoolWins[school] || 0) + 1;
    }
    L.kills += me.kills;
    L.combos += me.combo;
    L.damage += Math.floor(me.damage);
    if (kind === "daily") L.dailies++;
    for (const a of match.mages)
      if (
        a.warden &&
        !a.hp &&
        !L.wardens.includes(a.name) &&
        (me.hp > 0 || match.cleared)
      )
        L.wardens.push(a.name);
    const bonus = kind === "quick" ? settleTrials(this.data, match) : 0;
    const stones = this.grant(
      bonus + me.kills * 2 +
        me.combo +
        Math.max(0, 9 - match.place) +
        (win ? 20 : 0) +
        (match.cleared ? 6 : 0),
    );
    const mastery = award(this.data.book, me);
    const feats = this.check({ kind, match, win, school });
    this.save();
    return { stones, feats, mastery, bonus };
  }
  recordNight(run, node, result) {
    const L = this.data.life;
    if (result?.cleared || node.kind === "shrine" || node.kind === "vault")
      L.nights++;
    if (result?.cleared && node.kind === "trial") L.trials++;
    if (result?.cleared && node.kind === "elite") L.elites++;
    if (result?.cleared && node.kind === "warden" && !L.acts.includes(node.act))
      L.acts.push(node.act);
    const stones = result?.cleared
      ? this.grant(node.kind === "warden" ? 30 : 5)
      : 0;
    if (run.won) {
      L.odysseys++;
      L.ascension = Math.max(L.ascension, run.ascension);
      L.unlocked = Math.max(L.unlocked, Math.min(10, run.ascension + 1));
      this.grant(150 + run.ascension * 40);
    }
    const feats = this.check({ kind: "run", run, node, result });
    this.save();
    return { stones, feats };
  }
  check(ctx) {
    const got = [];
    for (const f of FEATS) {
      if (this.data.feats[f.id]) continue;
      let ok = false;
      try {
        ok = f.test(ctx, this.data.life, this);
      } catch {}
      if (ok) {
        this.data.feats[f.id] = Date.now();
        this.grant(f.reward);
        got.push(f);
      }
    }
    return got;
  }
  saveRun(run) {
    this.data.run = run ? run.save() : null;
    this.save();
  }
}

const M = (ctx) => (ctx.kind !== "run" ? ctx.match : null);
const R = (ctx) => (ctx.kind === "run" ? ctx.run : null);
const done = (ctx, kind) =>
  ctx.kind === "run" && ctx.result?.cleared && ctx.node?.kind === kind;
export const FEATS = [
  ["first", "First Light", "Finish any match.", 10, (c) => !!M(c)],
  ["win", "Last Magus", "Win a royale.", 10, (c) => M(c) && c.win],
  ["wins10", "Tenfold Crown", "Win 10 matches.", 25, (c, L) => L.wins >= 10],
  [
    "kills100",
    "Centurion",
    "Defeat 100 rivals in total.",
    25,
    (c, L) => L.kills >= 100,
  ],
  [
    "combo3",
    "Reaction Initiate",
    "Trigger 3 reactions in one match.",
    10,
    (c) => M(c)?.me.combo >= 3,
  ],
  [
    "combo10",
    "Reaction Savant",
    "Trigger 10 reactions in one match.",
    25,
    (c) => M(c)?.me.combo >= 10,
  ],
  [
    "rampage",
    "Rampage",
    "Defeat 8 rivals in one match.",
    25,
    (c) => M(c)?.me.kills >= 8,
  ],
  [
    "pristine",
    "Untouched",
    "Win with at least 80% vitality.",
    50,
    (c) => M(c) && c.win && c.match.me.hp >= c.match.me.max * 0.8,
  ],
  [
    "swift",
    "Swift Eclipse",
    "Win in under 35 seconds.",
    25,
    (c) => M(c) && c.win && c.match.time < 35,
  ],
  [
    "daily",
    "Daily Devotee",
    "Complete a daily trial.",
    10,
    (c) => c.kind === "daily",
  ],
  [
    "hunt",
    "Huntsman",
    "Conquer an Eclipse Hunt.",
    25,
    (c) => c.kind === "hunt" && c.win && c.match.round === 3,
  ],
  [
    "seals",
    "Seal Keeper",
    "Claim 3 seals in one match.",
    10,
    (c) => M(c)?.me.seals >= 3,
  ],
  [
    "triad",
    "Triad",
    "Trigger all three reactions in one match.",
    25,
    (c) =>
      M(c)
        ?.me.reactions?.slice(1)
        .every((n) => n > 0),
  ],
  ["frost", "Frost Adept", "Win as Frost.", 10, (c, L) => L.schoolWins[0] > 0],
  ["ember", "Ember Adept", "Win as Ember.", 10, (c, L) => L.schoolWins[1] > 0],
  ["storm", "Storm Adept", "Win as Storm.", 10, (c, L) => L.schoolWins[2] > 0],
  [
    "crowns",
    "Crown Bearer",
    "Cast 3 Crowns in one match.",
    25,
    (c) => M(c)?.me.crowns >= 3,
  ],
  [
    "return",
    "Return to Sender",
    "Return a bolt with Nova.",
    10,
    (c) => M(c)?.me.returns > 0,
  ],
  [
    "warden",
    "Wardenbane",
    "Slay a Warden.",
    25,
    (c, L) => L.wardens.length > 0,
  ],
  [
    "wardens8",
    "Bane of Eight",
    "Slay all eight Wardens.",
    100,
    (c, L) => L.wardens.length >= 8,
  ],
  [
    "night1",
    "First Night",
    "Clear a night of Forty Nights.",
    10,
    (c, L) => L.nights > 0,
  ],
  [
    "act1",
    "Mooncourt Sealed",
    "Defeat the Ashkeeper in Forty Nights.",
    25,
    (c, L) => L.acts.includes(0),
  ],
  [
    "act2",
    "Gardens Thawed",
    "Defeat the Hoarfrost Oracle in Forty Nights.",
    25,
    (c, L) => L.acts.includes(1),
  ],
  [
    "act3",
    "Caldera Quenched",
    "Defeat the Cinder Matriarch in Forty Nights.",
    50,
    (c, L) => L.acts.includes(2),
  ],
  [
    "act4",
    "Court Restored",
    "Defeat the Gloam Sovereign in Forty Nights.",
    50,
    (c, L) => L.acts.includes(3),
  ],
  [
    "act5",
    "Throne Broken",
    "Defeat Selene Unbound.",
    100,
    (c, L) => L.acts.includes(4),
  ],
  [
    "forty",
    "Forty Nights",
    "Complete Forty Nights.",
    100,
    (c, L) => L.odysseys > 0,
  ],
  [
    "asc1",
    "Ascendant",
    "Complete Forty Nights on Ascension 1.",
    50,
    (c, L) => L.ascension >= 1,
  ],
  [
    "asc10",
    "Eclipse Eternal",
    "Complete Forty Nights on Ascension 10.",
    200,
    (c, L) => L.ascension >= 10,
  ],
  [
    "collector",
    "Collector",
    "Hold 10 relics in one run.",
    25,
    (c) => R(c)?.relics.length >= 10,
  ],
  [
    "legend",
    "Legendarium",
    "Hold 3 legendary relics in one run.",
    50,
    (c) => R(c)?.relics.filter((id) => LEGENDS.has(id)).length >= 3,
  ],
  [
    "hoard",
    "Ember Hoard",
    "Hold 400 embers at once.",
    25,
    (c) => R(c)?.embers >= 400,
  ],
  [
    "flawless",
    "Flawless Act",
    "Clear an act without losing a moon.",
    50,
    (c) => R(c)?.flawless.length > 0,
  ],
  [
    "trials5",
    "Trialist",
    "Clear 5 Trial nights.",
    25,
    (c, L) => L.trials >= 5 || (done(c, "trial") && L.trials >= 5),
  ],
  [
    "elites10",
    "Elite Slayer",
    "Clear 10 Elite nights.",
    50,
    (c, L) => L.elites >= 10,
  ],
  [
    "stargazer",
    "Stargazer",
    "Buy 10 talent ranks.",
    25,
    (c, L) => L.ranks >= 10,
  ],
  [
    "constellation",
    "Full Constellation",
    "Buy every talent rank.",
    200,
    (c, L, ledger) => TALENTS.every((t) => ledger.rank(t.id) >= t.ranks),
  ],
  ["marathon", "Marathon", "Play 100 matches.", 50, (c, L) => L.matches >= 100],
  [
    "annihilator",
    "Annihilator",
    "Deal 25,000 damage in total.",
    50,
    (c, L) => L.damage >= 25000,
  ],
  [
    "moonrich",
    "Moonrich",
    "Earn 1,000 moonstones in total.",
    50,
    (c, L) => L.stonesEarned >= 1000,
  ],
].map(([id, name, text, reward, test]) => ({ id, name, text, reward, test }));
const LEGENDS = new Set([
  "heart",
  "tempo",
  "sunforged",
  "twin",
  "rankzero",
  "supernova",
  "sovereign",
  "will",
]);
