import { reviewRun } from "./live-review.js";
import { grimoire } from "./book.js";
const book = grimoire((canvas, rig, angle) =>
  view?.portrait(canvas, rig, school, angle),
);
import { Hunt } from "./hunt.js";
import { acts, stages, createStage, track, rate } from "./campaign.js";
import {
  loadProfile,
  saveProfile,
  level as levelOf,
  unlocked,
  record,
  recordSkirmish,
  completeTutorial,
} from "./profile.js";
import { createTutorial } from "./tutorial.js";
import { loadoutMoves, talentMods } from "./skilltree.js";
import { createArcanum } from "./arcanum.js";
import { createMatrixLayer } from "./matrix.js";
// The player's equipped moves and talents travel into every solo fight.
const kit = () => ({
  loadout: loadoutMoves(profile),
  talents: talentMods(profile),
});
let profile = loadProfile(),
  campaign = null,
  coach = null,
  coachShown = -1;
let hunt,
  selection = 0;
const invite = new URLSearchParams(location.search).get("room")?.toUpperCase();
const invited = /^[A-F0-9]{6}$/.test(invite || "");
import { MotionBuffer } from "./interpolate.js";
let motion = new MotionBuffer();
import { Match, spells, colors, arenas, crowns } from "./sim.js";
import { makeWorld } from "./world.js";
import { paint, sigil } from "./hud.js";
import { files } from "./resources.js";
import { createAudio } from "./audio.js";
import { titleSky } from "./titlefx.js";
const sfx = createAudio();
const $ = (id) => document.getElementById(id),
  c = $("hud").getContext("2d");
// The sky rests under overlays and dialogs so their backdrop blur stays cheap.
const sky = titleSky(
  $("menu"),
  () => !$("overlay").hidden || $("book").open || mode !== "home",
);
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
wins = profile.wins || 0;
played = profile.played || 0;
let click = new Audio("data:audio/wav;base64," + files.click2);
click.volume = 0.26;
// Every voice now runs through one compressed, reverberant bus (audio.js).
function tone(f, end, d = 0.22, v = 0.07, wave = "sine") {
  if (sound) sfx.tone(f, end, d, v, wave);
}
function select(i) {
  school = (i + 3) % 3;
  sky.tint(colors[school]);
  [...$("schools").children].forEach((b, j) => {
    b.classList.toggle("selected", school === j);
    b.setAttribute("aria-pressed", school === j);
  });
  $("desc").textContent =
    spells[school].label +
    "  ·  " +
    [
      "Slow enemies with each strike",
      "Set enemies ablaze",
      "Arc between nearby enemies",
    ][school];
}
for (let i = 0; i < 3; i++) {
  let b = document.createElement("button"),
    a = document.createElement("canvas");
  a.width = a.height = 144;
  sigil(a.getContext("2d"), i, 144);
  b.append(a, ["Frost", "Ember", "Storm"][i]);
  b.style.setProperty("--ink", colors[i]);
  b.onclick = () => select(i);
  $("schools").append(b);
}
let arena = 0,
  compact = false,
  online = false,
  ws = null,
  lobby = null,
  lastSent = 0,
  trial = "",
  day = "",
  netPrev = null;
