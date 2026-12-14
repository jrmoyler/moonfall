import chrome from "@sparticuz/chromium";
import { chromium } from "playwright";
import fs from "node:fs";
const b = await chromium.launch({
  executablePath: await chrome.executablePath(),
  args: [...chrome.args, "--enable-unsafe-swiftshader"],
});
try {
  let p = await b.newPage();
  p.on("pageerror", (e) => console.error(e.message));
  await p.goto("file://" + process.cwd() + "/Moonfall.html");
  await p.waitForFunction(() => !document.getElementById("start").disabled);
  fs.mkdirSync("frames", { recursive: true });
  let log = [];
  for (let i = 0; i < 49; i++) {
    let { png, ...rest } = await p.evaluate((i) => qa.film(i), i);
    fs.writeFileSync(
      "frames/" + i + ".jpg",
      Buffer.from(png.split(",")[1], "base64"),
    );
    log.push(rest);
    if (i % 10 === 0) console.log(i);
  }
  fs.writeFileSync("frames/log.json", JSON.stringify(log));
} finally {
  await b.close();
}
