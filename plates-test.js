import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import sheets from "./sheets.json" with {type:"json"};
import entries from "./grimoire.json" with {type:"json"};
import {profile} from "./inscription.js";
import {relatedPlate, invocationFrame} from "./plates.js";

const ids = new Set(), hashes = new Set();
for (const sheet of sheets) {
  ids.add(sheet.id);
  for (const path of [sheet.src,sheet.thumb]) {
    const bytes = readFileSync(path);
    assert.equal(bytes.toString("ascii",8,12),"WEBP");
    hashes.add(createHash("sha256").update(bytes).digest("hex"));
  }
}
assert.equal(ids.size,154);
assert.equal(hashes.size,308);
const used = new Set();
for (const entry of entries) {
  const id = relatedPlate(entry.element, profile(entry).shape);
  assert(ids.has(id),entry.uid);
  used.add(id);
}
const mage = {rune:profile(entries[0]),invokeCd:0};
globalThis.Image = class {naturalWidth = 2336};
const frames = new Set();
const ctx = {save(){},beginPath(){},arc(){},clip(){},stroke(){},restore(){},
  drawImage(img,x,y,w,h){assert(x+w<=2336 && y+h<=1752);frames.add([x,y].join());}};
assert(!invocationFrame(ctx,mage));
for(let i=0;i<16;i++){
  mage.invokeCd = 1.95-i/10;
  assert(invocationFrame(ctx,mage));
}
assert.equal(frames.size,16);
console.log(sheets.length,"plates,",entries.length,"runes,",used.size,"combat motifs");
