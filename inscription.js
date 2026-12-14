import {allied} from "./squads.js";
import grimoire from "./grimoire.json" with { type: "json" };
// Carry the original cast identity through travel, reflection and contact.
// A one-based wire index keeps room packets small. Zero means uninscribed.
const sigils = new Map(grimoire.map((e, i) => [e.uid, i + 1]));
import { sealDesign } from "./seal-designs.js";
import { boltDesign } from "./bolt-designs.js";
// Ranked in solo play, normalized in trials and rooms.
const schools = [
  ["frost", "water", "crystal", "earth", "nature", "time", "gravity", "holy"],
  ["fire", "poison", "blood", "light", "tech", "force", "motion"],
];
// Arena choreography for records that ship without a cast primitive.
// Key by full content ID so title collisions and catalog reordering are harmless.
const choreography = new Map();
for (const [shape, ids] of Object.entries({
  needle: [
    "foundry/apsis-needle",
    "foundry/copper-tap",
    "foundry/bitter-needle",
    "foundry/red-survey",
    "foundry/shade-staple",
    "foundry/cinder-tack",
    "foundry/mass-pin",
    "foundry/marrow-meter",
    "foundry/foundry-semaphore",
    "foundry/null-pupil",
    "foundry/impact-key",
    "foundry/second-lien",
    "foundry/lens-suture",
    "foundry/proof-mark",
    "catalyst:holy:votive-chain",
    "catalyst:shadow:blind-contact",
    "catalyst:poison:nerve-latch",
    "catalyst:nature:burr-line",
    "catalyst:tech:trace-via",
    "catalyst:frost:needle-seam",
    "catalyst:time:seconds-hand",
    "catalyst:crystal:facet-register",
    "catalyst:motion:glancing-track",
    "catalyst:void:hollow-rivet",
    "catalyst:force:pressure-key",
    "catalyst:light:sightline",
    "earth/ballast-roll",
    "tech/smart-seeker",
    "light/lens-focus",
  ],
  gate: [
    "foundry/dusk-transit",
    "foundry/masque-of-doors",
    "foundry/canopy-slip",
    "foundry/leap-calendar",
    "foundry/vector-slip",
    "catalyst:illusion:whisper-copy",
    "catalyst:shadow:penumbra-fold",
    "catalyst:blood:clot-gate",
    "catalyst:motion:slipstream",
    "illusion/misdirection",
    "shadow/umbral-slip",
  ],
  orbit: [
    "foundry/satellite-choir",
    "foundry/noon-orrery",
    "cosmic/orbital-capture",
  ],
  ring: [
    "foundry/bell-of-storms",
    "foundry/rattle-moraine",
    "foundry/censer-convocation",
    "foundry/unfinished-canon",
    "catalyst:motion:flywheel",
    "holy/consecration-chorus",
    "wind/shear-vortex",
    "force/overpressure",
    "cosmic/stellar-ignition",
  ],
  rain: [
    "foundry/switchyard-rain",
    "foundry/choir-of-ledges",
    "foundry/hail-parliament",
    "foundry/march-of-pylons",
    "catalyst:cosmic:meteor-script",
    "fire/ignition-front",
  ],
  weave: [
    "foundry/bellwether-seam",
    "foundry/blue-caliper",
    "foundry/brine-stitch",
    "foundry/pilgrim-loom",
    "foundry/collapsed-exchange",
    "foundry/switchback-bus",
    "foundry/relay-of-arches",
    "catalyst:holy:oath-stitch",
    "catalyst:fire:wick-bridge",
    "catalyst:water:capillary-stitch",
    "catalyst:tech:bus-coupler",
    "catalyst:sound:echo-bridge",
    "catalyst:storm:stepping-arc",
    "catalyst:wind:draft-stair",
    "catalyst:light:truth-seam",
    "catalyst:arcane:relay-script",
    "storm/arc-relay",
    "wind/carrier-current",
    "fire/fuel-draft",
    "arcane/spell-weave",
  ],
  counter: [
    "foundry/quarter-rest",
    "foundry/sluice-return",
    "foundry/pressure-door",
    "foundry/lee-notch",
    "catalyst:fire:ash-shutter",
    "catalyst:cosmic:eclipse-shunt",
    "catalyst:nature:root-sieve",
    "catalyst:tech:phase-scrambler",
    "catalyst:sound:null-beat",
    "catalyst:storm:grounding-comb",
    "catalyst:wind:scent-shear",
    "catalyst:time:interval-lock",
    "catalyst:earth:vault-keystone",
    "catalyst:void:rune-erasure",
    "catalyst:force:impulse-sink",
    "catalyst:arcane:unbinding",
    "holy/absolution",
    "water/undertow-recall",
    "force/kinetic-bulwark",
  ],
  worldshape: [
    "foundry/twelvefold-blight",
    "foundry/confluence-house",
    "foundry/court-of-eaves",
    "foundry/counterweight-court",
    "foundry/sunken-clock",
    "foundry/sailing-cathedral",
    "catalyst:gravity:vector-well",
  ],
  drain: [
    "foundry/vapor-tithe",
    "foundry/donor-knot",
    "catalyst:blood:pulse-suture",
    "poison/corrosive-decay",
    "void/hollow-conversion",
    "blood/hemophage",
    "shadow/umbral-siphon",
  ],
  fan: [
    "foundry/spindle-rime",
    "foundry/borrowed-angle",
    "foundry/glass-wedge",
    "foundry/hollow-inflection",
    "foundry/vane-ladder",
    "foundry/prism-compass",
    "catalyst:illusion:false-bearing",
    "catalyst:poison:venom-ink",
    "catalyst:water:tide-lens",
    "catalyst:blood:marrow-braid",
    "catalyst:frost:hoar-ladder",
    "catalyst:crystal:split-prism",
    "catalyst:void:lacuna-train",
    "catalyst:gravity:tidal-pinion",
    "gravity/lensing-topology",
    "storm/leader-fork",
    "crystal/facet-split",
    "frost/rime-dendrite",
    "motion/ricochet",
  ],
  summon: [
    "foundry/feint-loom",
    "foundry/crown-nursery",
    "foundry/scarlet-consort",
    "foundry/service-swarm",
    "catalyst:illusion:afterimage-loom",
    "catalyst:light:mirror-relay",
    "catalyst:arcane:rune-doubler",
    "tech/drone-fabrication",
    "sound/echo-choir",
    "illusion/mirror-decoys",
  ],
  scribe: [
    "foundry/buried-assembly",
    "foundry/mantle-of-kilns",
    "foundry/mnemonic-array",
    "catalyst:fire:kiln-rib",
    "catalyst:shadow:ink-trellis",
    "catalyst:storm:coil-heart",
    "catalyst:force:rivet-plane",
    "sound/standing-wave",
    "crystal/harmonic-lattice",
    "arcane/rune-amplifier",
  ],
  self: [
    "foundry/mercy-seat",
    "foundry/triage-moss",
    "catalyst:holy:absolution",
    "catalyst:nature:sap-splint",
    "blood/sanguine-apotheosis",
    "time/rewind-loop",
    "nature/symbiosis",
  ],
  zone: [
    "foundry/orchard-kiln",
    "foundry/marsh-binding",
    "foundry/diadem-quarry",
    "foundry/missing-meridian",
    "catalyst:cosmic:binary-anchor",
    "catalyst:poison:bloom-blister",
    "catalyst:water:brake-basin",
    "catalyst:sound:choir-lock",
    "catalyst:frost:cold-bearing",
    "catalyst:wind:lift-pocket",
    "catalyst:time:dwell-anchor",
    "catalyst:crystal:seed-lattice",
    "catalyst:earth:scree-brake",
    "catalyst:gravity:mass-collar",
    "gravity/accretion-merge",
    "water/confluence",
    "poison/miasma",
    "void/entropic-sink",
    "frost/hygroscopic-bloom",
    "light/sightline-lock",
    "time/temporal-decay",
    "nature/rootbound-anchor",
  ],
  fault: [
    "foundry/lenticular-fault",
    "catalyst:earth:fault-zipper",
    "earth/mudslide",
  ],
  rush: ["foundry/spindle-rush", "motion/terminal-velocity"],
})) {
  for (const id of ids) choreography.set(id, shape);
}
const names = {
  needle: "Fire a fast long-range needle.",
  orbit: "Send two staggered rings of four bolts.",
  rain: "Strike three points across the target line.",
  drain: "Restore 3 vitality and fire a lance.",
  fault: "Tear a line of three fissures ahead.",
  rush: "Fire a train of three bolts at different speeds.",
  fan: "Split the cast into a three-bolt fan.",
  zone: "A pulsing field opens at your aim point.",
  worldshape: "A long-lived field opens at your aim point.",
  ring: "Eight bolts fly outward.",
  counter: "Nearby hostile shots are absorbed into a brief guard.",
  stance: "Gain a shield and restore 6 vitality.",
  self: "Gain a shield and restore 6 vitality.",
  convergence: "Fire a fan across all three schools.",
  weave: "Fire two diverging schools.",

  summon: "A casting echo fights beside you for two seconds.",
  gate: "A casting echo fights beside you for two seconds.",
  scribe: "A pulsing field opens at your feet.",

  line: "Launch an extra elemental lance.",
};
// Shape vocabulary for the inner seal. The true damage radius stays circular.
function engraving(e, shape) {
  if (shape === "self") return 6;
  const label = e.label.toLowerCase();
  if (/falcon|moth|wing|raven|drone|swarm|butterfly/.test(label)) return 7;
  if (/cage|prison|lock|house|bastion|ward|shield|barrier/.test(label))
    return 1;
  if (/thorn|spire|eruption|bite|crown|spike|shard|fang/.test(label)) return 2;
  if (/auger|vortex|spiral|whirl|maelstrom|eclipse|well/.test(label)) return 3;
  if (/bell|carillon|echo|pulse|chime|wave|song/.test(label)) return 4;
  if (/floor|bridge|fault|calving|wall|rift/.test(label)) return 5;
  if (shape === "worldshape" || shape === "stance") return 6;
  if (shape === "counter") return 8;
  return (
    {
      codex: 3,
      casting: 2,
      handcast: 4,
      "matrix-expansion": 6,
      "matrix-atelier": 5,
      foundry: 1,
      catalyst: 8,
    }[e.uid.split(/[/:]/)[0]] ?? 0
  );
}
export function profile(e, rank = 1) {
  const shape =
    e.uid === "handcast/glacial"
      ? "fan"
      : (choreography.get(e.uid) ?? (names[e.family] ? e.family : e.cast));
  if (!names[shape]) throw Error("Unmapped inscription " + e.uid);
  const type = schools[0].includes(e.element)
    ? 0
    : schools[1].includes(e.element)
      ? 1
      : 2;
  return {
    engraving: sealDesign(e.uid) || boltDesign(e.uid) || engraving(e, shape),
    uid: e.uid,
    sigil: sigils.get(e.uid) ?? 0,
    rank,
    power: 1 + (rank - 1) * 0.08,
    shape,
    element: e.element,
    type,
    tint: e.accent,
    label: e.label,
    description: names[shape]
      .replace(
        /(3|6) vitality/,
        (_, n) =>
          Number((n * (1 + 0.08 * (rank - 1))).toFixed(2)) + " vitality",
      )
      .replace(
        "two seconds",
        Number((2 * (1 + 0.08 * (rank - 1))).toFixed(2)) + " seconds",
      ),
    range: shape === "needle" ? 24 : Math.max(8, Math.min(26, e.range || 17)),
    radius: Math.max(2, Math.min(5, e.radius || 3.2)),
    period:
      (rank === 5 ? -1 : 0) +
      (["rain", "fault", "worldshape", "summon", "gate"].includes(shape) &&
      !e.cooldown
        ? 6
        : Math.max(3, Math.min(7, Math.ceil(e.cooldown || 2) + 2))),
  };
}
// The wizard's school persists through channel swaps. Evaluate on actual
// activation (including Invoke), never once per bolt or per field tick.
export const passives = [
  "Slow foes within 5 m for 1s",
  "Burn foes within 5 m for 1s",
  "Recover 0.4s of Blink",
  "Cleanse slow and burn",
  "Guard for 0.16s",
  "Heal 2 HP",
  "Gain 3 charge",
  "Siphon up to 5 charge from the nearest foe within 10 m",
];

