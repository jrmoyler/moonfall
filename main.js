import {heroById,heroKit} from "./painted-roster.js";
import "./emblems.js";
import { destination, remember, crossing, arrival } from "./journey.js";
import {nextTrial} from "./trials.js";
const native = window.Capacitor?.isNativePlatform?.();
const plugins = native && window.Capacitor.Plugins;
function pulse(style) {
  if (native) plugins.Haptics?.impact({style}).catch(()=>{});
}
import {exchange} from "./exchange.js";
import {applyForge,train} from "./forge.js";
import {teams,record,settle,tier} from "./squads.js";
let travel;
import { fieldGuide } from "./guide.js";
import {deploy} from "./expedition.js";
const plates = fieldGuide((id,form)=>{
  if(!view||mode!=="home")return false;
  if(book.open)$("book").close();
  if(heroById.has(id)) {select(heroById.get(id).school,undefined,id);start();return true;}
  start(false,null,null,{id,form});
  return true;
},(canvas,id,angle,t)=>view?.inspect3D(canvas,id,angle,t),()=>heroKit(student.heroId));
import { icon } from "./icons.js";
import { reviewRun } from "./live-review.js";
import { grimoire } from "./book.js";
import { heroStage } from "./hero-stage.js";
import { schools, enroll, unlocked, schoolForRig } from "./schools.js";
import { combination, passives } from "./inscription.js";
import { install, dailySlots, catalog } from "./mastery.js";
import { Hunt } from "./hunt.js";
import {
  Odyssey,
  ACTS,
  KINDS,
  NIGHTS,
  TIERS,
  ASCENSIONS,
  relic,
  mutator,
} from "./odyssey.js";
import { Ledger, TALENTS, FEATS, talentCost } from "./ledger.js";
import { sheet } from "./mods.js";
const ledger = new Ledger();
const student = ledger.data.book;
enroll(student, student.school);
const book = grimoire(
  (canvas, rig, angle, heroId) =>
    view?.portrait(
      canvas,
      rig,
      schools[schoolForRig(rig) ?? student.school].channel,
      angle,
      schoolForRig(rig) ?? student.school,heroId,
    ),
  ledger,
  plates,
);
let run = null,
  nightNode = null,
  vault = null,
  items = [],
  listHead = "",
  listChange = null;
const LISTS = new Set([
  "draft",
  "map",
  "shrine",
  "vault",
  "relicdraft",
  "observatory",
  "ascend",
  "nights",
]);
let hunt,
  selection = 0;
const invite = new URLSearchParams(location.search).get("room")?.toUpperCase();
const invited = /^[A-F0-9]{6}$/.test(invite || "");
import { MotionBuffer } from "./interpolate.js";
let motion = new MotionBuffer();
import { Match, roster, colors, arenas } from "./sim.js";
import { makeWorld } from "./world.js";
import { paint } from "./hud.js";
import { files } from "./resources.js";
const $ = (id) => document.getElementById(id),
  c = $("hud").getContext("2d");
let mode = "home",
  school = 0,
  match,
  view,
  keys = {},
  mouse = null,
  firing = false,
  joy = [0, 0],
  finger,
  ctx,
  sound = true,
  pad,
  previous = [],
  wins = 0,
  played = 0,
  last = performance.now(),
  debt = 0,
  touch = navigator.maxTouchPoints > 0;
try {
  [wins, played] = JSON.parse(localStorage.getItem("moonfall1") || "[0,0]");
} catch {}
let click = new Audio("data:audio/wav;base64," + files.click2);
click.volume = 0.26;
function tone(f, end, d = 0.22, v = 0.07, wave = "sine") {
  if (!sound || !ctx) return;
  let o = ctx.createOscillator(),
    g = ctx.createGain(),
    t = ctx.currentTime;
  o.type = wave;
  o.frequency.value = f;
  o.frequency.exponentialRampToValueAtTime(end, t + d);
  g.gain.value = v;
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g);
  g.connect(ctx.destination);
  o.start();
  o.stop(t + d);
}
function select(i, rig, heroId) {
  if(heroById.has(heroId)){
    student.heroId=heroId;
    if(!unlocked(student,i))i=student.school;
  }
  if (!enroll(student, i, rig)) return;
  heroes.sync();
  $("start").textContent = "Play royale";
  showTrial();
  school = schools[i].channel;
  ledger.save();
  book.summary();
  const next = schools.find((s) => s.at > student.finishes);
  $("path").textContent = next
    ? "Choose a school  ·  " +
      next.name +
      " in " +
      (next.at - student.finishes) +
      " solo finish" +
      (next.at - student.finishes === 1 ? "" : "es")
    : "Choose a school  ·  All eight unlocked";
  [...$("schools").children].forEach((b, j) => {
    b.classList.toggle("selected", i === j);
    b.setAttribute("aria-pressed", i === j);
    b.disabled = !unlocked(student, j);
    b.title = b.disabled ? schools[j].at + " solo finishes" : passives[j];
    b.setAttribute("aria-label", schools[j].name + " · " + b.title);
  });
  $("desc").textContent =
    heroById.get(student.heroId).name + " · " + passives[i] + " on cast";
  $("kit").replaceChildren(
    ...student.slots.map((id, j) => {
      const spell = catalog.get(id),
        tile = document.createElement("button");
      const name = ["Frost", "Ember", "Storm"][j];
      tile.title = "Change " + name + " binding";
      if (j === school) tile.className = "opening";
      if (spell) {
        const art = document.createElement("canvas");
        art.width = art.height = 96;
        art.getContext("2d").drawImage(icon(id, 96), 0, 0);
        tile.append(art);
      }
      const label = document.createElement("span");
      label.textContent = spell?.label ?? "Bind spell";
      tile.append(label);
      tile.style.setProperty("--tone", colors[j]);
      tile.onclick = () => {
        $("library").click();
        $("bindings").children[j].click();
      };
      return tile;
    }),
  );
  $("bonus").textContent = combination(
    student.slots.map((id) => catalog.get(id)),
  );
}
const heroes = heroStage(student, roster, select, (canvas, rig, angle, heroId) =>
  view?.portrait(canvas, rig, schools[student.school].channel, angle, student.school,heroId),
  plates.forms,
);
function cycle(delta) {
  const n = schools.filter((_, i) => unlocked(student, i)).length;
  select((student.school + delta + n) % n);
}
schools.forEach((s, i) => {
  const b = document.createElement("button"),
    art = document.createElement("canvas");
  art.width = art.height = 128;
  art.getContext("2d").drawImage(icon(s.ids[s.channel], 128), 0, 0);
  b.append(art, s.name);
  b.style.setProperty("--ink", s.color);
  b.onclick = () => select(i);
  $("schools").append(b);
});
$("book").addEventListener("close", () => {
  if (mode === "home") select(student.school);
});
let arena = 0,
  compact = false,
  online = false,
  ws = null,
  lobby = null,
  lastSent = 0,
  trial = "",
  day = "",
  netPrev = null;
