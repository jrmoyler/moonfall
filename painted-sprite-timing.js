// Timing for the painted hero cards. Pure functions, shared by the renderer and tests.
export const SPRITE = {
  height: 2.55, // world units from boots to hood
  lift: 1.1, // pulls the card toward the camera so ground effects stay above the floor
  idleFps: 5,
  moveFps: 9,
  boltSeconds: 0.82,
  novaSeconds: 1.15,
  blinkSeconds: 0.3,
  flashSeconds: 0.14,
  turnDeadzone: 0.2,
  turnSeconds: 0.16, // card flip when the figure changes side
  strideAmp: 0.05, // leg scissor, as a share of figure height
  strideRate: 11, // radians per second of the stride cycle
  dashSeconds: 0.5, // traversal sheet played on blink
  siegeHeight: 2.3, // world height of a siege engine
  siegeSeconds: 1.3, // load, fire and recoil after a trigger
  disasterSpan: 6, // hazard blast diameter in world units
  disasterAfter: 1.1, // aftermath frames after the strike
  disasterOpacity: 0.82,
};

// Frame order of every sheet: 0-1 idle, 2-4 wind-up, 5-8 release,
// 9-11 follow-through, 12-15 settle back to idle.
export const IDLE = [0, 1, 13, 14, 15, 14, 13, 1];
// Decide which painted frame to show from simulation state.
export function spriteFrame(state, hero, a, t, dt) {
  const g = a.gesture;
  const since = g ? t - g.at : Infinity;
  const release = hero?.releaseFrame ?? 5;
  // vertical aims keep the hand flourish but skip the sideways beam frames
  const sideways = Math.abs(Math.sin(a.yaw ?? 0)) > 0.45;
  if (g && (g.shape === "nova" || g.shape === "crown") && since < SPRITE.novaSeconds) {
    const u = since / SPRITE.novaSeconds;
    return 2 + Math.min(9.99, u * 10);
  }
  if (g && g.shape === "blink" && since < SPRITE.blinkSeconds) return 9;
  const boltLike =
    (g && g.shape !== "blink" && since < SPRITE.boltSeconds) ||
    (!g && (a.cast || 0) > 0);
  if (boltLike) {
    const u = Math.min(0.999, (g ? since : 0.21 - (a.cast || 0)) / SPRITE.boltSeconds);
    if (sideways) {
      // anticipation, release frames, follow-through, settle
      const seq = [release - 1, release, release + 1, release + 2, release + 3, 9, 10, 11, 12, 13];
      return seq[Math.min(seq.length - 1, (u * seq.length) | 0)];
    }
    const seq = [release - 1, release - 1, 10, 11, 12, 13];
    return seq[Math.min(seq.length - 1, (u * seq.length) | 0)];
  }
  state.idle = (state.idle || 0) + dt * (a.moving ? SPRITE.moveFps : SPRITE.idleFps);
  return IDLE[(state.idle | 0) % IDLE.length];
}


// Creatures, bosses and familiars. Sheet order: B03 bosses idle 0-1, roar and
// wind-up 2-5, attack 6-9, recovery 10-15; B04 wildlife patrol 0-3, wind-up
// 4-7, charge 8-10, defeat 11-15; B05 familiars hover 0-2, flare 3-9, play 10-15.
const CREATURE = {
  B03: { idle: [0, 1, 0, 14, 15, 14], move: [0, 1, 14, 15], windup: [3, 4, 5, 4] },
  B04: { idle: [0, 1, 0, 2], move: [0, 1, 2, 3], windup: [4, 5, 6, 7] },
  B05: { idle: [0, 1, 2, 1], move: [0, 1, 2, 1, 12, 13], windup: [3, 4, 5, 4] },
};
export function creatureFrame(state, id, moving, attack, frame, dt) {
  if (frame != null && Number.isFinite(frame)) return Math.max(0, Math.min(15, frame));
  const set = CREATURE[id.slice(0, 3)] ?? CREATURE.B04;
  const loop = attack >= 1 ? set.windup : moving ? set.move : set.idle;
  state.idle = (state.idle || 0) + dt * (attack >= 1 ? 8 : moving ? 8 : 4);
  return loop[(state.idle | 0) % loop.length];
}
