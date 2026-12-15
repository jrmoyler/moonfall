import { chromium } from "playwright";
import chrome from "@sparticuz/chromium";
import assert from "node:assert/strict";
const b = await chromium.launch({
  executablePath: await chrome.executablePath(),
  args: [...chrome.args, "--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
    }),
    errors = [];
  p.on("pageerror", (e) => {
    console.error(e);
    errors.push(e.message);
  });
  p.setDefaultTimeout(60000);
  await p.addInitScript(() => {
    localStorage.setItem("moonfall.low", "true");
    localStorage.setItem("moonfall.ledger", JSON.stringify({ stones: 50 }));
  });
  await p.goto("file://" + process.cwd() + "/Moonfall.html");
  await p.waitForSelector("#start:enabled");
  await p.screenshot({ path: "/tmp/lad-home.jpg" });
  await p.tap("#store");
  await p.tap('[data-key="B13_03"]');
  await p.tap("#exchange section button:first-of-type");
  await p.screenshot({ path: "/tmp/lad-shop.jpg" });
  await p.tap("#exchange section button:first-of-type");
  await p.selectOption(".exFilters select", "moves");
  await p.fill(".exFilters input", "Absence Lance");
  await p.tap("#exchange section button:first-of-type");
  await p.tap("#exchange section button:last-of-type");
  await p.tap("#exchange [data-close]");
  await p.tap("#ladder");
  await p.screenshot({ path: "/tmp/lad-rank.jpg" });
  await p.tap('[data-size="3"]');
  await p.waitForFunction(() => qa.match?.time > 0.1);
  assert.deepEqual(
    await p.evaluate(() => [
      qa.match.mages.length,
      qa.match.me.focusId,
      qa.match.me.runes[0].uid,
    ]),
    [6, "B13_03", "codex/absence"],
  );
  await p.screenshot({ path: "/tmp/lad-live.jpg" });
  await p.evaluate(() => {
    let g = qa.match;
    for (const a of g.mages.filter((a) => a.side)) g.hurt(a, 10000, g.me);
  });
  await p.waitForFunction(() => qa.mode === "end");
  await p.tap("#back");
  await p.tap("#ladder");
  assert.match(await p.innerText("#exchange"), /1024/);
  await p.tap('[data-size="1"]');
  await p.waitForFunction(() => qa.match?.size === 1 && qa.match.time > 0.1);
  await p.tap("#tp");
  await p.tap("#back");
  await p.tap("#ladder");
  assert.match(await p.innerText("#exchange"), /982/);
  assert.deepEqual(errors, []);
  console.log(
    "Store to arena, equipped move and gear, 3v3 win, 1v1 forfeit passed",
  );
} finally {
  await b.close();
}
