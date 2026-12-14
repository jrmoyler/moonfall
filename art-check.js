import chrome from "@sparticuz/chromium";
import { chromium } from "playwright";
import fs from "node:fs";
const b = await chromium.launch({
  executablePath: await chrome.executablePath(),
  args: [...chrome.args, "--enable-unsafe-swiftshader"],
});
try {
  let p = await b.newPage();
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  await p.goto("file://" + process.cwd() + "/Moonfall.html");
  await p.waitForFunction(() => !document.getElementById("start").disabled);
  fs.mkdirSync("frames", { recursive: true });
  for (let i = 1; i <= 3; i++) {
    const png = await p.evaluate((i) => qa.stage(i), i);
    fs.writeFileSync(
      "frames/warden" + i + ".jpg",
      Buffer.from(png.split(",")[1], "base64"),
    );
  }
  await p.screenshot({ path: "frames/title.jpg" });
  if ((await p.locator("#schools button:enabled").count()) !== 3)
    throw Error("Starter school count");
  await p.evaluate(() => {
    qa.ledger.data.book.finishes = 3;
  });
  await p.click("#openFieldGuide");
  await p.selectOption("#fieldGuide [aria-label=Category]", "kit");
  if ((await p.locator("#fieldGuide .fgList button").count()) !== 63)
    throw Error("Equipment filter");
  await p.selectOption("#fieldGuide [aria-label=Category]", "forms");
  if ((await p.locator("#fieldGuide .fgList button").count()) !== 24)
    throw Error("Playable forms filter");
  await p.fill("#fieldGuide input", "B03_02");
  await p.waitForSelector("#fieldGuide .fgPaper canvas");
  const ordered = await p.evaluate(() => {
    const canvas = document.querySelector("#fieldGuide .fgPaper canvas");
    const frames = [Number(canvas.dataset.frame)];
    return new Promise((resolve) => {
      const watch = new MutationObserver(() => {
        frames.push(Number(canvas.dataset.frame));
        if (frames.length === 17) {
          watch.disconnect();
          resolve(frames.every((v, i) => v === (frames[0] + i) % 16));
        }
      });
      watch.observe(canvas, {
        attributes: true,
        attributeFilter: ["data-frame"],
      });
      setTimeout(() => {
        watch.disconnect();
        resolve(false);
      }, 8000);
    });
  });
  if (!ordered) throw Error("Guide frame order");
  await p.click("#fieldGuide [data-play]");
  await p.click("#fieldGuide [data-zoom]");
  if (
    await p
      .locator(
        "#fieldGuide .fgPaper img, #fieldGuide img:not([src$='-t.webp'])",
      )
      .count()
  )
    throw Error("Uncropped guide image");
  await p.click("#fieldGuide [data-compare]");
  await p.waitForSelector(".fgPaper canvas[data-model]");
  await p.fill("#fieldGuide [data-scrub]", "8");
  const aligned = await p
    .locator(".fgPaper canvas")
    .evaluateAll(
      (pair) => pair.length === 2 && pair.every((c) => c.dataset.frame === "7"),
    );
  if (!aligned) throw Error("Guide pair desynchronized");
  await p.click("#fieldGuide button[data-model]");
  if (
    (await p
      .locator(".fgPaper canvas[data-model]")
      .getAttribute("data-frame")) !== "7"
  )
    throw Error("Guide model lost selected pose");
  await p.click("#fieldGuide [data-close]");
  await p.click("#library");
  if ((await p.locator("#entries option").count()) !== 722)
    throw Error("Missing entries");
  if (
    new Set(await p.locator("#entries option").allTextContents()).size !== 722
  )
    throw Error("Ambiguous inscription");
  await p.selectOption("#bodyRig", "B14_05");
  await p.fill("#query", "Absence Lance");
  await p.click("#upgrade");
  await p.click("#equip");
  await p.click("#cancelRune");
  await p.waitForSelector("#schools button:nth-child(5).selected");
  await p.click("#hunt");
  await p.keyboard.down("KeyF");
  await p.waitForFunction(
    () =>
      qa.match.me.remaining !== undefined &&
      document.getElementById("hud").width > 300,
  );
  if (
    !(await p.evaluate(
      () =>
        qa.match.me.heroId === "B14_05" &&
        qa.match.me.schoolId === 4 &&
        qa.match.me.rune.uid === "codex/absence",
    ))
  )
    throw Error("Roster selection failed");
  const cast = await p.evaluate(() => {
    qa.hold(true);
    const m = qa.match.me;
    m.charge = 100;
    const frame = qa.step(4, { invoke: true, ax: 0.9, az: -0.4 }, 1 / 30);
    if (!m.runeUses[m.rune.uid] || m.gesture.shape !== m.rune.shape)
      throw Error("Equipped spell did not animate");
    return frame;
  });
  fs.writeFileSync(
    "frames/hunt.jpg",
    Buffer.from(cast.split(",")[1], "base64"),
  );
  if (errors.length) throw Error(errors.join("\n"));
  console.log(
    "Rendered three Wardens and schools, equipped an inscription and fired in Hunt.",
  );
} finally {
  await b.close();
}
