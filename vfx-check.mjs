import chrome from "@sparticuz/chromium";
import { chromium } from "playwright";
const out = "/tmp/claude-0/s/553687983716/scratchpad/shots/";
const browser = await chromium.launch({
  executablePath: await chrome.executablePath(),
  args: [...chrome.args, "--enable-unsafe-swiftshader"],
});
const steps = JSON.parse(process.argv[2] || "null") || [
  { name: "fire", element: "fire", tint: "#ff7a2a", tier: 5, shape: "nova", clip: "roar" },
  { name: "frost", element: "frost", tint: "#8fe6ff", tier: 4, shape: "nova", clip: "cast_aoe" },
  { name: "void", element: "void", tint: "#9a4dff", tier: 4, shape: "self", clip: "cast_aoe" },
  { name: "nature", element: "nature", tint: "#7dff6a", tier: 3, shape: "summon", clip: "cast_aoe" },
  { name: "storm", element: "storm", tint: "#9fb6ff", tier: 5, shape: "lance", clip: "cast_projectile" },
  { name: "earth", element: "earth", tint: "#d79a52", tier: 4, shape: "nova", clip: "cast_aoe" },
  { name: "holy", element: "holy", tint: "#ffe27a", tier: 3, shape: "stance", clip: "roar" },
  { name: "tech", element: "tech", tint: "#3dffc8", tier: 3, shape: "fan", clip: "cast_projectile" },
  { name: "wind", element: "wind", tint: "#bfffe9", tier: 2, shape: "ring", clip: "cast_aoe" },
  { name: "rain", element: "water", tint: "#4fb8ff", tier: 3, shape: "rain", clip: "cast_aoe", at: 0.5 },
  { name: "cosmic-t1", element: "cosmic", tint: "#c0a0ff", tier: 1, shape: "lance", clip: "cast_projectile" },
];
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await page.addInitScript(() => {
    localStorage.setItem("moonfall.profile", JSON.stringify({ v: 1, tutorial: true, xp: 9000, stars: {}, best: {}, wins: 0, played: 0, cleared: [] }));
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto("file://" + process.cwd() + "/Moonfall.html");
  await page.waitForFunction(() => !document.getElementById("start").disabled, null, { timeout: 120000 });
  await page.evaluate(() => qa.start());
  await page.waitForTimeout(1500);
  if (process.env.NOHUD) await page.addStyleTag({ content: "#hud{visibility:hidden}" });
  for (const st of steps) {
    const t0 = await page.evaluate(() => qa.match.time);
    await page.waitForFunction((t0) => qa.match.time > t0 + 2.2, t0, { timeout: 240000 });
    await page.evaluate((st) => {
      const M = qa.match, me = M.me;
      M.shots.length = 0;
      for (const m of M.mages) if (m !== me) m.absent = true;
      me.hp = me.maxHp || 999;
      const t = M.time;
      M.fx = M.fx.filter((f) => f.kind !== "cast"); M.fx.push({ kind: "cast", x: me.x, z: me.z, element: st.element, tint: st.tint, engraving: st.engraving || 0, shape: st.shape, tier: st.tier, type: 0, size: 1.5, age: 0, life: 0.9, owner: me.i });
      if (st.tier >= 4) M.fx.push({ kind: "shake", amount: 0.3, age: 0, life: 0.35, x: me.x, z: me.z, type: 0, size: 0 });
      me.casting = { id: st.name, shape: st.shape, clip: st.clip, tint: st.tint, element: st.element, tier: st.tier, until: t + 0.9 };
      if (st.shape === "summon") { me.echo = { x: me.x + 2.5, z: me.z - 1, until: t + 2 }; M.echo = me.echo; }
      for (let k = 0; k < 5; k++) {
        const a = -0.5 + k * 0.25;
        M.shots.push({ id: 9000 + k, x: me.x + 3 * Math.sin(a), z: me.z - 3 * Math.cos(a), ax: Math.sin(a), az: -Math.cos(a), type: 0, owner: me, left: 14, damage: 1, speed: 20, element: st.element, tint: st.tint, engraving: 0 });
      }
      if (st.shape === "rain") M.fields.push({ x: me.x + 3, z: me.z - 2, type: 0, radius: 2.5, age: 0, left: 3, pulse: 0, owner: me.i, element: st.element, tint: st.tint, engraving: 0, shape: "rain" });
    }, st);
    await page.waitForFunction((at) => { const e = qa.match.fx.find((f) => f.kind === "cast"); return !e || e.age >= at; }, st.at || 0.28, { timeout: 240000, polling: 16 });
    await page.screenshot({ path: out + "vfx-" + st.name + ".jpg", quality: 85, timeout: 240000 });
  }
  console.log("errors:", JSON.stringify(errors.slice(0, 10)));
} finally {
  await browser.close();
}