function showTrial(){
  const goal = nextTrial(ledger.data,student.heroId);
  $("detail").textContent = goal ? goal.label + " · +" + goal.bonus + " moonstones" : "Hero trials complete · Defend your title";
}
function choose(n) {
  arena = (n + 3) % 3;
  $("realm").style.setProperty("--sky", arenas[arena].sky);
  $("realm").textContent = arenas[arena].name;
  $("realm").title = arenas[arena].detail;
  $("realm").textContent += " · " + ["Earthtitan","Frost Wyrm","Ashfire"][arena];
  showTrial();
}
$("prev").onclick = () => choose(arena - 1);
$("next").onclick = () => choose(arena + 1);
function quality(low) {
  compact = low;
  $("options").textContent = low ? "Quality · Deck" : "Quality · High";
  try {
    localStorage.setItem("moonfall.low", String(low));
  } catch {}
}
$("options").onclick = () => quality(!compact);
try {
  quality(localStorage.getItem("moonfall.low") === "true");
} catch {}
choose(destination());
function disconnect() {
  const old = ws;
  ws = null;
  online = false;
  lobby = null;
  netPrev = null;
  old?.close();
}
function home() {
  if((mode==="paused"||mode==="live") && match?.size)settle(ledger,match,true);
  hunt = null;
  nightNode = null;
  $("overlay").querySelector("article").classList.remove("wide");
  disconnect();
  trial = "";
  $("again").disabled = false;
  $("guide").textContent = "How to play";
  mode = "home";
  $("menu").hidden = false;
  $("overlay").hidden = $("touch").hidden = true;
  $("record").textContent = wins + " victories  /  " + played + " matches";
  $("stones").textContent = "◆ " + ledger.stones;
  select(student.school);
}
home();
const market=exchange(ledger,plates,()=>{
  if(mode==="home"){
    $("stones").textContent="◆ "+ledger.stones;
    select(student.school);
  }
},size=>start(false,null,null,{size}));
function overlay(type, sub, title, copy, action) {
  $("crossing")?.remove();
  $("retryRealm")?.remove();
  travel = null;
  $("overlay").querySelector("article").scrollTop = 0;
  if (online && type === "leave" && ws.readyState === 1)
    ws.send(JSON.stringify({ type: "input" }));
  mode = type;
  $("again").disabled = false;
  held.clear();
  $("overlay").hidden = false;
  $("touch").hidden = true;
  firing = false;
  keys = {};
  joy = [0, 0];
  finger = null;
  for (let [k, v] of Object.entries({ sub, title, copy, again: action }))
    $(k).innerHTML = v;
  $("back").hidden = type === "guide";
  // Enter must confirm this screen, not re-press the menu button behind it.
  if (!$("overlay").contains(document.activeElement))
    document.activeElement?.blur?.();
  $("overlay")
    .querySelector("article")
    .classList.toggle("wide", type === "observatory" || type === "feats");
}
function help() {
  overlay(
    "guide",
    "Field guide",
    "Outlast the circle",
    "",
    "Back to heroes",
  );
  const chapters = [
    ["hero",student.heroId,"Choose your hero","Pick a hero, then choose a school for your passive and starting spells.","schools"],
    ["equip","B13_01","Pack your kit","Equip a focus, glider and familiar. Try a creature form in the field guide.","armoryOpen"],
    ["book","B09_02","Bind inscriptions","Choose a channel, then bind a rune. Cast to charge it or spend 25 Crown to invoke early.","library"],
    ["play","B12_04","Enter " + arenas[arena].name,"Stay inside the circle. Move, cast, blink, use Nova and switch to earn guard and 25 Crown.","start"],
  ];
  for (const [icon,id,title,text,target] of chapters) {
    const button=document.createElement("button");
    button.className="chapter";
    button.dataset.emblem=icon;
    button.innerHTML=`<img alt="" src="plates/${id}-t.webp"><span><strong>${title}</strong>${text}</span>`;
    button.onclick=()=>{
      home();
      if(target==="schools") $("heroRig").focus();
      else $(target).click();
    };
    $("copy").append(button);
  }
  const manual = document.createElement("details");
  manual.innerHTML = "<summary>Controls, combos and game modes</summary>" + "Equip a field kit in the Field guide. Your picks carry into solo, Hunt and Forty Nights. Move, cast, blink, use Nova and switch channels in any order for 25 Crown and a second of guard.<br><br>Outlast 15 rivals inside the eclipse. Green shards heal, gold raises spell power. Break pillars to open sightlines. Time Nova within 2.8 m of an incoming bolt to send it back.<br><br>Eclipse Hunt (H / RT) spans three arenas. Survive each Warden and choose a relic with up/down and Enter or A. One loss ends the hunt.<br><br>Forty Nights (N / Menu) is a five-act odyssey. Each night offers two or three paths: Skirmish, Trial, Elite, Shrine or Vault. Clear the night's goal to move on. A failed night costs a moon. Eight Wardens, forty relics and twenty mutators wait inside. Finish to unlock Ascension.<br><br>Every solo match earns moonstones. Spend them in the Observatory (O) on talents. Feats (K) tracks forty achievements.<br><br>Move with WASD or the left stick. Aim with mouse or right stick. Hold left click or RT to cast. Hold F or use RT with a centered stick for auto-aim.<br><br>Pick a wizard school. Every inscription triggers its passive. Finish 1, 3, 5, 8 and 12 solo battles to unlock more schools. The Grimoire binds one inscription to each channel. Hold Cast until the counter reaches zero. Press G / Y or tap Rune to cast early for 25 Crown charge. Daily trials lend three at rank 1. Trigger them to keep them. Q / RB switches spells. Hit a marked rival with another channel within 3s to trigger a combo. Space / B blinks and leaves a casting echo. E / X fires a protective Nova. Use it within 2.1s of Blink to detonate the echo. Fill all three channel dots on one rival for Convergence. Incoming arcs turn gold for a Nova return and mint for a perfect Blink.<br><br>Deal damage or hold a gold seal alone for 1.25s. At full charge press R / LT for your channel’s Crown. Esc / Menu pauses solo. On touch, drag left and hold Cast.";
  $("copy").append(manual);
}
function resume() {
  pending = {};
  mode = "live";
  $("home")
    .querySelectorAll("button")
    .forEach((b) => b.blur());
  $("overlay").hidden = $("menu").hidden = true;
  $("touch").hidden = !touch || !!pad;
  mouse = null;
  last = performance.now();
  debt = 0;
}
function randomDay(seed) {
  let v = Number(seed.replaceAll("-", ""));
  return () => (v = (v * 16807) % 2147483647) / 2147483647;
}
function start(daily = false, chase = null, night = null, expedition = {}) {
  if (!view) return;
  try {
    ctx ??= new AudioContext();
    ctx.resume();
  } catch {}
  trial = daily ? "daily" : "";
  day = new Date().toISOString().slice(0, 10);
  let random = daily ? randomDay(day) : Math.random;
  hunt = chase;
  nightNode = night;
  match = night
    ? run.enter(night, ledger.combatMods())
    : hunt
      ? hunt.enter()
      : new Match(school, random, daily ? Math.floor(random() * 3) : arena);
  // Observatory talents apply to solo play and Hunts, never to scored trials.
  if (!daily && !night) match.setup({ mods: sheet(ledger.combatMods()) });
  Object.assign(match.me,{heroId:student.heroId,name:heroById.get(student.heroId).name});
  if (!daily)
    Object.assign(match.me, { rig: student.rig, schoolId: student.school });
  else match.me.schoolId = school;
  install(
    match.me,
    daily ? dailySlots(day) : book.slots,
    daily ? null : ledger.data.book,
  );
  match.learning = !daily && !night && !hunt && student.finishes < 3;
  if (!night) match.event((daily ? "Daily • " : "") + arenas[match.arena].name);

  if(expedition && !daily){
    match.royale=!night && !hunt && !expedition.id && !expedition.size;
    match.expedition=expedition;
    deploy(match,expedition.id || expedition.guardian,expedition.form,plates.kit);
    applyForge(match,ledger.data);
    if(expedition.size){
      const n=expedition.size;
      teams(match,n,record(ledger.data,n).rating);
      match.sites=[];
      match.learning=false;
      delete match.lessons;
      match.event(n+"v"+n+" · Eliminate the opposing side");
    }
    if(match.me.form){
      match.banner=match.me.name;
      if(match.me.patterns)match.event("Nova triggers your boss technique");
    }
  }
  if (!daily && !night && !hunt && expedition && !match.me.form && !match.size)
    match.heroGoal = nextTrial(ledger.data,student.heroId);
  resume();
  arrival(match.arena);
  tone(147, 294, 0.9);
  tone(220, 440, 0.86);
}
$("tryRune").onclick = () => {
  const id = $("entries").value;
  if (!id || !view) return;
  $("book").close();
  school = schools[student.school].channel;
  start(false,null,null,null);
  match.learning = false;
  match.practice = id;
  install(
    match.me,
    [id, id, id],
    Object.hasOwn(ledger.data.book.xp, id) ? ledger.data.book : null,
  );
  match.me.charge = 100;
  match.banner = "PRACTICE · UNSCORED";
  match.event("G / Y / Rune · Invoke now");
};
function leavePractice() {
  const id = match.practice;
  home();
  if(plates.lookup(id))plates.inspect(plates.lookup(id));
  else book.reopen(id);
}
function pause() {
  if (online) {
    if (mode === "live")
      overlay(
        "leave",
        "Live match",
        "Leave arena?",
        "Other players keep fighting. Leaving gives your mage to an AI rival.",
        "Keep playing",
      );
    else if (mode === "leave") resume();
    return;
  }

  if (mode === "live" && match.practice) return leavePractice();
  if (mode === "live")
    overlay(
      "paused",
      "Moonfall",
      "Paused",
      (match.size?"Leaving this match forfeits 18 rating.":"Your match is suspended.") + (match.pet && !match.size ? "<br><br>"+plates.lookup(match.pet.id).title+" · "+plates.lookup(match.me.focusId).title+"<br>"+plates.lookup(match.me.gliderId).title+"<br>Complete five field actions for guard and 25 Crown." : "")+"<br><br>Choose Resume or press Esc to return.",
      "Resume",
    );
  else if (mode === "paused") resume();
}
function end() {
  if (match.practice) return leavePractice();
  if(!online)train(ledger.data,match);
  const bondLine=match.bond?"<br>"+plates.lookup(match.bond.id).title+" · Bond "+ledger.data.bonds[match.bond.id]+"/10":"";
  if(match.size){
    const n=match.size, won=match.place===1, net=online;
    const reward=settle(ledger,match);
    disconnect();
    overlay("end",n+"v"+n+(net?" · Private room":" · Local ladder"),won?"Victory":"Defeat",
      match.me.kills+" kills · "+Math.floor(match.me.damage)+" damage"+
      (reward?"<br>"+tier(reward.r.rating)+" · "+reward.r.rating+" rating · +"+reward.stones+" moonstones"+bondLine:""),
      net?"Private room":"Rematch");
    travel=()=>net?$("online").click():start(false,null,null,{size:n});
    return;
  }
  played++;
  if (match.place === 1) wins++;
  try {
    localStorage.setItem("moonfall1", JSON.stringify([wins, played]));
  } catch {}
  const progress = online
    ? null
    : ledger.record(
        match,
        nightNode ? "night" : hunt ? "hunt" : trial ? "daily" : "quick",
        match.me.baseType ?? school,
      );
  if (progress) book.summary();
  if (nightNode) return endNight(progress);
  let win = match.place === 1;
  let score =
      match.me.kills * 100 +
      Math.floor(match.me.damage) +
      match.me.combo * 40 +
      (16 - match.place) * 60,
    extra = "";
  if (trial) {
    let best = score;
    try {
      best = Math.max(
        score,
        Number(localStorage.getItem("moonfall.day.runes." + day) || 0),
      );
      localStorage.setItem("moonfall.day.runes." + day, best);
    } catch {}
    extra = "<br>Daily score " + score + " · Best " + best;
  }
  if (hunt) {
    hunt.score += score;
    let best = hunt.score;
    try {
      best = Math.max(best, Number(localStorage.getItem("moonfall.hunt") || 0));
      localStorage.setItem("moonfall.hunt", best);
    } catch {}
    extra =
      "<br>Hunt " +
      hunt.round +
      "/3 · " +
      hunt.score +
      " points · Best " +
      best;
    if (win && hunt.round < 3) {
      selection = 0;
      overlay(
        "draft",
        "Victory  ·  " + hunt.score + " points",
        "Choose a relic",
        "",
        "Enter round " + (hunt.round + 1),
      );
      hunt.roundRewards = rewards(progress);
      drawRelics();
      tone(220, 880, 1.4, 0.15);
      return;
    }
  }
  if (progress) extra += rewards(progress)+bondLine;
  if (progress?.bonus) {
    const goal=nextTrial(ledger.data,match.me.heroId);
    extra += "<br>Hero trial · " + progress.bonus + " bonus included<br>" +
      (goal ? "Next · " + goal.label : "All three trials cleared");
  }
  const wasOnline = online;
  disconnect();
  overlay(
    "end",
    "Placement  " + match.place + " / 16",
    win ? (hunt ? "Eclipse conquered" : "Last Magus") : "Fallen",
    (win ? "You claimed the moon." : "Defeated by " + match.cause) +
      "<br><br>" +
      match.me.kills +
      " kills &nbsp; · &nbsp; Rank " +
      match.me.level +
      " &nbsp; · &nbsp; " +
      Math.floor(match.time) +
      " seconds<br>" +
      Math.floor(match.me.damage) +
      " damage · " +
      match.me.combo +
      " combos" + (match.lessons?.complete?"<br>Field oath fulfilled":"") +
      extra,
    wasOnline ? "Find another room" : hunt ? "New hunt" : trial ? "Retry trial" :
      "Travel to " + arenas[(match.arena + 1) % arenas.length].name,
  );
  if (!wasOnline && !hunt && !trial) {
    travel = crossing(match, (index, expedition) => {
      choose(index);
      remember(index);
      start(false, null, null, expedition);
    });
    choose(destination());
  }
  if (wasOnline) {
    mode = "finished";
  }
  tone(win ? 220 : 180, win ? 880 : 40, 1.4, 0.15);
}
function drawRelics() {
  const list = hunt.choices;
  selection = (selection + list.length) % list.length;
  $("copy").innerHTML =
    (hunt.roundRewards ?? "") +
    list
      .map(
        (r, i) =>
          `<button class="gift" aria-pressed="${i === selection}"><strong>${r.name}</strong>${r.text}</button>`,
      )
      .join("");
  $("copy")
    .querySelectorAll("button")
    .forEach(
      (button, i) =>
        (button.onclick = () => {
          selection = i;
          drawRelics();
        }),
    );
}
// ─── Forty Nights, Observatory and Feats ───────────────────────────────────
const esc = (t) =>
  String(t).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
