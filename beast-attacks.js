import {allied} from "./squads.js";
// Contact poses use zero-based indices in the source sheets. A locked aim
// point gives targets time to step out of a leap or interrupt its wind-up.
// shape, reach, radius (end half-width for cones), channel, contact, rider.
const techniques = {
  B03_01: ["slam", 8, 3.7, -1, 7, "shove"],
  B03_02: ["cone", 13, 4.8, 0, 5, "frost"],
  B03_03: ["slam", 9, 3.4, 1, 7, "scorch"],
  B03_04: ["dive", 11, 3.1, 2, 7, "shock"],
  B03_05: ["slam", 12, 2.65, -1, 6, "bind"],
  B03_06: ["cone", 15, 2.7, -1, 6, "drain"],
  B04_01: ["rush", 6, 1.14, -1, 6, "shove"],
  B04_02: ["lash", 11, 0.86, -1, 6, "snare"],
  B04_03: ["rush", 8, 1.24, 0, 7, "frost"],
  B04_04: ["dive", 7, 2.48, 1, 7, "scorch"],
  B04_05: ["slam", 15, 1.71, -1, 7, "charge"],
  B04_06: ["cone", 10, 3.15, -1, 6, "drain"],
  B04_07: ["slam", 7, 3.3, -1, 7, "bind"],
  B04_08: ["dive", 10, 2.1, 2, 7, "shock"],
  B04_09: ["rush", 7, 1.37, -1, 7, "toss"],
  B05_01: ["slam", 13, 2.55, 1, 7, "scorch"],
  B05_02: ["cone", 14, 3.7, -1, 7, "restore"],
  B05_03: ["dive", 12, 1.82, -1, 7, "drain"],
  B05_04: ["slam", 14, 2.23, -1, 7, "vortex"],
  B05_05: ["slam", 14, 1.91, -1, 7, "shield"],
  B05_06: ["lash", 15, 1.27, 2, 7, "shock"],
  B05_07: ["slam", 14, 2.08, -1, 7, "bloom"],
  B05_08: ["slam", 14, 2.92, 0, 7, "frost"],
  B05_09: ["gears", 14, 1.56, -1, 7, "grind"],
};
const clamp = (v, max) => Math.min(max, Math.max(0, v));
function obstruction(M, x, z, ax, az, reach) {
  let stop = reach,
    block;
  function check(item, r) {
    if (item.hp <= 0) return;
    const dx = item.x - x,
      dz = item.z - z;
    const side = dx * az - dz * ax,
      along = dx * ax + dz * az;
    if (Math.abs(side) > r || along <= 0) return;
    const hit = Math.max(0, along - Math.sqrt(r * r - side * side));
    if (hit < stop) {
      stop = hit;
      block = item;
    }
  }
  for (const wall of M.walls) check(wall, 1.12);
  for (const site of M.sites || []) if (site.solid) check(site, 1.05);
  return { stop, block };
}

export function beastAttack(M, m, ax, az, damage, strong = false) {
  const id = m.form || m.id,
    pet = !m.form,
    owner = pet ? M.me : m;
  if (!techniques[id] || M.ended || !owner.hp) return false;
  const [shape, reach, radius, channel, contact, rider] = techniques[id];
  const length = Math.hypot(ax, az);
  if (length) {
    ax /= length;
    az /= length;
  } else {
    ax = Math.sin(m.yaw || 0);
    az = Math.cos(m.yaw || 0);
  }
  const duration = pet ? 1.15 : strong ? 1.1 : Math.min(0.42, m.cd || 0.42);
  m.actionAt = M.time;
  m.actionDuration = duration;
  m.actionHit = (duration * contact) / (id.startsWith("B04") ? 10 : 15);
  m.actionYaw = Math.atan2(ax, az);
  const { x, z } = m;
  const width = radius * (strong ? 1.38 : 1);
  let distance = reach;
  // Snap depth only. Do not rotate aim toward a moving opponent.
  if (shape !== "lash" && shape !== "cone")
    for (const b of M.mages) {
      if (!b.hp || allied(b,owner) || b === owner) continue;
      const dx = b.x - x,
        dz = b.z - z,
        d = dx * ax + dz * az;
      if (d >= 0 && d < distance && Math.abs(dx * az - dz * ax) < width + 0.31)
        distance = d;
    }
  const at = obstruction(M, x, z, ax, az, distance).stop;
  const type = channel >= 0 ? channel : owner.type;
  (M.beastQueue ??= []).push({
    x,
    z,
    ax,
    az,
    distance,
    width,
    shape,
    channel,
    rider,
    owner,
    m,
    id,
    damage,
    type,
    pet,
    strong,
    elapsed: 0,
    delay: m.actionHit,
    advanced: 0,
  });
  M.effect(x + ax * at, z + az * at, type, "warning", width);
  return true;
}

