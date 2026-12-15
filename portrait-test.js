import chrome from "@sparticuz/chromium";
import {chromium} from "playwright";
import fs from "node:fs";
import sharp from "sharp";
import assert from "node:assert/strict";
import {heroes} from "./painted-roster.js";
const b=await chromium.launch({executablePath:await chrome.executablePath(),args:[...chrome.args,"--enable-unsafe-swiftshader"]});
try{
const p=await b.newPage({viewport:{width:1280,height:800}});
let errors=[];
p.on("pageerror",e=>errors.push(e.message));
p.on("console",e=>{if(e.type()==="error")errors.push(e.text())});
await p.goto("file://"+process.cwd()+"/Moonfall.html");
await p.waitForFunction(()=>!document.getElementById("start").disabled);
await p.evaluate(()=>{qa.ledger.data.book.finishes=12});
await p.click("#library");

const read=()=>p.evaluate(async()=>{
 await new Promise(requestAnimationFrame);
 return document.querySelector("#portrait").toDataURL();
});
const closeup=process.argv.includes("--faces");
const sheet=closeup?"faces":"roster";
fs.mkdirSync("frames/"+sheet,{recursive:true});
if(closeup) {
 await p.click("#closeup");
 await p.waitForSelector("#portrait.closeup");
}
const first=await read();
await p.click("#rotate");
assert.notEqual(first,await read());
await p.click("#cancelRune");
const seen=new Set(),layers=[];
for(let k=0;k<3;k++){

 await p.click("#library");
 for(let i=k*3;i<k*3+3;i++){
  await p.selectOption("#bodyRig",heroes[i].id);
  assert.equal(await p.evaluate(()=>qa.ledger.data.book.heroId),heroes[i].id);
  const frame=await read();
  assert(!seen.has(frame));
  seen.add(frame);
  const input=Buffer.from(frame.split(",")[1],"base64");
  fs.writeFileSync("frames/"+sheet+"/"+i+".png",input);
  const left=i%3*400,top=k*550;
  layers.push({input,left,top});
  const name=await sharp({text:{text:String(i+1).padStart(2,"0")+"    "+heroes[i].name,rgba:true,font:"DejaVu Sans 20"}}).png().toBuffer();
  layers.push({input:await sharp(name).negate({alpha:false}).png().toBuffer(),left:left+56,top:top+500});
 }
 if(k===0){
 await p.screenshot({path:"frames/book.jpg"});
 for(const [width,height] of [[390,844],[844,390],[1280,800]]){
  await p.setViewportSize({width,height});
  assert(await p.evaluate(()=>{const d=document.getElementById('book');return d.scrollWidth<=d.clientWidth+2}));
  await p.screenshot({path:"frames/book"+width+".jpg"});
 }
 }
 await p.click("#cancelRune");
}
assert.equal(seen.size,heroes.length);
assert.deepEqual(errors,[]);
await sharp({create:{width:1200,height:1650,channels:3,background:"#081321"}}).composite(layers).webp({quality:91}).toFile("docs/"+sheet+".webp");
console.log("All 9 character previews, manual rotation and 3 viewport widths passed");
}finally{await b.close()}
