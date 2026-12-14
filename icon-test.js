import { chromium } from "playwright";
import chrome from "@sparticuz/chromium";
import { build } from "esbuild";
import fs from "node:fs";
import assert from "node:assert/strict";
import entries from "./grimoire.json" with { type: "json" };
import art from "./icon-art.json" with { type: "json" };
const out = process.argv[2] || "/tmp/icons";
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({
  executablePath: await chrome.executablePath(),
  args: chrome.args,
});
try {
  const page = await b.newPage();
  const code = (
    await build({
      entryPoints: ["icons.js"],
      bundle: true,
      write: false,
      format: "iife",
      globalName: "artwork",
    })
  ).outputFiles[0].text;
  await page.addScriptTag({ content: code });
  assert.equal(entries.length, Object.keys(art.mapping).length);
  const all = new Set();
  for (const [element, group] of Object.entries(
    Object.groupBy(entries, (e) => e.element),
  )) {
    assert.equal(
      new Set(group.map((e) => art.mapping[e.uid])).size,
      group.length,
    );
    const data = await page.evaluate((group) => {
      const board = document.createElement("canvas");
      board.width = 6 * 168;
      board.height = Math.ceil(group.length / 6) * 156;
      const c = board.getContext("2d");
      c.fillStyle = "#080e1b";
      c.fillRect(0, 0, board.width, board.height);
      const checks = [];
      group.forEach((e, i) => {
        const x = (i % 6) * 168,
          y = Math.floor(i / 6) * 156;
        for (const size of [32, 56, 112]) {
          const tile = artwork.icon(e.uid, size);
          const buf = tile.getContext("2d").getImageData(0, 0, size, size).data;
          let light = 0,
            hash = 2166136261;
          for (let k = 0; k < buf.length; k += 4) {
            hash = Math.imul(
              hash ^ ((buf[k] << 16) + (buf[k + 1] << 8) + buf[k + 2]),
              16777619,
            );
            if (buf[k] + buf[k + 1] + buf[k + 2] > 480) light++;
          }
          checks.push({ id: e.uid, size, hash, light: light / (size * size) });
          if (size === 112) c.drawImage(tile, x + 28, y + 8);
        }
        c.font = "13px sans-serif";
        c.textAlign = "center";
        c.fillStyle = "#ecdabb";
        c.fillText(e.label, x + 84, y + 139, 160);
      });
      return { checks, image: board.toDataURL("image/webp", 0.94) };
    }, group);
    for (const { id, hash, light, size } of data.checks) {
      assert(light > 0.018 && light < 0.6, id + " contrast " + light);
      assert(!all.has(size + ":" + hash), id);
      all.add(size + ":" + hash);
    }
    fs.writeFileSync(
      out + "/" + element + ".webp",
      Buffer.from(data.image.split(",")[1], "base64"),
    );
  }
  console.log(all.size, "distinct icon renders with readable highlights");
} finally {
  await b.close();
}
