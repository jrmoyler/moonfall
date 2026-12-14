import fs from 'node:fs';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import entries from "./grimoire.json" with {type:"json"};
import baseline from "./review-baseline.json" with {type:"json"};
const dir='docs/review';
const read=i=>JSON.parse(fs.readFileSync("frames/combat/"+i+".json"));
const start=Number(process.argv[2]||0), end=Number(process.argv[3]||entries.length);
const sheetId=i=>String(i-i%10).padStart(3,"0")+".webp";
for(let n=start;n<end;n+=10){
 const layers=[];
 for(let i=n;i<Math.min(n+10,end);i++){
 const row=read(i);assert.equal(row.uid,entries[i].uid);
 const top=(i-n)*246;
 const text=String(i).padStart(3,'0')+"     "+row.label+"      /      "+row.element.toUpperCase()+"      /      "+row.shape;
 const name=await sharp({text:{text:text.replaceAll('&','&amp;').replaceAll('<','&lt;'),font:"DejaVu Sans 15",rgba:true}}).png().toBuffer();
 layers.push({input:await sharp(name).negate({alpha:false}).png().toBuffer(),left:12,top:top+5});
 layers.push({input:"frames/combat/"+i+".png",left:0,top:top+26});
 }
 await sharp({create:{width:1152,height:Math.min(10,end-n)*246,channels:3,background:"#091627"}}).composite(layers).webp({quality:84,effort:3}).toFile(dir+"/"+sheetId(n));
}
if(process.argv[2])process.exit(0);
const ratings=JSON.parse(fs.readFileSync(dir+'/judgments.json'));
const rows=entries.map((e,i)=>{
 const r=read(i);assert.equal(r.uid,e.uid);
 assert.deepEqual(r.phases.map(p=>p.age),[9,16,31]);
 assert(Math.max(...r.phases.map(p=>p.changed))>=10,e.uid);
 const judgment=ratings[e.uid];
 assert(judgment && judgment.sha256===r.sha256,'New review required '+e.uid);
 return {...r,sheet:sheetId(i),...judgment};
});
const byId=new Map(rows.map(r=>[r.uid,r]));
const groups=Map.groupBy(rows,r=>r.sha256);
const covered=baseline.flat();
assert.equal(new Set(covered).size,84);
for(const group of baseline){
 const signatures=group.map(id=>byId.get(id).phases.slice(0,2).map(p=>p.sha256).join('/'));
 assert.equal(new Set(signatures).size,group.length,'Matched early cast frames '+group);
}
fs.writeFileSync(dir+'/results.json',JSON.stringify(rows,null,2)+'\n');
const counts=rs=>Object.fromEntries(Object.entries(Object.groupBy(rs,r=>r.result)).map(([k,v])=>[k,v.length]));
console.log('All entries',counts(rows),'Original 84',counts(covered.map(id=>byId.get(id))),'Distinct triptychs',groups.size);
assert.equal(groups.size,entries.length,'Gameplay frame collision');
