// Active moves: every one of the 722 grimoire entries as a castable skill.
// The pattern executor is shared with the passive inscription runes (inscription.js).
import grimoire from "./grimoire.json" with { type: "json" };
import { profile, schools, pattern, scaling } from "./inscription.js";

/*
 * Tier rule (deterministic, 1..5):
 *  1. Family first: catalyst 3, foundry 3, metamorphosis 4, counter 4, stance 4,
 *     weave 4, convergence 5, worldshape 5.
 *  2. Family "shipped" by cast: line 1, self 1, zone 3 when radius >= 3.5 or
 *     range >= 20 else 2, ground 2, summon/gate/scribe/ring 3.
 *  3. Anything else: 2.
 *  4. Coverage pass: every element must own at least one move in each tier 1..5.
 *     For each element (alphabetical) and each missing tier t (ascending), take a
 *     donor from the element's most populated tier (ties: lowest tier) that still
 *     has more than one entry. When the donor tier is below t we promote its
 *     entry with the greatest reach (range, else radius*4); when it is above t we
 *     demote its entry with the smallest reach. Reach ties break by uid. Repeat
 *     until the element covers 1..5. (With the current grimoire this promotes the
 *     shortest-reach motion tier-3 entry to tier 2 - motion had no tier 2.)
 */
const familyTier = {
  catalyst: 3,
  foundry: 3,
  metamorphosis: 4,
  counter: 4,
  stance: 4,
  weave: 4,
  convergence: 5,
  worldshape: 5,
};
function baseTier(e) {
  if (familyTier[e.family]) return familyTier[e.family];
  if (e.family === "shipped") {
    if (e.cast === "line" || e.cast === "self") return 1;
    if (e.cast === "zone")
      return (e.radius || 0) >= 3.5 || (e.range || 0) >= 20 ? 3 : 2;
    if (e.cast === "ground") return 2;
    if (["summon", "gate", "scribe", "ring"].includes(e.cast)) return 3;
  }
  return 2;
}
const reach = (e) => e.range || (e.radius || 0) * 4;
const tiers = new Map();
for (const e of grimoire) tiers.set(e.uid, baseTier(e));
for (const element of [...new Set(grimoire.map((e) => e.element))].sort()) {
  const own = grimoire.filter((e) => e.element === element);
  for (let t = 1; t <= 5; t++) {
    while (!own.some((e) => tiers.get(e.uid) === t)) {
      const count = (k) => own.filter((e) => tiers.get(e.uid) === k).length;
      let donor = 0;
      for (let k = 1; k <= 5; k++)
        if (count(k) > 1 && (!donor || count(k) > count(donor))) donor = k;
      if (!donor) break;
      const pool = own
        .filter((e) => tiers.get(e.uid) === donor)
        .sort((a, b) =>
          donor < t
            ? reach(b) - reach(a) || a.uid.localeCompare(b.uid)
            : reach(a) - reach(b) || a.uid.localeCompare(b.uid),
        );
      tiers.set(pool[0].uid, t);
    }
  }
}
export function tierOf(entry) {
  return tiers.get(entry.uid) ?? baseTier(entry);
}

export const elements = [...new Set(grimoire.map((e) => e.element))].sort();
export const elementSchool = Object.fromEntries(
  elements.map((e) => [
    e,
    schools[0].includes(e) ? 0 : schools[1].includes(e) ? 1 : 2,
  ]),
);

