import {beastAttack} from "./beast-attacks.js";
import { heroKit } from "./painted-roster.js";
import { applyKit, cleanKit, imprint } from "./field-kit.js";
import { sheet } from "./mods.js";
import sheets from "./sheets.json" with { type: "json" };
import arena from "./sheets-arena.json" with { type: "json" };
import { tickSite, siteHint } from "./sites.js";
const titles = new Map([...sheets, ...arena].map((s) => [s.id, s.title]));
export const groupOf = (id) => Number(id?.slice(1, 3));
const rank = (id) => Number(id.slice(-2)) - 1;
const code = (g, i) => "B" + String(g).padStart(2, "0") + "_0" + (i + 1);
const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
export const beast = (id) =>
  groupOf(id) === 4 || groupOf(id) === 5 || (groupOf(id) === 3 && rank(id) < 6);
const focus = [
  ["Longer casts", "range", 0.22],
  ["Stronger bolts", "dmg", 0.12],
  ["More armour", "armor", 0.1],
  ["Life drain", "lifesteal", 0.08],
  ["Faster bolts", "shotSpeed", 0.25],
  ["Faster Crown charge", "crownGain", 0.22],
  ["Wider Nova", "novaRadius", 0.18],
  ["Heal on defeat of a rival", "killHeal", 14],
  ["Faster casting", "cdr", -0.12],
];
const glide = [
  "Overcharge",
  "Veil",
  "Quick cast",
  "Ember burst",
  "Healing mist",
  "Long glide",
  "Frost pulse",
  "Radiance",
  "Root pulse",
];
const prizes = [
  "Power",
  "Crown charge",
  "Power and protection",
  "Instant cooldowns",
  "Healing",
  "Crown charge and Blink",
  "Faster casts",
  "Spell power",
  "Healing and charge",
];
const traits = [
  "Armoured",
  "Regenerating",
  "Swift",
  "Volatile",
  "Arcane",
  "Leeching",
  "Thorned",
  "Charged",
  "Heavy",
];
export function deployment(id) {
  if (!titles.has(id)) return;
  const g = groupOf(id),
    i = rank(id);
  if (imprint(id)) return imprint(id);
  if (g === 5)
    return (
      "Bond · " +
      [
        "Burn",
        "Restore",
        "Drain",
        "Charge",
        "Guard",
        "Shock",
        "Root",
        "Slow",
        "Gear field",
      ][i]
    );
  if (g === 6) return "Blink · " + glide[i];
  if (g === 13) return "Equip · " + focus[i][0];
  if (g === 10) return "Collect · " + prizes[i];
  if (beast(id)) return g === 3 ? "Challenge boss" : "Hunt · " + traits[i];
  return siteHint(id);
}
const patterns = [
  ["ring", "cross"],
  ["stream", "field"],
  ["meteors", "fan"],
  ["spiral", "stream"],
  ["field", "ring"],
  ["blink", "cross"],
];
function transform(m, id) {
  m.form = id;
  m.name = titles.get(id);
  const i = rank(id),
    boss = groupOf(id) === 3;
  m.hp = m.max = boss ? 245 + i * 6 : 80 + i * 5;
  if (boss) {
    m.patterns = patterns[i];
    m.cadence = 5 + i * 0.23;
    m.volleyAt = 2.4;
    m.warden = m.human ? 0 : 1;
    m.power = 0.82;
    m.tell = 1;
  }
  if (!m.human) m.baseType = m.type = boss ? [2, 0, 1, 2, 0, 2][i] : i % 3;
  if (groupOf(id) === 5) {
    m.mods ??= sheet();
    const [key, amount] = [
      ["burnDmg", 0.8],
      ["regen", 2],
      ["lifesteal", 0.14],
      ["crownGain", 0.4],
      ["armor", 0.18],
      ["extraChain", 1],
      ["thorns", 5],
      ["novaRadius", 0.24],
      ["cdr", -0.2],
    ][i];
    m.mods[key] += amount;
  } else if (!boss) {
    m.mods ??= sheet();
    if (i === 0) m.mods.armor += 0.18;
    if (i === 3) m.mods.novaDmg += 0.35;
    if (i === 4) m.mods.crownGain += 0.35;
    if (i === 5) m.mods.lifesteal += 0.14;
    if (i === 6) m.mods.thorns += 4;
    if (i === 8) m.hp = m.max += 34;
  }
  m.pace = boss ? 0.84 : [0.85, 1, 1.38, 1.15, 1.1, 1.28, 1, 0.98, 0.9][i];
}
// Default royal arenas have a consistent guardian, wildlife and landmarks.
// A specific Field Guide encounter or a saved loadout always takes priority.
const realms = [
  {2:7,4:1,7:2,10:2,11:2,15:9,16:9,17:1,18:1},
  {2:3,4:3,7:1,10:6,11:3,15:3,16:3,17:9,18:4},
  {2:2,4:4,7:3,10:4,11:4,15:2,16:2,17:5,18:2},
];
export function deploy(M, selected, possess = false, saved = {}) {
  const kit = { ...heroKit(M.me.heroId), ...cleanKit(saved) };
  const p = M.me,
    g = groupOf(selected),
    i = selected ? rank(selected) : 0;
  const region = M.royale ? realms[M.arena] : null;
  const pick = (n, count = 9) =>
    g === n ? selected : kit[n] || code(n, region?.[n] ? region[n]-1 : Math.floor(M.rng() * count));
  const boss = g === 3 && i < 6 ? selected : code(3, region ? M.arena : Math.floor(M.rng() * 6));
  const wild = pick(4);
  if (possess && beast(selected)) {
    const vitality = p.max;
    transform(p, selected);
    // Player bosses keep their techniques and larger hitbox, with solo-scale health.
    p.hp = p.max = vitality + (p.patterns ? 30 : p.max - 110);
  }
  const rivals = [boss, wild, code(4, region ? [8,7,4][M.arena] : (rank(wild) + 4) % 9)];
  if(!M.expedition?.size)rivals.forEach((id, k) => {
    const a = M.mages[[8, 1, 15][k]];
    if (id === p.form || a.warden || (k === 0 && M.night)) return;
    const scale = a.max / 104;
    transform(a, id);
    a.hp = a.max = Math.round(a.max * scale);
    if (selected === id && M.expedition?.guardian !== id) {
      a.x = 0;
      a.z = 18.5;
    }
  });
  p.focusId = pick(13);
  p.gliderId = pick(6);
  const [, key, value] = focus[rank(p.focusId)];
  p.mods ??= sheet();
  p.mods[key] += value;
  M.pet = { id: pick(5), x: p.x - 1.6, z: p.z, ready: 1, yaw: Math.PI };
  if (p.form === M.pet.id) M.pet.id = code(5, (i + 1) % 9);
  applyKit(M, { ...kit, [g]: selected });
  p.mods.armor = Math.min(0.6, p.mods.armor);
  p.mods.cdr = Math.max(0.35, p.mods.cdr);
  M.sites = [];
  const feature =
    selected && !imprint(selected) && !beast(selected) && ![6, 13].includes(g)
      ? selected
      : null;
  const pool = [1, 2, 7, 10, 11, 15, 16, 17, 18].map((n) =>
    n === 1 ? "B01_09" : pick(n),
  );
  pool.push(code(3, 6 + Math.floor(M.rng() * 3)));
  // One arcane siege engine per field, matched to the realm when there is one.
  pool.push(code(19, region ? [5, 2, 1][M.arena] ?? 0 : Math.floor(M.rng() * 9)));
  const ids = [
    feature || pool.splice(Math.floor(M.rng() * pool.length), 1)[0],
    ...pool.filter(
      (id) => id !== feature && !(g === 3 && feature && groupOf(id) === 3),
    ),
  ];
  for (const [j, id] of ids.entries()) {
    for (let k = 0; k < 80; k++) {
      const angle = (j === 0 && !feature ? 0.21 : 0) + j * 2.4 + k * 0.52,
        r = j === 0 ? 21.3 : 5 + ((j * 7 + k * 3) % 18);
      const s = {
        id,
        x: r * Math.sin(angle),
        z: r * Math.cos(angle),
        hp: 100,
        ready: 0,
        title: titles.get(id),
      };
      if (
        [...M.walls, ...M.mages, ...M.loot, ...M.seals, ...M.sites].every(
          (b) => distance(s, b) > 2.85,
        )
      ) {
        M.sites.push(s);
        break;
      }
    }
  }
  if (g === 6) p.glideUntil = 2;
  M.event(selected ? titles.get(selected) : titles.get(M.pet.id) + " bonded");
}
function restore(M, p, n) {
  if (M.rules.noHeal) p.charge = Math.min(100, p.charge + n);
  else p.hp = Math.min(p.max, p.hp + n);
}
function collect(M, s) {
  const p = M.me,
    i = rank(s.id);
  if (distance(p, s) > 1.55) return;
  if ([0, 2, 7].includes(i)) p.level = Math.min(5, p.level + 1);
  if ([1, 5, 8].includes(i))
    p.charge = Math.min(100, p.charge + (i === 1 ? 100 : 45));
  if (i === 2) p.guard = Math.max(p.guard, 3);
  if (i === 3) p.nova = p.cd = p.invokeCd = 0;
  if (i === 3 || i === 5) p.blink = 0;
  if (i === 4 || i === 8) restore(M, p, 50);
  if (i === 6) p.mods.cdr *= 0.9;
  s.activated=M.time;
  s.hp = 0;
  M.effect(s.x, s.z, p.type, "loot", 2);
  M.event(s.title + " · " + prizes[i]);
}
export function launchGlider(M, p) {
  const i = rank(p.gliderId);
  p.glideAt = M.time;
  p.didGlide = true;
  p.glideUntil = M.time + (i === 5 ? 1.65 : 1);
  if (i === 0) p.charge = Math.min(100, p.charge + 9);
  if (i === 1) p.guard += 0.35;
  if (i === 2) p.cd = p.invokeCd = 0;
  if (i === 4) restore(M, p, 6);
  if (i === 7) p.nova = Math.max(0, p.nova - 1.2);
  for (const a of M.mages)
    if (a !== p && a.hp && distance(a, p) < 5) {
      if (i === 3) {
        a.burn = 1.5;
        a.source = p;
      }
      if (i === 6) a.slow = 1.5;
      if (i === 8) a.stun = 0.42;
    }
}
export function tickExpedition(M, dt) {
  const p = M.me,
    t = M.time,
    f = M.pet;
  if (!p.hp || M.ended) return;
  for (const s of M.sites) {
    if (s.hp <= 0) continue;
    if (groupOf(s.id) === 10) collect(M, s);
    else tickSite(M, s, dt);
    if (!p.hp || M.ended) return;
  }
  const b = M.nearest(p, 12),
    i = rank(f.id);
  const k = 1 - Math.exp(-dt * 7);
  f.x += k * (p.x - 1.55 - f.x);
  f.z += k * (p.z + 0.65 - f.z);
  f.yaw = b ? Math.atan2(b.x - f.x, b.z - f.z) : p.yaw;
  if (b && t >= f.ready) {
    f.ready = t + (i === 8 ? 1.35 : 2.9);
    f.activated = t;
    const assist=f.assistUntil>t;
    beastAttack(M,f,Math.sin(f.yaw),Math.cos(f.yaw),(i===5?10:6)*(f.power??1)*(assist?1.5:1));
    if(assist){
      f.assistUntil=0;
      M.event(titles.get(f.id)+" · Combo assist");
    }
  }
  for (const a of M.mages)
    if (a.hp && a.form) {
      const n = rank(a.form);
      if (groupOf(a.form) === 3) {
        if (a.hp < a.max * 0.45 && !a.enraged) {
          a.enraged = true;
          a.cadence *= 0.65;
          a.power = 1.05;
          M.effect(a.x, a.z, a.type, "warning", 2);
          M.event(a.name + " enraged");
        }
      } else if (groupOf(a.form) !== 4) continue;
      else if (n === 1) a.hp = Math.min(a.max, a.hp + dt * 1.8);
      else if (n === 7) a.charge = Math.min(100, a.charge + dt * 3);
    }
}
