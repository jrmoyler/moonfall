import { veteran } from "./veteran.js";
import chrome from "@sparticuz/chromium";
import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: await chrome.executablePath(),
  args: [...chrome.args, "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 800 },
    offline: true,
  });
  await page.addInitScript(veteran);
  let errors = [];
  page.on("pageerror", (err) => errors.push(String(err)));
  await page.goto("file://" + process.cwd() + "/Moonfall.html");
  await page.waitForFunction(() => !document.getElementById("start").disabled);
  assert(await page.evaluate(() => window.qa === undefined));
  await page.click("#schools button:nth-child(3)");
  await page.click("#skirmish");
  await page.keyboard.down("KeyF");
  await page.keyboard.down("KeyW");
  await page.keyboard.press("Space");
  await page.waitForTimeout(1200);
  await page.screenshot({ path: "/tmp/release.jpg", timeout: 120000 });
  await page.keyboard.press("Escape");
  await page.waitForSelector("#overlay:not([hidden])");
  await page.click("#again");
  await page.keyboard.press("Escape");
  await page.click("#back");
  assert(await page.isVisible("#menu"));
  assert.deepEqual(errors, []);
  console.log(
    "Release HTML offline launch, storm selection, play, pause, resume and quit passed",
  );
} finally {
  await browser.close();
}
