import { schools, schoolForRig } from "./schools.js";

// Keep an alternate body's costume identical between the book and arena.
export function signature(rig) {
  const id = schoolForRig(rig);
  if (id == null || schools[id].rig === rig) return 0;
  let n = 1;
  for (let i = 0; i < rig; i++)
    if (schoolForRig(i) === id && schools[id].rig !== i) n++;
  return n;
}
export function identities(mages) {
  const used = schools.map(() => new Set()),
    out = [];
  // Give players priority over the resident NPCs. Seat order breaks ties
  // consistently for all clients, including a room of 16 identical picks.
  const picks = mages.map((a) =>
    a.warden
      ? null
      : a.human
        ? (a.rig ?? schools[a.schoolId ?? a.baseType].rig)
        : Math.max(0, a.i - 1),
  );
  for (const human of [true, false])
    for (const [i, a] of mages.entries()) {
      if (a.warden || !!a.human !== human) continue;
      const rig = picks[i],
        house = schoolForRig(rig);
      let variant = signature(rig);
      while (used[house].has(variant)) variant = (variant + 1) % 16;
      used[house].add(variant);
      out[i] = { rig, house, variant };
    }
  return out;
}
