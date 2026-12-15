// Build the Ability Matrix spell layer into ./matrix (served next to index.html).
//
// The layer is the Matrix's own sandbox, unchanged, with matrix-embed/ on top
// (see matrix-embed/moonfall-embed.js). Point MATRIX at a checkout of
// https://github.com/jrmoyler/Ability-Matrix with `npm ci` run in
// packs/sandbox; by default the script looks beside this repository.
//
//   MATRIX=../Ability-Matrix node matrix-build.mjs
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const here = path.dirname(new URL(import.meta.url).pathname);
const matrix = path.resolve(
  process.env.MATRIX ||
    [
      "../Ability-Matrix",
      "../ability-matrix",
      "../jrmoyler/ability-matrix",
    ]
      .map((p) => path.join(here, p))
      .find((p) => fs.existsSync(path.join(p, "packs/sandbox/src/main.js"))) ||
    "",
);
const sandbox = path.join(matrix, "packs/sandbox");
if (!fs.existsSync(path.join(sandbox, "src/main.js")))
  throw Error("Set MATRIX to an Ability-Matrix checkout");
if (!fs.existsSync(path.join(sandbox, "node_modules/vite")))
  throw Error("Run npm ci in " + sandbox);

const out = path.resolve(here, process.env.MATRIX_OUT ?? "matrix");
const entry = path.join(sandbox, "moonfall-embed.html");
const module = path.join(sandbox, "src/moonfall-embed.js");
fs.copyFileSync(path.join(here, "matrix-embed/embed.html"), entry);
fs.copyFileSync(path.join(here, "matrix-embed/moonfall-embed.js"), module);
const { build } = await import(
  pathToFileURL(path.join(sandbox, "node_modules/vite/dist/node/index.js")).href
);
try {
  await build({
    root: sandbox,
    configFile: path.join(sandbox, "vite.config.js"),
    logLevel: "warn",
    build: {
      outDir: out,
      emptyOutDir: true,
      sourcemap: false,
      rollupOptions: { input: entry },
    },
  });
} finally {
  fs.rmSync(entry, { force: true });
  fs.rmSync(module, { force: true });
}
// Not index.html: with cleanUrls, Vercel redirects /matrix/index.html to
// /matrix, where the page's relative ./assets/ paths would miss the folder.
fs.renameSync(path.join(out, "moonfall-embed.html"), path.join(out, "layer.html"));
const commit = (() => {
  try {
    const head = fs.readFileSync(path.join(matrix, ".git/HEAD"), "utf8").trim();
    return head.startsWith("ref:")
      ? fs.readFileSync(path.join(matrix, ".git", head.slice(5)), "utf8").trim()
      : head;
  } catch {
    return "unknown";
  }
})();
fs.writeFileSync(
  path.join(out, "SOURCE.txt"),
  `Built from https://github.com/jrmoyler/Ability-Matrix ${commit}\nby matrix-build.mjs with matrix-embed/.\n`,
);
let bytes = 0;
const walk = (d) =>
  fs.readdirSync(d, { withFileTypes: true }).forEach((e) =>
    e.isDirectory() ? walk(path.join(d, e.name)) : (bytes += fs.statSync(path.join(d, e.name)).size),
  );
walk(out);
console.log(`Ability Matrix layer: ${(bytes / 1e6).toFixed(1)} MB in matrix/ (${commit.slice(0, 7)})`);
