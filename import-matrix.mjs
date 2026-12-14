import fs from "node:fs";
const read = (path) =>
  JSON.parse(fs.readFileSync(process.argv[2] + "/" + path, "utf8"));
const base = read("presets/catalog.json");
const entries = [
  base,
  ...["atelier", "expansion", "mechanics"].map((p) =>
    read("presets/" + p + "/catalog.json"),
  ),
].flatMap((c) => c.abilities);
const { manifests } = read(
  "docs/phase-ii/project-ascendant/quality-manifests.json",
);
const book = manifests.map(({ contentId: uid, element, contentFamily }) => {
  const entry = entries.find((e) => e.uid === uid);
  const label =
    entry?.label ||
    uid
      .split(/[/:]/)
      .pop()
      .replace(/-/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
  const family = entry?.family || contentFamily.split("-")[0];
  // Separate the extra shot from an opposing Solar Lash at crossing time.
  const accent =
    ({"earth/ballast-roll":"#c2ee92", "linear/meteor":"#ff456b"})[uid] ||
    entry?.accent || base.elements.find((e) => e.id === element).accent;
  return {
    uid,
    label,
    element,
    family,
    accent,
    cast: entry?.cast || family,
    range: entry?.range,
    radius: entry?.zoneRadius,
    cooldown: entry?.cooldown,
  };
});
if (new Set(book.map((x) => x.uid)).size !== 722)
  throw Error("Review updated Matrix manifest");
fs.writeFileSync(
  "grimoire.json",
  JSON.stringify(book.sort((a, b) => a.label.localeCompare(b.label, "en"))),
);
