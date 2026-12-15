import chrome from "@sparticuz/chromium";
import { chromium } from "playwright";
import { build } from "esbuild";
import fs from "node:fs";
import path from "node:path";
import sheets from "./sheets.json" with { type: "json" };
const output = process.argv[2];
if (!output) throw Error("Usage: node frame-audit.js OUTPUT_DIR");
fs.mkdirSync(output, { recursive: true });
const code = (
  await build({
    entryPoints: ["frame-audit-render.js"],
    bundle: true,
    write: false,
    format: "iife",
  })
).outputFiles[0].text;
const browser = await chromium.launch({
  executablePath: await chrome.executablePath(),
  args: [...chrome.args, "--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage(),
    errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await p.addScriptTag({ content: code });
  console.log("Chromium", browser.version());
  const requested = process.argv.slice(3);
  const subjects = requested.length
    ? sheets.filter(({ id }) => requested.includes(id.slice(0, 3)))
    : sheets;
  if (!subjects.length) throw Error("Unknown model group");
  for (const [i, { id }] of subjects.entries()) {
    const data = await p.evaluate((id) => window.capture(id), id);
    if (errors.length) throw Error(errors.join("\n"));
    fs.writeFileSync(
      path.join(output, id + ".png"),
      Buffer.from(data, "base64"),
    );
    if (i % 20 === 0 || i === subjects.length - 1)
      console.log(i + 1, id, Math.round(process.uptime()) + "s");
  }
} finally {
  await browser.close();
}
