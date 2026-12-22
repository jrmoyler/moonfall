import { veteran } from "./veteran.js";
import chrome from "@sparticuz/chromium";
import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch({
  executablePath: await chrome.executablePath(),
  args: [...chrome.args, "--enable-unsafe-swiftshader"],
});
try {
  let p = await b.newPage({
    viewport: { width: 1280, height: 800 },
    hasTouch: true,
  });
  await p.addInitScript(veteran);
  let errors = [];
  p.on("pageerror", (e) => {
    errors.push(e.message);
    console.error(e.message);
  });
  await p.addInitScript(() => {
    window.btn = -1;
    window.connected = false;
    Object.defineProperty(navigator, "getGamepads", {
      value: () =>
        connected
          ? [
              {
                axes: [0, 0, 0, 0],
                buttons: Array.from({ length: 16 }, (_, i) => ({
                  pressed: i === btn,
                })),
              },
            ]
          : [],
    });
  });
  await p.goto("file://" + process.cwd() + "/Moonfall.html");
  await p.waitForFunction(() => !document.getElementById("start").disabled);
  await p.click("#guide");
  await p.click("#again");
  await p.evaluate(() => (window.connected = true));
  let press = async (n) =>
    p.evaluate(async (n) => {
      btn = n;
      await new Promise(requestAnimationFrame);
      btn = -1;
      await new Promise(requestAnimationFrame);
    }, n);
  await press(15);
  // A on the title opens The Path, A picks the focused stage, A begins it.
  await press(0);
  await press(0);
  await press(0);
  assert.equal(await p.evaluate(() => qa.match.me.type), 1);
  await press(7);
  await p.waitForFunction(() => qa.match.me.cd > 0);
  await press(2);
  await p.waitForFunction(() => qa.match.me.nova > 0);
  assert(await p.evaluate(() => qa.match.me.nova > 0));
  await press(9);
  assert.equal(await p.evaluate(() => qa.mode), "paused");
  await press(0);
  await press(1);
  await p.waitForFunction(() => qa.match.me.blink > 0);
  assert(await p.evaluate(() => qa.match.me.blink > 0));
  console.log(
    "Controller selection, play, cast, nova, pause, resume and blink passed",
  );
  await p.evaluate(() => {
    connected = false;
    qa.home();
  });
  await p.click("#settingsBtn");
  const expert = p.locator("#set-expert");
  assert.equal(await expert.getAttribute("aria-checked"), "false");
  await expert.click();
  assert.equal(await expert.getAttribute("aria-checked"), "true");
  assert.equal(await p.evaluate(() => JSON.parse(localStorage.getItem("moonfall.settings")).expert), true);
  await p.click("#again");
  await p.click("#skirmish");
  assert.equal(await p.evaluate(() => qa.match.expert), true);
  await p.evaluate(() => {
    qa.match.mages.slice(1).forEach((m) => qa.match.hurt(m, 300, qa.match.me));
  });
  await p.waitForFunction(() => qa.mode === "end");
  assert.equal(await p.evaluate(() => qa.match.place), 1);
  await p.click("#again");
  assert.equal(await p.evaluate(() => qa.match.expert), true);
  await p.evaluate(() => qa.match.hurt(qa.match.me, 300, null));
  await p.waitForFunction(() => qa.mode === "end");
  assert.equal(await p.evaluate(() => qa.match.place), 16);
  await p.click("#back");
  console.log("Win, replay, death and return passed");
  await p.click("#hunt");
  for (let round = 1; round <= 3; round++) {
    assert.equal(await p.evaluate(() => qa.match.round), round);
    assert.equal(await p.evaluate(() => qa.match.expert), true);
    await p.evaluate(() =>
      qa.match.mages.slice(1).forEach((m) => {
        m.guard = 0;
        qa.match.hurt(m, 1000, qa.match.me);
      }),
    );
    if (round < 3) {
      await p.waitForFunction(() => qa.mode === "draft");
      assert.equal(await p.locator(".gift").count(), 5 - round);
      await p.keyboard.press("ArrowDown");
      await p.click("#again");
      assert(await p.evaluate(() => qa.match.me.siphon));
    }
  }
  await p.waitForFunction(() => qa.mode === "end");
  assert.equal(await p.textContent("#title"), "Eclipse conquered");
  assert(await p.evaluate(() => Number(localStorage.getItem("moonfall.hunt.expert")) > 0 &&
    localStorage.getItem("moonfall.hunt") === null));
  await p.click("#back");
  await p.click("#daily");
  assert.equal(await p.evaluate(() => qa.match.expert || qa.match.challenge), false);
  await p.evaluate(() => qa.home());
  await p.click("#settingsBtn");
  await p.click("#resetSettings");
  assert.equal(await expert.getAttribute("aria-checked"), "false");
  await p.click("#again");
  console.log(
    "Hunt victory screens, relic selection, carryover and completion passed",
  );
  await p.setViewportSize({ width: 844, height: 390 });
  await p.tap("#skirmish");
  assert.equal(await p.evaluate(() => qa.match.expert), false);
  await p.dispatchEvent("#tf", "pointerdown", {
    pointerId: 2,
    pointerType: "touch",
    clientX: 755,
    clientY: 280,
  });
  await p.waitForFunction(() => qa.match.me.cd > 0);
  await p.keyboard.press("Escape");
  await p.click("#back");
  await p.setViewportSize({ width: 1280, height: 800 });
  await p.click("#skirmish");
  await p.evaluate(() => (document.getElementById("touch").hidden = true));
  await p.keyboard.down("KeyF");
  await p.keyboard.down("KeyW");
  await p.waitForFunction(() => qa.match.time > 0.5);
  await p.keyboard.up("KeyW");
  await p.screenshot({ path: "/tmp/final.jpg" });
  assert(await p.evaluate(() => qa.match.me.z < 24));
  assert.deepEqual(errors, []);
  console.log("Touch cast, keyboard motion and no browser exceptions passed");
} finally {
  await b.close();
}
