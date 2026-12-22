import { Match } from "./sim.js";

export function createSkirmish(school, random, arena, kit = {}, expert = false) {
  return new Match(school, random, arena, null, {
    ...kit,
    challenge: true,
    expert,
    rivalMoves: expert ? 2 : 1,
    rivalMoveTier: 2 + arena,
    omen: true,
    starfall: true,
    elites: 2,
    tactics: true,
    rivalHp: 1.12,
    mastery: true,
  });
}
