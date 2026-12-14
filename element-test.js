// Isolated shader contact sheet. This checks renderability, not gameplay quality.
import chrome from "@sparticuz/chromium";
import { chromium } from "playwright";
import fs from "node:fs";
import assert from "node:assert/strict";
import entries from "./grimoire.json" with { type: "json" };
import { motifs } from "./arcana.js";
assert.deepEqual(new Set(motifs), new Set(entries.map((e) => e.element)));
const b = await chromium.launch({
  executablePath: await chrome.executablePath(),
  args: [...chrome.args, "--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage(),
    errors = [];
  p.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  p.on("pageerror", (e) => errors.push(e.message));
  const files = new Set([
    "arcana.js",
    ...fs.readdirSync(".").filter(f=>/^polish[0-9]*\.js$/.test(f)),
    "seal-designs.js",
    "bolt-designs.js",
    "node_modules/three/build/three.module.js",
    "node_modules/three/build/three.core.js",
  ]);
  await p.route("**/*", (route) => {
    const path = new URL(route.request().url()).pathname.slice(1);
    if (!path)
      return route.fulfill({
        contentType: "text/html",
        body: '<script type=importmap>{"imports":{"three":"/node_modules/three/build/three.module.js"}}</script>',
      });
    return files.has(path) ? route.fulfill({ path }) : route.abort();
  });
  await p.goto("http://element.test/");
  const png = await p.evaluate(async (all) => {
    const T = await import("three"),
      { magic, motifs } = await import("/arcana.js"),
      m = magic(),
      scene = new T.Scene(),
      r = new T.WebGLRenderer(),
      cam = new T.OrthographicCamera(-4, 4, 3, -3, 0.1, 30);
    cam.position.y = 10;
    cam.rotation.x = -Math.PI / 2;
    r.setSize(960, 720);
    r.setClearColor(0x162434);
    for (let [i, e] of motifs.entries()) {
      let c = all.find((a) => a.element == e).accent;
      for (let area of [true, false]) {
        const o = new T.Mesh(m.plane, m.material(0, c, area, e));
        scene.add(o);
        o.position.set(
          (i % 6) * 1.32 - 3.4,
          0,
          Math.floor(i / 6) * 1.48 - 2.25 + (area ? -0.2 : 0.47),
        );
        o.scale.set(area ? 1 : 0.4, 1, area ? 1 : 1.2);
        if (!area) o.rotation.y = Math.PI / 2;
      }
    }
    m.clock.value = 0.74;
    r.render(scene, cam);
    const gl = r.getContext(),
      buf = new Uint8Array(960 * 720 * 4);
    gl.readPixels(0, 0, 960, 720, gl.RGBA, gl.UNSIGNED_BYTE, buf);
    for (let [i, e] of motifs.entries()) {
      const x = Math.round(120 * ((i % 6) * 1.32 + 0.6)),
        y = Math.round(120 * (5.25 - Math.floor(i / 6) * 1.48));
      for (const [pass, dy, h] of [
        ["field", 24, 59],
        ["bolt", -56, 21],
      ]) {
        let lit = 0;
        for (let j = y + dy - h; j <= y + dy + h; j++)
          for (let k = x - 60; k < x + 60; k++) {
            const idx = (j * 960 + k) * 4;
            if (Math.max(buf[idx], buf[idx + 1], buf[idx + 2]) > 95) lit++;
          }
        if (lit < 35) throw Error(e + " missing " + pass);
      }
    }
    return r.domElement.toDataURL();
  }, entries);
  assert.deepEqual(errors, []);
  fs.writeFileSync(
    "docs/element-studies.png",
    Buffer.from(png.split(",")[1], "base64"),
  );
  console.log("23 fields and 23 bolts rendered in Chromium");
} finally {
  await b.close();
}
