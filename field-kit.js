import {allied} from "./squads.js";
import sheets from "./sheets.json" with { type: "json" };
const names = new Map(sheets.map((s) => [s.id, s.title]));
export const titleOf = (id) => names.get(id);
const group = (id) => Number(id?.slice(1, 3));
export const slots = {
  5: "Familiar",
  6: "Glider",
  8: "Condition",
  9: "Bolt",
  12: "Nova",
  13: "Focus",
  14: "Mantle",
};
// A mantle is a passive layered over the enrolled school, never an unlock.
const traits = [
  ["Burn damage +25%", "burnDmg", 0.25],
  ["Armour +8%", "armor", 0.08],
  ["One extra chain", "extraChain", 1],
  ["Blink cooldown −12%", "blinkCd", -0.12],
  ["Return 3 damage", "thorns", 3],
  ["Cast delay −8%", "cdr", -0.08],
  ["Drain 5% of damage", "lifesteal", 0.05],
  ["Crown gain +18%", "crownGain", 0.18],
  ["Movement +10%", "speed", 0.1],
];
const effects = {
  8: [
    "Ignite",
    "Chill",
    "Stun",
    "Venom damage",
    "Raise guard",
    "Delay enemy casts",
    "Arc to a second rival",
    "Refresh primary",
    "Drain vitality",
  ],
  9: [
    "Explosive hit",
    "Chill and pierce",
    "Chain to a rival",
    "Three missiles",
    "Pull inward",
    "Root",
    "Restore charge",
    "Poison burst",
    "Delay enemy Nova",
  ],
  12: [
    "Scorch",
    "Freeze",
    "Lightning strike",
    "Recharge",
    "Pull inward",
    "Venom burst",
    "Sanctuary",
    "Root",
    "Delay casts",
  ],
  14: traits.map((t) => t[0]),
};
const index = (id) => Number(id.slice(-2)) - 1;
export function imprint(id) {
  const g = group(id);
  if (!names.has(id) || !effects[g]) return;
  return (
    { 8: "Fourth hit", 9: "Fourth cast", 12: "Nova", 14: "Passive" }[g] +
    " · " +
    effects[g][index(id)]
  );
}
export function cleanKit(raw) {
  return Object.fromEntries(
    Object.keys(slots)
      .filter((k) => names.has(raw?.[k]) && group(raw[k]) === +k)
      .map((k) => [k, raw[k]]),
  );
}
export function applyKit(M, kit) {
  M.kit = cleanKit(kit);
  M.spellBursts = [];
  const id = M.kit[14];
  if (id) {
    const [, key, value] = traits[index(id)];
    M.me.mods[key] += value;
    M.flare = { id, at: M.time, x: M.me.x, z: M.me.z };
  }
  M.lessons = { x: M.me.x, z: M.me.z, steps: 0 };
}
function flash(M, id, x, z) {
  M.flare = { id, x, z, at: M.time };
  M.effect(x, z, M.me.type, "reaction", 1.65);
}
// Keep simultaneous condition, bolt and Nova cues independent of the HUD flare.
function burst(M, id, at, duration, extra = {}) {
  const queue = (M.spellBursts ??= []);
  if (queue.length >= 12) queue.shift();
  queue.push({ id, x: at.x, z: at.z, start: M.time, duration, ...extra });
}
function heal(M, n) {
  const p = M.me;
  if (M.rules.noHeal) p.charge = Math.min(100, p.charge + n);
  else p.hp = Math.min(p.max, p.hp + n);
}
function delay(a, t) {
  a.cd = Math.max(a.cd, t);
}
function burn(a, p, t) {
  a.source = p;
  a.burn = Math.max(a.burn, t);
}
function pull(M, a, p) {
  const d = Math.hypot(p.x - a.x, p.z - a.z);
  if (d > 0.1) M.move(a, (p.x - a.x) / d, (p.z - a.z) / d, Math.min(2, d));
}
function arc(M, a, p) {
  const b = M.mages.find(
    (b) =>
      b !== p && !allied(b,p) &&
      b !== a &&
      b.hp &&
      !b.guard &&
      Math.hypot(b.x - a.x, b.z - a.z) < 6,
  );
  if (b) {
    M.effect(b.x, b.z, 2, "impact", 1.8);
    M.hurt(b, 11, p, 2);
  }
}
export function empower(M, s) {
  const id = M.kit && (M.kit[9] || M.me.heroId);
  if (!id) return;
  s.imprint = id;
  s.flightArt ??= id;
  if (index(id) === 1) s.pierce = (s.pierce || 0) + 1;
  if (group(id) === 9 && index(id) === 3)
    for (const r of [-0.23, 0.23])
      M.shots.push({
        ...s,
        id: ++M.projectile,
        imprint: null,
        damage: s.damage * 0.42,
        ax: s.ax * Math.cos(r) - s.az * Math.sin(r),
        az: s.az * Math.cos(r) + s.ax * Math.sin(r),
      });
  flash(M, id, s.x, s.z);
}
export function impactArt(M, s) {
  if (s.flightArt)
    burst(M, s.flightArt, s, 0.38, { yaw: Math.atan2(s.ax, s.az) });
}
export function strike(M, s, a) {
  const p = M.me;
  if (!M.kit || s.owner !== p || a.guard || !a.hp || M.ended) return;
  const id = M.kit[8];
  if (id && (p.fieldHits = (p.fieldHits || 0) + 1) % 4 === 0) {
    flash(M, id, a.x, a.z);
    const target = [4, 7, 8].includes(index(id)) ? p : a;
    burst(
      M,
      id,
      target,
      [2, 2, 0.45, 0.82, 0.65, 1.6, 0.6, 0.64, 0.86][index(id)],
      { follow: M.mages.indexOf(target) },
    );
    [
      () => burn(a, p, 2),
      () => (a.slow = 2),
      () => (a.stun = 0.45),
      () => M.hurt(a, 12, p, -1),
      () => (p.guard = Math.max(0.65, p.guard)),
      () => delay(a, 1.6),
      () => arc(M, a, p),
      () => (p.cd = 0),
      () => heal(M, 8),
    ][index(id)]();
  }
  if (!s.imprint || !a.hp || M.ended) return;
  const n = index(s.imprint);
  flash(M, s.imprint, a.x, a.z);
  const native = group(s.imprint) === 14;
  s.imprint = null;
  if (native) {
    switch (n) {
      case 0:
        burn(a, p, 2);
        break;
      case 1:
        a.slow = Math.max(a.slow, 1.8);
        break;
      case 2:
        arc(M, a, p);
        break;
      case 3:
        pull(M, a, p);
        break;
      case 4:
        a.stun = Math.max(a.stun, 0.45);
        break;
      case 5:
        delay(a, 1.25);
        a.nova = Math.max(a.nova, 3);
        break;
      case 6:
        M.hurt(a, 9, p, -1);
        if (p.hp) heal(M, 5);
        break;
      case 7:
        p.charge = Math.min(100, p.charge + 10);
        break;
      case 8:
        for (let i = 0; i < 5; i++) M.move(a, s.ax, s.az, 0.4);
        a.slow = Math.max(a.slow, 1);
        break;
    }
    return;
  }
  [
    () => M.hurt(a, 10, p, 1),
    () => (a.slow = 1.8),
    () => arc(M, a, p),
    () => {},
    () => pull(M, a, p),
    () => (a.stun = 0.45),
    () => (p.charge = Math.min(100, p.charge + 10)),
    () => M.hurt(a, 13, p, -1),
    () => (a.nova = Math.max(a.nova, 3)),
  ][n]();
}
export function novaArt(M, reach) {
  const id = M.kit?.[12],
    p = M.me;
  if (!id) return;
  flash(M, id, p.x, p.z);
  burst(M, id, p, 1.05, { reach });
  const n = index(id);
  if (n === 3) p.charge = Math.min(100, p.charge + 14);
  if (n === 6) heal(M, 12);
  for (const a of M.mages) {
    if (M.ended) break;
    if (a === p || allied(a,p) || !a.hp || a.guard || Math.hypot(a.x - p.x, a.z - p.z) > reach)
      continue;
    [
      () => burn(a, p, 2.5),
      () => (a.slow = 2.4),
      () => M.hurt(a, 12, p, 2),
      () => {},
      () => pull(M, a, p),
      () => M.hurt(a, 14, p, -1),
      () => {},
      () => (a.stun = 0.6),
      () => delay(a, 2),
    ][n]();
  }
}
export function advance(M) {
  const q = M.lessons,
    p = M.me;
  if (!q || q.complete || !p.hp || M.ended) return;
  if (p.moving && Math.hypot(p.x - q.x, p.z - q.z) > 1) q.steps |= 1;
  if (p.casts) q.steps |= 2;
  if (p.didGlide) q.steps |= 4;
  if (p.didNova) q.steps |= 8;
  if (p.didSwap) q.steps |= 16;
  if (q.steps === 31) {
    q.complete = true;
    q.at = M.time;
    p.charge = Math.min(100, p.charge + 25);
    p.guard = Math.max(1, p.guard);
    M.effect(p.x, p.z, p.type, "convergence", 3);
    M.event("Field oath · +25 Crown · guard");
  }
}
export function lesson(M, touch, pad) {
  const q = M.lessons;
  if (!q) return;
  const key = (a, b, c) => (touch ? a : pad ? b : c);
  if (q.complete)
    return M.time - q.at < 2 ? "Oath fulfilled   +25 Crown   ·   Guard" : null;
  const i = [1, 2, 4, 8, 16].findIndex((b) => !(q.steps & b));
  const count = q.steps.toString(2).split("1").length - 1;
  return (
    count +
    "/5   " +
    [
      key("Drag left side", "Left stick", "WASD") +
        "  ·  Move inside the circle",
      "Hold " + key("Cast", "RT", "F") + "  ·  Auto-aim at a rival",
      key("Blink", "B", "Space") + "  ·  Dash and leave an echo",
      key("Nova", "X", "E") +
        (M.me.patterns
          ? "  ·  Unleash " + M.me.patterns[0]
          : "  ·  Blast nearby rivals"),
      key("Switch", "RB", "Q") + "  ·  Change element for combos",
    ][i]
  );
}
