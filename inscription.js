// A solo augmentation. Never installed on server or daily actors.
const schools = [
  ["frost", "water", "crystal", "earth", "nature", "time", "gravity", "holy"],
  ["fire", "poison", "blood", "light", "tech", "force", "motion"],
];
const names = {
  zone: "A pulsing field opens at your aim point.",
  worldshape: "A long-lived field opens at your aim point.",
  ring: "Eight bolts fly outward.",
  counter: "Nearby hostile shots are absorbed into a brief guard.",
  stance: "Gain a shield and restore 6 vitality.",
  self: "Gain a shield and restore 6 vitality.",
  convergence: "Fire a fan across all three schools.",
  weave: "Fire two crossing schools.",
  catalyst: "Fire two crossing schools.",
  metamorphosis: "Split the cast into a three-bolt fan.",
  summon: "A casting echo fights beside you for two seconds.",
  gate: "A casting echo fights beside you for two seconds.",
  scribe: "A pulsing field opens at your feet.",
  foundry: "Fire a three-bolt fan.",
  line: "Launch an extra elemental lance.",
};
export function profile(e) {
  const shape = names[e.family] ? e.family : e.cast;
  const type = schools[0].includes(e.element)
    ? 0
    : schools[1].includes(e.element)
      ? 1
      : 2;
  return {
    shape,
    element: e.element,
    type,
    tint: e.accent,
    label: e.label,
    description: names[shape],
    range: Math.max(8, Math.min(26, e.range || 17)),
    radius: Math.max(2, Math.min(5, e.radius || 3.2)),
    period: Math.max(3, Math.min(7, Math.ceil(e.cooldown || 2) + 2)),
  };
}
export function inscribe(game, m, ax, az, d) {
  const { shape, type, tint, label, range, radius, period } = m.rune;
  if ((m.remaining = (m.remaining ?? period) - 1) > 0) return;
  m.remaining = period;
  game.event(label, m);
  const shot = (angle, damage, school = type) =>
    game.shots.push({
      id: ++game.projectile,
      x: m.x,
      z: m.z,
      ax: ax * Math.cos(angle) - az * Math.sin(angle),
      az: az * Math.cos(angle) + ax * Math.sin(angle),
      type: school,
      tint,
      element: m.rune.element,
      owner: m,
      left: range,
      speed: 21,
      damage,
    });
  switch (shape) {
    case "zone":
    case "worldshape":
    case "scribe": {
      const reach = shape === "scribe" ? 0 : Math.min(range, d, 10);
      game.fields.push({
        type,
        tint,
        element: m.rune.element,
        x: m.x + reach * ax,
        z: m.z + reach * az,
        radius,
        age: 0,
        left: shape === "worldshape" ? 2.4 : 1.2,
        pulse: 0,
        owner: m.i,
      });
      break;
    }
    case "counter":
    case "self":
    case "stance":
      m.guard = Math.max(m.guard, 0.65);
      if (shape === "counter")
        game.shots = game.shots.filter(
          (s) => s.owner === m || Math.hypot(s.x - m.x, s.z - m.z) > radius,
        );
      else m.hp = Math.min(m.max, m.hp + 6);
      game.effect(m.x, m.z, type, "nova", radius);
      break;
    case "summon":
    case "gate":
      game.echo = m.echo = { x: m.x, z: m.z, until: game.time + 2 };
      break;
    case "ring":
      for (let i = 0; i < 8; i++) shot((i * Math.PI) / 4, 8);
      break;
    case "weave":
    case "catalyst":
      shot(-0.055, 8);
      shot(0.055, 8, (type + 1) % 3);
      break;
    case "convergence":
      for (let i = 0; i < 3; i++) shot((i - 1) * 0.16, 11, i);
      break;
    case "line":
      shot(0, 16);
      break;
    default:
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
