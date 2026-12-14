const fs=require("node:fs");
fs.rmSync("www",{recursive:true,force:true});
fs.mkdirSync("www");
for (const f of fs.readdirSync("..").filter(f=>/^models-\d+\.js$/.test(f)).concat("index.html","plates"))
  fs.cpSync("../"+f,"www/"+f,{recursive:true});
