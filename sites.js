import { sheet } from "./mods.js";

// State belongs to the deployed object. Two copies never share a cooldown,
// capture timer or durability. All positions, timers and damage use Match units.
const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const charge = (m, n) => (m.charge = Math.min(100, m.charge + n));
const guard = (m, n) => (m.guard = Math.max(m.guard, n));
const heal = (g, n) => {
  if (g.rules.noHeal) return charge(g.me, n);
  g.me.hp = Math.min(g.me.max, g.me.hp + n);
};
const rank = (m) => (m.level < 5 ? m.level++ : charge(m, 25));
const cleanse = (m) => (m.slow = m.burn = m.stun = 0);
const walk = (g, m, d) => g.move(m, Math.sin(m.yaw), Math.cos(m.yaw), d);
function shift(g, s, m, d) {
  const r = distance(s, m);
  if (r < 0.01) return d > 0 && walk(g, m, d);
  g.move(m, (m.x - s.x) / r, (m.z - s.z) / r, Math.max(-r, d));
}
function neutral(g, m, n, element = -1) {
  g.hurt(m, n, null, element, false, true);
}
function pulse(g, s, r, fn) {
  for (const enemy of g.mages) {
    if (g.ended) break;
    if (enemy !== g.me && enemy.hp && distance(enemy, s) <= r) fn(enemy);
  }
}
function field(g, s, type, radius) {
  g.fields.push({
    x: s.x,
    z: s.z,
    type,
    radius,
    age: 0,
    left: 2.4,
    pulse: 0,
    owner: g.me.i,
    power: 0.7,
  });
}
function intercept(g, s, r, reflect = false) {
  let count = 0;
  g.shots = g.shots.filter((b) => {
    if (b.owner === g.me || distance(b, s) > r) return true;
    count++;
    if (!reflect) return false;
    const len = distance(b.owner, b) || 1;
    b.ax = (b.owner.x - b.x) / len;
    b.az = (b.owner.z - b.z) / len;
    b.owner = g.me;
    b.id = ++g.projectile;
    b.left = 18;
    return true;
  });
  return count;
}
function bolt(g, s, target, type, damage) {
  const len = distance(target, s) || 1;
  g.shots.push({
    id: ++g.projectile,
    x: s.x,
    z: s.z,
    ax: (target.x - s.x) / len,
    az: (target.z - s.z) / len,
    type,
    damage,
    left: 12,
    speed: 17,
    owner: g.me,
  });
}
const boon = (hint, delay, apply, extra = {}) => ({
  hint,
  delay,
  apply,
  radius: 2.2,
  ...extra,
});
const trap = (hint, delay, radius, apply) => ({
  hint,
  delay,
  apply,
  radius,
  trap: true,
});
const siege = (hint, delay, type, damage, after) =>
  boon(
    hint,
    delay,
    (g, s, m) => {
      const target = g.nearest(s, 15, m);
      if (!target) return charge(m, 5);
      bolt(g, s, target, type, damage);
      after(g, s, target);
    },
    { radius: 2.4 },
  );
const cover = (hint, delay, apply) => boon(hint, delay, apply, { solid: true });
const forge = (hint, key, bonus, cap) =>
  boon(hint, 0, (g, s, m) => {
    m.mods = { ...(m.mods || sheet()) };
    m.mods[key] = Math.max(m.mods[key], Math.min(cap, m.mods[key] + bonus));
  });

