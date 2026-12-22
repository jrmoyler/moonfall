import assert from "node:assert/strict";
import { dist, rad, Match } from "./sim.js";
import { createSkirmish } from "./solo.js";
import { Hunt, relics } from "./hunt.js";
import { starterLoadout, castMove, moveById } from "./moves.js";

// Match the Hunt smoke test's movement, with 60 Hz aim prediction, move use,
// instant combo swaps, projectile reads and timed Moonsteps.
function play(game) {
  const me = game.me;
  for (let k = 0; k < 7200 && !game.place; k++) {
    const a = game.nearest(me);
    const d = dist(me, a);
    const retreat = rad(me) > game.radius - 2;
    const danger = !me.guard && game.shots.some((s) => {
      if (s.owner === me) return false;
      const x = me.x - s.x, z = me.z - s.z;
      const range = x * s.ax + z * s.az;
      return range > 0 && range < 1.8 && Math.abs(x * s.az - z * s.ax) < 0.85;
    });
    game.tick(1 / 60, {
      x: retreat ? -me.x : Math.cos(k / 55),
      z: retreat ? -me.z : me.z > 3 ? -1 : Math.sin(k / 55),
      ax: a.x - me.x + ((a.vx || 0) - (game.wind?.x || 0)) * d / 20,
      az: a.z - me.z + ((a.vz || 0) - (game.wind?.z || 0)) * d / 20,
      fire: true,
      blink: danger && me.nova > 0,
      nova: !me.guard && (d < 4.9 || danger),
      swap: a.marked && a.mark === me.type && me.cd < 0.05 ? 1 : 0,
      crown: d < 9,
      move: me.moves.findIndex((v, i) => v && !me.moveCd[i] && d < 10 && !a.guard),
    });
  }
  assert.ok(game.place >= 1 && game.place <= 16);
  return game.place === 1;
}

// The Hunt smoke test's player, without projectile prediction or learned moves.
function simple(game) {
  const m = game.me;
  for (let k = 0; k < 7200 && !game.place; k++) {
    const enemy = game.nearest(m), d = dist(m, enemy);
    const retreat = rad(m) > game.radius - 2;
    game.tick(1 / 60, {
      x: retreat ? -m.x : Math.cos(k / 55),
      z: retreat ? -m.z : m.z > 3 ? -1 : Math.sin(k / 55),
      fire: true,
      blink: d < 7 && !m.guard && m.nova > 0,
      nova: d < 5 && !m.guard,
      swap: enemy.marked && enemy.mark === m.type && m.cd < 0.05 ? 1 : 0,
      crown: d < 9,
    });
  }
  assert.ok(game.place >= 1 && game.place <= 16);
  return game.place === 1;
}

function run(n, round, expert, player = play, baseline = false) {
  let wins = 0;
  for (let i = 0; i < n; i++) {
    let seed = (i + 1) * 104729 + 7;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const school = i % 3, arena = Math.floor(i / 3) % 3;
    const kit = { loadout: starterLoadout };
    let game;
    if (!round && baseline) {
      game = new Match(school, random, arena, null, {
        ...kit, rivalMoves: 1, rivalMoveTier: 2 + arena, omen: true,
        starfall: true, elites: 2, tactics: true, rivalHp: 1.12, mastery: true,
      });
    } else if (!round) game = createSkirmish(school, random, arena, kit, expert);
    else {
      const hunt = new Hunt(arena, school, random, expert);
      hunt.gifts = relics.slice(0, round - 1);
      game = hunt.enter(random, baseline ? { ...kit, challenge: false } : kit);
    }
    if (player(game)) wins++;
  }
  console.log({ round, difficulty: baseline ? "baseline" : expert ? "expert" : "standard", player: player.name, wins, n });
  return wins;
}