function redraw() {
  if (mode === "draft") drawRelics();
  else drawList();
}
function drawList() {
  if (!items.length) return;
  selection = (selection + items.length) % items.length;
  $("copy").innerHTML =
    listHead +
    items
      .map(
        (it, i) =>
          `<button class="gift" aria-pressed="${i === selection}"${it.off ? " data-off" : ""}>${it.html}</button>`,
      )
      .join("");
  $("copy")
    .querySelectorAll("button.gift")
    .forEach(
      (button, i) =>
        (button.onclick = (e) => {
          e.stopPropagation();
          if (selection === i && e.detail !== 1) return $("again").click();
          selection = i;
          drawList();
        }),
    );
  $("copy")
    .querySelectorAll("button.gift")
    [selection]?.scrollIntoView?.({ block: "nearest" });
  listChange?.(items[selection]);
}
function list(type, sub, title, entries, action, head = "", change = null) {
  overlay(type, sub, title, "", action);
  items = entries;
  listHead = head;
  listChange = change;
  selection = 0;
  drawList();
}
function rewards(p) {
  let out = "<br><span class=toast>+" + p.stones + " moonstones</span>";
  const earned = schools.find((s) => s.at === student.finishes && s.at);
  if (p.mastery && earned)
    out +=
      "<br><span class=toast>" +
      earned.name +
      " unlocked · Choose in hero selection</span>";
  if (p.mastery)
    out +=
      "<br>+1 Grimoire key" + p.mastery.map((s) => "<br>" + esc(s)).join("");
  for (const f of p.feats)
    out +=
      "<br><span class=toast>Feat · " +
      esc(f.name) +
      "  +" +
      f.reward +
      "</span>";
  return out;
}
const moonRow = (r) =>
  "●".repeat(Math.max(0, r.moons)) +
  "○".repeat(Math.max(0, r.maxMoons - r.moons));