function diversity(entries) {
  if (entries?.length !== 3) return 0;
  const elements = new Set();
  for (const entry of entries) {
    if (!entry?.element) return 0;
    elements.add(entry.element);
  }
  return elements.size;
}

export function combination(entries) {
  return [
    "Bind all three for a bonus",
    "One element · +10% inscription power",
    "Element pair · −0.3s Nova per cast",
    "Three elements · +2 charge per cast",
  ][diversity(entries)];
}

function resonance(game, m) {
  if (!Number.isInteger(m.schoolId) || !passives[m.schoolId]) return 1;
  switch (m.schoolId) {
    case 0:
    case 1:
      for (const foe of game.mages) {
        if (
          foe === m || allied(foe,m) ||
          foe.hp <= 0 ||
          foe.guard > 0 ||
          Math.hypot(foe.x - m.x, foe.z - m.z) > 5
        )
          continue;
        if (m.schoolId === 0) foe.slow = Math.max(foe.slow, 1);
        else if (foe.burn < 1) {
          foe.burn = 1;
          foe.source = m;
        }
      }
      break;
    case 2:
      m.blink = Math.max(0, m.blink - 0.4);
      break;
    case 3:
      m.slow = m.burn = 0;
      break;
    case 4:
      m.guard = Math.max(m.guard, 0.16);
      break;
    case 5:
      m.hp = Math.min(m.max, m.hp + 2);
      break;
    case 6:
      m.charge = Math.min(100, m.charge + 3);
      break;
    case 7: {
      let nearest,
        distance = Infinity;
      for (const foe of game.mages) {
        if (foe === m || allied(foe,m) || foe.hp <= 0 || foe.guard > 0) continue;
        const d = Math.hypot(foe.x - m.x, foe.z - m.z);
        if (d <= 10 && d < distance) {
          distance = d;
          nearest = foe;
        }
      }
      if (nearest) {
        const stolen = Math.min(5, nearest.charge, 100 - m.charge);
        nearest.charge -= stolen;
        m.charge += stolen;
      }
      break;
    }
  }
  switch (diversity(m.runes)) {
    case 1:
      return 1.1;
    case 2:
      m.nova = Math.max(0, m.nova - 0.3);
      break;
    case 3:
      m.charge = Math.min(100, m.charge + 2);
      break;
  }
  return 1;
}

