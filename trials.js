import {heroById} from "./painted-roster.js";

// Credit only completed solo royales. A strong run can clear all three feats.
export function nextTrial(data,id){
  if(!heroById.has(id))return null;
  const stage=data.trials?.[id]||0;
  return [
    {label:"Defeat a rival",done:m=>m.me.kills>0,bonus:6},
    {label:"Claim a gold seal and cast Crown",done:m=>m.me.seals>0 && m.me.crowns>0,bonus:12},
    {label:"Win the royale",done:m=>m.place===1,bonus:24},
  ][stage] ?? null;
}
export function settleTrials(data,match){
  const id=match.me.heroId;
  if(match.me.form || match.practice || !heroById.has(id))return 0;
  data.trials??={};
  let total=0;
  for(let goal=nextTrial(data,id);goal?.done(match);goal=nextTrial(data,id)){
    total+=goal.bonus;
    data.trials[id]=(data.trials[id]||0)+1;
  }
  return total;
}
