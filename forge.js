import { heroKit, heroes } from "./painted-roster.js";
import { slots, titleOf } from "./field-kit.js";
import { catalog } from "./mastery.js";

export const slotOf = (id) => Number(id?.slice(1, 3));
export const upgrades = {
  5: ["Companion power", "pet", 0.1],
  6: ["Blink recovery", "blinkCd", -0.045],
  8: ["Combo damage", "combo", 2],
  9: ["Bolt damage", "dmg", 0.045],
  12: ["Nova damage", "novaDmg", 0.08],
  13: ["Crown gain", "crownGain", 0.08],
  14: ["Armour", "armor", 0.025],
};
export const paths = {
  Sun: ["Critical chance", "crit", 0.04],
  Moon: ["Armour", "armor", 0.035],
};
export const prices = [6, 12, 24];
export function item(data, id) {
  const saved = data.forge?.[id];
  return saved && [1, 2, 3].includes(saved.level) ? saved : { level: 0 };
}
export function purchase(ledger, id, path) {
  if (!titleOf(id) || !slots[slotOf(id)]) return false;
  const prev = item(ledger.data, id),
    cost = prices[prev.level];
  if (
    !(ledger.stones >= cost) ||
    (prev.level === 1 && !Object.hasOwn(paths, path))
  )
    return false;
  ledger.data.stones -= cost;
  (ledger.data.forge ??= {})[id] = {
    level: prev.level + 1,
    path: prev.level === 1 ? path : prev.path,
  };
  ledger.save();
  return true;
}
const aids = [
  ["Burn damage", "burnDmg", 0.09],
  ["Healing", "heal", 0.08],
  ["Life drain", "lifesteal", 0.01],
  ["Crown gain", "crownGain", 0.06],
  ["Armour", "armor", 0.018],
  ["Bolt speed", "shotSpeed", 0.05],
  ["Regeneration", "regen", 0.24],
  ["Nova recovery", "novaCd", -0.035],
  ["Cast recovery", "cdr", -0.025],
];
export function describe([name, key, v], n) {
  return (
    name +
    " +" +
    (key === "combo" || key === "regen"
      ? +(v * n).toFixed(2)
      : +(Math.abs(v) * 100 * n).toFixed(1) + "%")
  );
}
export function bond(data, kit) {
  const id = kit[5],
    i = Number(id?.slice(-2)) - 1;
  if (!aids[i]) return;
  const affinity = heroes.filter((h) => heroKit(h.id)[5] === id);
  // The tortoise prefers stone gear and the druid’s techniques.
  const matches = affinity.length ? affinity : [heroes[4]];
  const linked = (g) => matches.some((h) => heroKit(h.id)[g] === kit[g]);
  const reasons = [];
  if (matches.some((h) => h.id === data.book.heroId)) reasons.push("hero");
  if (linked(13) || linked(6)) reasons.push("gear");
  if (linked(8) || linked(12)) reasons.push("technique");
  if (
    data.book.slots.some((uid) => {
      const spell = catalog.get(uid);
      return (
        spell &&
        [
          /fire|ember/,
          /light|solar|holy/,
          /void|dark/,
          /arcane|spirit/,
          /earth|rock/,
          /storm|lightning/,
          /nature|wood/,
          /ice|frost/,
          /time|metal|tech/,
        ][i].test(spell.element)
      );
    })
  )
    reasons.push("move");
  const xp = data.bonds?.[id] || 0;
  const level = 1 + Number(xp >= 3) + Number(xp >= 10);
  return {
    id,
    xp,
    level,
    reasons,
    aid: aids[i],
    strength: level + reasons.length,
  };
}
export function applyForge(game, data) {
  if (!game.pet || game.network || game.practice || game.forged) return;
  const p = game.me,
    kit = game.kit;
  game.forged = true;
  game.pet.power = 1;
  function add([, key, amount], n) {
    if (key === "pet") game.pet.power += amount * n;
    else p.mods[key] += amount * n;
  }
  for (const id of Object.values(kit)) {
    const { level, path } = item(data, id);
    add(upgrades[slotOf(id)], level);
    if (level >= 2 && Object.hasOwn(paths, path)) add(paths[path], level - 1);
  }
  const b = (game.bond = bond(data, kit));
  if (b) add(b.aid, b.strength);
  p.mods.armor = Math.min(0.6, p.mods.armor);
  for (const k of ["cdr", "blinkCd", "novaCd"])
    p.mods[k] = Math.max(0.35, p.mods[k]);
}
export function train(data, game) {
  if (
    !game.bond ||
    game.bondPaid ||
    game.network ||
    game.practice ||
    !game.place
  )
    return;
  game.bondPaid = true;
  const id = game.bond.id;
  const table = (data.bonds ??= {});
  table[id] = Math.min(10, (table[id] || 0) + 1);
}