function status() {
  const relics = run.relics.map((id) => relic(id)?.name).filter(Boolean);
  return (
    `<div class=status><b>${moonRow(run)}</b> moons &nbsp;·&nbsp; <b>${run.embers}</b> embers &nbsp;·&nbsp; ` +
    `Ascension <b>${run.ascension}</b> &nbsp;·&nbsp; ${["Frost", "Ember", "Storm"][run.school] + " channel"}` +
    (relics.length
      ? `<br>${relics.length} relics · ${esc(relics.join(", "))}`
      : "<br>No relics yet") +
    "</div>"
  );
}
function nodeHTML(n) {
  const k = KINDS[n.kind];
  const muts = n.mutators.map((id) => mutator(id)?.name).filter(Boolean);
  return (
    `<span class=kind>${k.name}</span><strong>${n.objective ? esc(n.objective.label) : k.name}</strong>` +
    (n.objective ? arenas[n.arena].name + " · " : "") +
    esc(k.text) +
    (muts.length ? `<em>${esc(muts.join(" · "))}</em>` : "")
  );
}
const relicHTML = (r, extra = "") =>
  `<span class=kind>${TIERS[r.tier]}${extra}</span><strong class="tier${r.tier}">${esc(r.name)}</strong>${esc(r.text)}`;
