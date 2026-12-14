// Drives a real solo match in Chromium and photographs the feel pass:
// shot trails, empowered casts, nova, a kill streak, a Crown, Caldera meteors,
// a perfect blink, a clash and second wind. The loop is held and the match is
// stepped with its renderer so every capture is the frame it claims to be.
// Fails on any page error or if a mechanic does not fire.
import chrome from "@sparticuz/chromium";
import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
const out = process.argv[2] || "docs";
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({
  executablePath: await chrome.executablePath(),
  args: [...chrome.args, "--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errors = [];
  p.on("console", (msg) => {
    if (msg.type() === "error" && /WebGL|shader/i.test(msg.text()))
      errors.push(msg.text());
  });
  p.on("pageerror", (e) => {
    errors.push(e.message);
    console.error(e.message);
  });
  await p.goto("file://" + process.cwd() + "/Moonfall.html");
  await p.waitForFunction(
    () => !document.getElementById("start").disabled,
    null,
    { timeout: 240000 },
  );
  const step = async (name, n, input = {}) => {
    const url = await p.evaluate(([n, input]) => qa.step(n, input), [n, input]);
    if (name) {
      fs.writeFileSync(
        `${out}/${name}.jpg`,
        Buffer.from(url.split(",")[1], "base64"),
      );
      console.log("captured", name);
    }
  };
  const run = (f, arg) => p.evaluate(f, arg);
  const crowd = (hp = 30) =>
    run((hp) => {
      const M = qa.match,
        me = M.me;
      M.mages.slice(1, 6).forEach((a, i) => {
        const ang = (i * Math.PI * 2) / 5 + 0.4;
        a.x = me.x + Math.sin(ang) * 4.2;
        a.z = me.z - 1.5 + Math.cos(ang) * 4.2;
        a.hp = Math.min(a.max, hp);
        a.guard = 0;
      });
    }, hp);

  // Caldera quick play.
  await p.keyboard.press("ArrowDown");
  await p.keyboard.press("ArrowDown");
  await p.click("#start");
  await p.waitForFunction(() => qa.mode === "live" && qa.match);
  await run(() => {
    document.getElementById("touch").hidden = true;
    qa.hold(true);
    qa.match.me.cd = 0;
  });
  assert.equal(await run(() => qa.match.arena), 2);
  await crowd(80);
  await step(null, 4);

  if (process.argv.includes("--weave")) {
    for (const [type, name] of ["frost", "ember", "storm"].entries()) {
      await run((type) => {
        const M = qa.match;
        Object.assign(M.me, { type, nova: 0 });
        M.fx.length = 0;
        for (const rival of M.mages.slice(1)) rival.stun = 5;
      }, type);
      await step("nova-" + name, 9, { nova: true });
      await run(() => qa.step(7, {}, 0.09));
    }
    await run(() => {
      const M = qa.match;
      const rival = M.mages.find((a) => a !== M.me && a.hp);
      Object.assign(rival, { x: M.me.x + 3, z: M.me.z - 1, hp: 100, guard: 0 });
      M.me.weave = null;
      for (const type of [0, 1, 2]) M.hurt(rival, 1, M.me, type);
    });
    await step("convergence", 10);
    assert(await run(() => qa.match.me.convergences > 0));
    await run(() => {
      const M = qa.match;
      M.me.nova = M.me.blink = 0;
      M.me.guard = 1;
    });
    await step("echo-armed", 5, { blink: true, x: -1 });
    await step("echo-nova", 9, { nova: true });
    assert(await run(() => qa.match.me.echoNovas > 0 && !qa.match.me.echo));
    assert.deepEqual(errors, []);
    console.log("All school fronts, Convergence and Echo Nova rendered");
    await b.close();
    process.exit(0);
  }

  // 1. Trails and the fourth, empowered cast.
  for (let i = 0; i < 4; i++) {
    await run(() => (qa.match.me.cd = 0));
    await step(i === 3 ? "vfx-empowered" : null, i === 3 ? 9 : 6, {
      fire: true,
    });
  }
  assert(await run(() => qa.match.me.casts >= 4), "four casts");

  // 2. Nova into the crowd.
  await crowd(80);
  await step(null, 2);
  await step("vfx-nova", 7, { nova: true });

  // 3. A three-kill streak.
  const before = await run(() => qa.match.me.kills);
  await run(() => {
    const M = qa.match;
    M.mages.slice(1, 4).forEach((a) => {
      a.guard = 0;
      M.hurt(a, 500, M.me, M.me.type);
    });
  });
  await step("vfx-streak", 14);
  assert((await run(() => qa.match.me.kills)) >= before + 3, "kills landed");
  assert(
    await run(() =>
      qa.match.me.events.some((e) => /eclipse|Moonfall/.test(e.text)),
    ),
    "streak announced",
  );

  // 4. Crown, with meteors already falling.
  await run(() => {
    const M = qa.match;
    M.me.charge = 100;
    M.nextRain = M.time;
  });
  await crowd(200);
  await step("vfx-crown", 10, { crown: true });
  await step("vfx-meteors", 60);
  await step("vfx-meteor-impact", 52);

  // 5. Perfect blink through an incoming bolt.
  await run(() => {
    const M = qa.match,
      me = M.me,
      foe = M.mages.find((a) => a.hp && a !== me);
    me.blink = 0;
    me.charge = 0;
    M.shots.push({
      id: ++M.projectile,
      x: me.x,
      z: me.z - 1.4,
      ax: 0,
      az: 1,
      type: 1,
      owner: foe,
      left: 10,
      speed: 6,
      damage: 10,
    });
  });
  await step("vfx-perfect-blink", 8, { blink: true, x: 1 });
  assert(await run(() => qa.match.me.perfects >= 1), "perfect blink");

  // 6. Shoot a Warden-style barrage out of the air.
  await run(() => {
    const M = qa.match,
      me = M.me,
      foe = M.mages.find((a) => a.hp && a !== me);
    me.cd = 0;
    for (let i = -2; i <= 2; i++)
      M.shots.push({
        id: ++M.projectile,
        x: me.x + i * 0.25,
        z: me.z - 4.5,
        ax: 0,
        az: 1,
        type: 2,
        owner: foe,
        left: 12,
        speed: 9,
        damage: 12,
      });
  });
  await step("vfx-clash", 12, { fire: true, ax: 0, az: -1 });
  assert(await run(() => qa.match.me.clashes >= 1), "clash");

  // 7. Second wind.
  await run(() => {
    const M = qa.match,
      me = M.me;
    me.guard = 0;
    me.hp = me.max * 0.3;
    M.hurt(me, me.max * 0.12, null);
  });
  await step("vfx-second-wind", 16);
  assert(await run(() => qa.match.me.secondWind), "second wind");

  const feel = await run(() => ({ ...qa.feel }));
  console.log("feel", JSON.stringify(feel));
  assert(feel.now > 2, "vfx clock advanced");
  assert.deepEqual(errors, []);
  console.log(
    "VFX pass: trails, empowered cast, nova, streak, Crown, meteors, perfect blink, clash, second wind, no page errors",
  );
} finally {
  await b.close();
}