// A zero delay consumes the object. Offensive wards are claimed by the
// local wizard, while environmental traps affect every combatant.
const effects = {
  B01_09: boon("Sanctuary · heal and cleanse", 8, (g, s, m) => {
    heal(g, 25);
    cleanse(m);
  }),
  B02_01: trap("Spikes · knockback", 3, 1.5, (g, s, m) => {
    neutral(g, m, 16);
    shift(g, s, m, 2);
  }),
  B02_02: trap("Vent · burning", 4, 1.8, (g, s, m) => neutral(g, m, 10, 1)),
  B02_03: trap("Mine · frost burst", 0, 2, (g, s) => {
    for (const a of g.mages)
      if (a.hp && distance(s, a) < 3) neutral(g, a, 19, 0);
  }),
  B02_04: trap("Pylon · chain shock", 4, 3.8, (g, s, m) =>
    neutral(g, m, 11, 2),
  ),
  B02_05: trap("Acid · vitality and Crown drain", 3, 2, (g, s, m) => {
    neutral(g, m, 8);
    m.charge = Math.max(0, m.charge - 12);
  }),
  B02_06: trap("Snare · pulled inward", 5, 3, (g, s, m) => {
    shift(g, s, m, -3);
    m.stun = Math.max(m.stun, 0.55);
  }),
  B02_07: cover("Barricade · brace", 6, (g, s, m) => guard(m, 0.75)),
  B02_08: trap("Sentry · dodge the strike", 3, 6, (g, s, m) =>
    g.hazards.push({ x: m.x, z: m.z, left: 0.95, storm: true }),
  ),
  B02_09: trap("Canister · blast", 0, 2, (g, s) => {
    for (const a of g.mages)
      if (a.hp && distance(s, a) < 4) {
        neutral(g, a, 23);
        shift(g, s, a, 3);
      }
  }),
  B03_07: trap("Storm wall · repulsion", 2, 2.8, (g, s, m) => {
    shift(g, s, m, 4);
    neutral(g, m, 9);
  }),
  B03_08: boon("Dome · guard and Crown", 9, (g, s, m) => {
    guard(m, 1.5);
    charge(m, 25);
  }),
  B03_09: trap("Rift · gravity well", 2.5, 4, (g, s) => {
    for (const a of g.mages)
      if (a.hp && distance(s, a) < 4.5) {
        shift(g, s, a, -2.8);
        neutral(g, a, 7, 0);
      }
  }),
  B07_01: cover("Spire · +30 Crown", 7, (g, s, m) => charge(m, 30)),
  B07_02: cover("Bastion · guard and cleanse", 8, (g, s, m) => {
    guard(m, 1.4);
    cleanse(m);
  }),
  B07_03: boon("Cask · full Crown", 0, (g, s, m) => charge(m, 100)),
  B07_04: boon("Relic · power and healing", 0, (g, s, m) => {
    rank(m);
    heal(g, 10);
  }),
  B07_05: cover("Bramble · root nearby rivals", 5, (g, s) =>
    pulse(g, s, 4, (a) => (a.stun = Math.max(a.stun, 0.85))),
  ),
  B07_06: cover("Block · reinforce cover", 9, (g, s) => {
    s.hp = Math.min(150, s.hp + 30);
    guard(g.me, 0.5);
  }),
  B07_07: boon("Obelisk · Nova ready", 7, (g, s, m) => (m.nova = 0)),
  B07_08: cover("Gargoyle · stun and repel", 6, (g, s) =>
    pulse(g, s, 5, (a) => {
      shift(g, s, a, 2);
      a.stun = Math.max(a.stun, 0.45);
    }),
  ),
  B07_09: cover("Palisade · spikes erupt", 4, (g, s) =>
    pulse(g, s, 3, (a) => g.hurt(a, 14, g.me)),
  ),
  B11_01: boon("Launch · leap ahead", 4, (g, s, m) => {
    walk(g, m, 5);
    guard(m, 0.5);
  }),
  B11_02: boon("Gate · cross the arena", 6, (g, s, m) => {
    if (Math.hypot(m.x, m.z) < 3) walk(g, m, 8);
    else g.move(m, -2 * m.x, -2 * m.z, 1);
    guard(m, 1);
  }),
  B11_03: boon("Runway · forward dash", 2.5, (g, s, m) => walk(g, m, 3.2)),
  B11_04: boon("Vent · radial gust", 5, (g, s, m) => {
    shift(g, s, m, 3);
    pulse(g, s, 4, (a) => shift(g, s, a, 4));
  }),
  B11_05: boon("Lift · evade incoming fire", 5, (g, s, m) => {
    intercept(g, s, 4);
    guard(m, 1.2);
  }),
  B11_06: boon("Zipline · pull toward center", 4, (g, s, m) => {
    if (Math.hypot(m.x, m.z) < 1) walk(g, m, 6);
    else shift(g, { x: 0, z: 0 }, m, -7);
  }),
  B11_07: boon("Beacon · Blink ready", 4, (g, s, m) => {
    m.blink = 0;
    charge(m, 8);
  }),
  B11_08: boon("Shroud · cleanse and evade", 10, (g, s, m) => {
    cleanse(m);
    guard(m, 2.2);
  }),
  B11_09: boon("Spore · bounce and heal", 4, (g, s, m) => {
    shift(g, s, m, 4.5);
    heal(g, 8);
  }),
  B15_01: boon("Bubble · guard", 8, (g, s, m) => guard(m, 2.5)),
  B15_02: cover("Pyre wall · flame field", 7, (g, s) => field(g, s, 1, 3)),
  B15_03: cover("Ice wall · frost field", 7, (g, s) => field(g, s, 0, 3)),
  B15_04: boon("Lightning ward · chain field", 7, (g, s) =>
    field(g, s, 2, 3.5),
  ),
  B15_05: boon("Mirror · return bolts", 4, (g, s, m) => {
    intercept(g, s, 5, true);
    guard(m, 0.55);
  }),
  B15_06: boon("Ward · heal and guard", 8, (g, s, m) => {
    heal(g, 14);
    guard(m, 1);
  }),
  B15_07: cover("Thorns · damage and slow", 5, (g, s) =>
    pulse(g, s, 4, (a) => g.hurt(a, 10, g.me, 0, true)),
  ),
  B15_08: boon("Stasis · freeze rivals", 8, (g, s) => {
    intercept(g, s, 4);
    pulse(g, s, 4, (a) => (a.stun = Math.max(a.stun, 1.2)));
  }),
  B15_09: cover("Earth · rebuild and brace", 8, (g, s, m) => {
    s.hp = Math.max(s.hp, 100);
    guard(m, 1);
  }),
  B16_01: boon("Sentry · seek a rival", 3, (g, s, m) => {
    const target = g.nearest(s, 10, m);
    if (target) bolt(g, s, target, m.type, 16);
    else charge(m, 10);
  }),
  B16_02: boon("Forge · ignite rivals", 5, (g, s) =>
    pulse(g, s, 6, (a) => g.hurt(a, 9, g.me, 1, true)),
  ),
  B16_03: boon("Frost · slow rivals", 4, (g, s) =>
    pulse(g, s, 7, (a) => g.hurt(a, 6, g.me, 0, true)),
  ),
  B16_04: boon("Tesla · chain bolt", 4, (g, s, m) => {
    const target = g.nearest(s, 9, m);
    if (target) bolt(g, s, target, 2, 14);
    else guard(m, 0.75);
  }),
  B16_05: boon("Void eye · siphon vitality", 6, (g, s) =>
    pulse(g, s, 5, (a) => {
      const before = a.hp;
      g.hurt(a, 8, g.me);
      if (g.me.hp) heal(g, before - a.hp);
    }),
  ),
  B16_06: boon("Radiance · heal and charge", 6, (g, s, m) => {
    heal(g, 12);
    charge(m, 15);
  }),
  B16_07: boon("Roots · drag rivals inward", 5, (g, s) =>
    pulse(g, s, 6, (a) => {
      shift(g, s, a, -2);
      a.slow = Math.max(a.slow, 1.8);
    }),
  ),
  B16_08: boon(
    "Chrono · reset cooldowns",
    10,
    (g, s, m) => (m.cd = m.blink = m.nova = m.invokeCd = 0),
  ),
  B16_09: boon("Granite · shockwave", 6, (g, s) =>
    pulse(g, s, 5, (a) => {
      shift(g, s, a, 3.5);
      g.hurt(a, 11, g.me);
    }),
  ),
  B17_01: boon(
    "Capture · full Crown",
    15,
    (g, s, m) => {
      charge(m, 100);
      guard(m, 1);
    },
    { hold: 1.25 },
  ),
  B17_02: boon("Extract · retreat to center", 10, (g, s, m) => {
    shift(g, { x: 0, z: 0 }, m, -32);
    guard(m, 1.5);
  }),
  B17_03: boon("Harvest · +45 Crown", 8, (g, s, m) => charge(m, 45), {
    hold: 0.65,
  }),
  B17_04: boon("Altar · renew second wind", 0, (g, s, m) => {
    m.secondWind = false;
    heal(g, 35);
  }),
  B17_05: boon("Supply · two shards", 0, (g, s) => {
    for (const side of [-1, 1])
      g.loot.push({
        x: s.x + side,
        z: s.z,
        kind: side < 0 && !g.rules.noHeal ? "heal" : "power",
      });
  }),
  B17_06: boon("Siphon · steal Crown", 6, (g, s, m) =>
    pulse(g, s, 7, (a) => {
      const n = Math.min(a.charge, 20, 100 - m.charge);
      a.charge -= n;
      charge(m, n);
    }),
  ),
  B17_07: boon(
    "Tribute · 20 Crown for power",
    0,
    (g, s, m) => {
      m.charge -= 20;
      rank(m);
      guard(m, 1);
    },
    { cost: 20 },
  ),
  B17_08: boon(
    "Beacon · Crown and Nova",
    12,
    (g, s, m) => {
      charge(m, 100);
      m.nova = 0;
    },
    { hold: 2 },
  ),
  B17_09: boon("Dispel · clear nearby storms", 6, (g, s, m) => {
    g.hazards = g.hazards.filter((h) => distance(h, s) > 9);
    guard(m, 1.25);
  }),
  B18_01: forge("Forge · spell damage", "dmg", 0.12, 2),
  B18_02: boon("Cauldron · cleanse and restore", 0, (g, s, m) => {
    cleanse(m);
    heal(g, 45);
  }),
  B18_03: boon("Dismantle · bolts into Crown", 5, (g, s, m) =>
    charge(m, 10 + intercept(g, s, 7) * 12),
  ),
  B18_04: forge("Carve · stronger reactions", "combo", 8, 40),
  B18_05: boon("Infuse · +15 max vitality", 0, (g, s, m) => {
    m.max += 15;
    heal(g, 15);
  }),
  B18_06: boon("Lectern · invoke ready", 6, (g, s, m) => {
    m.invokeCd = 0;
    charge(m, 25);
  }),
  B18_07: forge("Recycle · armor", "armor", 0.08, 0.6),
  B18_08: boon(
    "Transmute · 25 Crown for healing",
    6,
    (g, s, m) => {
      m.charge -= 25;
      heal(g, 40);
    },
    { cost: 25 },
  ),
  B18_09: forge("Workbench · faster bolts", "shotSpeed", 0.2, 2),
  // Arcane siege engines (bolt element 0 frost, 1 ember, 2 storm): stand at the engine to crew it. Each volley fires at
  // the nearest rival in range, then the engine reloads.
  B19_01: siege("Mana Mortar · arcane shell", 4, 2, 20, (g, s, t) =>
    pulse(g, t, 2.5, (a) => a !== t && g.hurt(a, 8, g.me, 2, true)),
  ),
  B19_02: siege("Catapult · magma boulder", 5, 1, 22, (g, s, t) =>
    field(g, t, 1, 2.6),
  ),
  B19_03: siege("Trebuchet · glacier drop", 6, 0, 26, (g, s, t) =>
    (t.slow = Math.max(t.slow || 0, 1.5)),
  ),
  B19_04: siege("Ballista · storm bolt", 3, 2, 16, (g, s, t) => {
    const next = g.nearest(t, 6, g.me);
    if (next && next !== t) bolt(g, t, next, 2, 10);
  }),
  B19_05: siege("Siege ram · void charge", 5, 2, 18, (g, s, t) =>
    shift(g, s, t, 3.5),
  ),
  B19_06: siege("Light cannon · radiant beam", 5, 1, 18, (g) => heal(g, 8)),
  B19_07: siege("Bramble golem · root", 6, 0, 14, (g, s, t) =>
    (t.stun = Math.max(t.stun, 0.9)),
  ),
  B19_08: siege("Chrono mortar · time shell", 5, 0, 16, (g, s, t) => {
    t.slow = Math.max(t.slow || 0, 2);
    g.me.cd = 0;
  }),
  B19_09: siege("Bastion breaker · seismic drill", 6, 1, 20, (g, s, t) =>
    pulse(g, t, 3, (a) => (a.stun = Math.max(a.stun, 0.5))),
  ),
};
export const siteHint = (id) => effects[id]?.hint;
export function tickSite(g, s, dt) {
  const e = effects[s.id],
    m = g.me;
  if (!e || s.hp <= 0 || !m.hp || g.ended) return;
  s.solid = !!e.solid;
  if (g.time < s.ready) return;
  const playerRange = distance(s, m);
  const target = e.trap ? g.nearest(s, e.radius) : m;
  if (!target || distance(s, target) > e.radius) {
    s.progress = 0;
    s.prompted = false;
    return;
  }
  if (e.cost && m.charge < e.cost) {
    if (!s.prompted) g.event("Requires " + e.cost + " Crown");
    s.prompted = true;
    return;
  }
  if (e.hold) {
    const contested = g.nearest(s, e.radius, m);
    if (!s.prompted || s.contested !== !!contested)
      g.event(
        contested ? "Contested · clear rivals" : "Hold for " + e.hold + "s",
      );
    s.prompted = true;
    s.contested = !!contested;
    s.progress = contested ? 0 : (s.progress || 0) + dt;
    if (s.progress < e.hold) return;
  }
  s.ready = g.time + e.delay;
  s.activated = g.time;
  s.progress = 0;
  s.prompted = false;
  if (!e.delay) s.hp = 0;
  if (!e.trap || target === m || playerRange < e.radius) g.event(e.hint);
  g.effect(s.x, s.z, e.trap ? 1 : m.type, e.trap ? "nova" : "loot", e.radius);
  e.apply(g, s, target);
  if (!m.hp && m.place && g.cause === "Meteor fall")
    g.cause = m.cause = e.hint.split(" · ")[0];
}
