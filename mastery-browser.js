import { heroes } from "./painted-roster.js";
import { schools, schoolForElement } from "./schools.js";
import entries from "./grimoire.json" with { type: "json" };
import chrome from "@sparticuz/chromium";
import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch({
  executablePath: await chrome.executablePath(),
  args: [...chrome.args, "--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({ viewport: { width: 1160, height: 760 } });
  const errors = [];
  p.on("pageerror", (e) => {
    errors.push(e.message);
    console.log(e.message);
  });
  p.setDefaultTimeout(90000);
  await p.goto("file://" + process.cwd() + "/Moonfall.html");
  await p.click("#library");
  assert.equal(await p.locator("#entries option").count(), 722);
  const initialCount = await p.evaluate(
    () => Object.keys(qa.ledger.data.book.xp).length,
  );
  assert.equal(heroes.length, 9);
  assert.deepEqual(
    await p
      .locator("#bodyRig option:enabled")
      .evaluateAll((opts) => opts.map((o) => o.value)),
    heroes.map((h) => h.id),
  );
  const starter = await p.inputValue("#bodyRig");
  const lockedAffinity = heroes.find((h) => schools[h.school].at > 0);
  await p.selectOption("#bodyRig", lockedAffinity.id);
  assert.equal(
    await p.evaluate(() => qa.ledger.data.book.heroId),
    lockedAffinity.id,
  );
  assert.equal(await p.evaluate(() => qa.ledger.data.book.school), 0);
  await p.selectOption("#bodyRig", starter);
  assert.equal(
    await p.locator("#lineage strong").textContent(),
    "Frost school",
  );
  for (const [i, school] of schools.entries()) {
    await p.selectOption("#schoolFilter", String(i));
    assert.deepEqual(
      await p
        .locator("#entries option")
        .evaluateAll((options) => options.map((o) => o.value)),
      entries
        .filter((e) => schoolForElement(e.element) === i)
        .map((e) => e.uid),
      school.name,
    );
  }
  await p.selectOption("#schoolFilter", "");
  await p.selectOption("#entries", { index: 0 });
  const visited = await p.evaluate(() => {
    const ids = [];
    for (let page = 0; page < 61; page++) {
      const tiles = [...document.querySelectorAll("#folio button")];
      ids.push(...tiles.map((b) => b.dataset.uid));
      tiles.at(-1).click();
      if (document.querySelector("#entries").value !== ids.at(-1))
        throw Error("Mismatched tile");
      if (page < 60) document.querySelector("#later").click();
    }
    return ids;
  });
  assert.equal(visited.length, 722);
  assert.deepEqual(
    visited,
    entries.map((e) => e.uid),
  );
  await p.fill("#query", "#722");
  assert.equal(await p.inputValue("#entries"), entries[721].uid);
  await p.fill("#query", "");
  await p.selectOption("#runeOrder", "element");
  assert.deepEqual(
    await p
      .locator("#entries option")
      .evaluateAll((opts) => opts.map((o) => o.value)),
    [...entries]
      .sort((a, b) => a.element.localeCompare(b.element, "en"))
      .map((e) => e.uid),
  );
  await p.selectOption("#runeOrder", "book");
  await p.selectOption("#scope", "daily");
  assert.equal(await p.locator("#entries option").count(), 3);
  await p.selectOption("#scope", "all");
  for (let i = 0; i < 3; i++) {
    await p.click("#bindings button:nth-child(" + (i + 1) + ")");
    await p.selectOption("#entries", { index: i });
    await p.click("#upgrade");
    await p.click("#equip");
  }
  await p.screenshot({ path: "/tmp/grimoire.jpg" });
  await p.setViewportSize({ width: 390, height: 844 });
  await p.screenshot({ path: "/tmp/mobile.jpg" });
  assert(
    await p.evaluate(
      () =>
        document.querySelector("#book").scrollWidth <=
        document.querySelector("#book").clientWidth + 1,
    ),
  );
  await p.click("#cancelRune");
  await p.setViewportSize({ width: 960, height: 600 });
  await p.reload();
  await p.click("#library");
  await p.selectOption("#scope", "owned");
  assert.equal(await p.locator("#entries option").count(), initialCount + 3);
  await p.selectOption("#scope", "new");
  await p.fill("#query", "codex/");
  await p.waitForFunction(() => !document.querySelector("#tryRune").disabled);
  const locked = await p.inputValue("#entries");
  await p.click("#tryRune");
  console.log("Practice launched", locked);
  await p.waitForFunction(() => qa.match?.practice);
  assert.equal(await p.evaluate(() => qa.match.me.rune.uid), locked);
  await p.keyboard.press("g");
  await p.waitForFunction(() => Object.keys(qa.match.me.runeUses).length > 0);
  await p.keyboard.press("Escape");
  console.log(
    "After invoke",
    await p.evaluate(() => [
      qa.mode,
      document.querySelector("#book").open,
      qa.match.me.runeUses,
    ]),
  );
  await p.waitForSelector("#book[open]");
  assert.equal(await p.inputValue("#entries"), locked);
  assert.equal(
    await p.evaluate(() => Object.keys(qa.ledger.data.book.xp).length),
    initialCount + 3,
  );
  await p.click("#cancelRune");
  await p.waitForFunction(() => !document.querySelector("#start").disabled);
  await p.click("#start");
  console.log("Standard match started");
  await p.waitForFunction(() => window.qa?.match && qa.mode === "live");
  const state = await p.evaluate(() => {
    qa.hold(true);
    const M = qa.match,
      m = M.me;
    for (let i = 0; i < 3; i++) {
      if (i) {
        m.swapping = 0;
        M.tick(1 / 60, { swap: 1 });
      }
      for (let j = 0; j < m.rune.period; j++) {
        m.cd = 0;
        M.tick(1 / 60, { fire: true });
      }
    }
    qa.step(1);
    return m.runeUses;
  });
  assert.deepEqual(Object.values(state), [1, 1, 1]);
  await p.screenshot({ path: "/tmp/icon-hud.jpg" });
  assert.deepEqual(errors, []);
  console.log(
    "Search, loan filter, three unlocks, reload, school switching and live casting passed",
    state,
  );
} finally {
  await b.close();
}
