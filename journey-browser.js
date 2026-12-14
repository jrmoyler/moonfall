import chrome from "@sparticuz/chromium";
import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: await chrome.executablePath(),
  args: [...chrome.args, "--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage({
    viewport: { width: 1366, height: 768 },
    hasTouch: true,
  });
  const errors = [];
  p.on("pageerror", (e) => {
    errors.push(e.message);
    console.log(e.message);
  });
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  p.setDefaultTimeout(90000);
  await p.addInitScript(() => localStorage.setItem("moonfall.low", "true"));
  await p.goto("file://" + process.cwd() + "/Moonfall.html");
  await p.waitForFunction(
    () => window.qa && !document.getElementById("start").disabled,
  );
  const shot = async (name) =>
    p.screenshot({ path: "/tmp/j-" + name + ".jpg" });
  await p.waitForTimeout(800);
  await shot("home");
  await p.setViewportSize({ width: 390, height: 844 });
  await shot("mobile");
  await p.click("#heroStage .heroTools button:last-child");
  assert.equal(await p.locator(".fgList button").count(), 24);
  await p.click("#fieldGuide [data-close]");
  await p.click("#guide");
  await shot("learn");
  await p.click(".chapter:nth-child(2)");
  await p.waitForSelector("#armory[open]");
  await shot("kit");
  await p.click("#armory [data-equip]");
  const focus = await p.evaluate(
    () => JSON.parse(localStorage.getItem("moonfall.kit"))[13],
  );
  await p.click("#armory [data-close]");
  await p.click("#heroStage .heroPicker button:last-child");
  const rig = await p.locator("#heroRig").inputValue();
  await p.click("#start");
  for (const i of [0, 1, 2, 0]) {
    await p.waitForFunction(
      (index) =>
        qa.mode === "live" && qa.match.arena === index && qa.match.time > 0.05,
      i,
    );
    assert.equal(await p.evaluate(() => qa.match.me.rig), Number(rig));
    assert.equal(await p.evaluate(() => qa.match.me.focusId), focus);
    if (i === 1) await shot("ice");
    await p.evaluate(() => {
      const m = qa.match;
      m.me.guard = 0;
      m.hurt(m.me, 5000, null);
    });
    await p.waitForFunction(() => qa.mode === "end");
    if (i === 0) await shot("end");
    await p.click("#again");
  }
  await p.evaluate(() => {
    let m = qa.match;
    m.me.guard = 0;
    m.hurt(m.me, 5000, null);
  });
  await p.click("#retryRealm");
  await p.waitForFunction(() => qa.mode === "live" && qa.match.arena === 1);
  assert.deepEqual(errors, []);
  console.log(
    "Hero selection, onboarding, equipment, four crossings and replay passed",
  );
} finally {
  await browser.close();
}
