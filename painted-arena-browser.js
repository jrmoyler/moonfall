// Captures the painted arena: rivals, creatures, a crewed siege engine,
// a blink dash and each hazard source drawn as its disaster plate.
// node build.js test && node painted-arena-browser.js [outDir]
import chrome from "@sparticuz/chromium";
import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
const out = process.argv[2] ?? "/tmp/painted-arena";
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({
  executablePath: await chrome.executablePath(),
  args: [...chrome.args, "--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  p.setDefaultTimeout(150000);
  await p.goto("file://" + process.cwd() + "/Moonfall.html");
  await p.waitForFunction(() => window.qa && !document.getElementById("start").disabled);
  const save = (name, data) =>
    fs.writeFileSync(out + "/" + name + ".jpg", Buffer.from(data.split(",")[1], "base64"));
  await p.click('[data-hero="B14_04"]');
  await p.click("#start");
  await p.waitForFunction(() => qa.mode === "live" && qa.match.time > 0.05);
  await p.evaluate(() => qa.hold(true));
  await p.waitForTimeout(500);
  // Gather rivals and the field's living forms around the player.
  await save(
    "rivals",
    await p.evaluate(() => {
      const m = qa.match,
        me = m.me;
      m.mages
        .filter((a) => a !== me && a.hp)
        .slice(0, 6)
        .forEach((a, i) => Object.assign(a, { x: me.x + Math.cos(i) * 6, z: me.z + Math.sin(i) * 4 }));
      return qa.step(30, {});
    }),
  );
  await save("blink", await p.evaluate(() => (qa.step(1, { x: 1, blink: true }), qa.step(9, { x: 1 }))));
  // Crew the siege engine on this field.
  const siege = await p.evaluate(() => {
    const m = qa.match,
      s = m.sites.find((s) => s.id.startsWith("B19"));
    if (!s) return null;
    const rival = m.mages.find((a) => a !== m.me && a.hp);
    Object.assign(m.me, { x: s.x + 0.6, z: s.z + 1.2 });
    Object.assign(rival, { x: s.x + 7, z: s.z });
    return s.id;
  });
  assert.ok(siege, "a siege engine is deployed");
  await save("siege", await p.evaluate(() => qa.step(40, {})));
  // One hazard per source: storm, meteor and two warden elements.
  for (const [name, h] of [
    ["storm", { storm: true }],
    ["meteor", {}],
    ["ember", { owner: 1 }],
    ["void", { owner: 7 }],
  ]) {
    await save(
      "disaster-" + name,
      await p.evaluate((h) => {
        const m = qa.match;
        if (h.owner != null) m.mages[h.owner].schoolId = h.owner === 7 ? 7 : 1;
        m.hazards.push({ x: m.me.x + 4, z: m.me.z - 1, left: 1.2, ...h });
        return qa.step(40, {});
      }, h),
    );
  }
  assert.deepEqual(errors, []);
  console.log("Painted arena captured in", out, "with", siege);
} finally {
  await browser.close();
}