// Run a larger sweep with node balance-test.js 36 <round 0..3> <baseline|standard|expert> [simple].
// Round zero is Skirmish. Other rounds are sampled independently with Mirror
// choir, then Blood moon, to measure difficulty even after strong drafts.
if (process.argv[2]) {
  const [, , count, round = "0", mode = "standard", player = "play"] = process.argv;
  assert.ok(Number.isSafeInteger(+count) && +count > 0 && +count < 20000);
  assert.ok(["0", "1", "2", "3"].includes(round));
  assert.ok(["baseline", "standard", "expert"].includes(mode));
  assert.ok(["simple", "play"].includes(player));
  run(+count, +round, mode === "expert", player === "simple" ? simple : play, mode === "baseline");
} else {
  const fixed = () => 0.5;
  const standard = createSkirmish(0, fixed, 0);
  const expert = createSkirmish(0, fixed, 0, {
    talents: { hp: 40, cdMul: 0.75 },
    loadout: [...starterLoadout, "mechanics/stance/aegis-exemplar"],
  }, true);
  assert.equal(standard.pressure(standard.me), 0);
  Object.assign(standard.me, { kills: 3, combo: 4, moonsteps: 2 });
  assert.ok(standard.pressure(standard.me) > 0.5);
  assert.ok(expert.pressure(expert.me) > standard.pressure(standard.me));
  assert.equal(expert.mages[1].moveHaste, 0.75);
  const stance = moveById("mechanics/stance/aegis-exemplar");
  for (const match of [standard, expert]) {
    for (const mage of [match.me, match.mages[1]]) {
      mage.hp = 40;
      castMove(match, mage, stance, 0, 1, 1);
      assert.equal(mage.guard, match.expert ? 0.825 : 1.65);
      assert.equal(mage.hp, match.expert ? 49 : 58);
      const foe = mage === match.me ? match.mages[1] : match.me;
      match.hurt(mage, 20, foe, 0);
      assert.equal(mage.hp, match.expert ? 49 : 58, "guard still stops bolts");
      match.hurt(mage, 20, foe, 0, true);
      assert.equal(mage.hp, match.expert ? 39 : 58, "field damage through guard");
      assert.equal(mage.slow, 0);
    }
  }
  for (const enabled of [false, true]) {
    const hunt = new Hunt(1, 0, fixed, enabled);
    hunt.gifts = relics.slice(0, 2);
    const final = enabled ? hunt.enter(fixed) : hunt.enter(fixed, {});
    assert.equal(final.expert, enabled);
    for (const mage of final.mages.slice(1))
      assert.equal(new Set(mage.moves.filter(Boolean)).size, enabled ? 4 : 3);
  }
  const options = { tactics: true, challenge: true, expert: true };
  assert.equal(new Match(0, fixed, 0, new Map([[0, 0]]), options).challenge, false);
  assert.equal(new Match(0, fixed, 0, null, { ...options, passive: true }).expert, false);

  // A domain is foretold and cannot hit through cover.
  const duel = new Match(0, fixed, 0, null, { ...options, rivals: 1, rivalMoves: 2 });
  const foe = duel.mages[8];
  Object.assign(foe, { x: 0, z: 0, moveAt: 0 });
  Object.assign(duel.me, { x: 0, z: 7 });
  duel.walls = [];
  duel.tick(1 / 60);
  assert.ok(duel.fx.some((e) => e.kind === "warning" && e.size === 10));
  assert.equal(foe.domain.at, duel.time + 0.5);
  duel.walls = [{ x: 0, z: 3.5, hp: 60 }];
  for (let k = 0; k < 32; k++) {
    Object.assign(foe, { x: 0, z: 0 });
    duel.tick(1 / 60);
  }
  assert.equal(foe.domain, null);
  assert.equal(duel.fields.length, 0);

  // Paired seeds, all nine arena/school combinations. Keep wins attainable
  // without allowing a controller that reacts every frame to sweep the field.
  const normalWins = run(9, 0, false);
  const expertWins = run(9, 0, true);
  assert.ok(normalWins > 0 && normalWins < 9);
  assert.ok(expertWins < normalWins);
}
