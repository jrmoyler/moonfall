// Plays each painted hero in solo and captures idle, run, cast and Nova frames.
// node build.js test && node sprite-browser.js [outDir] [heroIndexes...]
import chrome from "@sparticuz/chromium";
import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
import { heroes } from "./painted-roster.js";
const out = process.argv[2] ?? "/tmp/sprites";
const pick = process.argv.slice(3).map(Number);
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({
  executablePath: await chrome.executablePath(),
  args: [...chrome.args, "--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const errors = [];
  p.on("pageerror", (e) => {
    errors.push(e.message);
    console.log(e.message);
  });
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  p.setDefaultTimeout(120000);
  await p.goto("file://" + process.cwd() + "/Moonfall.html");
  await p.waitForFunction(
    () => window.qa && !document.getElementById("start").disabled,
  );
  const save = async (name, data) =>
    fs.writeFileSync(
      out + "/" + name + ".jpg",
      Buffer.from(data.split(",")[1], "base64"),
    );
  for (const hero of heroes.filter((h, i) => !pick.length || pick.includes(i))) {
    // choose the hero through the picker so the real selection path runs
    await p.click(`[data-hero="${hero.id}"]`);
    await p.click("#start");
    await p.waitForFunction(() => qa.mode === "live" && qa.match.time > 0.05);
    assert.equal(await p.evaluate(() => qa.match.me.heroId), hero.id);
    await p.evaluate(() => qa.hold(true));
    // let the sheet texture decode
    await p.waitForTimeout(400);
    const tag = String(hero.index + 1).padStart(2, "0");
    await save(tag + "-idle", await p.evaluate(() => qa.step(20, {})));
    await save(tag + "-run", await p.evaluate(() => qa.step(14, { x: 1, z: 0 })));
    await save(
      tag + "-cast-right",
      await p.evaluate(() => qa.step(9, { ax: 1, az: 0, fire: true })),
    );
    await save(
      tag + "-cast-left",
      await p.evaluate(() => qa.step(30, { ax: -1, az: 0, fire: true })),
    );
    await save(
      tag + "-nova",
      await p.evaluate(() => {
        qa.match.me.charge = 100;
        qa.step(1, { ax: 1, az: 0.2, nova: true });
        return qa.step(26, { ax: 1, az: 0.2 });
      }),
    );
    await p.evaluate(() => qa.hold(false));
    await p.evaluate(() => {
      const m = qa.match;
      m.me.guard = 0;
      m.hurt(m.me, 5000, null);
    });
    await p.waitForFunction(() => qa.mode === "end");
    await p.evaluate(() => qa.home());
    await p.waitForFunction(() => !document.getElementById("start").disabled);
  }
  assert.deepEqual(errors, []);
  console.log("Painted heroes captured in", out);
} finally {
  await browser.close();
}
