import sheets from "./sheets.json" with { type: "json" };
export const heroes = sheets
  .filter((s) => s.id.startsWith("B14_"))
  .map(({ id, title }, index) => ({
    id,
    index,
    name: title,
    school: [1, 0, 2, 7, 4, 3, 7, 6, 2][index],
    color: [
      "#ff802b",
      "#89e8ff",
      "#d9bcff",
      "#d56bff",
      "#90ef5c",
      "#ffce53",
      "#6affc1",
      "#ffe39b",
      "#94fff4",
    ][index],
  }));
export const heroById = new Map(heroes.map((h) => [h.id, h]));
export function firstHero(school) {
  return heroes[[1, 0, 2, 5, 4, 4, 7, 3][school] ?? 1];
}

// Default field techniques. A deliberately equipped item replaces its slot.
const disciplines = [
  [1, 1, 1],
  [2, 2, 2],
  [7, 3, 3],
  [6, 5, 5],
  [4, 6, 8],
  [8, 9, 9],
  [9, 8, 6],
  [5, 7, 7],
  [3, 4, 4],
];
export function heroKit(id) {
  const hero = heroById.get(id);
  if (!hero) return {};
  const [condition, bolt, nova] = disciplines[hero.index];
  return {
    8: "B08_0" + condition,
    9: "B09_0" + bolt,
    12: "B12_0" + nova,
    14: id,
  };
}
