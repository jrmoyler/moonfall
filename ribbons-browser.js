// Isolate raised spell geometry from the rest of the arena to catch invisible
// casts and shader regressions. Pixel hashes only compare within one run.
import assert from "node:assert/strict";
import chrome from "@sparticuz/chromium";
import { build } from "esbuild";
import { chromium } from "playwright";

function sample(T, castRibbons, entries, profile, inscribe, Match, mono) {
  const renderer = new T.WebGLRenderer({
    antialias: true,
    preserveDrawingBuffer: true,
  });
  const width = 180,
    height = 128;
  renderer.setSize(width, height);
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-5, 5, 3.6, -3.6, 0.1, 200);
  camera.position.set(0, 12, 9);
  camera.lookAt(0, 0, 0);
  const update = castRibbons(scene);
  const gl = renderer.getContext(),
    bytes = new Uint8Array(width * height * 4);
  const hashes = new Set();
  const missing = [];
  const still = [];
  // Remove tint, surface shading and background. Check changing geometry
  // rather than counting recolors of a shared silhouette.
  if (mono)
    scene.children[0].material.fragmentShader =
      "varying vec4 enamel; void main(){if(enamel.a<.055)discard;gl_FragColor=vec4(1.);}";
  const pose = () => {
    renderer.render(scene, camera);
    gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, bytes);
    let h = 0;
    for (let i = 0; i < bytes.length; i += 4)
      h = Math.imul(
        h ^ (bytes[i] + 256 * bytes[i + 1] + 65536 * bytes[i + 2]),
        16777619,
      );
    return h;
  };
  for (const entry of entries) {
    const match = new Match(0, () => 0.5);
    Object.assign(match.me, { x: 0, z: 0, rune: profile(entry), remaining: 1 });
    inscribe(match, match.me, 1, 0, 3);
    // Freeze at a consistent phase without introducing collision or AI noise.
    match.time = 0.13;
    for (const e of [...match.fields, ...match.fx]) e.age = 0.13;
    for (const shot of match.shots) {
      shot.x += shot.ax * 2;
      shot.z += shot.az * 2;
    }
    if (!update(match, false, false))
      throw Error("Empty geometry for " + entry.uid);
    const first = pose();
    match.time = 0.27;
    for (const e of [...match.fields, ...match.fx]) e.age = 0.27;
    update(match, false, false);
    const second = pose();
    if (!first || !second) missing.push(entry.uid);
    if (first === second) still.push(entry.uid);
    hashes.add(first + "." + second);
  }
  return { missing, still, count: hashes.size };
}
const js = (
  await build({
    stdin: {
      contents: `
    import * as T from "three";
    import {castRibbons} from "./ribbons.js";
    import entries from "./grimoire.json" with {type:"json"};
    import {profile,inscribe} from "./inscription.js";
    import {Match} from "./sim.js";
    window.sample=(mono)=> (${sample})(T,castRibbons,entries,profile,inscribe,Match,mono);`,
      resolveDir: process.cwd(),
    },
    bundle: true,
    write: false,
  })
).outputFiles[0].text;
const browser = await chromium.launch({
  executablePath: await chrome.executablePath(),
  args: [...chrome.args, "--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.addScriptTag({ content: js });
  for (const mode of [false, true]) {
    const result = await page.evaluate((mono) => window.sample(mono), mode);
    assert.deepEqual(errors, []);
    assert.deepEqual(result, { missing: [], still: [], count: 722 });
  }
  console.log(
    "722 distinct moving inscription silhouettes across 2,888 color and monochrome Chromium captures",
  );
} finally {
  await browser.close();
}
