// Reads a match once per frame and turns it into things worth telling the
// player. Works on the live simulation and on room snapshots, where every
// object is new each time, and derives what older matches do not record.
import { dist } from "./sim.js";
const stores = new WeakMap();
const reactions = ["", "Thermal shock", "Conductive ice", "Plasma flare"];
export const reactionOf = (text) => Math.max(0, reactions.indexOf(text));
// True the first time an effect is seen. Snapshots are matched by place and birth.
export function firstSeen(store, M, e) {
  if (typeof M.tick === "function") {
    if (store.seen.has(e)) return false;
    store.seen.add(e);
    return true;
  }
  const birth = Math.round((M.time - e.age) * 12),
    id = [e.kind, e.x, e.z, e.value ?? ""].join();
  const old = store.marks.get(id);
  store.marks.set(id, birth);
  if (store.marks.size > 400) store.marks.delete(store.marks.keys().next().value);
  return old === undefined || Math.abs(old - birth) > 2;
}
export const seen = () => ({ seen: new WeakSet(), marks: new Map() });
const ownerOf = (M, s) => (typeof s.owner === "number" ? M.mages[s.owner] : s.owner);

function open(M) {
  return {
    ...seen(),
    feed: [],
    dead: new Set(M.mages.filter((a) => !a.hp).map((a) => a.i)),
    kills: M.mages.map((a) => a.kills),
    shots: new Map(),
    told: new Set(),
    toasts: [],
    toast: null,
    call: null,
    calls: [],
    arcs: [],
    numbers: [],
    fallen: [],
    abilities: {},
    clock: 0,
    last: performance.now(),
    damage: M.me.damage || 0,
    combo: M.me.combo || 0,
    streak: M.me.streak || 0,
    chain: M.me.chain || 0,
    ownStreak: 0,
    ownChain: 0,
    streakAt: -99,
    chainAt: -99,
    steps: M.me.moonsteps || 0,
    full: M.me.charge >= 100,
    readyAt: -9,
    trail: M.me.hp,
    hold: 0,
    hint: false,
  };
}
const streakNames = ["", "", "Twin fall", "Triple fall", "Moonslayer", "Eclipse incarnate"];
export function watch(M, coached) {
  let s = stores.get(M);
  if (!s) stores.set(M, (s = open(M)));
  const now = performance.now(),
    dt = Math.min(0.1, (now - s.last) / 1000),
    m = M.me;
  s.last = now;
  s.clock += dt;
  s.dt = dt;

  // Eliminations.
  let mine = null;
  for (const a of M.mages)
    if (!a.hp && !a.absent && !s.dead.has(a.i)) {
      s.dead.add(a.i);
      const named = M.mages.filter((b) => b !== a && b.name === a.cause);
      const k = named.find((b) => b.kills > s.kills[b.i]) ?? named[0];
      s.feed.unshift({
        t: M.time,
        killer: k ? k.i : -1,
        victim: a.i,
        type: k ? k.type : -1,
        cause: k ? "bolt" : a.cause === "Meteor fall" ? "meteor" : "eclipse",
        streak: 1,
      });
      s.feed.length = Math.min(6, s.feed.length);
      if (k === m) {
        mine = a;
        s.fallen.push({ x: a.x, z: a.z, age: 0 });
      }
    }
  M.mages.forEach((a, i) => (s.kills[i] = a.kills));
  s.list = M.feed ?? s.feed;

  const call = (title, sub, tint, icon) => {
    if (coached) return;
    s.calls.push({ title, sub, tint, icon, age: 0 });
    if (s.calls.length > 2) s.calls.shift();
  };
  // Streaks and chains come from the simulation when it keeps them.
  let streak = M.time < (m.streakUntil ?? Infinity) ? m.streak : 0,
    chain = M.time < (m.chainUntil ?? Infinity) ? m.chain : 0;
  if (streak === undefined) {
    if (mine) {
      s.ownStreak = M.time - s.streakAt < 12 ? s.ownStreak + 1 : 1;
      s.streakAt = M.time;
    }
    streak = M.time - s.streakAt < 12 ? s.ownStreak : 0;
  }
  if (streak > s.streak && streak > 1)
    call(streakNames[Math.min(5, streak)], streak + " eliminations in a row", "gold", "kill");
  else if (mine) call("Vanquished", mine.name, "gold", "skull");
  s.streak = streak;
  const label = M.events.find((e) => reactionOf(e.text))?.text ?? "";
  if (m.combo > s.combo) {
    s.ownChain = M.time - s.chainAt < 5 ? s.ownChain + 1 : 1;
    s.chainAt = M.time;
    s.reaction = { name: label, t: M.time };
  }
  s.combo = m.combo;
  if (chain === undefined) chain = M.time - s.chainAt < 5 ? s.ownChain : 0;
  if (chain > s.chain && chain > 1) call("Chain ×" + chain, label || "Elemental combo", "school", "star");
  s.chain = chain;
  if ((m.moonsteps || 0) > s.steps) call("Moonstep", "Blink returned", "ward", "blink");
  s.steps = m.moonsteps || 0;
  const full = m.charge >= 100;
  if (full && !s.full) s.readyAt = s.clock;
  s.full = full;

  // Messages that are not shown anywhere else wait their turn.
  for (const e of [...M.events].reverse()) {
    const key = e.t + e.text;
    if (s.told.has(key)) continue;
    s.told.add(key);
    if (s.told.size > 80) s.told.delete(s.told.values().next().value);
    if (M.time - e.t > 2.5 || reactionOf(e.text) || e.text === M.omen?.name || /^(Vanquished|Echo awakened|Streak ×)/.test(e.text) || / Crown$/.test(e.text)) continue;
    if (e.text === m.casting?.name || m.moves?.some?.((v) => v?.name === e.text)) continue;
    s.toasts.push({ text: e.text, age: 0, wait: 0, long: 1.7 });
  }
  if (!s.hint) {
    s.hint = true;
    if (!coached && !M.objective && !M.round && M.time < 3)
      s.toasts.push(
        { text: "Hold a gold seal to charge your Crown", age: 0, wait: -9, long: 3 },
        { text: "Switch school, then strike again to combine", age: 0, wait: -9, long: 3 },
      );
  }
  for (const q of s.toasts) q.wait += dt;
  s.toasts = s.toasts.filter((q) => q.wait < 5).slice(-3);
  if (s.toast && (s.toast.age += dt) > (s.toasts.length ? Math.min(1.4, s.toast.long) : s.toast.long) + 0.25) s.toast = null;
  if (s.call && (s.call.age += dt) > (s.calls.length ? 0.9 : 2)) s.call = null;
  s.call ??= s.calls.shift() ?? null;

  // Hits: numbers, and where each one that landed on the player came from.
  const alive = new Set(M.shots.map((q) => q.id));
  let dealt = m.damage - s.damage;
  s.damage = m.damage;
  for (const e of M.fx) {
    if (e.kind !== "number" || !firstSeen(s, M, e)) continue;
    const victim = M.mages[e.victim],
      own = e.victim === m.i,
      by = !own && dealt >= e.value - 1.5;
    if (by) dealt -= e.value;
    const reacted = M.fx.find(
      (f) => f.kind === "reaction" && Math.abs(f.age - e.age) < 0.03 && Math.abs(f.x - e.x) + Math.abs(f.z - e.z) < 0.2,
    );
    s.numbers.unshift({
      x: e.x,
      z: e.z,
      victim: e.victim,
      value: e.value,
      own,
      by,
      age: 0,
      lift: 0,
      type: e.element ?? reacted?.type ?? (victim?.marked > 0 ? victim.mark : by ? m.type : -1),
      label: !by
        ? ""
        : reacted
          ? (s.reaction && M.time - s.reaction.t < 0.3 && s.reaction.name) || "Combo"
          : e.value >= 50
            ? "Resonance"
            : e.value >= 26
              ? "Critical"
              : "",
    });
    if (own) {
      let from = M.mages[e.from];
      if (!from) {
        let near = 4.5;
        for (const [id, p] of s.shots) {
          const d = Math.hypot(p.x - m.x, p.z - m.z);
          if (d < near && !alive.has(id)) {
            near = d;
            from = p.owner;
          }
        }
      }
      from ??= M.mages[M.fields.find((f) => f.owner !== m.i && dist(f, m) < f.radius)?.owner];
      if (from && from !== m) {
        const old = s.arcs.find((a) => a.from === from.i);
        if (old) Object.assign(old, { age: 0, power: Math.min(1, old.power + 0.2) });
        else s.arcs.push({ from: from.i, x: from.x, z: from.z, age: 0, power: Math.min(1, 0.5 + e.value / 60) });
      }
    }
  }
  for (const n of s.numbers) n.age += dt;
  s.numbers = s.numbers.filter((n, i) => n.age < 0.95 && i < 26);
  for (const a of s.arcs) {
    a.age += dt;
    const b = M.mages[a.from];
    if (b?.hp) Object.assign(a, { x: b.x, z: b.z });
  }
  s.arcs = s.arcs.filter((a) => a.age < 1.4);
  for (const f of s.fallen) f.age += dt;
  s.fallen = s.fallen.filter((f) => f.age < 0.9);
  // Remember hostile bolts so the next hit can be traced to its caster.
  for (const id of s.shots.keys()) if (!alive.has(id)) s.shots.delete(id);
  for (const q of M.shots) {
    const owner = ownerOf(M, q);
    if (!owner || owner === m) continue;
    const p = s.shots.get(q.id);
    if (p) Object.assign(p, { x: q.x, z: q.z, owner });
    else s.shots.set(q.id, { x: q.x, z: q.z, owner });
  }
  // The pale trail behind lost vitality drains after a beat.
  if (s.trail <= m.hp) {
    s.trail = m.hp;
    s.hold = 0;
  } else if ((s.hold += dt) > 0.45) s.trail = Math.max(m.hp, s.trail - m.max * 0.9 * dt);

  // The name of the move just cast.
  const cast = m.casting,
    key = cast && cast.until > M.time ? cast.id + "@" + cast.until : null;
  if (key && s.move?.key !== key) {
    const mv = m.moves?.find?.((v) => v && v.id === cast.id);
    s.move = { key, id: cast.id, name: mv?.name || cast.name || "", tint: cast.tint || mv?.tint, age: 0 };
  } else if (s.move) s.move.age += dt;
  return s;
}
// Cooldown bookkeeping for one ability: fraction ready, ready pop, press.
export function ability(s, key, left) {
  const a = (s.abilities[key] ??= { left, max: Math.max(left, 0.01), pop: -9, press: -9 });
  if (left > a.left + 0.05) {
    a.max = left;
    a.press = s.clock;
  }
  if (left <= 0 && a.left > 0) a.pop = s.clock;
  a.left = left;
  a.ready = left <= 0;
  a.f = left > 0 ? 1 - left / a.max : 1;
  a.popped = 1 - Math.min(1, (s.clock - a.pop) / 0.4);
  a.pressed = 1 - Math.min(1, (s.clock - a.press) / 0.22);
  return a;
}
