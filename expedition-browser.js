import chrome from "@sparticuz/chromium";
import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: await chrome.executablePath(),
  args: [...chrome.args, "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1160, height: 740 },
    hasTouch: true,
  });
  page.setDefaultTimeout(150000);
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
    () => window.qa && !document.getElementById("start").disabled,
  );
  await page.click("#openFieldGuide");
  await page.fill("#fieldGuide input", "no such sheet");
  assert.ok(await page.isHidden("[data-deploy]"));
  for (const id of [
    "B05_03",
    "B06_05",
    "B08_01",
    "B09_04",
    "B12_03",
    "B13_02",
    "B14_02",
  ]) {
    await page.fill("#fieldGuide input", id);
    await page.click("[data-bind]");
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: "/tmp/kit.jpg" });
  await page.fill("#fieldGuide input", "B03_02");
  await page.click("[data-form]");
  await page.waitForFunction(() => window.qa.match?.time > 0.15);
  assert.equal(await page.evaluate(() => window.qa.match.me.form), "B03_02");
  await page.screenshot({ path: "/tmp/moon-form.jpg" });
  await page.tap("#tn");
  await page.waitForFunction(() => window.qa.match.me.patternIndex === 1);
  await page.keyboard.press("Escape");
  assert.equal(await page.evaluate(() => !!window.qa.match.practice), false);
  assert.equal(await page.evaluate(() => qa.mode), "paused");
  await page.click("#again");
  await page.evaluate(() => {
    const g = qa.match;
    if (
      g.pet.id !== "B05_03" ||
      g.me.gliderId !== "B06_05" ||
      g.me.focusId !== "B13_02"
    )
      throw Error("kit");
    for (const a of g.mages.slice(1)) {
      a.guard = 0;
      g.hurt(a, 10000, g.me);
    }
  });
  await page.waitForFunction(() => qa.mode === "end");
  assert.equal(
    await page.evaluate(
      () => JSON.parse(localStorage.getItem("moonfall.ledger")).life.matches,
    ),
    1,
  );
  await page.click("#again");
  await page.waitForFunction(
    () => qa.mode === "live" && qa.match.me.form === "B03_02",
  );
  await page.keyboard.press("Escape");
  await page.click("#back");
  await page.setViewportSize({ width: 1160, height: 740 });
  await page.click("#openFieldGuide");
  await page.fill("#fieldGuide input", "B03_05");
  await page.click("[data-deploy]");
  await page.waitForFunction(
    () =>
      window.qa.match?.mages[8].form === "B03_05" &&
      window.qa.match.time > 0.15,
  );
  await page.screenshot({ path: "/tmp/moon-battle.jpg" });
  await page.tap("#tb");
  await page.waitForFunction(() => window.qa.match.me.glideUntil > 0);
  await page.keyboard.press("Escape");
  await page.click("#back");
  await page.reload();
  await page.click("#hunt");
  await page.waitForFunction(() => qa.match.round === 1 && qa.match.time > 0);
  assert.equal(await page.evaluate(() => qa.match.mages[8].name), "Ashkeeper");
  assert.equal(await page.evaluate(() => qa.match.pet.id), "B05_03");
  await page.keyboard.press("Escape");
  await page.click("#back");
  await page.click("#nights");
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => qa.match.night === 1 && qa.match.time > 0);
  assert.equal(await page.evaluate(() => qa.match.kit[12]), "B12_03");
  assert.deepEqual(errors, []);
  console.log(
    "Field Guide, controlled Wyrm Nova, return, Elder Ent encounter and gliding passed.",
  );
} finally {
  await browser.close();
}