const arenaOpen = (n) => unlocked(profile).arenas.includes(n);
function choose(n) {
  arena = (n + 3) % 3;
  const open = arenaOpen(arena);
  $("realm").textContent = (open ? "" : "🔒 ") + arenas[arena].name;
  $("detail").textContent = open
    ? arenas[arena].detail
    : "Clear Act " + arena + " of The Path to unlock this arena.";
  if (view) refreshMenu();
}
function nextStage() {
  return Math.min(unlocked(profile).stage, stages.length - 1);
}
function refreshMenu() {
  const u = unlocked(profile),
    lv = levelOf(profile.xp),
    n = nextStage(),
    stars = Object.values(profile.stars).reduce((a, b) => a + b, 0),
    ready = !!view;
  $("start").disabled = !ready;
  $("start").textContent = !ready
    ? "Awakening…"
    : !profile.tutorial
      ? "Begin your training"
      : profile.cleared.length >= stages.length
        ? "The Path · Replay"
        : "Continue · " + stages[n].id + " " + stages[n].title;
  $("hunt").disabled = !ready || !u.hunt;
  $("hunt").title = u.hunt ? "" : "Clear stage 1-4 to unlock";
  $("daily").disabled = !u.daily;
  $("daily").title = u.daily ? "" : "Finish the training to unlock";
  $("skirmish").disabled = !ready || !arenaOpen(arena);
  $("pathBtn").disabled = !profile.tutorial;
  $("arcanumBtn").disabled = !profile.tutorial;
  $("library").disabled = !u.grimoire;
  if (!u.grimoire) $("library").textContent = "Grimoire · clear stage 1-2";
  else if ($("library").textContent.includes("clear"))
    $("library").textContent = "Grimoire · 722";
  $("profile").innerHTML =
    "Level <b>" +
    lv.level +
    "</b> &nbsp;·&nbsp; ★ <b>" +
    stars +
    "</b> / " +
    stages.length * 3 +
    " &nbsp;·&nbsp; ◈ <b>" +
    (profile.shards || 0) +
    "</b>" +
    '<span class="xp"><i style="width:' +
    Math.round((100 * lv.into) / lv.need) +
    '%"></i></span>';
  $("record").textContent = wins + " victories  /  " + played + " matches";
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
choose(0);
function disconnect() {
  const old = ws;
  ws = null;
  online = false;
  lobby = null;
  netPrev = null;
  old?.close();
}
function home() {
  if (typeof arcanum !== "undefined" && arcanum.isOpen) arcanum.close();
  hunt = null;
  campaign = null;
  coach = null;
  $("coach").hidden = true;
  $("path").hidden = true;
  $("map").hidden = true;
  disconnect();
  trial = "";
  $("again").disabled = false;
  $("guide").textContent = "How to play";
  mode = "home";
  document.title = "Moonfall • The Last Magus";
  sfx.stopAmbience();
  if (sound) sfx.titlePad(true);
  $("menu").hidden = false;
  $("overlay").hidden = $("touch").hidden = true;
  $("record").textContent = wins + " victories  /  " + played + " matches";
  select(school);
  choose(arena);
}
home();
function overlay(type, sub, title, copy, action) {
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
  // Results take the tone of the outcome; the card re-enters each time.
  const said = String(title) + " " + String(sub);
  $("overlay").dataset.tone = /Fallen/.test(said)
    ? "loss"
    : /Last Magus|Trial passed|moon is yours|conquered|ready|Victory/.test(said)
      ? "win"
      : "";
  const card = $("overlay").firstElementChild;
  card.style.animation = "none";
  void card.offsetWidth;
  card.style.animation = "";
  $("back").hidden = type === "guide";
  $("map").hidden = true;
  $("coach").hidden = true;
}
function help() {
  overlay(
    "guide",
    "Field guide",
    "Outlast the circle",
    "Outlast 15 rivals inside the eclipse. Green shards heal, gold raises spell power. Break pillars to open sightlines. Time Nova within 2.8 m of an incoming bolt to send it back.<br><br>Eclipse Hunt (H / RT) spans three arenas. Survive each Warden and choose a relic with up/down and Enter or A. One loss ends the hunt.<br><br>Move with WASD or the left stick. Aim with mouse or right stick. Hold left click or RT to cast. Hold F or use RT with a centered stick for auto-aim.<br><br>Q / RB switches spells. Hit a marked rival with another school within 3s to trigger a combo. Space / B blinks and leaves a casting echo. E / X fires a protective Nova.<br><br>Deal damage or hold a gold seal alone for 1.25s. At full charge press R / LT for your school’s Crown. Esc / Menu pauses solo. On touch, drag left and hold Cast.",
    "Return",
  );
}
function resume() {
  pending = {};
  mode = "live";
  sfx.titlePad(false);
  if (sound && match) sfx.ambience(match.arena);
  $("home")
    .querySelectorAll("button")
    .forEach((b) => b.blur());
  $("overlay").hidden = $("menu").hidden = $("path").hidden = true;
  $("coach").hidden = !coach || coach.done;
  coachShown = -1;
  $("touch").hidden = !touch || !!pad;
  for (let i = 0; i < 4; i++)
    if ($("m" + i)) $("m" + i).hidden = !match?.me?.moves?.[i];
  mouse = null;
  last = performance.now();
  debt = 0;
}
function randomDay(seed) {
  let v = Number(seed.replaceAll("-", ""));
  return () => (v = (v * 16807) % 2147483647) / 2147483647;
}
function wake() {
  ctx = sfx.wake();
}
function startTutorial() {
  if (!view) return;
  wake();
  hunt = campaign = null;
  trial = "";
  ({ match, coach } = createTutorial(
    class extends Match {
      constructor(a, b, c, d, opts) {
        super(a, b, c, d, { ...opts, ...kit() });
      }
    },
  ));
  if (book.rig >= 0) match.me.rig = book.rig;
  resume();
  tone(147, 294, 0.9);
}
function startStage(index) {
  if (!view) return;
  wake();
  hunt = coach = null;
  trial = "";
  campaign = { index, stage: stages[index] };
  match = createStage(stages[index], school, Math.random, kit());
  if (book.rig >= 0) match.me.rig = book.rig;
  if (book.rune && unlocked(profile).grimoire) match.me.rune = book.rune;
  resume();
  tone(147, 294, 0.9);
  tone(220, 440, 0.86);
}
function start(daily = false, run = null) {
  if (!view) return;
  wake();
  campaign = coach = null;
  trial = daily ? "daily" : "";
  day = new Date().toISOString().slice(0, 10);
  let random = daily ? randomDay(day) : Math.random;
  // Neighbouring dates share nearly the same first draw; skip past it so the
  // arena and omen really change from day to day.
  if (daily) for (let i = 0; i < 3; i++) random();
  hunt = run;
  match = hunt
    ? hunt.enter(Math.random, kit())
    : daily
      ? new Match(school, random, Math.floor(random() * 3), null, {
          omen: true,
          starfall: true,
          elites: 2,
          tactics: true,
          rivalHp: 1.12,
          mastery: true,
        })
      : new Match(school, random, arena, null, {
          ...kit(),
          rivalMoves: 1,
          rivalMoveTier: 2 + arena,
          omen: true,
          starfall: true,
          elites: 2,
          tactics: true,
          rivalHp: 1.12,
          mastery: true,
        });
  if (!daily && book.rig >= 0) match.me.rig = book.rig;
  if (!daily && book.rune) match.me.rune = book.rune;
  match.event((daily ? "Daily • " : "") + arenas[match.arena].name);

  resume();
  tone(147, 294, 0.9);
  tone(220, 440, 0.86);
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

  if (mode === "live")
    overlay(
      "paused",
      "Moonfall",
      "Paused",
      "Your match is suspended.<br>Choose Resume or press Esc to return.",
      "Resume",
    );
  else if (mode === "paused") resume();
}
function rewards(r) {
  const lv = levelOf(profile.xp);
  return (
    "<br><br>+" +
    r.xp +
    " XP" +
    (r.shards ? ' &nbsp;·&nbsp; <span class="shardgain">+' + r.shards + " ◈</span>" : "") +
    (r.levelUp ? " &nbsp;·&nbsp; <b>Level " + r.newLevel + "!</b>" : "") +
    '<span class="xpbar"><i style="width:' +
    Math.round((100 * lv.into) / lv.need) +
    '%"></i></span>' +
    r.unlocks.map((u) => '<span class="unlock">Unlocked · ' + u + "</span>").join("")
  );
}
function finishTutorial() {
  const r = completeTutorial(profile);
  saveProfile(profile);
  coach = null;
  overlay(
    "trained",
    "Training complete",
    "You are ready",
    "Move, cast, combine schools, Blink, Nova and Crown — that is the whole art. Now walk the Path: twelve trials across three arenas, each harder than the last." +
      rewards(r),
    "Begin stage 1-1",
  );
  $("back").hidden = false;
  tone(220, 880, 1.4, 0.15);
}
function finishStage() {
  const { stage, index } = campaign,
    win = match.place === 1 || match.objectiveWon,
    stars = win ? rate(stage, match) : 0,
    score =
      match.me.kills * 100 + Math.floor(match.me.damage) + match.me.combo * 40;
  const r = record(profile, stage, {
    won: win,
    stars,
    kills: match.me.kills,
    damage: match.me.damage,
    combo: match.me.combo,
    time: match.time,
    score,
  });
  wins = profile.wins;
  played = profile.played;
  saveProfile(profile);
  const next = win && index + 1 < stages.length;
  campaign.after = next ? index + 1 : index;
  overlay(
    "stageEnd",
    "Stage " + stage.id + " · " + acts[stage.act].name,
    win ? (index + 1 === stages.length ? "The moon is yours" : "Trial passed") : "Fallen",
    (win
      ? '<span class="stars">' + "★".repeat(stars) + "☆".repeat(3 - stars) + "</span><br>"
      : "Defeated by " + (match.cause || "the eclipse") + ".<br>") +
      stage.objective.label +
      (stage.starHint ? "<br><small>" + stage.starHint + "</small>" : "") +
      "<br>" +
      match.me.kills +
      " kills &nbsp;·&nbsp; " +
      match.me.combo +
      " combos &nbsp;·&nbsp; " +
      Math.floor(match.time) +
      " s" +
      rewards(r),
    next ? "Next · " + stages[index + 1].id + " " + stages[index + 1].title : win ? "Replay finale" : "Retry",
  );
  $("map").hidden = false;
}
function end() {
  if (coach) return finishTutorial();
  if (campaign) return finishStage();
  const skirmish =
    hunt && match.place === 1 && hunt.round < 3
      ? null
      : recordSkirmish(profile, {
          won: match.place === 1,
          kills: match.me.kills,
          combo: match.me.combo,
        });
  wins = profile.wins;
  played = profile.played;
  saveProfile(profile);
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
        Number(localStorage.getItem("moonfall.day." + day) || 0),
      );
      localStorage.setItem("moonfall.day." + day, best);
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
      drawRelics();
      tone(220, 880, 1.4, 0.15);
      return;
    }
  }
  const wasOnline = online;
  disconnect();
  const field = match.mages.filter((m) => !m.absent).length || 16;
  overlay(
    "end",
    "Placement  " + match.place + " / " + field,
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
      " combos" +
      extra +
      (skirmish ? rewards(skirmish) : ""),
    wasOnline ? "Return to title" : hunt ? "New hunt" : "Play again",
  );
  if (wasOnline) {
    mode = "finished";
    $("back").hidden = true;
  }
}
function drawRelics() {
  const list = hunt.choices;
  selection = (selection + list.length) % list.length;
  $("copy").innerHTML = list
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
$("hunt").onclick = () => start(false, new Hunt(arena, school));
$("skirmish").onclick = () => arenaOpen(arena) && start();
$("start").onclick = () => {
  if (!profile.tutorial) return startTutorial();
  if (profile.cleared.length >= stages.length) return openPath();
  openPath(nextStage());
};
$("daily").onclick = () => start(true);
$("pathBtn").onclick = () => openPath();
const arcanum = createArcanum({
  getProfile: () => profile,
  save: () => saveProfile(profile),
  onClose: () => {
    arcanum.close();
    home();
  },
});
$("arcanumBtn").onclick = () => {
  mode = "arcanum";
  $("menu").hidden = true;
  arcanum.open();
};
function openPath(brief) {
  mode = "path";
  $("menu").hidden = true;
  $("overlay").hidden = true;
  $("path").hidden = false;
  const u = unlocked(profile);
  $("pathStars").textContent =
    "★ " + Object.values(profile.stars).reduce((a, b) => a + b, 0) + " / " + stages.length * 3;
  $("acts").innerHTML = "";
  acts.forEach((act, a) => {
    const box = document.createElement("div"),
      list = stages.map((s, i) => [s, i]).filter(([s]) => s.act === a);
    box.className = "act" + (list[0][1] > u.stage ? " locked" : "");
    box.innerHTML =
      "<header><small>Act " + (a + 1) + " · " + arenas[act.arena].name + "</small><h3>" + act.name + "</h3><p>" + act.intro + "</p></header>";
    for (const [s, i] of list) {
      const b = document.createElement("button"),
        st = profile.stars[s.id] || 0;
      b.className = "node" + (i === u.stage && !profile.cleared.includes(s.id) ? " next" : "") + (profile.cleared.includes(s.id) ? " done" : "");
      b.disabled = i > u.stage;
      b.innerHTML = "<b>" + s.id + "</b><span>" + (i > u.stage ? "🔒 " : "") + s.title + "</span><em>" + "★".repeat(st) + "☆".repeat(3 - st) + "</em>";
      b.onclick = () => briefing(i);
      box.append(b);
    }
    $("acts").append(box);
  });
  $("brief").hidden = true;
  if (brief !== undefined) briefing(brief);
  else $("acts").querySelector(".node.next, .node:not(:disabled)")?.focus();
}
let briefed = 0;
function briefing(i) {
  briefed = i;
  const s = stages[i];
  mode = "brief";
  $("briefAct").textContent = "Stage " + s.id + " · " + acts[s.act].name;
  $("briefTitle").textContent = s.title;
  $("briefStory").textContent = s.story;
  const facts = [
    ["Objective", s.objective.label],
    ["Arena", arenas[s.arena].name],
    ["Rivals", s.rivals + (s.warden ? " · Warden" : "")],
    ["Eclipse", s.eclipse === false ? "Held back" : "Closes after " + (s.eclipseDelay ?? 9) + " s"],
    ["Stars", s.starHint || "Win to earn stars"],
    ["Best", "★".repeat(profile.stars[s.id] || 0) || "—"],
  ];
  $("briefFacts").innerHTML = facts.map(([k, v]) => "<li><b>" + k + "</b>" + v + "</li>").join("");
  $("brief").hidden = false;
  $("briefGo").focus();
}
$("briefGo").onclick = () => startStage(briefed);
$("briefBack").onclick = () => openPath();
$("pathClose").onclick = home;
$("map").onclick = () => openPath();
$("coachSkip").onclick = () => {
  if (!coach) return;
  coach.skip();
  finishTutorial();
};
if (location.protocol.startsWith("http"))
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
    'Enter a six-character room code to join friends, or leave it empty to host.<br>Gamepad • X adds a digit, up/down changes it, Y deletes.<br><br><input id="joincode" maxlength="6" autocomplete="off" aria-label="Room code" placeholder="ROOM CODE">',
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
    "Return to title",
  );
  $("back").hidden = true;
}
let warmToken = 0,
  warmed;
