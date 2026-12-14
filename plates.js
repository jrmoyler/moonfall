import { schools, schoolForElement } from "./schools.js";
import sheets from "./sheets.json" with { type: "json" };
const byId = new Map(sheets.map(s => [s.id,s]));

// Reference art illustrates each spell's motif, without promising a new status effect.
export function relatedPlate(element, shape) {
  const school = schools[schoolForElement(element)].name;
  if (shape === "gate") return "B11_02";
  if (["worldshape","zone"].includes(shape))
    return { Frost:"B12_02", Ember:"B12_01", Storm:"B12_03", Nature:"B12_08",
      Light:"B12_07", Void:"B12_05", Earth:"B16_09", Tide:"B12_04" }[school];
  if (shape === "summon")
    return {
      Frost: "B05_08",
      Ember: "B05_01",
      Storm: "B05_06",
      Tide: "B05_04",
      Earth: "B05_05",
      Nature: "B05_07",
      Light: "B05_02",
      Void: "B05_03",
    }[school];
  if (["stance", "counter", "self"].includes(shape))
    return {
      Frost: "B15_03",
      Ember: "B15_02",
      Storm: "B15_04",
      Tide: "B15_01",
      Earth: "B15_09",
      Nature: "B15_07",
      Light: "B15_06",
      Void: "B15_05",
    }[school];
  if (shape === "rush" || element === "motion" || element === "wind")
    return {
      Frost: "B06_07",
      Ember: "B06_04",
      Storm: "B06_01",
      Tide: "B06_05",
      Earth: "B06_03",
      Nature: "B06_09",
      Light: "B06_08",
      Void: "B06_02",
    }[school];
  const projectile = { fire:"B09_01", frost:"B09_02", storm:"B09_03", arcane:"B09_04",
    void:"B09_05", nature:"B09_06", light:"B09_07", poison:"B09_08", time:"B09_09" };
  if (["needle", "fan", "ring", "orbit", "rain"].includes(shape) && projectile[element]) return projectile[element];
  return {
    fire: "B08_01",
    blood: "B08_09",
    frost: "B08_02",
    water: "B08_02",
    gravity: "B08_03",
    force: "B08_03",
    poison: "B08_04",
    nature: "B07_05",
    storm: "B08_07",
    tech: "B06_03",
    earth: "B07_02",
    crystal: "B07_01",
    sound: "B08_06",
    arcane: "B06_06",
    cosmic: "B05_02",
    light: "B08_05",
    holy: "B08_05",
    time: "B05_09",
    void: "B06_02",
    shadow: "B05_03",
    illusion: "B08_06",
  }[element];
}

// Only the equipped rune holds a decoded sheet during combat.
let active, image, equipped;

export function frameRect(sheet, frame) {
  const [x,y,dx,dy,w,h] = sheet.grid;
  return [x + frame%4*dx + 16, y + Math.floor(frame/4)*dy + 15, w-32, h-30];
}
export function invocationFrame(ctx, mage) {
  const rune = mage.rune;
  if (active !== rune.uid) {
    active = rune.uid;
    image = null;
    const plate = equipped = byId.get(relatedPlate(rune.element, rune.shape));
    if (plate && typeof Image !== "undefined") {
      image = new Image();
      image.decoding = "async";
      image.src = plate.src;
    }
  }
  if (!image?.naturalWidth || !mage.invokeCd || mage.invokeCd <= 0.4) return false;
  const frame = Math.max(0, Math.floor((2 - mage.invokeCd) * 10));
  ctx.save();
  ctx.beginPath();
  ctx.arc(277,105,26,0,Math.PI*2);
  ctx.clip();
  const [x,y,w,h] = frameRect(equipped, frame);
  ctx.drawImage(image,x+(w-h)/2,y,h,h,250,78,54,54);
  ctx.strokeStyle = "#d4a843";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();
  return true;
}

// One transient field effect at a time, alongside the equipped inscription.
let fieldImage,fieldSheet;
export function fieldFrame(ctx,id,age,x,y,size){
 if(fieldSheet?.id!==id){
  fieldSheet=byId.get(id);
  fieldImage=new Image();
  fieldImage.src=fieldSheet.src;
 }
 if(!fieldImage.naturalWidth)return;
 const [u,v,w,h]=frameRect(fieldSheet,Math.min(15,Math.floor(age*13)));
 ctx.drawImage(fieldImage,u+(w-h)/2,v,h,h,x,y,size,size);
}
