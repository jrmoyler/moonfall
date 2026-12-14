import chrome from "@sparticuz/chromium";
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import sheets from "./sheets.json" with { type: "json" };
import { groupOf } from "./expedition.js";
import { slots } from "./field-kit.js";
const browser = await chromium.launch({
  executablePath: await chrome.executablePath(),
  args: [...chrome.args, "--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
  });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.addInitScript(() => {
    localStorage.setItem("moonfall.low", "true");
    const paint = CanvasRenderingContext2D.prototype.drawImage;
    window.painted = new Set();
    CanvasRenderingContext2D.prototype.drawImage = function (image, ...args) {
      const result = paint.call(this, image, ...args);
      if (this.canvas.closest("#armory"))
        window.painted.add(image.src.split("/").pop());
      return result;
    };
  });
  await p.goto(pathToFileURL(resolve("Moonfall.html")).href);
  await p.waitForFunction(() => document.getElementById("armoryOpen"));
  // Exercise the panel independently of the current first-run tutorial step.
  await p.evaluate(() => document.getElementById("armoryOpen").click());
  const seen = new Set();
  for (const b of await p.locator("#armory nav button").all()) {
    await b.click();
    for (let i = 0; i < 9; i++) {
      const name = await p.locator("#armory h2").innerText();
      const item = sheets.find((s) => s.title === name && slots[groupOf(s.id)]);
      assert.ok(item, name);
      await p.waitForFunction(
        (src) => window.painted.has(src),
        item.src.split("/").pop(),
      );
      seen.add(item.id);
      await p.click("#armory [data-plus]");
    }
    await p.click("#armory [data-equip]");
  }
  assert.equal(seen.size, 63);
  const kit = await p.evaluate(() =>
    JSON.parse(localStorage.getItem("moonfall.kit")),
  );
  assert.equal(Object.keys(kit).length, 7);
  for (const [g, id] of Object.entries(kit)) assert.equal(groupOf(id), +g);
  await p.setViewportSize({ width: 1366, height: 768 });
  await p.click("#armory [data-inspect]");
  assert.ok(await p.isVisible("#fieldGuide"));
  assert.deepEqual(errors, []);
  console.log(
    "63 item previews, 7 equipped slots and field guide handoff passed",
  );
} finally {
  await browser.close();
}
