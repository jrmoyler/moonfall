// Persistent player profile: XP, campaign stars, unlocks. Storage is injectable for tests.
import { stages } from "./campaign.js";

export const KEY = "moonfall.profile";
const LEGACY = "moonfall1";

export const blankProfile = () => ({
  v: 1, tutorial: false, xp: 0, stars: {}, best: {}, cleared: [], wins: 0, played: 0,
});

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

function grant(p, xp, before, extra = {}) {
  const lvBefore = level(p.xp).level;
  p.xp += xp;
  const newLevel = level(p.xp).level;
  return {
    xp, levelUp: newLevel > lvBefore, newLevel,
    unlocks: diff(before, unlocked(p), p), firstClear: false, ...extra,
  };
}

/* Campaign XP:
 *   first clear: stage.xp × (1 + 0.25 × (stars − 1))
 *   replay win:  40% of stage.xp, plus 25% of stage.xp per star above the previous best
 *   loss:        kills × 10 + combos × 5, capped at half of stage.xp */
export function record(p, stage, { won, stars = 0, kills = 0, damage = 0, combo = 0, time = 0, score = 0 } = {}) {
  const before = unlocked(p);
  p.played++;
  let xp, firstClear = false;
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
  } else xp = Math.min(Math.round(stage.xp / 2), kills * 10 + combo * 5);
  return grant(p, xp, before, { firstClear });
}

// Skirmish, daily trial, Eclipse Hunt, rooms: 30 for playing, +60 for a win, +8/kill, +3/combo (max 200).
export function recordSkirmish(p, { won = false, kills = 0, combo = 0 } = {}) {
  const before = unlocked(p);
  p.played++;
  if (won) p.wins++;
  return grant(p, Math.min(200, 30 + (won ? 60 : 0) + kills * 8 + combo * 3), before);
}

export function completeTutorial(p) {
  const before = unlocked(p), first = !p.tutorial;
  p.tutorial = true;
  const r = grant(p, first ? 100 : 0, before);
  if (first && !r.unlocks.includes("Stage 1-1")) r.unlocks.unshift("Stage 1-1");
  return r;
}