// What a hit does for each element (mirrors imprint() in inscription.js; storm
// has no imprint but its school arcs lightning to a neighbour on every hit).
export const effects = {
  arcane: "hasten your next primary cast",
  blood: "drain 3 vitality back to you",
  cosmic: "surge your crown charge",
  crystal: "encase targets in a frost mark that primes a school reaction",
  earth: "slow targets for two seconds",
  fire: "",
  force: "hurl targets away",
  frost: "",
  gravity: "pull targets inward",
  holy: "cleanse your burns and slows and mend you",
  illusion: "scramble the target's school swap",
  light: "build your crown charge",
  motion: "shorten your blink cooldown",
  nature: "heal you 2 vitality",
  poison: "poison targets with a lingering burn",
  shadow: "delay the target's blink",
  sound: "briefly stun targets",
  storm: "arc lightning to a nearby foe",
  tech: "shorten your nova cooldown",
  time: "delay the target's next cast",
  void: "steal the target's crown charge",
  water: "douse burns and wash targets back",
  wind: "blow targets back",
};
// fire and frost have no imprint either; they carry their school status.
effects.fire = "set targets burning";
effects.frost = "chill targets, slowing them";

export { scaling };
const words = ["", "one", "two", "three", "four", "five", "six", "seven"];
function phrase(shape, t, el) {
  const s = scaling;
  const twin = s.lances(t) > 1;
  switch (shape) {
    case "line":
      return twin
        ? `Fires twin ${el} lances down your aim`
        : `Fires a ${el} lance down your aim`;
    case "needle":
      return twin
        ? `Fires two fast long-range ${el} needles`
        : `Fires a fast long-range ${el} needle`;
    case "fan":
      return `Hurls ${words[s.fan(t)]} ${el} bolts in a fan`;
    case "ring":
      return `Bursts ${s.ring(t)} ${el} bolts outward in a ring`;
    case "orbit":
      return `Sends ${s.orbit(t)} ${el} bolts out in two staggered rings`;
    case "rain":
      return `Calls ${words[s.rain(t)]} ${el} strikes across the target line`;
    case "fault":
      return `Tears a line of ${words[s.fault(t)]} ${el} fissures ahead`;
    case "rush":
      return `Fires a train of ${words[s.rush(t)]} ${el} bolts at different speeds`;
    case "drain":
      return `Restores ${3 + t} vitality and fires ${twin ? "two lances" : "a lance"} of ${el}`;
    case "zone":
      return `Opens a pulsing ${el} field at your aim point${s.rings(t) > 1 ? ", then a second ring around it" : ""}`;
    case "worldshape":
      return `Raises a long-lived ${el} domain at your aim point${s.rings(t) > 1 ? " ringed by a second field" : ""}`;
    case "scribe":
      return `Scribes a pulsing ${el} sigil at your feet${s.rings(t) > 1 ? " with an outer ring" : ""}`;
    case "counter":
      return `Absorbs nearby hostile shots into a ${s.shield(t).toFixed(1)}s ${el} guard`;
    case "self":
    case "stance":
      return `Takes a ${el} stance: a ${s.shield(t).toFixed(1)}s shield and ${s.heal(t)} vitality`;
    case "summon":
      return `Summons a ${el} echo that fights beside you for ${s.echo(t)}s`;
    case "gate":
      return `Opens a ${el} gate; an echo steps through and fights for ${s.echo(t)}s`;
    case "weave":
      return `Weaves ${s.pairs(t) > 1 ? "two pairs" : "a pair"} of diverging ${el} bolts across two schools`;
    case "convergence":
      return `Converges ${s.volleys(t) > 1 ? "two" : "a"} ${el}-led ${s.volleys(t) > 1 ? "volleys" : "volley"} across all three schools`;
  }
  return `Unleashes ${el}`;
}
const effectful = new Set(["counter", "self", "stance", "summon", "gate"]);
const clips = {
  cast_projectile: ["line", "needle", "fan", "rush", "drain", "weave", "convergence", "orbit"],
  cast_aoe: ["zone", "rain", "fault", "ring", "worldshape", "scribe", "counter"],
  roar: ["self", "stance", "summon", "gate"],
};
const clipOf = (shape) =>
  Object.keys(clips).find((k) => clips[k].includes(shape)) ?? "cast_projectile";