export function inscribe(game, m, ax, az, d) {
  const { shape, type, tint, label, range, radius, period } = m.rune;
  if ((m.remaining = (m.remaining ?? period) - 1) > 0) return;
  m.remaining = period;
  m.gesture = { at: game.time, shape, type, sigil: m.rune.sigil };
  m.lastInscription = { at: game.time, sigil: m.rune.sigil };
  game.event(label, m);
  const power = (m.rune.power ?? 1) * resonance(game, m);
  if (m.runeUses) m.runeUses[m.rune.uid] = (m.runeUses[m.rune.uid] ?? 0) + 1;
  const shot = (angle, damage, school = type, speed = 21) =>
    game.shots.push({
      id: ++game.projectile,
      x: m.x,
      z: m.z,
      ax: ax * Math.cos(angle) - az * Math.sin(angle),
      az: az * Math.cos(angle) + ax * Math.sin(angle),
      type: school,
      tint,
      sigil: m.rune.sigil,
      engraving: m.rune.engraving,
      element: m.rune.element,
      owner: m,
      left: range,
      speed,
      damage: damage * power,
    });
  const field = (reach, offset, size, life) =>
    game.fields.push({
      type,
      tint,
      sigil: m.rune.sigil,
      engraving: m.rune.engraving,
      element: m.rune.element,
      x: m.x + reach * ax - offset * az,
      z: m.z + reach * az + offset * ax,
      power,
      radius: size,
      age: 0,
      left: life,
      pulse: 0,
      owner: m.i,
    });
  switch (shape) {
    case "rain":
    case "fault": {
      const along = shape === "fault";
      const reach = along ? Math.min(range, 10) : Math.min(range, d, 10);
      for (let i = -1; i <= 1; i++)
        field(
          along ? ((i + 2) * reach) / 3 : reach,
          along ? 0 : i * 3.2,
          1.65,
          0.59,
        );
      break;
    }
    case "orbit":
      for (let i = 0; i < 8; i++)
        shot((i * Math.PI) / 4, 8, type, i % 2 ? 12 : 21);
      break;
    case "needle":
      shot(0, 16, type, 29);
      break;
    case "rush":
      for (const speed of [26, 19, 12]) shot(0, 6, type, speed);
      break;
    case "drain":
      m.hp = Math.min(m.max, m.hp + 3 * power);
      shot(0, 13);
      break;
    case "zone":
    case "worldshape":
    case "scribe": {
      const reach = shape === "scribe" ? 0 : Math.min(range, d, 10);
      field(reach, 0, radius, shape === "worldshape" ? 2.4 : 1.2);
      break;
    }
    case "counter":
    case "self":
    case "stance":
      m.guard = Math.max(m.guard, 0.65 * power);
      if (shape === "counter")
        game.shots = game.shots.filter(
          (s) => s.owner === m || Math.hypot(s.x - m.x, s.z - m.z) > radius,
        );
      else m.hp = Math.min(m.max, m.hp + 6 * power);
      game.effect(m.x, m.z, type, "nova", radius, m.rune);
      break;
    case "summon":
    case "gate":
      m.echo = {
        x: m.x,
        z: m.z,
        until: game.time + 2 * power,
        sigil: m.rune.sigil,
        engraving: m.rune.engraving,
        element: m.rune.element,
        tint,
      };
      if (m === game.me) game.echo = m.echo;
      // Prefer a clear flank. Never project a copy through a pillar or
      // outside the arena when the player casts next to a boundary.
      for (const side of shape === "summon" ? [1, -1] : [-1, 1]) {
        const x = m.x - az * side * 2.65,
          z = m.z + ax * side * 2.65;
        if (Math.hypot(x, z) > 31.7) continue;
        if (
          game.walls.some(
            (w) =>
              w.hp > 0 &&
              Math.hypot(w.x - (m.x + x) / 2, w.z - (m.z + z) / 2) < 2.35,
          )
        )
          continue;
        if (game.mages.some((a) => a.hp && Math.hypot(a.x - x, a.z - z) < 1.45))
          continue;
        Object.assign(m.echo, { x, z });
        break;
      }
      game.effect(
        m.echo.x,
        m.echo.z,
        type,
        "nova",
        m.rune.uid === "catalyst:shadow:penumbra-fold" ? 0.88 : 1.5,
        m.rune,
      );
      break;
    case "ring":
      for (let i = 0; i < 8; i++) shot((i * Math.PI) / 4, 8);
      break;
    case "weave":
      shot(-0.055, 8);
      shot(0.055, 8, (type + 1) % 3);
      break;
    case "convergence":
      for (let i = 0; i < 3; i++) shot((i - 1) * 0.16, 11, i);
      break;
    case "line":
      shot(0, 16);
      break;
    case "fan":
      for (const a of [-0.22, 0, 0.22]) shot(a, 9);
  }
}