function displace(M, a, x, z, d) {
  const length = Math.hypot(x, z);
  if (!length) return;
  for (let left = d; left > 0; left -= 0.29)
    M.move(a, x / length, z / length, Math.min(left, 0.29));
}
function deliver(M, q) {
  const {
    x,
    z,
    ax,
    az,
    distance,
    width,
    shape,
    channel,
    rider,
    owner,
    damage,
    type,
    pet,
    strong,
  } = q;
  const { stop, block } = obstruction(M, x, z, ax, az, distance);
  const cx = x + ax * stop,
    cz = z + az * stop;
  const area = shape === "slam" || shape === "dive" || shape === "gears";
  const centers =
    shape === "gears"
      ? [-1, 0, 1].map((i) => [cx + i * az * 1.51, cz - i * ax * 1.51])
      : [[cx, cz]];
  for (const [u, v] of centers)
    M.effect(u, v, type, area ? "nova" : "impact", width);
  if (!area || shape === "slam") {
    for (let d = 0.65; d < stop; d += 1.46)
      M.effect(
        x + d * ax,
        z + d * az,
        type,
        "impact",
        shape === "cone" ? 0.3 + (d / stop) * width * 0.36 : 0.46,
      );
  }
  function restore(n) {
    if (M.rules.noHeal) owner.charge = clamp(owner.charge + n, 100);
    else owner.hp = clamp(owner.hp + n, owner.max);
  }
  if (rider === "restore" || rider === "bloom") restore(pet ? 5 : 2);
  if (rider === "shield")
    owner.guard = Math.max(owner.guard, pet ? 0.4 : 0.145);
  if (rider === "vortex") owner.charge = clamp(owner.charge + 6, 100);
  let hits = 0;
  for (const b of M.mages) {
    if (!owner.hp || M.ended) break;
    if (allied(b,owner) || b === owner || !b.hp || b.guard > 0) continue;
    const dx = b.x - x,
      dz = b.z - z,
      along = dx * ax + dz * az,
      side = Math.abs(dx * az - dz * ax);
    if (area) {
      if (
        !centers.some(([u, v]) => Math.hypot(b.x - u, b.z - v) <= width + 0.36)
      )
        continue;
    } else if (
      along < -0.36 ||
      along > stop + 0.36 ||
      side >
        0.45 + width * (shape === "cone" ? Math.max(0, along) / distance : 1)
    )
      continue;
    const range = Math.hypot(dx, dz);
    if (range && obstruction(M, x, z, dx / range, dz / range, range).block)
      continue;
    if (b.mods?.dodge && M.rng() < b.mods.dodge) {
      M.effect(b.x, b.z, type, "blink");
      continue;
    }
    M.hurt(b, damage * (hits && !strong ? 0.68 : 1), owner, channel);
    if (!hits++ && owner.hp) {
      if (rider === "drain") restore(pet ? 3 : Math.min(5, damage * 0.18));
      if (rider === "charge") owner.charge = clamp(owner.charge + 4, 100);
    }
    M.effect(b.x, b.z, type, "impact", 1.14);
    if (!b.hp || b.guard > 0) continue;
    switch (rider) {
      case "shove":
      case "toss":
        displace(M, b, ax, az, rider === "toss" ? 2.35 : 1.35);
        break;
      case "snare":
        displace(M, b, -dx, -dz, 0.93);
        b.slow = Math.max(b.slow, 0.65);
        break;
      case "vortex":
        displace(M, b, cx - b.x, cz - b.z, 0.91);
        break;
      case "shock":
      case "bind":
      case "bloom":
        b.stun = Math.max(
          b.stun,
          strong ? 0.52 : rider === "bloom" ? 0.35 : 0.18,
        );
        break;
      case "grind":
        b.slow = Math.max(b.slow, 0.47);
        break;
      case "frost":
        b.slow = Math.max(b.slow, strong ? 2 : 1.25);
        break;
      case "scorch":
        b.burn = Math.max(b.burn, strong ? 2 : 1.3);
        b.source = owner;
        break;
    }
  }
  if (block) {
    block.hp -= damage;
    M.effect(block.x, block.z, type, block.hp <= 0 ? "break" : "impact");
  }
}

export function tickAttacks(M, dt) {
  if (!M.beastQueue?.length) return;
  M.beastQueue = M.beastQueue.filter((q) => {
    if (
      M.ended ||
      !q.owner.hp ||
      (!q.pet && q.owner.stun > 0) ||
      (q.pet ? M.pet !== q.m || q.id !== q.m.id : q.owner.form !== q.id)
    )
      return false;
    q.elapsed += dt;
    if (q.shape === "rush" || q.shape === "dive") {
      const progress = clamp((q.elapsed / q.delay - 0.4) / 0.6, 1);
      const clear = obstruction(M, q.x, q.z, q.ax, q.az, q.distance).stop;
      const travel = Math.max(0, clear - 0.83) * progress;
      if (travel > q.advanced) {
        displace(M, q.m, q.ax, q.az, travel - q.advanced);
        q.advanced = travel;
      }
    }
    if (q.elapsed + 1e-8 < q.delay) return true;
    deliver(M, q);
    return false;
  });
}
