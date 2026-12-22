// The Path of the Magus — a 12-stage campaign across the three arenas.
// Pure data + per-match objective tracking; main.js drives the flow.
import { Match } from "./sim.js";

export const acts = [
  {
    id: 0,
    name: "The Silver Threshold",
    arena: 0,
    intro:
      "Beneath the great orrery of the Mooncourt, apprentices duel for the right to read the stars. Prove your hand is steady before the eclipse remembers your name.",
  },
  {
    id: 1,
    name: "The Frozen Ephemeris",
    arena: 1,
    intro:
      "The Rime Gardens keep the observatory's coldest charts, inked in frost that never thaws. Here the rivals are older, and the Nightweaver spins her web between the pools.",
  },
  {
    id: 2,
    name: "The Burning Zenith",
    arena: 2,
    intro:
      "In the Caldera the sky itself falls as meteors and the last magi gather for the crown. Survive the full royale and unseat the Eclipse Regent.",
  },
];

export const wardenNames = ["Ashkeeper", "Nightweaver", "Eclipse Regent"];

// stars: [2-star, 3-star] thresholds for starMetric.
//   "time": finish at or under N seconds.   "hp": remaining hp ratio at or above N.
const s = (o) => ({
  eclipse: true,
  eclipseDelay: 9,
  warden: 0,
  rivalHp: 1,
  rivalDamage: 1,
  rivalTempo: 1,
  ...o,
});
export const stages = [
  s({ id: "1-1", act: 0, arena: 0, title: "First Light",
    story: "Three novices wait in the Mooncourt, more nervous than you. Mark one with a bolt, then strike again before the mark fades.",
    rivals: 3, rivalHp: 0.7, rivalDamage: 0.6, rivalTempo: 0.7, eclipse: false,
    objective: { type: "defeat", target: 2, label: "Defeat 2 rivals" },
    starMetric: "time", stars: [90, 50], xp: 120 }),
  s({ id: "1-2", act: 0, arena: 0, title: "The Golden Seals",
    story: "The four gold seals drink moonlight and pour it into your Crown. Stand on one uncontested and the seal is yours.",
    rivals: 4, rivalHp: 0.75, rivalDamage: 0.65, rivalTempo: 0.75, eclipse: false,
    objective: { type: "seal", target: 2, label: "Claim 2 gold seals" },
    starMetric: "time", stars: [100, 60], xp: 150, unlock: "grimoire" }),
  s({ id: "1-3", act: 0, arena: 0, title: "Twin Elements",
    story: "The masters say a single school is a single note. Hit a marked rival with a second element to unleash a reaction.",
    rivals: 5, rivalHp: 0.85, rivalDamage: 0.7, rivalTempo: 0.8, eclipseDelay: 40,
    objective: { type: "combo", target: 3, label: "Trigger 3 elemental combos" },
    starMetric: "hp", stars: [0.5, 0.8], xp: 180 }),
  s({ id: "1-4", act: 0, arena: 0, title: "The Ashkeeper",
    story: "The Ashkeeper tends the cinders of every failed apprentice. When its volley blooms, Nova the bolts back or Blink clear.",
    rivals: 5, rivalHp: 0.85, rivalDamage: 0.75, rivalTempo: 0.85, eclipseDelay: 30, warden: 1,
    objective: { type: "warden", target: 1, label: "Defeat the Ashkeeper" },
    starMetric: "time", stars: [120, 70], xp: 260, unlock: "hunt" }),

  s({ id: "2-1", act: 1, arena: 1, title: "Thin Ice",
    story: "The frozen pools quicken your step and amplify Storm. Keep moving and let the garden's chill wear your rivals down.",
    rivals: 7, rivalHp: 0.9, rivalDamage: 0.8, rivalTempo: 0.85, eclipse: false,
    objective: { type: "survive", target: 60, label: "Survive 60 seconds" },
    starMetric: "hp", stars: [0.4, 0.75], xp: 220 }),
  s({ id: "2-2", act: 1, arena: 1, title: "Hoarfrost Hunt",
    story: "Seven rivals prowl the hedges of rime. One wears an elite's mark: fell it for a richer hoard before the eclipse closes the garden gates.",
    rivals: 7, rivalHp: 0.9, rivalDamage: 0.85, rivalTempo: 0.9, eclipseDelay: 25,
    tactics: 0.3, elites: 1,
    objective: { type: "defeat", target: 4, label: "Defeat 4 rivals" },
    starMetric: "time", stars: [110, 70], xp: 240 }),
  s({ id: "2-3", act: 1, arena: 1, title: "Resonance",
    story: "Frost and Storm sing together on the ice. Chain five reactions; a stunned rival is an open book.",
    rivals: 8, rivalHp: 0.95, rivalDamage: 0.9, rivalTempo: 0.9, eclipseDelay: 30,
    objective: { type: "combo", target: 5, label: "Trigger 5 elemental combos" },
    starMetric: "hp", stars: [0.45, 0.75], xp: 260 }),
  s({ id: "2-4", act: 1, arena: 1, title: "The Nightweaver",
    story: "The Nightweaver strings her web between the stars and the ice. Draw her volleys wide, then punish her while she recovers.",
    rivals: 8, rivalHp: 0.95, rivalDamage: 0.9, rivalTempo: 0.95, eclipseDelay: 20, warden: 2,
    tactics: 0.3,
    objective: { type: "warden", target: 1, label: "Defeat the Nightweaver" },
    starMetric: "time", stars: [130, 80], xp: 340, unlock: "arena2" }),

  s({ id: "3-1", act: 2, arena: 2, title: "Meteor Rain",
    story: "In the Caldera the red circles mark where the sky will fall. Hold three seals while the meteors hunt you.",
    rivals: 10, rivalDamage: 0.95, rivalTempo: 0.95, eclipseDelay: 20,
    tactics: 0.3,
    objective: { type: "seal", target: 3, label: "Claim 3 gold seals" },
    starMetric: "time", stars: [120, 75], xp: 320 }),
  s({ id: "3-2", act: 2, arena: 2, title: "The Long Dusk",
    story: "The eclipse closes without mercy. Stay inside the shrinking light for ninety seconds while twelve magi fight for it and for the wards inside each falling star.",
    rivals: 12, eclipseDelay: 15,
    tactics: 0.35, starfall: true,
    objective: { type: "survive", target: 90, label: "Survive 90 seconds" },
    starMetric: "hp", stars: [0.35, 0.7], xp: 340 }),
  s({ id: "3-3", act: 2, arena: 2, title: "Crown of Cinders",
    story: "Fourteen rivals and one crown. Tonight moves return slowly and Crowns charge fast. Be the last magus standing; spend your Crown when they cluster.",
    rivals: 14,
    tactics: 0.5, starfall: true, elites: 2, omen: "silence",
    objective: { type: "last", target: 1, label: "Be the last mage standing" },
    starMetric: "time", stars: [140, 95], xp: 380 }),
  s({ id: "3-4", act: 2, arena: 2, title: "The Eclipse Regent",
    story: "The full royale gathers beneath the Eclipse Regent's black sun. Fell the Regent and the Path of the Magus is yours.",
    rivals: 15, rivalHp: 1.05, rivalDamage: 1.05, rivalTempo: 1.05, warden: 3,
    tactics: 0.5, starfall: true, elites: 1,
    objective: { type: "warden", target: 1, label: "Defeat the Eclipse Regent" },
    starMetric: "time", stars: [150, 100], xp: 500, unlock: "finale" }),
];
for (const st of stages)
  st.starHint =
    st.starMetric === "time"
      ? `★★ finish within ${st.stars[0]}s · ★★★ within ${st.stars[1]}s`
      : `★★ end with ${Math.round(st.stars[0] * 100)}% health · ★★★ with ${Math.round(st.stars[1] * 100)}%`;