function saveRun() {
  ledger.saveRun(run && !run.done ? run : null);
}
function newRun(ascension) {
  run = new Odyssey({ school, ascension, talents: ledger.runTalents() });
  saveRun();
  showMap();
}
function showNights() {
  const saved = ledger.data.run;
  if (saved && !saved.done) {
    const r = Odyssey.restore(saved);
    return list(
      "nights",
      "Forty Nights",
      "The eclipse remembers",
      [
        {
          id: "continue",
          html: `<strong>Continue · Night ${r.night} of ${NIGHTS}</strong>${esc(ACTS[r.act].name)} · ${moonRow(r)} · ${r.embers} embers · ${r.relics.length} relics`,
        },
        {
          id: "new",
          html: "<strong>Begin a new odyssey</strong>Abandons the saved run.",
        },
      ],
      "Choose",
    );
  }
  showAscend();
}
function showAscend() {
  const top = ledger.life.unlocked;
  if (!top) return newRun(0);
  list(
    "ascend",
    "Forty Nights",
    "Choose an Ascension",
    ASCENSIONS.slice(0, top + 1).map((text, i) => ({
      id: i,
      html: `<strong>Ascension ${i}</strong>${esc(i ? "Adds: " + text : text)}`,
    })),
    "Begin",
    "<p>Each level keeps every rule beneath it.</p>",
  );
  selection = top;
  drawList();
}
function showMap() {
  nightNode = null;
  if (run.done) return runOver();
  const act = ACTS[run.act];
  list(
    "map",
    "Night " +
      run.night +
      " / " +
      NIGHTS +
      " · Act " +
      (run.act + 1) +
      " · " +
      act.name,
    run.step === NIGHTS / ACTS.length ? "The Warden waits" : "Choose your path",
    run.options().map((n) => ({ node: n, html: nodeHTML(n) })),
    "Begin night",
    status(),
    (it) =>
      ($("again").textContent =
        it.node.kind === "shrine"
          ? "Visit shrine"
          : it.node.kind === "vault"
            ? "Enter vault"
            : "Begin night"),
  );
}
function showDraft(draft, sub, title, note = "") {
  if (!draft?.length) return showMap();
  list(
    "relicdraft",
    sub,
    title,
    draft.map((r) => ({ id: r.id, html: relicHTML(r) })),
    "Take relic",
    note,
  );
}
function showShrine() {
  list(
    "shrine",
    "Night " + run.night + " · Shrine",
    "Kneel at the shrine",
    run.shrine().map((g) => ({
      id: g.id,
      html: `<strong>${esc(g.name)}</strong>${esc(g.text)}`,
    })),
    "Accept gift",
    status(),
  );
}
function showVault(keep) {
  if (!keep) vault = { rolls: 0, stock: run.stock(0) };
  const entries = vault.stock
    .filter((r) => !run.relics.includes(r.id))
    .map((r) => ({
      item: r,
      off: run.embers < r.price,
      html: relicHTML(r, " · " + r.price),
    }));
  entries.push(
    {
      item: "moon",
      off: run.embers < run.moonPrice,
      html: `<span class=kind>${run.moonPrice}</span><strong>A spare moon</strong>Survive one more failed night.`,
    },
    {
      item: "reroll",
      off: run.embers < 20,
      html: "<span class=kind>20</span><strong>Turn the stock</strong>Draw four new relics.",
    },
    {
      item: "leave",
      html: "<strong>Leave the vault</strong>Continue to the next night.",
    },
  );
  const at = keep ? selection : 0;
  list(
    "vault",
    "Night " + run.night + " · Vault",
    "The ember vault",
    entries,
    "Buy",
    status(),
    (it) =>
      ($("again").textContent =
        it.item === "leave"
          ? "Leave vault"
          : it.off
            ? "Not enough embers"
            : "Buy"),
  );
  selection = Math.min(at, entries.length - 1);
  drawList();
}
function endNight(progress) {
  const node = nightNode;
  nightNode = null;
  const res = run.resolve(node, match);
  const more = ledger.recordNight(run, node, res);
  saveRun();
  progress.stones += more.stones;
  progress.feats.push(...more.feats);
  const me = match.me;
  const lines =
    `${esc(node.objective.label)} · ${res.cleared ? "complete" : "failed"}<br>` +
    `Placement ${match.place} / 16 · ${me.kills} kills · ${me.combo} reactions<br>` +
    `<span class=toast>+${res.embers} embers</span>` +
    (res.wardens.length ? `<br>Slain · ${esc(res.wardens.join(", "))}` : "") +
    (res.lostMoon ? `<br>A moon fades. ${run.moons} remain.` : "") +
    rewards(progress);
  tone(res.cleared ? 220 : 180, res.cleared ? 880 : 40, 1.4, 0.15);
  if (run.done) return runOver(lines);
  if (res.draft?.length)
    return showDraft(
      res.draft,
      "Night cleared",
      "Claim a relic",
      "<p>" + lines + "</p>",
    );
  overlay(
    "nightresult",
    "Night " + node.night + " · " + KINDS[node.kind].name,
    res.cleared ? "Night cleared" : "The night holds",
    lines +
      (res.cleared
        ? ""
        : "<br><br>The same night returns. Choose a path again."),
    "Continue",
  );
}
function runOver(lines = "") {
  const won = run.won;
  overlay(
    "runover",
    "Forty Nights · Ascension " + run.ascension,
    won ? "The eclipse is broken" : "The eclipse claims you",
    (lines ? lines + "<br><br>" : "") +
      `Reached night ${run.night} · ${run.slain.length} Wardens slain · ${run.relics.length} relics<br>` +
      `Odyssey score <b>${run.score}</b>` +
      (won && run.ascension < 10
        ? `<br>Ascension ${run.ascension + 1} unlocked.`
        : ""),
    "New odyssey",
  );
  ledger.saveRun(null);
}
function showObservatory(note = "") {
  list(
    "observatory",
    "Observatory · ◆ " + ledger.stones + " moonstones",
    "Constellations",
    TALENTS.map((t) => {
      const r = ledger.rank(t.id),
        max = r >= t.ranks,
        cost = talentCost(t, r);
      return {
        talent: t,
        cost,
        max,
        off: max || ledger.stones < cost,
        html: `<span class=kind>${max ? "Complete" : "◆ " + cost}</span><strong>${esc(t.name)} · ${r}/${t.ranks}</strong>${esc(t.text)} per rank`,
      };
    }),
    "Buy rank",
    `<div class=status>Earn moonstones in every solo mode. Talents apply to quick play, Eclipse Hunt and Forty Nights, never to daily trials or private rooms.${note}</div>`,
    (it) =>
      ($("again").textContent = it.max
        ? "Complete"
        : ledger.stones < it.cost
          ? "Need ◆ " + it.cost
          : "Buy rank · ◆ " + it.cost),
  );
}
function showFeats() {
  const got = FEATS.filter((f) => ledger.data.feats[f.id]).length,
    L = ledger.life;
  overlay(
    "feats",
    "Feats · " + got + " / " + FEATS.length,
    "The Codex",
    `<div class=status>${L.matches} matches · ${L.wins} victories · ${L.kills} kills · ${L.combos} reactions · ${L.damage} damage<br>` +
      `${L.nights} nights cleared · ${L.wardens.length} / 8 Wardens slain · ${L.odysseys} odysseys · ◆ ${L.stonesEarned} earned</div>` +
      FEATS.map(
        (f) =>
          `<div class="feat${ledger.data.feats[f.id] ? " got" : ""}"><strong>${esc(f.name)}</strong>${esc(f.text)} · ◆ ${f.reward}</div>`,
      ).join(""),
    "Return",
  );
}
// Primary button for every Forty Nights screen. Returns true when handled.
function nightAction() {
  const it = items[selection];
  if (mode === "nights") {
    if (it.id === "continue") {
      run = Odyssey.restore(ledger.data.run);
      run.talents = ledger.runTalents();
      return (showMap(), true);
    }
    return (showAscend(), true);
  }
  if (mode === "ascend") return (newRun(it.id), true);
  if (mode === "map") {
    const n = it.node;
    if (n.kind === "shrine") return (showShrine(), true);
    if (n.kind === "vault") return (showVault(), true);
    return (start(false, null, n), true);
  }
  if (mode === "shrine") {
    const draft = run.pray(it.id);
    ledger.recordNight(
      run,
      { kind: "shrine", act: run.act },
      { cleared: true },
    );
    saveRun();
    if (draft?.length)
      showDraft(draft, "Blood pact", "Choose a legendary relic");
    else showMap();
    return true;
  }
  if (mode === "relicdraft") {
    run.take(it.id);
    ledger.check({ kind: "run", run });
    saveRun();
    return (showMap(), true);
  }
  if (mode === "vault") {
    if (it.item === "leave") {
      run.leaveVault();
      ledger.recordNight(
        run,
        { kind: "vault", act: run.act },
        { cleared: true },
      );
      saveRun();
      return (showMap(), true);
    }
    if (it.off) return true;
    if (run.buy(it.item)) {
      tone(660, 990, 0.3);
      if (it.item === "reroll") vault.stock = run.stock(++vault.rolls);
      ledger.check({ kind: "run", run });
      saveRun();
    }
    return (showVault(true), true);
  }
  if (mode === "nightresult") return (showMap(), true);
  if (mode === "runover") return (showAscend(), true);
  if (mode === "observatory") {
    if (!it.off && ledger.buy(it.talent.id)) {
      tone(523, 1046, 0.4);
      const feats = ledger.check({ kind: "meta" });
      ledger.save();
      const at = selection;
      showObservatory(
        feats
          .map((f) => "<br><span class=toast>Feat · " + esc(f.name) + "</span>")
          .join(""),
      );
      selection = at;
      drawList();
      $("stones").textContent = "◆ " + ledger.stones;
    }
    return true;
  }
  if (mode === "feats") return (home(), true);
  return false;
}
$("nights").onclick = () => view && showNights();
$("observatory").onclick = () => showObservatory();
$("feats").onclick = showFeats;

$("hunt").onclick = () => start(false, new Hunt(arena, school));
$("start").onclick = () => start();
$("daily").onclick = () => start(true);
if (!native && location.protocol.startsWith("http"))
  fetch("/health")
    .then((r) => r.json())
    .then((d) => {
      if (d.moonfall === 2) {
        $("online").hidden = false;
        if (invited) $("online").textContent = "Join " + invite;
      }
    })
    .catch(() => {});
$("online").onclick = () => {
  overlay(
    "room",
    "Private royale",
    "Gather mages",
    'Equipped inscriptions play at rank 1.<br>Enter a six-character room code to join friends, or leave it empty to host.<br>Gamepad • X adds a digit, up/down changes it, Y deletes.<br><br><input id="joincode" maxlength="6" autocomplete="off" aria-label="Room code" placeholder="ROOM CODE"><br><select id="roomSize" aria-label="Host format"><option value="0">Royale · 16</option><option value="1">1v1 · Duel</option><option value="3">3v3 · Triad</option></select>',
    "Host room",
  );
  $("again").disabled = !view;
  $("joincode").oninput = () => {
    $("again").textContent = $("joincode").value.trim()
      ? "Join room"
      : "Host room";
  };
  if (invited) {
    $("joincode").value = invite;
    $("joincode").oninput();
  }
};
function fail(reason) {
  disconnect();
  overlay(
    "finished",
    "Private royale",
    "Room closed",
    reason,
    "Find another room",
  );
}
let warmToken = 0,
  warmed;
