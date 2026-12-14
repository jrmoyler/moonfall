import assert from 'node:assert/strict';
import {Ledger} from './ledger.js';
import {Match} from './sim.js';
import {heroes} from './painted-roster.js';
import {nextTrial,settleTrials} from './trials.js';
let saved;
const storage={getItem:()=>saved,setItem:(_,s)=>saved=s};
for(const {id} of heroes){
 const l=new Ledger(storage), m=new Match(0);
 Object.assign(m.me,{heroId:id,kills:1});
 m.place=4;
 assert.equal(nextTrial(l.data,id).bonus,6);
 assert.equal(l.record(m,"daily",0).bonus,0);
 assert.equal(l.record(m,"quick",0).bonus,6);
 const restored=new Ledger(storage);
 assert.equal(nextTrial(restored.data,id).bonus,12);
 Object.assign(m.me,{seals:1,crowns:1});
 m.place=1;
 assert.equal(settleTrials(restored.data,{...m,practice:true}),0);
 assert.equal(settleTrials(restored.data,{...m,me:{...m.me,form:'B03_01'}}),0);
 assert.equal(restored.record(m,'quick',0).bonus,36);
 assert.equal(restored.record(m,'quick',0).bonus,0);
 assert.equal(nextTrial(new Ledger(storage).data,id),null);
}
console.log("27 hero feats, persistence and mode exclusions passed");
import {deploy} from './expedition.js';
for(let arena=0;arena<3;arena++){
  for(const h of heroes){
    const m=new Match(0,Math.random,arena);
    m.royale=true;
    m.me.heroId=h.id;
    deploy(m);
    assert.equal(m.mages[8].form,'B03_0'+(arena+1));
    assert.equal(m.me.focusId,m.kit[13]);
    assert.equal(m.pet.id,m.kit[5]);
    assert.equal(m.me.gliderId,m.kit[6]);
    assert(m.sites.some(s=>s.id==='B16_0'+[9,3,2][arena]));
  }
}
console.log("All 27 hero and realm pairings passed");
