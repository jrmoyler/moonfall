// A heavy cast can make the browser take a WebGL context away and give it back.
// Neither the arena nor the spell layer over it may stay black afterwards.
import { veteran } from "./veteran.js";
import { host } from "./server.js";
import chrome from "@sparticuz/chromium";
import { chromium } from "playwright";
import assert from "node:assert/strict";
const { server, sockets } = host();
await new Promise((done) => server.listen(0, done));
const url = "http://localhost:" + server.address().port;
const browser = await chromium.launch({
  executablePath: await chrome.executablePath(),
  // Two pages draw at once, so not the single process that chrome.args asks for.
  args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
});
async function arena() {
  const page = await browser.newPage({ viewport: { width: 640, height: 360 } });
  await page.addInitScript(veteran);
  await page.goto(url + "/?matrix=0");
  await page.waitForFunction(() => !document.getElementById("start").disabled, null, { timeout: 90000 });
  await page.click("#skirmish");
  await page.waitForTimeout(1500);
  // Mean brightness of the arena canvas, read right after a frame is drawn.
  const light = () =>
    page.evaluate(
      () =>
        new Promise((done) =>
          requestAnimationFrame(() => {
            const c = document.createElement("canvas");
            c.width = 64;
            c.height = 36;
            const x = c.getContext("2d");
            x.drawImage(document.getElementById("world"), 0, 0, 64, 36);
            const d = x.getImageData(0, 0, 64, 36).data;
            let sum = 0;
            for (let i = 0; i < d.length; i += 4) sum += d[i] + d[i + 1] + d[i + 2];
            done(sum / (64 * 36 * 3));
          }),
        ),
    );
  const before = await light();
  await page.evaluate(() => {
    window.lose = document.getElementById("world").getContext("webgl2").getExtension("WEBGL_lose_context");
    lose.loseContext();
  });
  await page.waitForSelector("#overlay:not([hidden])"); // a solo fight waits
  await page.evaluate(() => lose.restoreContext());
  await page.waitForTimeout(500);
  await page.click("#again");
  await page.waitForTimeout(1500);
  const after = await light();
  if (process.env.SHOT) await page.screenshot({ path: process.env.SHOT });
  assert(before > 15, "arena was not drawn: " + before);
  assert(after > before * 0.7, "arena stayed dark: " + before + " then " + after);
  return [before, after];
}
async function layer() {
  const page = await browser.newPage({ viewport: { width: 256, height: 144 } });
  await page.goto(url + "/matrix/layer.html");
  await page.waitForFunction(() => window.moonfall?.ready, null, { timeout: 90000 });
  const alpha = await page.evaluate(async () => {
    app.stop();
    // Only the empty frame matters here. Drawing the bodies as well would spend
    // most of a minute compiling shaders in software.
    app.camera.layers.disableAll();
    app.post._renderDepth = app.contactShadows.render = () => {};
    const gl = app.renderer.gl.getContext();
    const read = () => {
      app.frame();
      const p = new Uint8Array(4);
      gl.readPixels(9, 9, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, p);
      return p[3];
    };
    const before = read();
    gl.getExtension("WEBGL_lose_context").loseContext();
    await new Promise((r) => setTimeout(r, 200));
    const lost = moonfall.lost;
    while (app.renderer.contextLost) await new Promise((r) => setTimeout(r, 100));
    return { before, lost, after: read() };
  });
  assert.deepEqual(alpha, { before: 0, lost: true, after: 0 });
}
try {
  const [[before, after]] = await Promise.all([arena(), layer()]);
  console.log("Arena light " + before.toFixed(1) + " → " + after.toFixed(1) + " and a clear spell layer after lost WebGL contexts passed");
} finally {
  await browser.close();
  sockets.close();
  server.close();
  server.closeAllConnections();
}
