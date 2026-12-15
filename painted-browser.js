import { chromium } from "playwright";
import chrome from "@sparticuz/chromium";
import sheets from "./sheets.json" with { type: "json" };
import { heroes } from "./painted-roster.js";
import assert from "node:assert/strict";
import fs from "node:fs";
const browser = await chromium.launch({
  executablePath: await chrome.executablePath(),
  args: [...chrome.args, "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 800 },
    reducedMotion: "reduce",
  });
  page.setDefaultTimeout(180000);
  const errors = [];
  page.on("pageerror", (e) => {
    console.error(e);
    errors.push(e.message);
  });
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.addInitScript(() => localStorage.setItem("moonfall.low", "true"));
  await page.goto("file://" + process.cwd() + "/Moonfall.html");
  await page.waitForFunction(
    () => window.qa && !document.querySelector("#start").disabled,
  );
  await page.click("#openFieldGuide");
  await page.click("[data-model]");
  const rendered = await page.evaluate(
    (ids) => {
      const seen = new Set(),
        invalid = [];
      for (const id of ids) {
        const search = document.querySelector("#fieldGuide input");
        search.value = id;
        search.dispatchEvent(new Event("input"));
        const canvas = document.querySelector(".fgPaper canvas");
        if (canvas?.dataset.model !== id) throw Error(id);
        const px = canvas.getContext("2d").getImageData(0, 0, 640, 448).data;
        let code = 0,
          n = 0;
        for (let i = 0; i < px.length; i += 16) {
          if (px[i] + px[i + 1] + px[i + 2] > 120) n++;
          code = Math.imul(
            code ^ px[i] ^ (px[i + 1] << 8) ^ (px[i + 2] << 16),
            16777619,
          );
        }
        if (n < 15 || seen.has(code)) invalid.push(id);
        seen.add(code);
      }
      return { invalid, count: seen.size };
    },
    sheets.map((s) => s.id),
  );
  assert.deepEqual(rendered, { invalid: [], count: 154 });
  console.log("154 unique, visible 3D field guide renders");
  await page.click("#fieldGuide [data-close]");
  fs.mkdirSync("frames/heroes", { recursive: true });
  for (const hero of heroes) {
    await page.click('[data-hero="' + hero.id + '"]');
    await page.click("#start");
    await page.waitForFunction(
      () => qa.mode === "live" && qa.match.time > 0.05,
    );
    assert.equal(await page.evaluate(() => qa.match.me.heroId), hero.id);
    const result = await page.evaluate(() => {
      qa.hold(true);
      qa.match.me.charge = 100;
      const frame = qa.step(
        6,
        { invoke: true, fire: true, ax: 0.88, az: 0.47 },
        1 / 30,
      );
      const id = qa.match.me.heroId;
      if (!qa.match.me.gesture?.sigil || qa.match.kit[14] !== id)
        throw Error("Missing gesture or discipline " + id);
      if (
        !qa.match.shots.some(
          (s) => s.flightArt === id && s.launchAt <= qa.match.time,
        )
      )
        throw Error("Missing hero projectile " + id);
      qa.hold(false);
      return frame;
    });
    fs.writeFileSync(
      "frames/heroes/" + hero.id + ".jpg",
      Buffer.from(result.split(",")[1], "base64"),
    );
    await page.keyboard.press("Escape");
    await page.click("#back");
    console.log(hero.name, "live");
  }
  await page.reload();
  await page.waitForFunction(
    () => document.querySelector("#heroRig")?.value === "B14_09",
  );
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