async function connect() {
  const size=Number($("roomSize").value);
  const code = $("joincode").value.trim().toUpperCase();
  if (code && !/^[A-F0-9]{6}$/.test(code)) {
    $("joincode").focus();
    $("again").textContent = "Use 6 hex digits";
    return;
  }
  try {
    ctx ??= new AudioContext();
    ctx.resume();
  } catch {}
  if (!view) return;
  if (warmed !== compact) {
    const token = ++warmToken;
    overlay(
      "warming",
      "Private royale",
      "Preparing arena",
      "Loading spell effects and fighters before joining…",
      "Loading",
    );
    $("again").disabled = true;
    await new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(resolve)),
    );
    if (mode !== "warming" || token !== warmToken) return;
    try {
      await view.warm(new Match(school, () => 0.42, arena), compact);
      warmed = compact;
    } catch {
      return fail("Could not prepare graphics. Try Deck quality.");
    }
    if (mode !== "warming" || token !== warmToken) return;
  }
  const sock = (ws = new WebSocket(
    (location.protocol === "https:" ? "wss://" : "ws://") +
      location.host +
      "/arena",
  ));
  online = true;
  trial = "";
  match = null;
  lastSent = 0;
  overlay(
    "wait",
    "Private royale",
    "Connecting",
    "Opening the arena…",
    "Waiting",
  );
  $("again").disabled = true;
  sock.onopen = () =>
    sock.send(
      JSON.stringify({
        type: "join", size,
        code,
        arena,
        school,
        schoolId: student.school,
        heroId:student.heroId,
        rig: student.rig,
        runes: book.slots,
      }),
    );
  sock.onclose = () => {
    if (ws === sock)
      fail("Connection lost. You can host a new room or play offline.");
  };
  sock.onmessage = (e) => {
    if (ws !== sock) return;
    const data = JSON.parse(e.data);
    if (data.type === "error") return fail(data.reason);
    if (data.type === "lobby") {
      lobby = data;
      overlay(
        "lobby",
        arenas[data.arena].name,
        "Room " + data.code,
        data.count +
          " of "+(data.size*2||16)+" joined. "+(data.size?"Team "+(data.id%2+1)+" · Alternating seats. ":"")+"Share this code with friends on the same server. Empty slots become AI mages.",
        data.host ? "Begin match" : "Waiting for host",
      );
      $("again").disabled = !data.host;
      const url = new URL(location.pathname, location.origin);
      url.searchParams.set("room", data.code);
      const share = document.createElement("button");
      share.textContent = "Copy invite link";
      share.onclick = async () => {
        try {
          await navigator.clipboard.writeText(url.href);
          share.textContent = "Invite copied";
        } catch {
          const input = document.createElement("input");
          input.value = url.href;
          input.readOnly = true;
          input.className = "link";
          share.replaceWith(input);
          input.select();
        }
      };
      $("copy").append(share);
    } else if (data.type === "starting") {
      overlay(
        "wait",
        "Private royale",
        "Prepare",
        "Entering the arena in three seconds…",
        "Waiting",
      );
      $("again").disabled = true;
    } else if (data.type === "state") {
      const first = !match;
      if (first) {
        match = { events: [] };
        motion = new MotionBuffer();
      } else netPrev = { ...match.me, time: match.time };
      motion.receive(data, performance.now());
      Object.assign(match, data);
      match.me = data.mages[lobby.id];
      match.echo = match.me.echo;
      if (first) {
        netPrev = null;
        resume();
      }
    } else if (data.type === "events" && match) match.events = data.events;
    else if (data.type === "result" && match) {
      Object.assign(match.me, data);
      match.time = data.time;
      match.cause = data.cause;
      match.place = data.place;
      end();
    }
  };
}

$("guide").onclick = help;
$("back").onclick = home;
$("again").onclick = () => {
  if (mode === "room") return connect();
  if (mode === "lobby" && lobby?.host)
    return ws.send(JSON.stringify({ type: "start" }));
  if (mode === "paused" || mode === "leave") return resume();
  if (mode === "draft") {
    hunt.gifts.push(hunt.choices[selection]);
    return start(false, hunt);
  }
  if (nightAction()) return;
  if (mode === "end" && travel) return travel();
  if (mode === "end")
    return hunt ? start(false, new Hunt(arena, school)) : start(!!trial,null,null,match.expedition);
  if (mode === "finished") return $("online").click();
  if (mode === "guide") home();
};
$("audio").onclick = () => {
  $("audio").textContent = (sound = !sound) ? "Sound on" : "Sound off";
};
document.addEventListener("click", () => {
  if (sound) click.play().catch(() => {});
});
function confirmAction() {
  if (mode === "home") start();
  else if (mode !== "live") $("again").click();
}
onkeydown = (e) => {
  if (plates.open || e.target.id === "openFieldGuide" && ["Enter","Space"].includes(e.code)) return;
  if (book.open || market.open) return;
  // Escape exits practice and opens a dialog. Do not dismiss it on the same keypress.
  if (e.code === "Escape" && mode === "live" && match.practice)
    e.preventDefault();
  if (e.target.id === "joincode" && e.code !== "Escape" && e.code !== "Enter")
    return;
  if (e.code === "Space" || e.code === "Enter") e.preventDefault();
  if (e.repeat) return;
  keys[e.code] = true;
  if (mode === "live") {
    if (e.code === "KeyG") pending.invoke = true;
    if (e.code === "KeyQ") pending.swap = e.shiftKey ? -1 : 1;
    if (e.code === "KeyR") pending.crown = true;
    if (e.code === "KeyE") pending.nova = true;
    if (e.code === "Space") pending.blink = true;
    if (e.code === "KeyF") pending.fire = true;
  }
  if (
    LISTS.has(mode) &&
    ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)
  ) {
    selection += ["ArrowUp", "ArrowLeft"].includes(e.code) ? -1 : 1;
    redraw();
  }
  if (e.code === "Escape")
    !["live", "paused", "leave"].includes(mode) ? home() : pause();
  if (e.code === "Enter")
    document.activeElement?.matches("button:focus-visible") &&
    mode !== "live" &&
    !document.activeElement.closest("[hidden]")
      ? document.activeElement.click()
      : confirmAction();
  if (mode === "home") {
    if (e.code === "ArrowUp") choose(arena - 1);
    if (e.code === "ArrowDown") choose(arena + 1);
    if (e.code === "KeyH") $("hunt").click();
    if (e.code === "KeyN") $("nights").click();
    if (e.code === "KeyO") $("observatory").click();
    if (e.code === "KeyK") $("feats").click();
    if (e.code === "KeyT") start(true);
    if (e.code === "ArrowRight") cycle(1);
    if (e.code === "ArrowLeft") cycle(-1);
  }
  if (mode === "home" && e.code === "KeyP" && !$("online").hidden)
    $("online").click();
  if (e.code === "KeyM") $("audio").click();
};
onkeyup = (e) => (keys[e.code] = false);
function suspend() {
  if (mode === "live") pause();
  if (ctx?.state === "running") ctx.suspend().catch(()=>{});
}
document.addEventListener("visibilitychange",()=>{
  if(document.hidden) suspend();
  else if(ctx?.state==="suspended") ctx.resume().catch(()=>{});
});
if(native){
  plugins.App.addListener("appStateChange",({isActive})=>{
    if(!isActive) suspend();
    else ctx?.resume().catch(()=>{});
  });
  plugins.App.addListener("backButton",()=>{
    const modal=document.querySelector("dialog[open]");
    if(modal) (modal.querySelector("[data-close]")||$("cancelRune")).click();
    else if(mode==="live" || mode==="paused") pause();
    else if(mode==="home") plugins.App.minimizeApp();
    else $("back").click();
  });
}
onblur = () => {
  keys = {};
  firing = false;
  if (mode === "live") pause();
};
onpointermove = (e) => {
  if (mode !== "live") return;
  if (e.pointerType === "mouse") {
    mouse = [e.clientX, e.clientY];
    touch = false;
    $("touch").hidden = true;
  }
  if (finger === e.pointerId) {
    joy = [e.clientX - ox, e.clientY - oy];
    const size = Math.hypot(...joy);
    if (size < 8) joy = [0, 0];
    const k = Math.min(1, 36 / (size || 1));
    $("stick").style.setProperty("--x", joy[0] * k + "px");
    $("stick").style.setProperty("--y", joy[1] * k + "px");
  }
};
let pending = {},
  ox,
  oy,
  held = new Map();
