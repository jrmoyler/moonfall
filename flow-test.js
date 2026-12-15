// End-to-end game flow: first launch → training → stage 1-1 → results → Path → next stage.
import chrome from "@sparticuz/chromium";
import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: await chrome.executablePath(),
  args: [...chrome.args, "--enable-unsafe-swiftshader"],
});
const shot = (page, n) => page.screenshot({ path: (process.env.SHOTS || "/tmp") + "/flow-" + n + ".jpg" });
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const errors = [];
  page.on("pageerror", (err) => errors.push(String(err)));
  await page.goto("file://" + process.cwd() + "/Moonfall.html");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForFunction(() => !document.getElementById("start").disabled, null, { timeout: 120000 });
  assert.equal(await page.textContent("#start"), "Begin your training");
  assert(await page.isDisabled("#hunt"));
  assert(await page.isDisabled("#daily"));
  assert(await page.isDisabled("#library"));
  await shot(page, "1-title");
  await page.click("#start");
  await page.waitForSelector("#coach:not([hidden])");
  assert.match(await page.textContent("#coachStep"), /Step 1 \/ 10/);
  await page.keyboard.down("KeyW");
  await page.waitForFunction(() => /Step 2/.test(document.getElementById("coachStep").textContent), null, { timeout: 20000 });
  await page.keyboard.up("KeyW");
  await shot(page, "2-training");
  await page.click("#coachSkip");
  await page.waitForSelector("#overlay:not([hidden])");
  assert.equal(await page.textContent("#title"), "You are ready");
  await shot(page, "3-trained");
  await page.click("#again");
  await page.waitForFunction(() => qa.mode === "live");
  assert.equal(await page.evaluate(() => qa.match.stage.id), "1-1");
  assert.equal(await page.evaluate(() => qa.match.alive), 4);
  await page.waitForTimeout(800);
  await shot(page, "4-stage");
  // Win the objective (defeat 2 rivals).
  await page.evaluate(() => {
    const m = qa.match;
    m.mages.filter((a) => a.i && !a.absent).slice(0, 2).forEach((a) => m.hurt(a, 999, m.me, 0));
  });
  await page.waitForFunction(() => qa.mode === "stageEnd", null, { timeout: 10000 });
  assert.equal(await page.textContent("#title"), "Trial passed");
  assert(await page.isVisible("#map"));
  await shot(page, "5-result");
  await page.click("#map");
  await page.waitForSelector("#path:not([hidden])");
  assert.equal(await page.locator(".node.done").count(), 1);
  assert.equal(await page.locator(".node:not(:disabled)").count(), 2);
  await shot(page, "6-path");
  await page.click(".node.next");
  await page.waitForSelector("#brief:not([hidden])");
  assert.match(await page.textContent("#briefTitle"), /Golden Seals/);
  await shot(page, "7-brief");
  await page.click("#briefGo");
  await page.waitForFunction(() => qa.mode === "live" && qa.match.stage.id === "1-2");
  // Lose: retry offered.
  await page.evaluate(() => qa.match.hurt(qa.match.me, 999, qa.match.mages.find((a) => a.i && !a.absent), 1));
  await page.waitForFunction(() => qa.mode === "stageEnd");
  assert.equal(await page.textContent("#again"), "Retry");
  await page.click("#back");
  assert(await page.isVisible("#menu"));
  assert.match(await page.textContent("#start"), /Continue · 1-2/);
  assert(!(await page.isDisabled("#daily")));
  await shot(page, "8-title-after");
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("moonfall.profile")));
  assert(saved.tutorial && saved.cleared.includes("1-1") && saved.played === 2 && saved.wins === 1, JSON.stringify(saved));
  // Skirmish still works.
  await page.click("#skirmish");
  await page.waitForFunction(() => qa.mode === "live" && !qa.match.stage && qa.match.alive === 16);
  assert.deepEqual(errors, []);
  console.log("Flow: training, skip, stage win, Path, briefing, stage loss/retry, profile save, skirmish passed");
} finally {
  await browser.close();
}
