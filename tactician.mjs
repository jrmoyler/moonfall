// node tactician.mjs --build veteran --difficulty expert --games 12
// Measure wins at 60 Hz with perfect information about visible threats.
// This stress test models reactions faster than a human player.
import { parseArgs } from "node:util";
import { Match, rad, dist, arenas } from "./sim.js";
import { Hunt } from "./hunt.js";
import { starterLoadout } from "./moves.js";
import { profile } from "./inscription.js";
import { talentMods, talents } from "./skilltree.js";
import entries from "./grimoire.json" with { type: "json" };
import { createSkirmish } from "./solo.js";

const { values } = parseArgs({
  options: {
    build: { type: "string", default: "starter" },
    difficulty: { type: "string", default: "standard" },
    games: { type: "string", default: "6" },
    hunt: { type: "string", default: "0" },
    start: { type: "string", default: "1" },
    help: { type: "boolean" },
  },
});
const { build, difficulty } = values;
const rounds = Number(values.games),
  start = Number(values.start),
  hunt = Number(values.hunt);
const expert = difficulty === "expert",
  baseline = difficulty === "baseline";
const maxTalents = talentMods({
  talents: Object.fromEntries(talents.map((t) => [t.key, t.ranks])),
});
const fields = [
  "mechanics/worldshape/the-crimson-biome",
  "mechanics/worldshape/the-scorched-kingdom",
];
const stances = [
  "mechanics/stance/aegis-exemplar",
  "mechanics/stance/crimson-archon",
];
const builds = {
  starter: { loadout: starterLoadout },
  veteran: { loadout: [...fields, ...stances], talents: maxTalents },
  burn: {
    loadout: [
      ...fields,
      "mechanics/worldshape/blight-territory",
      "mechanics/worldshape/solar-meridian",
    ],
    talents: maxTalents,
  },
  guard: {
    loadout: [
      "mechanics/stance/eternal-second",
      "mechanics/stance/diamond-sovereign",
      ...stances,
    ],
    talents: maxTalents,
  },
};
if (
  values.help ||
  !Object.hasOwn(builds, build) ||
  !["baseline", "standard", "expert"].includes(difficulty) ||
  !Number.isInteger(hunt) ||
  hunt < 0 ||
  hunt > 3 ||
  ![start, rounds].every((x) => Number.isSafeInteger(x) && x > 0) ||
  (start + rounds - 1) * 29063 + (arenas.length - 1) * 1731 >= 2147483647
) {
  console.log(`node tactician.mjs [--build starter|veteran|guard|burn] [--difficulty baseline|standard|expert]
  --games N  games per arena (6 by default)
  --start N  first positive seed index (1 by default, last index at most 73890)
  --hunt N   0 for Skirmish, 1-3 for an isolated Hunt round
The starter has two moves. All other builds use max talents and a guard inscription.
Baseline plays with PR #9's original solo options, without the new challenge rules.`);
  process.exit(values.help ? 0 : 1);
}

const kit = builds[build];
const rune = kit.talents
  ? profile(entries.find((e) => e.uid === "linear-ext/boost"))
  : null;

function matchFor(arena, n) {
  let seed = n * 29063 + arena * 1731;
  const rng = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const school = n % 3;
  if (hunt) {
    // Keep the requested arena fixed and draft Blood moon then Mirror choir.
    const run = new Hunt((arena + 4 - hunt) % 3, school, rng, expert);
    if (hunt > 1) run.gifts.push(run.choices[1]);
    if (hunt > 2) run.gifts.push(run.choices[0]);
    return run.enter(rng, baseline ? { ...kit, challenge: false } : kit);
  }
  if (baseline)
    return new Match(school, rng, arena, null, {
      ...kit,
      rivalMoves: 1,
      rivalMoveTier: 2 + arena,
      omen: true,
      starfall: true,
      elites: 2,
      tactics: true,
      rivalHp: 1.12,
      mastery: true,
    });
  return createSkirmish(school, rng, arena, kit, expert);
}

function maneuver(game, k) {
  const me = game.me,
    foe = game.nearest(me),
    distance = dist(me, foe) || 0.01;
  // Strafe in a loose orbit, adjusting for pillars, pickups and incoming fire.
  const side = Math.sin(k / 103) > 0 ? 1 : -1;
  const u = (foe.x - me.x) / distance,
    v = (foe.z - me.z) / distance,
    approach = Math.min(1, Math.max(-1, (distance - 8) / 2));
  let x = u * approach - v * side * 0.9,
    z = v * approach + u * side * 0.9;
  let pickup = null,
    best = 0;
  for (const l of game.loot) {
    if (l.used || rad(l) > game.radius - 1) continue;
    const score =
      {
        heal: Math.min(11, (me.max - me.hp) / 2),
        power: me.level < 5 ? 8 : 0,
        ward: me.ward < 30 ? 8 : 0,
        swift: me.swift < 1 ? 4 : 0,
      }[l.kind] - dist(me, l);
    if (score > best) {
      pickup = l;
      best = score;
    }
  }
  if (pickup) {
    x = pickup.x - me.x;
    z = pickup.z - me.z;
  }
  for (const w of game.walls)
    if (w.hp > 0 && dist(w, me) < 2.6) {
      const p = w.x - me.x,
        q = w.z - me.z;
      if (p * x + q * z > 0.1) [x, z] = q * x - p * z > 0 ? [q, -p] : [-q, p];
    }
  // Leave enemy zones, seek the safest side of each projectile and avoid the eclipse.
  const hazard =
    game.fields.find((h) => h.owner !== me.i && dist(me, h) < h.radius + 0.3) ||
    game.hazards.find((h) => dist(me, h) < 3.3) ||
    (game.star &&
    !game.star.landed &&
    game.star.left < 1 &&
    dist(me, game.star) < 3
      ? game.star
      : null);
  if (hazard) {
    x = me.x - hazard.x;
    z = me.z - hazard.z;
  }
  let danger = false;
  for (const s of game.shots) {
    if (s.owner === me) continue;
    const dx = me.x - s.x,
      dz = me.z - s.z,
      along = dx * s.ax + dz * s.az,
      off = dx * s.az - dz * s.ax;
    if (along < 0 || along > 6 || Math.abs(off) > 1.3) continue;
    const way = off < 0 ? -1 : 1;
    x = s.az * way;
    z = -s.ax * way;
    if (along < 1.9 && Math.abs(off) < 0.94) {
      danger = true;
      break;
    }
  }
  if (rad(me) > game.radius - 1.7 && x * me.x + z * me.z > -0.1) {
    x = -me.x;
    z = -me.z;
  }
  return { x, z, foe, distance, danger, hazard };
}

