// Vercel build: the game is prebuilt and committed (index.html + models-*.js).
// This copies only what the browser needs into dist/, so Vercel needs no npm install.
// Run `npm run build` locally after changing source, then commit the output.
import fs from "node:fs";
const files = ["index.html", ...fs.readdirSync(".").filter((f) => /^models-\d+\.js$/.test(f))];
fs.rmSync("dist", { recursive: true, force: true });
fs.mkdirSync("dist");
for (const f of files) {
  if (!fs.existsSync(f)) throw Error("Missing build output " + f + " — run npm run build and commit it");
  fs.copyFileSync(f, "dist/" + f);
}
fs.writeFileSync("dist/health", JSON.stringify({ moonfall: 0, static: true }));
console.log("Copied " + files.length + " files to dist/");
