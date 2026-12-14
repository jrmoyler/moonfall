import chrome from "@sparticuz/chromium";
import { chromium } from "playwright";
import { createHash } from "node:crypto";
import fs from "node:fs";
import sharp from "sharp";
import entries from "./grimoire.json" with { type: "json" };
import { profile } from "./inscription.js";
import assert from "node:assert/strict";
const output = "frames/combat";
fs.mkdirSync(output, { recursive: true });
const browser = await chromium.launch({
  executablePath: await chrome.executablePath(),
  args: [...chrome.args, "--enable-unsafe-swiftshader"],
});
const hash = (b) => createHash("sha256").update(b).digest("hex");
const decode = (u) => Buffer.from(u.split(",")[1], "base64");
try {
  const p = await browser.newPage();
  let errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (e) => {
    if (e.type() === "error") errors.push(e.text());
  });
  await p.goto("file://" + process.cwd() + "/Moonfall.html");
  await p.waitForFunction(
    () => !document.getElementById("start").disabled,
    null,
    { timeout: 90000 },
  );
  const capture = async (i) => {
    const frames = await p.evaluate((i) => qa.review(i), i);
    if (errors.length) throw Error(errors.join("\n").slice(0, 2200));
    return Promise.all(
      frames.map(async ({ rgb, hud, ...rest }) => ({
        ...rest,
        hud: decode(hud),
        rgb: await sharp(decode(rgb)).removeAlpha().raw().toBuffer(),
      })),
    );
  };
  const baseline = await capture(-1);
  const start = Number(process.argv[2] || 0),
    end = Number(process.argv[3] || entries.length);
  const selections=process.argv[4] ? new Set(JSON.parse(fs.readFileSync(process.argv[4]))) : null;
  let count=0;
  for (let i = start; i < end; i++) {
    if(selections && !selections.has(i)) continue;
    count++;
    const entry = entries[i],
      { shape, element, uid } = profile(entry);
    const frames = await capture(i);
    const phases = frames.map(({ age, rgb, hp, enemyHP, alive }, j) => {
      let changed = 0;
      const base = baseline[j].rgb;
      for (let k = 0; k < rgb.length; k += 3)
        if (
          Math.abs(rgb[k] - base[k]) +
            Math.abs(rgb[k + 1] - base[k + 1]) +
            Math.abs(rgb[k + 2] - base[k + 2]) >
          45
        )
          changed++;
      return { age, hp, enemyHP, alive, changed, sha256: hash(rgb) };
    });
    const row = {
      i,
      uid,
      label: entry.label,
      element,
      shape,
      phases,
      sha256: hash(Buffer.concat(frames.map((f) => f.rgb))),
    };
    await sharp({
      create: { width: 1152, height: 216, channels: 3, background: "#000" },
    })
      .composite(
        frames.map(({ hud }, j) => ({ input: hud, left: 384 * j, top: 0 })),
      )
      .png()
      .toFile(output + "/" + i + ".png");
    fs.writeFileSync(output + "/" + i + ".json", JSON.stringify(row));
    if (count % 20 === 0)
      console.log(
        i,
        new Date().toISOString(),
        phases.map((p) => p.changed),
      );
  }
  const repeat = await capture(-1);
  assert.deepEqual(
    repeat.map((f) => hash(f.rgb)),
    baseline.map((f) => hash(f.rgb)),
    "drifting no-rune control",
  );
  console.log(
    "Verified",
    count,
    "solo runs with a repeatable no-rune control",
  );
} finally {
  await browser.close();
}
