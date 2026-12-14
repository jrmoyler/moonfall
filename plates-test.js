import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import sheets from "./sheets.json" with { type: "json" };
import entries from "./grimoire.json" with { type: "json" };
import { profile } from "./inscription.js";
import { frameRect, relatedPlate, invocationFrame } from "./plates.js";

const ids = new Set(),
  hashes = new Set();
for (const sheet of sheets) {
  ids.add(sheet.id);
  for (let frame = 0; frame < 16; frame++) {
    const [x, y, w, h] = frameRect(sheet, frame);
    assert(
      x >= 0 && y >= 0 && w > 0 && h > 0 && x + w <= 2336 && y + h <= 1752,
      sheet.id,
    );
  }
  for (const path of [sheet.src, sheet.thumb]) {
    const bytes = readFileSync(path);
    assert.equal(bytes.toString("ascii", 8, 12), "WEBP");
    hashes.add(createHash("sha256").update(bytes).digest("hex"));
  }
}
assert.equal(ids.size, 154);
assert.equal(hashes.size, 308);
const used = new Set();
for (const entry of entries) {
  const id = relatedPlate(entry.element, profile(entry).shape);
  assert(ids.has(id), entry.uid);
  used.add(id);
}
globalThis.Image = class {
  naturalWidth = 2336;
};
for (const entry of entries) {
  const mage = { rune: profile(entry), invokeCd: 0 };
  const sheet = sheets.find(
    (s) => s.id === relatedPlate(entry.element, mage.rune.shape),
  );
  const frames = [];
  const ctx = {
    save() {},
    beginPath() {},
    arc() {},
    clip() {},
    stroke() {},
    restore() {},
    drawImage(img, x, y, w, h) {
      assert(x + w <= 2336 && y + h <= 1752);
      frames.push([x, y, w, h]);
    },
  };
  assert(!invocationFrame(ctx, mage));
  for (let i = 0; i < 16; i++) {
    mage.invokeCd = 2 - i / 10;
    assert(invocationFrame(ctx, mage));
    const [x, y, w, h] = frameRect(sheet, i);
    assert.deepEqual(frames[i], [x + (w - h) / 2, y, h, h], entry.uid);
  }
  mage.invokeCd = 0.4;
  assert(!invocationFrame(ctx, mage));
  assert.equal(frames.length, 16);
  mage.invokeCd = 0;
  mage.lastInscription = {at:5, sigil:mage.rune.sigil};
  for (let i=0;i<16;i++) {
    assert(invocationFrame(ctx,mage,5+i/10));
    assert.deepEqual(frames[16+i],frames[i]);
  }
  mage.lastInscription.sigil++;
  assert(!invocationFrame(ctx,mage,5.5));
}
console.log(
  sheets.length,
  "plates,",
  entries.length,
  "ordered rune sequences,",
  used.size,
  "combat motifs",
);
