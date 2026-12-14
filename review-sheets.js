// Run after visual-test.js. Retain the complete viewport and use lossless
// pixel hashes for comparisons before compressing the review sheets.
import fs from "node:fs";
import sharp from "sharp";
import entries from "./grimoire.json" with { type: "json" };
import { profile } from "./inscription.js";
const dir = "docs/review";
fs.mkdirSync(dir, { recursive: true });
const ink = "#091627";
const labels = new Map();
const caption = async (name) => {
  if (!labels.has(name)) {
    const text = await sharp({
      text: {
        text: name.replaceAll("&", "&amp;").replaceAll("<", "&lt;"),
        font: "DejaVu Sans 14",
        rgba: true,
      },
    })
      .png()
      .toBuffer();
    labels.set(
      name,
      await sharp(text).negate({ alpha: false }).png().toBuffer(),
    );
  }
  return labels.get(name);
};
async function sheet(ids, name, cols, needles = false) {
  const layers = [];
  for (const [position, i] of ids.entries()) {
    const left = (position % cols) * 386,
      top = Math.floor(position / cols) * 246;
    const flight = needles && position % 2 === 0;
    const title =
      i +
      "   " +
      entries[i].label +
      (needles ? (flight ? "   /   flight" : "   /   contact") : "");
    layers.push({
      input: "frames/final/" + i + (flight ? "-flight" : "") + ".png",
      left,
      top,
    });
    layers.push({
      input: await caption(title),
      left: left + 8,
      top: top + 221,
    });
  }
  await sharp({
    create: {
      width: 386 * cols,
      height: 246 * Math.ceil(ids.length / cols),
      channels: 3,
      background: ink,
    },
  })
    .composite(layers)
    .webp({ quality: 87, effort: 3 })
    .toFile(dir + "/" + name + ".webp");
}
const all = entries.map((_, i) => i);
for (let i = 0; i < entries.length; i += 30)
  await sheet(all.slice(i, i + 30), String(i).padStart(3, "0"), 5);
const needles = all.filter((i) => profile(entries[i]).shape === "needle");
for (let i = 0; i < needles.length; i += 10)
  await sheet(
    needles.slice(i, i + 10).flatMap((j) => [j, j]),
    "needles-" + (i / 10 + 1),
    4,
    true,
  );
const rows = JSON.parse(fs.readFileSync("frames/final-report.json"));
const groups = Map.groupBy(rows, (r) => r.sha256);
const results = rows.map((r) => ({
  ...r,
  label: entries[r.i].label,
  identicalTo: groups
    .get(r.sha256)
    .filter((x) => x.i !== r.i)
    .map((x) => x.i),
}));
fs.writeFileSync(
  dir + "/results.json",
  JSON.stringify(results, null, 2) + "\n",
);
console.log(
  groups.size,
  "different frames,",
  results.filter((r) => r.identicalTo.length).length,
  "entries with at least one matching frame.",
);
