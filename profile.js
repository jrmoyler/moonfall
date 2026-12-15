// Persistent player profile: XP, campaign stars, unlocks. Storage is injectable for tests.
import { stages } from "./campaign.js";
import { moveById, starterLoadout, starterMoves } from "./moves.js";

export const KEY = "moonfall.profile";
const LEGACY = "moonfall1";

export const blankProfile = () => ({
  v: 1, tutorial: false, xp: 0, stars: {}, best: {}, cleared: [], wins: 0, played: 0,
  shards: 0, owned: [...starterMoves], loadout: [starterLoadout[0], starterLoadout[1], null, null], talents: {},
});

// Arcanum fields: Moonshards, owned moves, the 4-slot loadout and talent ranks. Old saves get starter values.
function migrate(p) {
  p.shards = Math.max(0, Math.floor(+p.shards || 0));
  const owned = Array.isArray(p.owned) ? p.owned.filter((id) => moveById(id)) : [];
  p.owned = [...new Set([...starterMoves, ...owned])];
  let lo = Array.isArray(p.loadout) ? p.loadout.slice(0, 4) : [starterLoadout[0], starterLoadout[1]];
  lo = lo.map((id, i) => (id != null && p.owned.includes(id) && lo.indexOf(id) === i ? id : null));
  while (lo.length < 4) lo.push(null);
  p.loadout = lo;
  if (!p.talents || typeof p.talents !== "object" || Array.isArray(p.talents)) p.talents = {};
  for (const k of Object.keys(p.talents)) p.talents[k] = Math.max(0, p.talents[k] | 0);
}

export function loadProfile(storage = globalThis.localStorage) {
  const p = blankProfile();
  try {
    const raw = storage?.getItem(KEY);
    if (raw) {
      const d = JSON.parse(raw);
      if (d && typeof d === "object") Object.assign(p, d, { v: 1 });
    } else {
      const old = storage?.getItem(LEGACY);
      if (old) {
        const [wins, played] = JSON.parse(old);
        p.wins = Math.max(0, +wins || 0);
        p.played = Math.max(p.wins, +played || 0);
      }
    }
  } catch {}
  for (const k of ["stars", "best"]) if (!p[k] || typeof p[k] !== "object") p[k] = {};
  if (!Array.isArray(p.cleared)) p.cleared = [];
  migrate(p);
  return p;
}

export function saveProfile(p, storage = globalThis.localStorage) {
  try {
    storage.setItem(KEY, JSON.stringify(p));
    return true;
  } catch {
    return false;
  }
}

// Level n needs 200 + 150·(n−1) XP to reach n+1.
export function level(xp) {
  let lv = 1, into = Math.max(0, xp | 0), need = 200;
  while (into >= need) {
    into -= need;
    need = 200 + 150 * lv++;
  }
  return { level: lv, into, need };
}

export function unlocked(p) {
  const has = (id) => p.cleared.includes(id);
  let n = 0;
  while (n < stages.length && has(stages[n].id)) n++;
  return {
    stage: Math.min(n, stages.length - 1),
    arenas: [0, ...(has("1-4") ? [1] : []), ...(has("2-4") ? [2] : [])],
    hunt: has("1-4"),
    daily: !!p.tutorial,
    grimoire: has("1-2"),
    skirmish: true,
  };
}

const arenaNames = ["Mooncourt", "Rime Gardens", "Caldera"];
function diff(a, b, p) {
  const out = [];
  if (b.stage > a.stage) out.push("Stage " + stages[b.stage].id);
  for (const n of b.arenas) if (!a.arenas.includes(n)) out.push(arenaNames[n] + " arena");
  if (b.hunt && !a.hunt) out.push("Eclipse Hunt");
  if (b.grimoire && !a.grimoire) out.push("The Grimoire");
  if (b.daily && !a.daily) out.push("Daily trial");
  if (p.cleared.length === stages.length && !p.finale) {
    p.finale = true;
    out.push("Title: Last Magus");
  }
  return out;
}

export const LEVEL_SHARDS = 50;

// XP and Moonshards (◈). Each level gained adds LEVEL_SHARDS on top of `shards`.
function grant(p, xp, before, extra = {}, shards = 0) {
  const lvBefore = level(p.xp).level;
  p.xp += xp;
  const newLevel = level(p.xp).level;
  const levelShards = LEVEL_SHARDS * Math.max(0, newLevel - lvBefore);
  shards = Math.max(0, Math.round(shards)) + levelShards;
  p.shards = Math.max(0, Math.floor(+p.shards || 0)) + shards;
  return {
    xp, shards, levelShards, levelUp: newLevel > lvBefore, newLevel,
    unlocks: diff(before, unlocked(p), p), firstClear: false, ...extra,
  };
}

/* Campaign XP:
 *   first clear: stage.xp × (1 + 0.25 × (stars − 1))
 *   replay win:  40% of stage.xp, plus 25% of stage.xp per star above the previous best
 *   loss:        kills × 10 + combos × 5, capped at half of stage.xp
 * Campaign ◈ (act = 1..3):
 *   win:  60 + 25 × act + 20 × stars, doubled on first clear
 *   loss: 15 + 3 × kills */
export function record(p, stage, { won, stars = 0, kills = 0, damage = 0, combo = 0, time = 0, score = 0 } = {}) {
  const before = unlocked(p);
  p.played++;
  let xp, shards, firstClear = false;
  if (won) {
    p.wins++;
    stars = Math.max(1, Math.min(3, stars | 0));
    const prev = p.stars[stage.id] || 0;
    firstClear = !p.cleared.includes(stage.id);
    if (firstClear) {
      p.cleared.push(stage.id);
      xp = Math.round(stage.xp * (1 + 0.25 * (stars - 1)));
    } else xp = Math.round(stage.xp * (0.4 + 0.25 * Math.max(0, stars - prev)));
    p.stars[stage.id] = Math.max(prev, stars);
    const b = p.best[stage.id] || {};
    p.best[stage.id] = {
      score: Math.max(b.score || 0, score | 0),
      time: b.time ? Math.min(b.time, time) : time,
      kills: Math.max(b.kills || 0, kills),
      damage: Math.max(b.damage || 0, Math.round(damage)),
    };
    shards = (60 + 25 * ((stage.act | 0) + 1) + 20 * stars) * (firstClear ? 2 : 1);
  } else {
    xp = Math.min(Math.round(stage.xp / 2), kills * 10 + combo * 5);
    shards = 15 + 3 * Math.max(0, kills | 0);
  }
  return grant(p, xp, before, { firstClear }, shards);
}

// Skirmish, daily trial, Eclipse Hunt, rooms: 30 for playing, +60 for a win, +8/kill, +3/combo (max 200).
// Moonshards: 25 + 40 for a win + 5/kill + 2/combo.
export function recordSkirmish(p, { won = false, kills = 0, combo = 0 } = {}) {
  const before = unlocked(p);
  p.played++;
  if (won) p.wins++;
  kills = Math.max(0, kills | 0), combo = Math.max(0, combo | 0);
  return grant(p, Math.min(200, 30 + (won ? 60 : 0) + kills * 8 + combo * 3), before, {},
    25 + (won ? 40 : 0) + kills * 5 + combo * 2);
}

export function completeTutorial(p) {
  const before = unlocked(p), first = !p.tutorial;
  p.tutorial = true;
  const r = grant(p, first ? 100 : 0, before, {}, first ? 150 : 0);
  if (first && !r.unlocks.includes("Stage 1-1")) r.unlocks.unshift("Stage 1-1");
  return r;
}
