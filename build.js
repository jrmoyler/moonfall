import fs from "node:fs";
import { createHash } from "node:crypto";
import { build } from "esbuild";
const read = (x) => fs.readFileSync(x, "utf8"),
  base = (x) => fs.readFileSync("assets/" + x).toString("base64");
const files = Object.fromEntries(
  fs
    .readdirSync("assets")
    .filter((s) => /glb|wav|jpg/.test(s) && !/^(staff|seal|tree|moss)\.glb$/.test(s)) // no longer drawn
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
const page = (code) =>
  html.replace("/*CODE*/", () => code.replace(/<\/script/gi, "<\\/script")) +
  "\n<!-- " +
  read("NOTICE").replaceAll("--", "—") +
  " -->";
if (process.argv.includes("test")) {
  fs.writeFileSync("Moonfall.html", page(js));
} else {
  fs.writeFileSync("Moonfall-Eclipse.html", page(js));
  // Classic scripts work from file:// and from static hosts without fetch or CORS.
  let tags = "",
    pack = {},
    bytes = 0,
    number = 0;
  function flush() {
    const path = "models-" + ++number + ".js";
    const source = "Object.assign(globalThis.moonModels??={}, " + JSON.stringify(pack) + ");\n";
    fs.writeFileSync(path, source);
    // Vercel caches each pack. Do not mix old models with a new pack layout.
    const version = createHash("sha256").update(source).digest("hex").slice(0, 16);
    tags += '<script src="' + path + '?v=' + version + '"></script>';
    pack = {};
    bytes = 0;
  }
  for (const [name, data] of Object.entries(files)) {
    if (data.length < 90000) continue;
    if (bytes + data.length > 8500000) flush();
    const literal = JSON.stringify(data);
    if (!js.includes(literal)) throw Error("Missing bundled asset " + name);
    js = js.replace(
      literal,
      () => "globalThis.moonModels[" + JSON.stringify(name) + "]",
    );
    pack[name] = data;
    bytes += data.length;
  }
  if (bytes) flush();
  const release = page(js).replace("<script>", tags + "<script>");
  for (const file of ["index.html", "Moonfall.html"])
    fs.writeFileSync(file, release);
}
