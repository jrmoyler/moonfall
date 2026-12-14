// Sample between two server positions without changing authoritative game state.
// Snap teleports, spawns and long gaps rather than tweening across the arena.
export class MotionBuffer {
  constructor() {
    this.previous = new Map();
    this.targets = new Map();
    this.frameTime = 0;
  }
  receive(frame, now) {
    const next = new Map();
    for (const item of [...frame.mages, ...frame.shots]) {
      const id = item.i === undefined ? "p" + item.id : "m" + item.i;
      const before = this.targets.get(id);
      const point = { item, x: item.x, z: item.z };
      if (
        before &&
        now - this.frameTime < 170 &&
        Math.hypot(before.x - item.x, before.z - item.z) < 2.6
      ) {
        point.fromX = before.item.x;
        point.fromZ = before.item.z;
      }
      next.set(id, point);
    }
    this.targets = next;
    this.frameTime = now;
  }
  sample(now) {
    let t = Math.min(1, Math.max(0, (now - this.frameTime) / 50));
    for (let p of this.targets.values())
      if (p.fromX !== undefined) {
        p.item.x = p.fromX + (p.x - p.fromX) * t;
        p.item.z = p.fromZ + (p.z - p.fromZ) * t;
      }
  }
}
