// Artwork, checked without a browser: a recording canvas stands in for the real one.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";

assert.equal(typeof document, "undefined");
const art = await import("./art.js");
const { emblems, emblem, emblemSprite, medallion, vista, omenPlate, frame, divider, crest, faviconHref } = art;

// Every call and property write goes into a hash; bad numbers and stray restores throw.
const colour = /^(#[0-9a-f]{3,8}|rgba?\([\d., /%e-]+\))$/i;
const fresh = {
  globalAlpha: 1, globalCompositeOperation: "source-over", fillStyle: "#000", strokeStyle: "#000",
  lineWidth: 1, lineCap: "butt", lineJoin: "miter", shadowBlur: 0, shadowColor: "#0000", imageSmoothingQuality: "low",
};
function mock(w = 0, h = 0) {
  const hash = createHash("sha1"),
    stack = [],
    say = (name, args) => {
      for (const a of args) {
        if (typeof a === "number") assert.ok(Number.isFinite(a), name + " got " + args);
        assert.notEqual(a, undefined, name + " got undefined");
        if (typeof a === "string") assert.doesNotMatch(a, /NaN|undefined/, name);
      }
      log.calls++;
      if (/^(fill|stroke|fillRect|drawImage|putImageData)$/.test(name)) log.paint++;
      hash.update(name + args.map((a) => (typeof a === "number" ? a.toFixed(4) : typeof a === "string" ? a : a?.ink?.() ?? "")).join());
    },
    log = { calls: 0, paint: 0, depth: () => stack.length, ink: () => hash.copy().digest("hex"), state: { ...fresh } };
  const gradient = (...args) => {
    say("gradient", args);
    return { addColorStop: (t, col) => (assert.ok(t >= 0 && t <= 1, "stop " + t), assert.match(String(col), colour), say("stop", [t, col])) };
  };
  const own = {
    save: () => stack.push({ ...log.state }),
    restore: () => (assert.ok(stack.length, "restore without save"), (log.state = stack.pop())),
    createLinearGradient: gradient,
    createRadialGradient: (...a) => (assert.ok(a[2] >= 0 && a[5] >= 0, "negative radius"), gradient(...a)),
    createImageData: (a, b) => ({ width: a, height: b, data: new Uint8ClampedArray(a * b * 4) }),
    putImageData: (img, x, y) => (say("putImageData", [x, y]), hash.update(img.data)),
    getImageData: () => assert.fail("reading pixels back stalls the GPU"),
    setLineDash: () => {},
    arc: (...a) => (assert.ok(a[2] >= 0, "negative arc"), say("arc", a)),
    ellipse: (...a) => (assert.ok(a[2] >= 0 && a[3] >= 0, "negative ellipse"), say("ellipse", a)),
    canvas: { width: w, height: h },
  };
  const known = "beginPath closePath moveTo lineTo quadraticCurveTo bezierCurveTo rect fill stroke clip fillRect clearRect drawImage translate scale rotate transform".split(" ");
  for (const k of known) own[k] = (...a) => say(k, a);
  return new Proxy(log, {
    get: (_, k) => (k in own ? own[k] : k in log.state ? log.state[k] : k in log ? log[k] : assert.fail("unknown canvas member " + String(k))),
    set: (_, k, v) => {
      assert.ok(k in log.state, "unknown canvas property " + String(k));
      if (/Style|Color/.test(k) && !v?.addColorStop) assert.match(String(v), colour, k);
      say(k, [typeof v === "object" ? "gradient" : v]);
      log.state[k] = v;
      return true;
    },
  });
}
// Draws twice: same marks both times, balanced, and the caller's state untouched.
function check(name, draw, least = 3) {
  const runs = [0, 1].map(() => {
    const c = mock();
    Object.assign(c, { globalAlpha: 1, lineWidth: 3, fillStyle: "#123456", lineJoin: "bevel" });
    const before = { ...c.state };
    draw(c);
    assert.equal(c.depth(), 0, name + " leaves a save open");
    assert.deepEqual(c.state, before, name + " leaks state");
    assert.ok(c.paint >= least, name + " paints " + c.paint);
    return c.ink();
  });
  assert.equal(runs[0], runs[1], name + " is not deterministic");
  return runs[0];
}

for (const id of ["split", "siphon", "haste", "star", "aegis", "stride", "toll"]) assert.ok(emblems.includes(id), "relic " + id + " has no emblem");

function everything() {
  const marks = new Set();
  for (const id of emblems) {
    marks.add(check(id, (c) => emblem(c, id, 128, "#65eaff")));
    for (const size of [1, 12, 18, 32, 64, 256]) check(id + size, (c) => emblem(c, id, size, "#ff923e"));
    assert.notEqual(check(id, (c) => emblem(c, id, 64, "#ff0000")), check(id, (c) => emblem(c, id, 64, "#00ff00")), id + " ignores its tint");
    for (const o of [undefined, { ready: false }, { frame: "silver" }]) check("medallion " + id, (c) => medallion(c, id, 44, "#be97ff", o));
  }
  assert.equal(marks.size, emblems.length, "two emblems share a drawing");
  for (const id of ["nope", "", undefined, "constructor", "__proto__"]) check("unknown", (c) => emblem(c, id, 40));
  emblem(mock(), "frost", 0);

  // No shadow blur on small drawings, where it costs most.
  for (const id of emblems) {
    const c = mock();
    emblem(new Proxy(c, { get: (t, k) => t[k], set: (t, k, v) => (assert.ok(k !== "shadowBlur" || !v, id + " blurs at 40px"), (t[k] = v), true) }), id, 40, "#65eaff");
  }
  for (const [w, h] of [[380, 220], [90, 60], [20, 400], [8, 8]])
    for (const metal of ["brass", "silver", "bronze", "steel"]) check("frame", (c) => frame(c, w, h, { metal }));
  for (const w of [8, 160, 900]) check("divider", (c) => divider(c, w, "#65eaff"));
  const ranks = [1, 2, 3, 6, 30].map((n) => check("crest " + n, (c) => crest(c, n, 200)));
  assert.equal(new Set(ranks).size, 5, "every placing has its own crest");
  assert.equal(check("8th", (c) => crest(c, 8, 60)), check("4th", (c) => crest(c, 4, 60)));
}

art.warm();
// With no canvas to paint on, everything still draws or falls back.
everything();
assert.equal(emblemSprite("frost", 36, "#65eaff"), null);
for (const a of [0, 1, 2, 9]) check("plain vista", (c) => vista(c, a, 320, 180), 1);
check("plain omen", (c) => omenPlate(c, "comet", 320, 120), 1);

// With one, the painted scenes run in full.
globalThis.OffscreenCanvas = class {
  constructor(w, h) {
    assert.ok(w > 0 && h > 0 && w * h < 4e6, "canvas " + w + "x" + h);
    Object.assign(this, { width: w, height: h, c: mock(w, h) });
  }
  getContext() {
    return this.c;
  }
  ink() {
    return this.c.ink();
  }
};
everything();
assert.equal(emblemSprite("frost", 36, "#65eaff"), emblemSprite("frost", 36, "#65eaff"));
assert.equal(emblemSprite("frost", 36, "#65eaff").width, 36);
art.warm();
const scenes = new Set();
for (const arena of [0, 1, 2]) {
  for (const [w, h] of [[160, 90], [640, 360], [300, 640], [1200, 400], [240, 240], [2560, 1440]]) scenes.add(check("vista " + arena + " " + w + "x" + h, (c) => vista(c, arena, w, h)));
  assert.notEqual(check("still", (c) => vista(c, arena, 320, 180, 0)), check("drift", (c) => vista(c, arena, 320, 180, 9)), "time moves the mist");
}
assert.equal(scenes.size, 18);
// Evict the scene cache, then repaint: the brushwork comes from fixed seeds.
const first = check("fresh", (c) => vista(c, 0, 200, 112));
for (let i = 0; i < 8; i++) vista(mock(), 1, 64 + i, 64);
assert.equal(check("again", (c) => vista(c, 0, 200, 112)), first, "a repainted vista matches");
const plates = ["bloodmoon", "silence", "comet", "mirror", "gale", "abundance"].map((id) => check("omen " + id, (c) => omenPlate(c, id, 480, 200), 1));
assert.equal(new Set(plates).size, 6);
check("unknown omen", (c) => omenPlate(c, "nope", 200, 80), 1);

assert.match(faviconHref(), /^data:image\/svg\+xml,%3Csvg/);
assert.ok(faviconHref().length < 2000);
console.log("art ok");