export const stageById = (id) => stages.find((st) => st.id === id);

// Rivals learn moves as the Path deepens: none in act 1 (bar the Ashkeeper's
// court), one in act 2, two in act 3, with stronger tiers later.
const rivalMoveFor = (st) =>
  st.act === 0 ? (st.warden ? 1 : 0) : st.act === 1 ? 1 : 2;
export function createStage(stage, school, random = Math.random, extra = {}) {
  const { rivals, rivalHp, rivalDamage, rivalTempo, eclipse, eclipseDelay } = stage;
  const { omen, starfall, elites, tactics } = stage;
  const match = new Match(school, random, stage.arena, null, {
    rivals, rivalHp, rivalDamage, rivalTempo, eclipse, eclipseDelay,
    rivalMoves: rivalMoveFor(stage), rivalMoveTier: stage.act + 2,
    omen, starfall, elites, tactics, mastery: true,
    ...extra,
  });
  if (stage.warden) {
    const w = stage.warden, boss = match.mages[8];
    boss.name = wardenNames[w - 1];
    boss.warden = w;
    boss.max = boss.hp = Math.round((120 + 40 * w) * (rivalHp ?? 1));
    boss.charge = 25 * w;
    boss.level = w;
    boss.volleyAt = 5;
  }
  match.stage = stage;
  match.objective = stage.objective.label;
  match.objectiveProgress = "";
  match.event(stage.title);
  return match;
}

const tracker = (match) =>
  (match.campaign ??= { seen: new WeakSet(), seals: 0, state: "running", finish: 0, hpRatio: 0 });

const fmt = (n) => Math.floor(n) + "s";

// Call after every match.tick. Idempotent; once resolved, the result sticks.
export function track(match) {
  const t = tracker(match), me = match.me, { type, target } = match.stage.objective;
  for (const e of me.events)
    if (!t.seen.has(e)) {
      t.seen.add(e);
      if (e.text.startsWith("Seal claimed")) t.seals++;
    }
  const boss = match.mages.find((m) => m.warden);
  const value = {
    defeat: me.kills,
    combo: me.combo,
    seal: t.seals,
    survive: match.time,
    warden: boss && boss.hp === 0 ? 1 : 0,
    last: match.place === 1 ? 1 : 0,
  }[type];
  if (t.state === "running") {
    const done = value >= target;
    if (done || match.place === 1) t.state = "won";
    else if (me.hp === 0 || match.place > 1) t.state = "lost";
    if (t.state === "won") {
      t.finish = match.time;
      t.hpRatio = me.max ? me.hp / me.max : 0;
    }
  }
  const progress =
    type === "survive"
      ? `${fmt(Math.min(value, target))} / ${target}s`
      : type === "warden"
        ? boss ? `${boss.name} ${Math.ceil((boss.hp / boss.max) * 100)}%` : `${value} / 1`
        : type === "last"
          ? `${match.alive} remain`
          : `${Math.min(value, target)} / ${target}`;
  match.objectiveProgress = progress;
  return { state: t.state, progress };
}

export function rate(stage, match) {
  const t = tracker(match);
  if (t.state !== "won") return 0;
  const [two, three] = stage.stars;
  const ok = (x) => (stage.starMetric === "time" ? t.finish <= x : t.hpRatio >= x);
  return ok(three) ? 3 : ok(two) ? 2 : 1;
}
