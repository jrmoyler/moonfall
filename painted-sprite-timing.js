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

