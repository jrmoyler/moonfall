import {heroById,firstHero} from "./painted-roster.js";
// A school owns a wizard and a remembered deck. Channels stay compatible with
// existing reaction, Crown and campaign saves.
export const schools = [
  [
    "Frost",
    1,
    0,
    "#88deff",
    0,
    "frost crystal",
    "linear/ice codex/avalanche matrix-atelier/brinicles",
  ],
  [
    "Ember",
    0,
    1,
    "#ff9651",
    0,
    "fire blood",
    "casting/dragon linear/meteor matrix-expansion/cinder-crown",
  ],
  [
    "Storm",
    2,
    2,
    "#cda7ff",
    0,
    "storm wind sound",
    "atlas/relay collective/chain codex/balllightning",
  ],
  [
    "Tide",
    3,
    0,
    "#60dacf",
    1,
    "water motion",
    "casting/shark codex/brine codex/glasstide",
  ],
  [
    "Earth",
    4,
    1,
    "#e8b074",
    3,
    "earth force tech",
    "codex/basalt codex/keystone collective/dune",
  ],
  [
    "Nature",
    6,
    0,
    "#ade18c",
    5,
    "nature poison",
    "codex/briar vfx-shots/spore codex/bloomcrown",
  ],
  [
    "Light",
    8,
    2,
    "#ffe394",
    8,
    "light holy arcane",
    "vfx-shots/aurora codex/caustic codex/aureole",
  ],
  [
    "Void",
    10,
    2,
    "#d3abef",
    12,
    "void shadow gravity time illusion cosmic",
    "codex/eventcage matrix-expansion/existence-tax codex/absence",
  ],
].map(([name, rig, channel, color, at, e, ids]) => ({
  name,
  rig,
  channel,
  color,
  at,
  elements: e.split(" "),
  ids: ids.split(" "),
}));
export const schoolForRig = (rig) =>
  [1, 0, 2, 3, 4, 5, 5, 0, 6, 3, 7, 1, 7, 7, 4][rig];
export const schoolForElement = (element) =>
  schools.findIndex((s) => s.elements.includes(element));
export const unlocked = (data, index) =>
  Number.isInteger(index) &&
  !!schools[index] &&
  data.finishes >= schools[index].at;
export function restoreSchools(data, raw, finishes) {
  data.finishes = Number.isSafeInteger(finishes) && finishes > 0 ? finishes : 0;
  data.kits = {};
  for (const [i, s] of schools.entries()) {
    if (!unlocked(data, i)) continue;
    const kit = raw?.kits?.[i];
    if (Array.isArray(kit?.slots))
      data.kits[i] = {
        rig:
          Number.isInteger(kit.rig) && schoolForRig(kit.rig) === i
            ? kit.rig
            : s.rig,
        slots: s.ids.map((_, j) =>
          typeof kit.slots[j] === "string" &&
          Object.hasOwn(data.xp, kit.slots[j])
            ? kit.slots[j]
            : null,
        ),
      };
  }
  const old = schoolForRig(data.rig);
  data.school = unlocked(data, raw?.school)
    ? raw.school
    : unlocked(data, old)
      ? old
      : 0;
  data.heroId = heroById.has(raw?.heroId) ? raw.heroId : firstHero(data.school).id;
  if (old !== data.school) data.rig = schools[data.school].rig;
  if (raw?.school === undefined && !data.slots.some(Boolean)) return;
  data.kits[data.school] = { rig: data.rig, slots: data.slots };
}
export function enroll(data, index, rig) {
  if (!unlocked(data, index)) return false;
  const s = schools[index];
  const kit = (data.kits[index] ??= { rig: s.rig, slots: [...s.ids] });
  for (const [i, school] of schools.entries())
    if (unlocked(data, i)) for (const id of school.ids) data.xp[id] ??= 0;
  if (Number.isInteger(rig) && schoolForRig(rig) === index) kit.rig = rig;
  Object.assign(data, { school: index, slots: kit.slots, rig: kit.rig });
  return true;
}