onpointerdown = (e) => {
  if (mode !== "live") return;
  if (e.pointerType === "mouse") {
    if (!e.button) {
      firing = true;
      pending.fire = true;
      mouse = [e.clientX, e.clientY];
    }
  } else {
    touch = true;
    mouse = null;
    $("touch").hidden = false;
    if (e.clientX < innerWidth * 0.5 && !e.target.closest("button")) {
      ox = e.clientX;
      oy = e.clientY;
      finger = e.pointerId;
      $("stick").style.cssText =
        "left:" + ox + "px;top:" + oy + "px;transform:translate(-50%,-50%)";
    }
    let key = { tf: "KeyF", tn: "KeyE", tb: "Space" }[e.target.id];
    if (key) {
      pending[{ Space: "blink", KeyE: "nova", KeyF: "fire" }[key]] = true;
      keys[key] = true;
      held.set(e.pointerId, key);
    }
    if (e.target.id === "ti") pending.invoke = true;
    if (e.target.id === "ts") pending.swap = 1;
    if (e.target.id === "tr") pending.crown = true;
    if (e.target.id === "tp") pause();
  }
};
onpointerup = onpointercancel = (e) => {
  if (e.pointerType === "mouse") firing = false;
  else if (e.pointerId === finger) {
    joy = [0, 0];
    finger = null;
    $("stick").style.cssText = "";
  } else if (held.has(e.pointerId)) {
    keys[held.get(e.pointerId)] = false;
    held.delete(e.pointerId);
  }
};
function controls() {
  let down = (n) => pad?.buttons[n]?.pressed,
    axis = (n) => (Math.abs(pad?.axes[n] || 0) > 0.2 ? pad.axes[n] : 0);
  let x = axis(0) || joy[0] || +!!keys.KeyD - !!keys.KeyA,
    z = axis(1) || joy[1] || +!!keys.KeyS - !!keys.KeyW;
  let ax = axis(2),
    az = axis(3);
  if (mouse && !ax && !az && !keys.KeyF && !down(7)) {
    let [u, v] = view.project(match.me.x, 1.12, match.me.z);
    ax = (mouse[0] * c.canvas.width) / innerWidth - u;
    az = ((mouse[1] * c.canvas.height) / innerHeight - v) / 0.668;
  }
  return {
    x,
    z,
    ax,
    az,
    fire: keys.KeyF || down(7) || firing,
    blink: keys.Space || down(1),
    nova: keys.KeyE || down(2),
  };
}
function frame(now) {
  let dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (__TEST__ && window.qaHold) {
    requestAnimationFrame(frame);
    return;
  }
  pad = Array.from(navigator.getGamepads?.() || []).find(Boolean);
  if (!pad) {
    if (previous.length) {
      $("daily").textContent = "Daily trial";
      $("online").textContent = "Private room";
    }
    previous = [];
    if (mode === "home" && $("guide").textContent !== "How to play")
      $("guide").textContent = "How to play";
  }
  if(market.open){requestAnimationFrame(frame);return;}
  if (pad) {
    let hit = (n) => pad.buttons[n]?.pressed && !previous[n];
    if (plates.open) {
      if (hit(1)) plates.close();
      else plates.pad(hit);
      previous = pad.buttons.map((a) => a.pressed);
      requestAnimationFrame(frame);
      return;
    } else if (mode === "home" && (book.open || hit(10))) {
      book.pad(hit);
      previous = pad.buttons.map((a) => a.pressed);
      requestAnimationFrame(frame);
      return;
    }
    if (mode === "home") {
      if (hit(4)) heroes.step(-1);
      if (hit(14)) cycle(-1);
      if (hit(5)) heroes.step(1);
      if (hit(15)) cycle(1);
      if (hit(12)) choose(arena - 1);
      if (hit(13)) choose(arena + 1);
      if (hit(11)) {
        $("armoryOpen").click();
        previous = pad.buttons.map((a) => a.pressed);
        requestAnimationFrame(frame);
        return;
      }
      if (hit(6) && !$("online").hidden) $("online").click();
      else if (hit(7)) $("hunt").click();
      else if (hit(3)) help();
      else if (hit(2)) start(true);
      else if (hit(8)) quality(!compact);
      else if (hit(9)) $("nights").click();
    }
    if (LISTS.has(mode) && (hit(12) || hit(13) || hit(14) || hit(15))) {
      selection += hit(12) || hit(14) ? -1 : 1;
      redraw();
    }
    if (mode === "room") {
      const input = $("joincode");
      if (hit(3)) input.value = input.value.slice(0, -1);
      if (hit(2) && input.value.length < 6) input.value += "0";
      if ((hit(12) || hit(13)) && input.value.length) {
        const last = parseInt(input.value.at(-1), 16) || 0;
        input.value =
          input.value.slice(0, -1) +
          ((last + (hit(12) ? 1 : 15)) % 16).toString(16).toUpperCase();
      }
      if (hit(2) || hit(3) || hit(12) || hit(13)) input.oninput();
    }
    if (mode === "live") {
      if (hit(4)) pending.swap = -1;
      if (hit(5)) pending.swap = 1;
      if (hit(3)) pending.invoke = true;
      if (hit(6)) pending.crown = true;
    }
    if (hit(0)) confirmAction();
    if (hit(9) && mode !== "home") pause();
    if (hit(1) && mode !== "live") home();
    previous = pad.buttons.map((a) => a.pressed);
    if (mode === "home") {
      $("daily").textContent = "X · Trial";
      $("online").textContent = "LT · Room";
    }
    if (mode === "home" && !$("guide").textContent.startsWith("LB/"))
      $("guide").textContent = "LB/RB Hero · RS Kit · A Play · Y Guide";
  }
  if (mode === "live") {
    let W = Math.round(
        Math.min(
          innerWidth * (compact ? 1 : Math.min(1.5, devicePixelRatio)),
          compact ? 960 : 1600,
          (1500 * innerWidth) / innerHeight,
        ),
      ),
      H = Math.round((W * innerHeight) / innerWidth);
    if (c.canvas.width !== W || c.canvas.height !== H) {
      c.canvas.width = W;
      c.canvas.height = H;
    }
    let input = controls(),
      m = match.me,
      before = netPrev || m,
      cd = before.cd,
      hp = before.hp,
      n = before.nova,
      b = before.blink,
      t = online ? (before.time ?? match.time) : match.time,
      beforeInvoke = before.invokeCd,
      charge = before.charge;
    if (online) {
      motion.sample(now);
      if (ws.readyState === 1 && now - lastSent >= 32) {
        let v = { ...input, ...pending },
          d = Math.hypot(v.ax, v.az) || 1;
        ws.send(
          JSON.stringify({ ...v, ax: v.ax / d, az: v.az / d, type: "input" }),
        );
        lastSent = now;
        pending = {};
      }
      netPrev = null;
    } else {
      for (const k of ["fire", "blink", "nova"])
        if (input[k]) pending[k] = true;
      // Hitstop and slow motion stretch the solo clock only.
      debt += dt * view.timeScale(dt);
      while (debt >= 1 / 60) {
        match.tick(1 / 60, { ...input, ...pending });
        pending = {};
        debt -= 1 / 60;
      }
    }
    if (match.heroGoal && !match.goalMet && match.heroGoal.done(match)) {
      match.goalMet=true;
      match.event("Trial cleared · +" + match.heroGoal.bonus + " at finish");
      tone(440,880,.45);
      pulse("MEDIUM");
    }
    $("ti").hidden = !m.rune;
    if (m.rune) {
      const trigger = $("ti");
      if (trigger.dataset.uid !== m.rune.uid) {
        const image = document.createElement("canvas");
        image.width = image.height = 96;
        image.getContext("2d").drawImage(icon(m.rune.uid, 96), 0, 0);
        trigger.replaceChildren(image, document.createElement("span"));
        trigger.dataset.uid = m.rune.uid;
        trigger.setAttribute("aria-label", "Invoke " + m.rune.label);
      }
      trigger.lastChild.textContent =
        m.invokeCd > 0 ? m.invokeCd.toFixed(1) : "Rune";
    }
    $("ti").disabled = !!m.invokeCd || m.charge < 25;
    if (m.invokeCd > (beforeInvoke || 0)) {
      tone(330, 990, 0.24, 0.06, "triangle");
      tone(660, 330, 0.5, 0.05);
    } else if (charge > m.charge) {
      tone(70, 34, 1, 0.2);
      tone(1250, 280, 0.85, 0.08, "triangle");
    }
    if (charge < 100 && m.charge >= 100) {
      pulse("LIGHT");
      tone(660, 880, 0.5);
      tone(990, 1320, 0.6);
    }
    if (!$("touch").hidden)
      $("tr").textContent =
        m.charge >= 100 ? "Crown" : Math.floor(m.charge) + "%";
    if (m.cd > cd) tone([900, 370, 640][m.type], 85, 0.22, 0.052, "triangle");
    if (m.hp < hp - 3) {
      tone(130, 34, 0.31, 0.12, "triangle");
      pad?.vibrationActuator
        ?.playEffect?.("dual-rumble", {
          duration: 80,
          strongMagnitude: 0.3,
          weakMagnitude: 0.45,
        })
        ?.catch(() => {});
    }
    if (m.nova > n) tone(90, 820, 0.7, 0.12);
    if (m.blink > b) tone(380, 1160, 0.27);
    if (m.convergences > (match.lastConvergence || 0)) {
      match.lastConvergence = m.convergences;
      tone(180, 36, 0.5, 0.15, "triangle");
      for (const f of [587, 880, 1175]) tone(f * 0.92, f, 0.82, 0.042);
    }
    if (m.echoNovas > (match.lastEchoNova || 0)) {
      match.lastEchoNova = m.echoNovas;
      tone(520, 65, 0.58, 0.08, "triangle");
    }
    if(match.lessons?.complete&&!match.oathSound){
      match.oathSound=true;
      tone(392,784,.45,.06,"triangle");
      tone(587,1174,.65,.04);
    }
    if (m.combo > (match.lastCombo || 0)) {
      tone(370, 740, 0.29, 0.06, "triangle");
      tone(553, 1106, 0.38, 0.046);
      match.lastCombo = m.combo;
    }
    if (m.kills > (match.lastKill || 0)) {
      tone(220, 440, 0.7, 0.08);
      tone(329, 659, 0.55, 0.06);
      match.lastKill = m.kills;
    }

    if (Math.floor(t * 2) !== Math.floor(match.time * 2)) {
      let j = Math.floor(match.time * 2);
      let f = [146.83, 220, 293.66, 349.23, 329.63, 220, 174.61, 196][j % 8];
      tone(f, f * 0.99, 1.25, 0.019);
      if (j % 4 === 0) tone(j % 16 < 8 ? 73.42 : 58.27, 54, 2.8, 0.07);
    }
    match.aim = input.ax || input.az ? Math.atan2(input.ax, input.az) : null;
    view.render(match, W, H, dt, compact);
    paint(
      c,
      match,
      view.project,
      pad,
      mouse && mouse.map((x) => (x * W) / innerWidth),
    );
    if (match.place) end();
  }
  requestAnimationFrame(frame);
}
makeWorld($("world"))
  .then((v) => {
    view = v;
    heroes.sync();
    if (book.open) book.draw();
    if (mode === "room") $("again").disabled = false;
    $("start").disabled = $("hunt").disabled = $("nights").disabled = false;
    select(student.school);
    if (book.open) book.show();
    requestAnimationFrame(frame);
  })
  .catch((e) => {
    console.error(e);
    $("start").textContent = "WebGL 2 required";
    $("desc").textContent = e.message;
  });
