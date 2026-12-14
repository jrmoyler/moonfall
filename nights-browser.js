// Chromium walk-through of Forty Nights, the Observatory and the Codex.
// Run after `node build.js test`. Screens land in docs/nights-*.jpg.
import chrome from "@sparticuz/chromium";
import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch({
  executablePath: await chrome.executablePath(),
  args: [...chrome.args, "--enable-unsafe-swiftshader"],
});
const shot = (p, name) =>
  p.screenshot({ path: "docs/nights-" + name + ".jpg", type: "jpeg", quality: 82, timeout: 180000 });
try {
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const errors = [];
  p.on("pageerror", (e) => {
    errors.push(e.message);
    console.error(e.message);
  });
  await p.addInitScript(() => localStorage.setItem("moonfall.low", "true"));
  await p.goto("file://" + process.cwd() + "/Moonfall.html");
  await p.waitForFunction(() => !document.getElementById("nights").disabled, null, { timeout: 120000 });
  await shot(p, "title");
  await p.click("#nights");
  await p.waitForFunction(() => window.qa.mode === "map");
  assert((await p.locator("#copy .gift").count()) === 2);
  await shot(p, "map");
  // Begin the first night with keyboard.
  await p.keyboard.press("Enter");
  await p.waitForFunction(() => window.qa.mode === "live");
  await p.keyboard.down("KeyF");
  for (let i = 0; i < 12; i++) await p.waitForTimeout(250);
  await shot(p, "live");
  await p.keyboard.up("KeyF");
  assert(await p.evaluate(() => !!window.qa.match.banner && !!window.qa.match.objective));
  // Finish the night as cleared and walk the result.
  await p.evaluate(() => {
    const m = window.qa.match;
    m.cleared = true;
    m.place = m.alive;
    m.me.kills = 4;
    m.me.combo = 3;
  });
  await p.waitForFunction(() => ["relicdraft", "nightresult"].includes(window.qa.mode));
  await shot(p, "result");
  await p.keyboard.press("Enter");
  await p.waitForFunction(() => window.qa.mode === "map");
  // Jump to a vault and a shrine through the saved run.
  await p.evaluate(() => {
    const r = window.qa.run;
    r.embers = 400;
    r.night = 7;
    window.qa.save();
  });
  await p.keyboard.press("Escape");
  await p.click("#nights");
  await p.waitForFunction(() => window.qa.mode === "nights");
  await p.keyboard.press("Enter");
  await p.waitForFunction(() => window.qa.mode === "map");
  const kinds = await p.evaluate(() => window.qa.run.options().map((n) => n.kind));
  assert(kinds.includes("vault"), kinds.join());
  await p.evaluate((i) => window.qa.pick(i), kinds.indexOf("vault"));
  await p.keyboard.press("Enter");
  await p.waitForFunction(() => window.qa.mode === "vault");
  await p.keyboard.press("Enter");
  await shot(p, "vault");
  assert(await p.evaluate(() => window.qa.run.relics.length === 1 && window.qa.run.embers < 400));
  await p.keyboard.press("Escape");
  // Observatory purchase and Codex.
  await p.evaluate(() => {
    window.qa.ledger.data.stones = 120;
  });
  await p.click("#observatory");
  await p.waitForFunction(() => window.qa.mode === "observatory");
  await p.keyboard.press("Enter");
  assert(await p.evaluate(() => window.qa.ledger.rank("vigor") === 1));
  await shot(p, "observatory");
  await p.keyboard.press("Escape");
  await p.click("#feats");
  await shot(p, "feats");
  // The night-eight Warden renders.
  await p.keyboard.press("Escape");
  await p.evaluate(() => {
    window.qa.run.night = 8;
    window.qa.save();
  });
  await p.click("#nights");
  await p.keyboard.press("Enter");
  await p.waitForFunction(() => window.qa.mode === "map");
  await p.keyboard.press("Enter");
  await p.waitForFunction(() => window.qa.mode === "live");
  await p.evaluate(() => {
    const m = window.qa.match,
      w = m.mages.find((a) => a.warden);
    Object.assign(w, { x: m.me.x + 5, z: m.me.z - 1, volleyAt: m.time + 0.5 });
  });
  for (let i = 0; i < 10; i++) await p.waitForTimeout(250);
  await shot(p, "warden");
  assert.deepEqual(errors, []);
  console.log("Forty Nights browser walk-through passed");
} finally {
  await b.close();
}
