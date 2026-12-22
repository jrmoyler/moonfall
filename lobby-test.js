import { veteran } from "./veteran.js";
import chrome from "@sparticuz/chromium";
import { chromium } from "playwright";
import { host } from "./server.js";
import assert from "node:assert/strict";
import { once } from "node:events";
const { server, rooms, sockets } = host();
server.listen(0, "127.0.0.1");
await once(server, "listening");
const browser = await chromium.launch({
  executablePath: await chrome.executablePath(),
  args: [...chrome.args, "--enable-unsafe-swiftshader"],
});
try {
  const errors = [];
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
  });
  // Both software-rendered clients compile the arena before joining.
  context.setDefaultTimeout(120000);
  await context.addInitScript(veteran);
  async function open(path = "") {
    let p = await context.newPage();
    p.on("pageerror", (e) => {
      errors.push(e.message);
      console.log(e.message);
    });
    await p.goto("http://127.0.0.1:" + server.address().port + path);
    await p.waitForFunction(() => !document.getElementById("start").disabled);
    return p;
  }
  let a = await open();
  await a.screenshot({ path: "/tmp/menu2.jpg" });
  await a.click("#next");
  await a.click("#next");
  await a.click("#options");
  await a.click("#online");
  await a.click("#again");
  await a.waitForFunction(() =>
    document.querySelector("#title").textContent.startsWith("Room "),
  );
  let code = (await a.textContent("#title")).split(" ")[1];
  let b = await open("/?room=" + code);
  if ((await b.textContent("#options")).includes("High"))
    await b.click("#options");
  await b.click("#online");
  assert.equal(await b.inputValue("#joincode"), code);
  await b.click("#again");
  await a.waitForFunction(() =>
    document.getElementById("copy").textContent.startsWith("2 of"),
  );
  await a.click("#again");
  await Promise.all(
    [a, b].map((p) =>
      p.waitForFunction(
        () =>
          document.getElementById("menu").hidden &&
          document.getElementById("overlay").hidden,
      ),
    ),
  );
  const m = rooms.get(code).match;
  assert.equal(m.arena, 2);
  await b.keyboard.press("KeyQ");
  await b.keyboard.down("KeyF");
  for (let k = 0; k < 60 && m.mages[8].type === 0; k++)
    await new Promise((r) => setTimeout(r, 100));
  assert.equal(m.mages[8].type, 1);
  m.mages[8].charge = 100;
  await b.keyboard.press("KeyR");
  for (let k = 0; k < 60 && !m.fields.some((f) => f.owner === 8); k++)
    await new Promise((r) => setTimeout(r, 100));
  assert(m.fields.some((f) => f.owner === 8));
  await b.screenshot({ path: "/tmp/arena2.jpg" });
  for (let x of m.mages)
    if (x.i !== 8) {
      x.guard = 0;
      m.hurt(x, 1000, m.mages[8]);
    }
  await b.waitForFunction(
    () => document.getElementById("title").textContent === "Last Magus",
  );
  await a.waitForFunction(
    () => document.getElementById("title").textContent === "Fallen",
  );
  assert.deepEqual(errors, []);
  console.log(
    "Two browsers joined, switched school, cast Crown and displayed separate results",
  );
} finally {
  await browser.close();
  for (let s of sockets.clients) s.terminate();
  server.close();
}
