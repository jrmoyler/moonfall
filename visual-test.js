import chrome from "@sparticuz/chromium";
import { chromium } from "playwright";
import { createHash } from "node:crypto";
import fs from "node:fs";
import sharp from "sharp";
import entries from "./grimoire.json" with { type: "json" };
import { profile } from "./inscription.js";
const browser = await chromium.launch({
  executablePath: await chrome.executablePath(),
  args: [...chrome.args, "--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage();
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (e) => {
    if (e.type() === "error") errors.push(e.text());
  });
  await p.goto("file://" + process.cwd() + "/Moonfall.html");
  await p.waitForFunction(
    () => !document.getElementById("start").disabled,
    null,
    { timeout: 90000 },
  );
  fs.mkdirSync("frames/final", { recursive: true });
  const snap = async (i, ticks = 14) =>
    Buffer.from(
      (
        await p.evaluate(([i, ticks]) => qa.sample(i, 384, ticks), [i, ticks])
      ).split(",")[1],
      "base64",
    );
  const raw = (b) => sharp(b).removeAlpha().raw().toBuffer();
  await snap(-1);
  const base = await raw(await snap(-1));
  const rows = [];
  for (let i = 0; i < entries.length; i++) {
    const b = await snap(i),
      pixels = await raw(b);
    let changed = 0;
    for (let k = 0; k < pixels.length; k += 3)
      if (
        Math.abs(pixels[k] - base[k]) +
          Math.abs(pixels[k + 1] - base[k + 1]) +
          Math.abs(pixels[k + 2] - base[k + 2]) >
        45
      )
        changed++;
    if (errors.length) throw Error(errors.join("\n").slice(0, 2400));
    const { uid, shape, element } = profile(entries[i]);
    if (shape === "needle")
      fs.writeFileSync("frames/final/" + i + "-flight.png", await snap(i, 9));
    rows.push({
      i,
      uid,
      shape,
      element,
      changed,
      sha256: createHash("sha256").update(pixels).digest("hex"),
    });
    fs.writeFileSync("frames/final/" + i + ".png", b);
    if (i % 50 === 0) console.log(i, Date.now(), changed);
  }
  fs.writeFileSync("frames/final-report.json", JSON.stringify(rows, null, 2));
  const quiet = rows.filter((r) => r.changed < 10);
  if (quiet.length)
    throw Error("Review low signal " + JSON.stringify(quiet.slice(0, 10)));
  console.log(
    rows.length,
    "rendered, minimum changed pixels",
    Math.min(...rows.map((r) => r.changed)),
  );
} finally {
  await browser.close();
}
