import { veteran } from "./veteran.js";
import chrome from "@sparticuz/chromium";
import { chromium } from "playwright";
import fs from "node:fs";
const b = await chromium.launch({
  executablePath: await chrome.executablePath(),
  args: [...chrome.args, "--enable-unsafe-swiftshader"],
});
try {
  let p = await b.newPage();
  await p.addInitScript(veteran);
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
  await p.click("#library");
  if ((await p.locator("#entries option").count()) !== 722)
    throw Error("Missing entries");
  if (
    new Set(await p.locator("#entries option").allTextContents()).size !== 722
  )
    throw Error("Ambiguous inscription");
  await p.selectOption("#bodyRig", "14");
  await p.fill("#query", "Absence Lance");
  await p.click("#equip");
  await p.click("#hunt");
  await p.keyboard.down("KeyF");
  await p.waitForFunction(() => qa.match.me.remaining !== undefined);
  if (!(await p.evaluate(() => qa.match.me.rig === 14)))
    throw Error("Roster selection failed");
  await p.screenshot({ path: "frames/hunt.jpg" });
  if (errors.length) throw Error(errors.join("\n"));
  console.log(
    "Rendered three Wardens and schools, equipped an inscription and fired in Hunt.",
  );
} finally {
  await b.close();
}