function think(game, k) {
  const me = game.me;
  let { x, z, foe, distance, danger, hazard } = maneuver(game, k);
  // Reserve stances, Nova and Moonsteps for predicted impacts.
  const vulnerable = foe.guard < 0.1;
  let move = -1;
  const stance = me.moves.findIndex(
    (mv, i) => mv && !me.moveCd[i] && mv.shape === "stance",
  );
  // React to the caster's warning ring without inspecting its target.
  const domain = game.mages.some(
    (b) =>
      b.hp && b.domain && b.domain.at < game.time + 0.14 && dist(me, b) <= 10,
  );
  const threat =
    domain ||
    danger ||
    hazard ||
    distance < 4.8 ||
    game.mages.some(
      (b) =>
        b.hp && b.novaAt && b.novaAt < game.time + 0.14 && dist(me, b) < 5.5,
    );
  const canShield = stance !== -1 && !me.swapping && !me.guard;
  if (canShield && threat) move = stance;
  const nova =
    !me.guard && !me.nova && move < 0 && (distance < 4.9 || danger || domain);
  const blink = !me.guard && !me.blink && !nova && move < 0 && !!threat;
  const step = 5 / (Math.hypot(x, z) || 1);
  if (blink && Math.hypot(me.x + step * x, me.z + step * z) > game.radius) {
    x = -me.x;
    z = -me.z;
  }
  if (vulnerable && move < 0 && !me.swapping && k % 6 === 0)
    move = me.moves.findIndex(
      (mv, i) =>
        mv &&
        !me.moveCd[i] &&
        mv.shape !== "stance" &&
        distance <= Math.min(mv.range, mv.shape === "worldshape" ? 12 : 11) &&
        !(
          mv.shape === "worldshape" &&
          game.fields.some(
            (h) => h.owner === me.i && h.tier && dist(foe, h) < h.radius,
          )
        ),
    );
  // Lead moving targets except when placing fields.
  const aim =
    move >= 0 && me.moves[move].shape === "worldshape" ? 0 : distance / 20;
  const ax = foe.x - me.x + ((foe.vx || 0) - (game.wind?.x || 0)) * aim;
  const az = foe.z - me.z + ((foe.vz || 0) - (game.wind?.z || 0)) * aim;
  let swap = 0;
  if (me.cd < 0.06 && !me.swapping && move < 0) {
    if (foe.marked && foe.mark === me.type) swap = me.type === 0 ? 1 : -1;
    else if (me.type !== 0 && (!foe.marked || foe.mark !== 0))
      swap = me.type === 1 ? -1 : 1;
  }
  return {
    x,
    z,
    ax,
    az,
    fire: true,
    nova,
    blink,
    move,
    swap,
    crown: me.charge >= 100 && distance < 10 && vulnerable,
  };
}

const summary = [];
for (let arena = 0; arena < arenas.length; arena++) {
  let wins = 0,
    hp = 0,
    kills = 0,
    time = 0,
    guard = 0;
  for (let n = start; n < start + rounds; n++) {
    const game = matchFor(arena, n);
    if (rune) game.me.rune = rune;
    let protectedFrames = 0;
    for (let k = 0; k < 7200 && !game.place; k++) {
      game.tick(1 / 60, think(game, k));
      if (game.me.guard) protectedFrames++;
    }
    if (!game.place)
      throw Error(`No result in arena ${arena}, seed index ${n}`);
    wins += game.place === 1;
    hp += game.me.hp;
    kills += game.me.kills;
    time += game.time;
    guard += protectedFrames / (game.time * 60);
  }
  summary.push({
    arena: arenas[arena].name,
    wins,
    games: rounds,
    meanHP: +(hp / rounds).toFixed(1),
    kills: +(kills / rounds).toFixed(1),
    time: +(time / rounds).toFixed(1),
    guardFraction: +(guard / rounds).toFixed(2),
  });
}
const total = rounds * summary.length;
const wins = summary.reduce((sum, arena) => sum + arena.wins, 0);
console.log(
  JSON.stringify(
    {
      build,
      difficulty,
      hunt,
      start,
      wins,
      total,
      winRate: wins / total,
      summary,
    },
    null,
    2,
  ),
);
