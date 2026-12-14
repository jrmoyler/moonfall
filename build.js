import fs from "node:fs";
import { build } from "esbuild";
const read = (x) => fs.readFileSync(x, "utf8"),
  base = (x) => fs.readFileSync("assets/" + x).toString("base64");
const files = Object.fromEntries(
  fs
    .readdirSync("assets")
    .filter((s) => /glb|wav|jpg/.test(s))
    .map((s) => [s.split(".")[0], base(s)]),
);
const noise = Array.from(
    new Float32Array(fs.readFileSync("noise.bin").buffer),
    (x) => +x.toFixed(3),
  ),
  lut = read("teal-orange.cube")
    .trim()
    .split("\n")
    .slice(3)
    .map((l) => l.split(/\s+/).map(Number));
fs.writeFileSync(
  "resources.js",
  "export const files=" +
    JSON.stringify(files) +
    ",noise=" +
    JSON.stringify(noise) +
    ",lut=" +
    JSON.stringify(lut),
);
let html = read("template.html");
for (let [key, prefix] of Object.entries({
  cinzelFont: "cinzel",
  spaceFont: "space",
  jetFont: "jet",
  coverImage: "moon",
}))
  html = html.replace(
    key,
    "data:" +
      (prefix === "moon" ? "image/webp" : "font/woff2") +
      ";base64," +
      base(fs.readdirSync("assets").find((s) => s.startsWith(prefix))),
  );
let js = (
  await build({
    entryPoints: ["main.js"],
    bundle: true,
    minify: true,
    write: false,
    format: "iife",
    define: { __TEST__: process.argv.includes("test") ? "true" : "false" },
  })
).outputFiles[0].text;
fs.writeFileSync(
  "Moonfall.html",
  html.replace("/*CODE*/", () => js.replace(/<\/script/gi, "<\\/script")) +
    "\n<!-- " +
    read("NOTICE").replaceAll("--", "—") +
    " -->",
);
if (!process.argv.includes("test"))
  fs.copyFileSync("Moonfall.html", "index.html");