// Secondary elemental payloads share the arena's existing status clocks and wall resolver.
export function imprint(game, source, target, element) {
  if (!element || !target.hp || target.guard > 0 || !source.hp || game.ended)
    return;
  const dx = target.x - source.x,
    dz = target.z - source.z,
    d = Math.hypot(dx, dz) || 1;
  const displace = (amount) => game.move(target, dx / d, dz / d, amount);
  const heal = (n) => (source.hp = Math.min(source.max, source.hp + n));
  const charge = (n) => (source.charge = Math.min(100, source.charge + n));
  switch (element) {
    case "gravity":
      displace(-0.85);
      break;
    case "wind":
      displace(0.9);
      break;
    case "water":
      target.burn = 0;
      displace(0.45);
      break;
    case "force":
      displace(1.25);
      break;
    case "nature":
      heal(2);
      break;
    case "holy":
      source.burn = source.slow = 0;
      heal(1);
      break;
    case "blood":
      heal(3);
      break;
    case "time":
      target.cd += 0.23;
      break;
    case "motion":
      source.blink = Math.max(0, source.blink - 0.35);
      break;
    case "tech":
      source.nova = Math.max(0, source.nova - 0.45);
      break;
    case "light":
      charge(4);
      break;
    case "cosmic":
      charge(6);
      break;
    case "arcane":
      source.cd = Math.max(0, source.cd - 0.09);
      break;
    case "void":
      charge(Math.min(4, target.charge));
      target.charge = Math.max(0, target.charge - 4);
      break;
    case "shadow":
      target.blink += 0.55;
      break;
    case "illusion":
      target.swapping += 0.7;
      break;
    case "sound":
      target.stun = Math.max(target.stun, 0.12);
      break;
    case "crystal":
      target.marked = Math.max(target.marked, 4);
      target.mark = 0;
      break;
    case "earth":
      target.slow = Math.max(target.slow, 2);
      break;
    case "poison":
      target.burn = 2.1;
      target.source = source;
      break;
  }
}