if (__TEST__)
  window.qa = {
    review(index, width) {
      return reviewRun(view, index, width);
    },
    stage(round) {
      const run = new Hunt(0, round - 1);
      while (run.round < round) run.gifts.push(run.choices[0]);
      const arena = run.enter(() => 0.5);
      Object.assign(arena.me, { x: -1.9, z: 1, yaw: 0 });
      Object.assign(arena.mages[8], { x: 1.9, z: 0, yaw: 0, windup: 1 });
      arena.castCrown(arena.me, 0, 0);
      for (let i = 0; i < 3; i++)
        arena.shots.push({ type: i, ax: 1, az: 0, x: (i - 1) * 3, z: 3 });
      for (let i = 0; i < 3; i++) view.render(arena, 1248, 720, 0.06);
      return view.capture(0, 5.1, 6.6).png;
    },
    film(i) {
      if (i === 0) {
        let seed = 144;
        match = new Match(
          0,
          () => (seed = (seed * 16807) % 2147483647) / 2147483647,
        );
      }
      let a = { z: -1, fire: true, nova: i === 33, blink: i === 15 };
      for (let k = 0; k < 4; k++) match.tick(1 / 60, a);
      view.render(match, 832, 480, 1 / 15);
      return {
        ...view.capture(0, 5, 31 - i * 0.34),
        action: a,
        hp: match.me.hp,
        kills: match.me.kills,
      };
    },
    get match() {
      return match;
    },
    get feel() {
      return view.feel;
    },
    // Deterministic capture for the VFX pass: hold the loop, step the match
    // and its renderer together, then read the frame back with the HUD.
    hold(on) {
      window.qaHold = on;
    },
    step(n, input = {}, dt = 1 / 60) {
      const W = c.canvas.width,
        H = c.canvas.height;
      for (let i = 0; i < n; i++) {
        let scaled = dt * view.timeScale(dt);
        match.tick(scaled, input);
        input = {
          ...input,
          invoke: false,
          nova: false,
          blink: false,
          crown: false,
        };
        match.aim = null;
        view.render(match, W, H, dt);
      }
      paint(c, match, view.project, null, null);
      return this.snap();
    },
    snap() {
      const world = $("world"),
        out = document.createElement("canvas");
      out.width = c.canvas.width;
      out.height = c.canvas.height;
      const g = out.getContext("2d");
      g.drawImage(world, 0, 0, out.width, out.height);
      g.drawImage(c.canvas, 0, 0);
      return out.toDataURL("image/jpeg", 0.9);
    },
    get run() {
      return run;
    },
    ledger,
    save: saveRun,
    pick(i) {
      selection = i;
      redraw();
    },
    get mode() {
      return mode;
    },
    start,
    home,
  };
