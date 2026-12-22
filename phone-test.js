// Exercise the real canvas HUD, touch controls and bundled typefaces without
// waiting for a WebGL match to randomly produce a particular set of events.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { build } from "esbuild";
import chrome from "@sparticuz/chromium";
import { chromium } from "playwright";

const bundle = await build({
  stdin: {
    contents: `import {paint} from "./hud.js";
      import {hit,layout} from "./hud-layout.js";
      import {settings} from "./settings.js";
      import {Hunt} from "./hunt.js";
      import {createTutorial} from "./tutorial.js";
      import {Match} from "./sim.js";
      Object.assign(window,{paint,hit,layout,settings,Hunt,createTutorial,Match});`,
    resolveDir: process.cwd(),
  },
  bundle: true,
  write: false,
  define: { __TEST__: "true" },
});
let html = readFileSync("template.html", "utf8");
for (const prefix of ["cinzel", "space", "jet"]) {
  const font = readdirSync("assets").find((f) => f.startsWith(prefix) && f.endsWith(".woff2"));
  html = html.replace(
    prefix + "Font",
    "data:font/woff2;base64," + readFileSync("assets/" + font).toString("base64"),
  );
}
const browser = await chromium.launch({
  executablePath: await chrome.executablePath(),
  args: [...chrome.args, "--disable-gpu"],
});
try {
  const page = await browser.newPage({ hasTouch: true, isMobile: true, reducedMotion: "reduce" });
  await page.setContent(html);
  await page.addScriptTag({ content: bundle.outputFiles[0].text });
  await page.evaluate(async () => {
    await Promise.all(["C", "S", "J"].map((font) => document.fonts.load("16px " + font)));
    document.querySelector("#touch").hidden = false;
    document.querySelector("#menu").hidden = true;
    hudTrace.trace.on = true;
  });
  for (const [width, height] of [
    [320, 568],
    [360, 740],
    [393, 852],
    [430, 932],
    [568, 320],
    [667, 375],
    [844, 390],
    [932, 430],
  ]) {
    await page.setViewportSize({ width, height });
    await page.waitForFunction(
      (width) => innerWidth === width && getComputedStyle(document.querySelector("#touch")).fontSize === "16px",
      width,
    );
    for (const scale of [0.85, 1.25]) {
      const errors = await page.evaluate((scale) => {
        const errors = [];
        settings.hudScale = scale;
        const canvas = document.querySelector("#hud");
        canvas.width = innerWidth * 2;
        canvas.height = innerHeight * 2;
        const hunt = new Hunt(0, 0, () => 0.2);
        hunt.gifts.push(hunt.choices[0], hunt.choices[1]);
        let seed = 17;
        const M = hunt.enter(() => (seed = (seed * 16807) % 2147483647) / 2147483647, { omen: "gale" });
        M.time = 10;
        M.event("Hunt 3/3 · Eclipse Regent");
        M.radius = 5;
        Object.assign(M.me, { ward: 40, kills: 10, charge: 100 });
        M.feed = Array.from({ length: 5 }, (_, i) => ({ t: 9, killer: i + 1, victim: i + 8, streak: 3 }));
        const coach = document.querySelector("#coach");
        for (const mode of ["hunt", "banner", "training", "outro"]) {
          coach.hidden = mode !== "training";
          const match = mode === "training" ? createTutorial(Match).match : M;
          if (!coach.hidden) {
            const steps = match.coach.steps;
            const longest = steps.map((s) => s.text("touch")).sort((a, b) => b.length - a.length)[0];
            document.querySelector("#coachStep").textContent = "Training · Step 10 / 10";
            document.querySelector("#coachTitle").textContent = "Switch school";
            document.querySelector("#coachText").textContent = longest;
          }
          const frame = mode === "banner" ? { banner: { title: M.omen.name, sub: M.omen.text, age: 1 } } : {};
          if (mode === "outro")
            Object.assign(frame, { outro: 1, win: true, title: "Trial Passed", sub: "The moon answers", phase: 1 });
          const L = layout(canvas.width, canvas.height, false, match);
          paint(
            canvas.getContext("2d"),
            match,
            (x, y, z) => [x * 100 + canvas.width / 2, (z - 24) * 100 + canvas.height / 2 - y * 4],
            false,
            null,
            frame,
          );
          for (const t of hudTrace.trace.text) if (t.size * L.S < 15.99) errors.push(mode + " small " + t.s);
          if (mode !== "outro" && !hudTrace.trace.text.some((t) => t.s === String(match.me.hp)))
            errors.push(mode + " missing vitality");
          if (mode === "hunt" && !hudTrace.trace.text.some((t) => /^(Eclipse )?Regent$/.test(t.s)))
            errors.push("missing Warden name");
          if (mode === "hunt" && !hudTrace.trace.text.some((t) => t.s === "Hunt 3/3 · Eclipse Regent"))
            errors.push("missing round notice");
          const controls = [...L.dom];
          if (controls.length !== 11) errors.push("missing controls");
          for (const r of controls) {
            if (Math.min(r.w, r.h) * L.S < 43.99) errors.push("small target " + r.id);
          }
          if (L.coach) controls.push(L.coach);
          const plates = [...hudTrace.solid, ...controls];
          for (const [i, a] of plates.entries()) {
            const id = a.id || a.name;
            if (a.id && id !== "stick" && parseFloat(getComputedStyle(document.getElementById(id)).fontSize) < 16)
              errors.push("small " + id);
            if (a.x < -0.1 || a.x + a.w > L.w + 0.1 || a.y < -0.1 || a.y + a.h > L.h + 0.1)
              errors.push(mode + " outside " + id);
            for (const b of plates.slice(i + 1))
              if (hit(a, b, -0.2)) errors.push(mode + " " + id + " overlaps " + (b.name || b.id));
          }
          const labels = hudTrace.trace.text.filter((t) => t.on === "plate" || t.group === "banner");
          for (const [i, t] of labels.entries()) {
            if (t.x < 0 || t.x + t.w > L.w) errors.push(mode + " clipped " + t.s);
            for (const b of labels.slice(i + 1))
              if (hit(t, b, -0.4)) errors.push(mode + " " + t.s + " overlaps " + b.s);
            for (const b of controls) if (hit(t, b)) errors.push(mode + " " + t.s + " overlaps " + b.id);
          }
        }
        return [...new Set(errors)];
      }, scale);
      assert.deepEqual(errors, [], width + "×" + height + " at " + scale + " HUD scale: " + errors.join(", "));
    }
  }
  console.log(
    "Phone HUD at 16 CSS px or larger: Hunt, omen, training and outro passed across 8 viewports × 2 scales",
  );
} finally {
  await browser.close();
}
