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
  });
  page.setDefaultTimeout(150000);
  const errors = [];
  page.on("pageerror", (e) => {
    console.error(e);
    errors.push(e.message);
  });
  await page.goto("file://" + process.cwd() + "/Moonfall.html");
  await page.waitForFunction(
    () => window.qa && !document.getElementById("start").disabled,
  );
  await page.click("#openFieldGuide");
  await page.fill("#fieldGuide input", "no such sheet");
  assert.ok(await page.isHidden("[data-deploy]"));
  await page.fill("#fieldGuide input", "B03_02");
  await page.click("[data-form]");
  await page.waitForFunction(() => window.qa.match?.time > 0.15);
  assert.equal(await page.evaluate(() => window.qa.match.me.form), "B03_02");
  await page.screenshot({ path: "/tmp/moon-form.jpg" });
  await page.keyboard.press("e");
  await page.waitForFunction(() => window.qa.match.me.patternIndex === 1);
  await page.keyboard.press("Escape");
  await page.waitForSelector("#fieldGuide[open]");
  await page.fill("#fieldGuide input", "B03_05");
  await page.click("[data-deploy]");
  await page.waitForFunction(
    () =>
      window.qa.match?.mages[8].form === "B03_05" &&
      window.qa.match.time > 0.15,
  );
  await page.screenshot({ path: "/tmp/moon-battle.jpg" });
  await page.keyboard.press("Space");
  await page.waitForFunction(() => window.qa.match.me.glideUntil > 0);
  assert.deepEqual(errors, []);
  console.log(
    "Field Guide, controlled Wyrm Nova, return, Elder Ent encounter and gliding passed.",
  );
} finally {
  await browser.close();
}