async function connect() {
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
    sock.send(JSON.stringify({ type: "join", code, arena, school }));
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
          " of 16 joined. Share this code with friends on the same server. Empty slots become AI mages.",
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
  if (mode === "trained") return startStage(0);
  if (mode === "stageEnd") return startStage(campaign.after);
  if (mode === "end")
    return hunt ? start(false, new Hunt(arena, school)) : start(!!trial);
  if (mode === "guide" || mode === "finished") home();
};
$("audio").onclick = () => {
  $("audio").textContent = (sound = !sound) ? "Sound on" : "Sound off";
  sfx.enabled = sound;
  if (mode === "home") sfx.titlePad(sound);
};
document.addEventListener("click", () => {
  if (sound) click.play().catch(() => {});
});
// Audio may only start after a gesture: the first touch on the title
// raises a slow, quiet chord under the moon.
const firstGesture = () => {
  sfx.wake();
  setTimeout(() => sound && mode === "home" && sfx.titlePad(true), 60);
  removeEventListener("pointerdown", firstGesture);
  removeEventListener("keydown", firstGesture);
};
addEventListener("pointerdown", firstGesture);
addEventListener("keydown", firstGesture);
let hoverAt = 0;
document.addEventListener("pointerover", (e) => {
  const b = e.target.closest?.("button:not(:disabled)");
  if (!b || !sound || e.pointerType !== "mouse" || performance.now() - hoverAt < 70) return;
  hoverAt = performance.now();
  sfx.ui("hover");
});
function confirmAction() {
  if (mode === "home") $("start").click();
  else if (mode === "brief") startStage(briefed);
  else if (mode === "path") document.activeElement?.click?.();
  else if (mode !== "live") $("again").click();
}
onkeydown = (e) => {
  if (book.open || mode === "arcanum") return;
  if (e.target.id === "joincode" && e.code !== "Escape" && e.code !== "Enter")
    return;
  if (e.code === "Space" || e.code === "Enter") e.preventDefault();
  if (e.repeat) return;
  keys[e.code] = true;
  if (mode === "live") {
    if (e.code === "KeyQ") pending.swap = e.shiftKey ? -1 : 1;
    if (e.code === "KeyR") pending.crown = true;
    if (e.code === "KeyE") pending.nova = true;
    if (e.code === "Space") pending.blink = true;
    if (e.code === "KeyF") pending.fire = true;
    const slot = ["Digit1", "Digit2", "Digit3", "Digit4"].indexOf(e.code);
    if (slot >= 0) pending.move = slot;
  }
  if (mode === "draft" && ["ArrowUp", "ArrowDown"].includes(e.code)) {
    selection += e.code === "ArrowUp" ? -1 : 1;
    drawRelics();
  }
  if (e.code === "Escape")
    mode === "brief"
      ? openPath()
      : !["live", "paused", "leave"].includes(mode)
        ? home()
        : pause();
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
    if (e.code === "KeyT") $("daily").click();
    if (e.code === "KeyK") $("skirmish").click();
    if (e.code === "ArrowRight") select(school + 1);
    if (e.code === "ArrowLeft") select(school - 1);
  }
  if (mode === "home" && e.code === "KeyP" && !$("online").hidden)
    $("online").click();
  if (e.code === "KeyM") $("audio").click();
};
onkeyup = (e) => (keys[e.code] = false);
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
    if (e.target.id === "ts") pending.swap = 1;
    if (/^m[0-3]$/.test(e.target.id)) pending.move = +e.target.id[1];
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
// Per-match presentation state: hit-stop, banners, flashes and the outro.
function feelOf(m) {
  return (m.feel ??= {
    stop: 0,
    outro: 0,
    outroLen: 0,
    win: false,
    damage: m.me?.damage || 0,
    level: m.me?.level || 0,
    banner: null,
    toast: null,
    flashes: [],
    fallen: new Set(),
    duel: false,
    eclipse: false,
    beat: 0,
    pulse: 0,
    hurt: 0,
    comboPop: 0,
    omen: false,
    steps: m.me?.moonsteps || 0,
  });
}
// The last moment of a match lingers: slow motion, the camera leans in and
// the moon answers the winner. Reduced motion keeps the pause, not the lens.
function beginOutro(F, now) {
  F.win = match.place === 1 || !!match.objectiveWon;
  F.outro = now;
  F.outroLen = F.win ? 2300 : 1700;
  F.title = F.win
    ? campaign
      ? "Trial Passed"
      : hunt && hunt.round < 3
        ? "Round Won"
        : "Last Magus"
    : "Fallen";
  F.sub = F.win
    ? "The moon answers"
    : match.cause
      ? "Felled by " + match.cause
      : "The eclipse takes another";
  if (sound) F.win ? sfx.victory() : sfx.defeat();
  if (F.win) document.title = "✦ " + F.title + " · Moonfall";
}
function outroPace(F, now) {
  const u = Math.min(1, (now - F.outro) / F.outroLen);
  return 0.28 + 0.5 * u * u;
}
function frame(now) {
  let dt = Math.min(0.1, (now - last) / 1000);
  last = now;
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
  if (pad) {
    let hit = (n) => pad.buttons[n]?.pressed && !previous[n];
    if (mode === "arcanum") {
      arcanum.pad(hit);
      previous = pad.buttons.map((a) => a.pressed);
      requestAnimationFrame(frame);
      return;
    }
    if (mode === "home" && (book.open || hit(10))) {
      book.pad(hit);
      previous = pad.buttons.map((a) => a.pressed);
      requestAnimationFrame(frame);
      return;
    }
    if (mode === "home") {
      if (hit(14) || hit(4)) select(school - 1);
      if (hit(15) || hit(5)) select(school + 1);
      if (hit(12)) choose(arena - 1);
      if (hit(13)) choose(arena + 1);
      if (hit(6) && !$("online").hidden) $("online").click();
      else if (hit(7)) $("hunt").click();
      else if (hit(3)) help();
      else if (hit(2)) $("daily").click();
      else if (hit(8)) quality(!compact);
    }
    if (mode === "draft" && (hit(12) || hit(13))) {
      selection += hit(12) ? -1 : 1;
      drawRelics();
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
      if (hit(6)) pending.crown = true;
      // D-pad up/right/down/left cast move slots 1-4.
      for (const [button, slot] of [[12, 0], [15, 1], [13, 2], [14, 3]])
        if (hit(button)) pending.move = slot;
    }
    if (hit(0)) confirmAction();
    if (hit(9)) pause();
    if (mode === "path") {
      const nodes = [...$("acts").querySelectorAll(".node:not(:disabled)")],
        k = nodes.indexOf(document.activeElement);
      if (hit(12) || hit(14)) nodes[Math.max(0, k - 1)]?.focus();
      if (hit(13) || hit(15)) nodes[Math.min(nodes.length - 1, k + 1)]?.focus();
    }
    if (hit(1) && mode === "brief") openPath();
    else if (hit(1) && mode !== "live") home();
    previous = pad.buttons.map((a) => a.pressed);
    if (mode === "home") {
      $("daily").textContent = "X · Trial";
      $("online").textContent = "LT · Room";
    }
    if (mode === "home" && !$("guide").textContent.startsWith("LB/"))
      $("guide").textContent = "LB/RB School · A Play · Y Guide";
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
      const F0 = feelOf(match);
      // Hit-stop freezes the simulation briefly; the outro runs it in slow motion.
      if (F0.stop > 0) F0.stop -= dt;
      else debt += dt * (F0.outro ? outroPace(F0, now) : 1);
      if (match.drawsMove === undefined) {
        // Moves play their Ability Matrix animation when the layer is up.
        match.drawsMove = (m, mv, ax, az, d) =>
          !online && matrixLayer.draws(match, m, mv, ax, az, d);
        matrixLayer.warm(match.mages.flatMap((a) => a.moves ?? []));
      }
      while (debt >= 1 / 60) {
        match.tick(1 / 60, { ...input, ...pending });
        pending = {};
        debt -= 1 / 60;
      }
    }
    const F = feelOf(match);
    // Hit-stop is kept for moments that matter, never for an ordinary hit, and
    // never in rooms, where the simulation is not ours to hold.
    const hold = (seconds) => {
      if (!online && !F.outro) F.stop = Math.max(F.stop, seconds);
    };
    if (sound) sfx.scene(match);
    if (charge > m.charge && sound) sfx.crown(m.type);
    if (charge < 100 && m.charge >= 100 && sound) sfx.crownReady();
    if (!$("touch").hidden)
      $("tr").textContent =
        m.charge >= 100 ? "Crown" : Math.floor(m.charge) + "%";
    if (sound) {
      if (m.cd > cd) sfx.cast(m.type);
      if (m.damage > F.damage + 0.5) sfx.hit(m.type, m.damage - F.damage >= 20);
      if (m.hp < hp - 3) sfx.hurt(hp - m.hp >= 20);
      if (m.hp > hp + 20 && m.hp > 0) sfx.pickup(true);
      if (m.level > F.level) sfx.pickup(false);
      if (m.nova > n) sfx.nova();
      if (m.blink > b) sfx.blink();
    }
    F.damage = m.damage;
    F.level = m.level;
    if (m.hp < hp - 3) {
      // The red wash rises at most three times a second (WCAG 2.3.1).
      if (match.time - (F.hurtAt ?? -9) > 0.34) {
        F.hurt = 1;
        F.hurtAt = match.time;
      }
      pad?.vibrationActuator
        ?.playEffect?.("dual-rumble", {
          duration: 80,
          strongMagnitude: 0.3,
          weakMagnitude: 0.45,
        })
        ?.catch(() => {});
    }
    if (m.combo > (match.lastCombo || 0)) {
      const name = match.events.find((e) => ["Thermal shock", "Conductive ice", "Plasma flare"].includes(e.text))?.text;
      if (sound) sfx.combo(name, m.chain || 1);
      F.comboPop = 1;
      hold(0.045);
      match.lastCombo = m.combo;
    }
    if ((m.moonsteps || 0) > F.steps) {
      if (sound) sfx.moonstep();
      hold(0.05);
    }
    F.steps = m.moonsteps || 0;
    if (match.star?.landed && !F.starLanded && Math.hypot(match.star.x - m.x, match.star.z - m.z) < 9) hold(0.06);
    F.starLanded = !!match.star?.landed;
    if (m.kills > (match.lastKill || 0)) {
      if (sound) sfx.kill();
      const victim = match.mages.find(
        (a) => a !== m && !a.hp && !F.fallen.has(a.i) && a.cause === m.name,
      );
      if (victim) {
        F.flashes.push({ x: victim.x, z: victim.z, age: 0, tint: colors[m.type] });
      }
      // A breath of hit-stop sells the elimination without hiding the fight.
      const streak = match.time < (m.streakUntil ?? 0) ? m.streak || 0 : 0;
      hold(victim?.warden ? 0.18 : streak >= 3 || victim?.elite ? 0.11 : 0.085);
      if (sound && streak > 1) sfx.streak(streak);
      match.lastKill = m.kills;
    }
    for (const a of match.mages) if (!a.hp) F.fallen.add(a.i);
    // Story beats: tonight's omen, the eclipse closing, the last two standing.
    if (match.omen && !F.omen && !coach) {
      F.omen = true;
      if (match.time < 3) {
        F.banner = { title: match.omen.name, sub: match.omen.text, age: 0, tint: match.omen.tint };
        if (sound) sfx.omen();
      }
    }
    if (
      match.eclipse !== false &&
      !F.eclipse &&
      match.time >= (match.eclipseDelay ?? 9) &&
      !coach
    ) {
      F.eclipse = true;
      F.banner = { title: "The Eclipse", sub: "The circle begins to close", age: 0, tint: "#ff8aa8" };
      if (sound) sfx.eclipse();
    }
    const field = match.mages.filter((a) => !a.absent).length;
    if (!F.duel && field >= 6 && match.alive === 2 && m.hp > 0 && !match.place) {
      F.duel = true;
      const rival = match.mages.find((a) => a !== m && a.hp > 0 && !a.absent);
      F.banner = {
        title: "Final Duel",
        sub: "You  ·  " + (rival?.name || "Rival"),
        age: 0,
        tint: colors[m.type],
      };
      if (sound) sfx.duel();
    }
    // Low vitality: a heartbeat that quickens as health drains.
    const vital = m.hp / (m.max || 110);
    if (m.hp > 0 && vital < 0.3 && !match.place) {
      F.beat -= dt;
      if (F.beat <= 0) {
        if (sound) sfx.heartbeat(1.3 - vital);
        F.pulse = 1;
        F.beat = 0.5 + vital * 2;
      }
    }
    if (Math.floor(t * 2) !== Math.floor(match.time * 2)) {
      let j = Math.floor(match.time * 2);
      if (sound) sfx.score(j, F.duel);
    }
    match.aim = input.ax || input.az ? Math.atan2(input.ax, input.az) : null;
    {
      const F = feelOf(match);
      F.phase = F.outro ? Math.min(1, (now - F.outro) / F.outroLen) : 0;
      if (F.banner && (F.banner.age += dt) > 3.4) F.banner = null;
      if (F.toast && (F.toast.age += dt) > 2.2) F.toast = null;
      F.flashes = F.flashes.filter((f) => (f.age += dt) < 0.6);
      F.pulse = Math.max(0, F.pulse - dt * 2.2);
      F.hurt = Math.max(0, F.hurt - dt * 3);
      F.comboPop = Math.max(0, F.comboPop - dt * 1.6);
    }
    const Fx = feelOf(match);
    view.render(match, W, H, dt, compact, {
      phase: Fx.phase,
      win: Fx.win,
      eclipse: Fx.eclipse,
    });
    matrixLayer.frame(match, view.lens(), mode === "live" && !online && !!match.me);
    paint(
      c,
      match,
      view.project,
      pad,
      mouse && mouse.map((x) => (x * W) / innerWidth),
      Fx,
    );
    if (coach) {
      const p = coach.update(match, input, pad ? "pad" : touch ? "touch" : "keyboard");
      if (p.index !== coachShown || p.celebrate !== $("coach").classList.contains("yay")) {
        coachShown = p.index;
        $("coachStep").textContent = "Training · Step " + (p.index + 1) + " / " + p.total;
        $("coachTitle").textContent = p.celebrate ? "✓ Nice" : p.title;
        $("coachText").textContent = p.text;
        $("coachBar").firstChild.style.width = Math.round((100 * p.index) / p.total) + "%";
        $("coach").classList.toggle("yay", !!p.celebrate);
        if (p.justAdvanced) tone(523, 1046, 0.35, 0.06, "triangle");
      }
      if (p.done && !match.place) {
        match.place = 1;
        match.ended = true;
      }
    } else if (campaign && !match.place) {
      const r = track(match);
      if (r.state === "won") {
        match.objectiveWon = true;
        match.place = 1;
        match.ended = true;
      } else if (r.state === "lost" && !match.place) match.place = match.alive + 1;
    }
    if (match.place) {
      const F = feelOf(match);
      if (coach || !view) end();
      else if (!F.outro) beginOutro(F, now);
      else if (now - F.outro >= F.outroLen) end();
    }
  }
  requestAnimationFrame(frame);
}
const matrixLayer = createMatrixLayer({ before: $("hud") });
makeWorld($("world"))
  .then((v) => {
    view = v;
    matrixLayer.open();
    if (book.open) book.draw();
    if (mode === "room") $("again").disabled = false;
    refreshMenu();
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
    get mode() {
      return mode;
    },
    start,
    home,
  };
