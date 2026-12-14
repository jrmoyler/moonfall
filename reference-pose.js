import { heroById } from "./painted-roster.js";
import { studyStage } from "./study-stage.js";
const staged = new WeakSet();
import { heroShot } from "./hero-shots.js";

// The single-frame viewer owns the extra projectile. In combat it is instead
// an independent actor with its own trajectory, collision and lifetime.
const flights = new WeakMap();
export function poseReference(root, id, frame) {
  const f = Math.min(15, Math.max(0, Math.floor(frame)));
  root.userData.frame(f);
  if (!staged.has(root)) {
    const stage = studyStage(id);
    if (stage) root.add(stage);
    staged.add(root);
  }
  if (!id.startsWith("B14")) return;
  let shot = flights.get(root);
  if (!shot) {
    shot = heroShot(id);
    flights.set(root, shot);
    root.add(shot);
  }
  const n = Number(id.slice(-2));
  const first = heroById.get(id).releaseFrame;
  shot.visible = f >= first && f <= [8, 9, 9, 8, 9, 8, 9, 9, 9][n - 1];
  if (!shot.visible) return;
  const u = (f - first) / 3;
  shot.position.set(
    0.28,
    n === 5 ? 0.54 : 1.49 + 0.11 * Math.sin(u * Math.PI),
    1.38 + 1.35 * u,
  );
  shot.scale.setScalar(0.44 + 0.45 * Math.sin(Math.min(1, u) * 2.4));
  shot.userData.tick(f / 10, 1, 0);
}