const shapeCd = {
  needle: -0.6,
  line: -0.5,
  rush: -0.3,
  drain: 0.3,
  worldshape: 1.6,
  summon: 1.8,
  gate: 1.4,
  rain: 0.8,
  fault: 0.8,
  ring: 0.6,
  orbit: 0.6,
  zone: 0.5,
  scribe: 0.6,
  stance: 0.8,
  self: 0.6,
  counter: 0.4,
  convergence: 0.6,
};

export const moves = grimoire.map((e) => {
  const p = profile(e);
  const tier = tierOf(e);
  const effect = effects[e.element];
  const what = phrase(p.shape, tier, e.element);
  const tail = ["summon", "gate"].includes(p.shape)
    ? `the echo's hits ${effect}`
    : effectful.has(p.shape)
      ? `the pulse strikes nearby foes and its hits ${effect}`
      : `hits ${effect}`;
  return {
    id: e.uid,
    name: e.label,
    element: e.element,
    family: e.family,
    shape: p.shape,
    tier,
    type: p.type,
    tint: p.tint,
    engraving: p.engraving,
    range: p.range,
    radius: p.radius,
    cooldown:
      Math.round(
        Math.max(3, Math.min(14, 3.5 + 1.6 * tier + (shapeCd[p.shape] ?? 0))) *
          10,
      ) / 10,
    power: Math.round((1.6 + 0.4 * (tier - 1)) * 100) / 100,
    clip: clipOf(p.shape),
    description: `Tier ${tier} · ${what}; ${tail}.`,
  };
});
const byId = new Map(moves.map((m) => [m.id, m]));
export function moveById(id) {
  return byId.get(id);
}
// Frost fan (Glacial Shard Storm) + fire lance (Cinder Fall).
export const starterLoadout = ["handcast/glacial", "linear/meteor"];
export const starterMoves = [...starterLoadout, "linear/ice", "linear-ext/fire"];

// Cast a move now. No period counting: the caller owns cooldowns.
export function castMove(game, m, move, ax, az, d) {
  if (!move) return false;
  // The Ability Matrix layer (matrix.js) may draw this cast with the record's
  // own animation; then Moonfall's shots, fields and cast circle stay hidden.
  // A veil token (truthy) when the Ability Matrix layer draws this cast.
  const veiled = game.drawsMove?.(m, move, ax, az, d) || false;
  const shots = game.shots.length,
    fields = game.fields.length,
    fx = game.fx.length;
  pattern(game, m, move, ax, az, d, {
    tier: move.tier,
    power: move.power * (m.movePower || 1),
  });
  if (veiled) {
    for (let i = shots; i < game.shots.length; i++) game.shots[i].veiled = veiled;
    for (let i = fields; i < game.fields.length; i++) game.fields[i].veiled = veiled;
    // Only the move's own circle hides. Deaths and reactions it causes still show.
    for (let i = fx; i < game.fx.length; i++)
      if (game.fx[i].kind === "nova") game.fx[i].veiled = veiled;
    if (["summon", "gate"].includes(move.shape) && m.echo) m.echo.veiled = veiled;
  }
  const size = move.radius
    ? move.radius * scaling.field(move.tier)
    : 2 + 0.4 * move.tier;
  game.fx.push({
    kind: "cast",
    x: m.x,
    z: m.z,
    element: move.element,
    tint: move.tint,
    engraving: move.engraving,
    shape: move.shape,
    tier: move.tier,
    type: move.type,
    size,
    age: 0,
    life: 0.9,
    owner: m.i,
    veiled,
  });
  if (move.tier >= 4)
    game.fx.push({ kind: "shake", amount: 0.15 * move.tier, age: 0, life: 0.35 });
  m.casting = {
    id: move.id,
    shape: move.shape,
    clip: move.clip,
    tint: move.tint,
    element: move.element,
    tier: move.tier,
    until: game.time + 0.6,
  };
  m.cast = Math.max(m.cast || 0, 0.21);
  game.event(move.name, m);
  return true;
}
