import { reviewRun } from "./live-review.js";
import { grimoire } from "./book.js";
const book = grimoire((canvas, rig, angle) =>
  view?.portrait(canvas, rig, school, angle),
);
import { Hunt } from "./hunt.js";
import { createSkirmish } from "./solo.js";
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
import { DefaultLoadingManager } from "three";
import { settings, onSettings } from "./settings.js";
import { faviconHref } from "./art.js";
import { hydrate, paintVista, prepareArt, trapTab, steer, wireTabs, focusables, scene, esc } from "./menu-ui.js";
import { settingsHTML, bindSettings } from "./menu-settings.js";
import { guideHTML } from "./menu-guide.js";
import {
  peaks,
  statsHTML,
  highlightsHTML,
  starsHTML,
  placeHTML,
  fallenHTML,
  rewardsHTML,
  tipHTML,
  heldHTML,
  omenText,
  draftHTML,
  pauseHTML,
  reveal,
} from "./menu-results.js";
import { treeView } from "./skilltree.js";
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
const still = matchMedia("(prefers-reduced-motion: reduce)");
function applySettings() {
  click.volume = 0.26 * settings.volume;
  sfx.setVolume?.(settings.volume, settings.ambience);
  document.documentElement.classList.toggle("hc", settings.contrast);
}
applySettings();
onSettings(applySettings);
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
  const s = spells[school];
  $("desc").textContent =
    s.label + " · " + s.range + " m · every " + s.cooldown + " s · Crown: " + crowns[school].label;
}
for (let i = 0; i < 3; i++) {
  let b = document.createElement("button"),
    a = document.createElement("canvas");
  a.width = a.height = 144;
  sigil(a.getContext("2d"), i, 144);
  a.setAttribute("aria-hidden", "true");
  const name = document.createElement("b"),
    what = document.createElement("span");
  name.textContent = ["Frost", "Ember", "Storm"][i];
  what.textContent = ["Slows enemies", "Burns enemies", "Hits two"][i];
  b.append(a, name, what);
  b.style.setProperty("--ink", colors[i]);
  b.onclick = () => select(i);
  $("schools").append(b);
}
// ---------- Loading ----------
// The world opens in one promise, so progress counts the textures and models
// three.js reports, against the total of a full load.
const LOAD_ITEMS = 80;
let loaded = 0,
  glFailed = false;
function showLoad(f, text) {
  loaded = Math.max(loaded, Math.min(1, f));
  const pct = Math.round(loaded * 100);
  $("loadBar").setAttribute("aria-valuenow", pct);
  $("loadBar").firstChild.style.setProperty("--p", Math.max(0.03, loaded));
  text ??=
    loaded < 0.3 ? "Waking your rivals" : loaded < 0.7 ? "Raising the arena" : "Lighting the moon";
  if ($("loadText").textContent !== text) $("loadText").textContent = text;
}
DefaultLoadingManager.onProgress = (url, done) => {
  if (!view && !glFailed) showLoad((0.95 * done) / LOAD_ITEMS);
};
function loadFailed(e) {
  glFailed = true;
  const gl = webgl2();
  $("start").disabled = true;
  $("start").textContent = gl ? "Could not start" : "WebGL 2 required";
  $("load").hidden = true;
  $("glfail").hidden = false;
  $("glfail").innerHTML = gl
    ? "<strong>The arena did not load</strong><p>" + esc(e?.message || "Unknown error") + "</p><p>Reload the page. If it fails again, close other tabs to free graphics memory.</p>"
    : "<strong>This browser cannot draw Moonfall</strong><p>The game needs WebGL 2, and it is missing or switched off here.</p><p>Turn on hardware acceleration in the browser settings, or open the game in a current version of Chrome, Edge, Firefox or Safari.</p>";
  const again = document.createElement("button");
  again.textContent = "Reload";
  again.onclick = () => location.reload();
  $("glfail").append(again);
}
function webgl2() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}
hydrate($("home"));
prepareArt();
document.head.append(
  Object.assign(document.createElement("link"), { rel: "icon", href: faviconHref() }),
);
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
  $("realm").textContent = arenas[arena].name + (open ? "" : " (locked)");
  $("detail").textContent = open
    ? arenas[arena].detail
    : "Clear Act " + arena + " of The Path to unlock this arena.";
  $("arenaCard").classList.toggle("locked", !open);
  paintVista($("arenaView"), arena);
  refreshMenu();
}
// One mode tile: what it is, or what opens it.
function tile(id, open, what, need, ready = true) {
  const b = $(id);
  b.disabled = !open || !ready;
  b.classList.toggle("locked", !open);
  b.querySelector("span").textContent = open ? what : need;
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
  if (!glFailed) {
    $("start").disabled = !ready;
    $("start").textContent = !ready
      ? "Awakening…"
      : !profile.tutorial
        ? "Begin your training"
        : profile.cleared.length >= stages.length
          ? "The Path · Replay"
          : "Continue · " + stages[n].id + " " + stages[n].title;
    $("load").hidden = ready;
  }
  $("startHint").textContent = !ready
    ? ""
    : !profile.tutorial
      ? "Learn every control in one short match. You can skip it."
      : profile.cleared.length >= stages.length
        ? "Every stage is cleared. Return for the missing stars."
        : "Objective: " + stages[n].objective.label;
  tile("pathBtn", profile.tutorial, "12 stages in 3 acts", "Finish the training to unlock");
  tile("skirmish", arenaOpen(arena), settings.expert ? "15 expert rivals" : "You against 15 AI mages", "Arena locked: clear Act " + arena, ready);
  tile("hunt", u.hunt, settings.expert ? "Expert · 3 Wardens, one life" : "3 rounds, 3 Wardens, one life", "Clear stage 1-4 to unlock", ready);
  tile("daily", u.daily, "Same match for everyone today", "Finish the training to unlock", ready);
  tile("arcanumBtn", profile.tutorial, "Spend ◈ on moves and talents", "Finish the training to unlock");
  tile("library", u.grimoire, book.label, "Clear stage 1-2 to unlock");
  $("profile").innerHTML =
    '<span class="lvl">Level<span class="crest" style="--xp:' +
    Math.round((100 * lv.into) / lv.need) +
    '%" role="img" aria-label="Level ' + lv.level + ", " + lv.into + " of " + lv.need +
    ' XP"><b>' +
    lv.level +
    "</b></span></span><span>★ <b>" +
    stars +
    "</b>/" +
    stages.length * 3 +
    '<span class="sr"> stars</span></span><span>◈ <b>' +
    (profile.shards || 0) +
    '</b><span class="sr"> Moonshards</span></span>';
  $("record").textContent = wins + " victories  /  " + played + " matches";
}
$("prev").onclick = () => choose(arena - 1);
$("next").onclick = () => choose(arena + 1);
function quality(low) {
  compact = low;
  $("options").textContent = low ? "Quality · Deck" : "Quality · High";
  document.documentElement.classList.toggle("deck", low);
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
let leftFrom = null; // the title control that opened a full screen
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
  if (mode !== "home") veil();
  mode = "home";
  $("menu").inert = $("path").inert = false;
  document.title = "Moonfall • The Last Magus";
  sfx.stopAmbience();
  if (sound) sfx.titlePad(true);
  $("menu").hidden = false;
  $("overlay").hidden = $("touch").hidden = true;
  $("record").textContent = wins + " victories  /  " + played + " matches";
  select(school);
  choose(arena);
  leftFrom?.focus({ preventScroll: true });
  leftFrom = null;
}
home();
// A short curtain between screens. It never takes input, any key or press
// clears it, and reduced motion leaves it out.
function veil(kind = "") {
  const el = $("veil");
  if (still.matches) return;
  el.hidden = true;
  el.className = kind;
  void el.offsetWidth;
  el.hidden = false;
}
$("veil").onanimationend = () => ($("veil").hidden = true);
for (const type of ["keydown", "pointerdown"])
  addEventListener(type, () => ($("veil").hidden = true), true);

const panels = ["guide", "settings"],
  endings = ["end", "stageEnd", "trained", "finished"];
let opener = null, // the control that gets focus back
  panelFrom = "home",
  shownAt = 0,
  tabs = null,
  skipReveal = null,
  refreshSettings = null;
// Results ignore Enter, Space and A for a moment, so a key still held from
// the fight cannot start the next one.
const settling = () => (endings.includes(mode) || mode === "draft") && performance.now() - shownAt < 450;
function overlay(type, sub, title, copy, action, extras = []) {
  if (online && type === "leave" && ws.readyState === 1)
    ws.send(JSON.stringify({ type: "input" }));
  if ($("overlay").hidden) opener = document.activeElement;
  mode = type;
  shownAt = performance.now();
  tabs = skipReveal = refreshSettings = null;
  $("again").disabled = false;
  held.clear();
  $("overlay").hidden = false;
  $("overlay").dataset.mode = type;
  $("touch").hidden = true;
  $("menu").inert = $("path").inert = true;
  firing = false;
  keys = {};
  joy = [0, 0];
  finger = null;
  for (let [k, v] of Object.entries({ sub, title, copy, again: action }))
    $(k).innerHTML = v;
  $("extras").replaceChildren(
    ...extras.map(([label, act]) => {
      const b = document.createElement("button");
      b.textContent = label;
      b.onclick = act;
      return b;
    }),
  );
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
  $("back").hidden = panels.includes(type);
  $("back").textContent = "Title screen";
  delete $("back").dataset.sure;
  $("map").hidden = true;
  $("coach").hidden = true;
  const body = $("copy");
  hydrate(body);
  body.scrollTop = 0;
  // Text that scrolls must be reachable without a pointer.
  body.tabIndex = body.scrollHeight > body.clientHeight + 1 && !focusables(body).length ? 0 : -1;
  $("again").focus({ preventScroll: true });
}
const device = () => (pad ? "pad" : touch ? "hands" : "keys");
// Settings and the guide open over the title or a pause and return there.
function openPanel(kind) {
  if (!panels.includes(mode)) panelFrom = mode;
  if (kind === "guide") {
    overlay("guide", "Field guide", "How to play", guideHTML(device()), "Return");
    tabs = wireTabs($("copy"), (i) => {
      hydrate($("guidePage" + i));
      $("copy").scrollTop = 0;
    });
  } else {
    overlay("settings", "Saved on this device", "Settings", settingsHTML(device()), "Done");
    refreshSettings = bindSettings($("copy"), {
      deck: { get: () => compact, set: quality },
      sound: {
        get: () => sound,
        set: (on) => on !== sound && $("audio").click(),
      },
    });
  }
  focusables($("copy"))[0]?.focus({ preventScroll: true });
}
function closePanel() {
  const was = mode;
  if (panelFrom === "paused" || panelFrom === "leave") {
    panelFrom === "paused" ? showPause() : showLeave();
    $("extras").children[was === "settings" ? 0 : 1]?.focus();
    return;
  }
  mode = "home";
  $("overlay").hidden = true;
  $("menu").inert = false;
  if (was === "settings") refreshMenu();
  (opener?.isConnected ? opener : $(was === "settings" ? "settingsBtn" : "guide")).focus();
  opener = null;
}
function resume() {
  pending = {};
  mode = "live";
  sfx.titlePad(false);
  if (sound && match) sfx.ambience(match.arena);
  document.activeElement?.blur?.();
  if (!$("overlay").hidden && match?.time > 0) veil();
  else veil("moon");
  $("overlay").hidden = $("menu").hidden = $("path").hidden = true;
  opener = null;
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
      : createSkirmish(school, random, arena, kit(), settings.expert);
  if (!daily && book.rig >= 0) match.me.rig = book.rig;
  if (!daily && book.rune) match.me.rune = book.rune;
  match.event((daily ? "Daily • " : match.expert ? "Expert • " : "") + arenas[match.arena].name);

  resume();
  tone(147, 294, 0.9);
  tone(220, 440, 0.86);
}
function pause() {
  if (online) {
    if (mode === "live") showLeave();
    else if (mode === "leave") resume();
    return;
  }

  if (mode === "live") showPause();
  else if (mode === "paused") resume();
}
const panelButtons = () => [
  ["Settings", () => openPanel("settings")],
  ["How to play", () => openPanel("guide")],
];
function showLeave() {
  overlay(
    "leave",
    "Live match",
    "Leave arena?",
    "Other players keep fighting. Leaving gives your mage to an AI rival.",
    "Keep playing",
    panelButtons(),
  );
}
function showPause() {
  let sure = 0;
  overlay(
    "paused",
    arenas[match.arena].name + (campaign ? " · Stage " + campaign.stage.id : hunt ? " · Round " + hunt.round + " of 3" : trial ? " · Daily trial" : ""),
    "Paused",
    pauseHTML(match, { hunt, coach }),
    "Resume",
    [
      ...panelButtons(),
      [
        hunt ? "Restart hunt" : "Restart",
        (e) => {
          // The first press asks, so a slip never costs a run.
          if (!sure++) {
            e.currentTarget.textContent = "Restart now? Progress is lost";
            return;
          }
          restart();
        },
      ],
    ],
  );
}
function restart() {
  if (coach) return startTutorial();
  if (campaign) return startStage(campaign.index);
  if (hunt) return start(false, new Hunt(hunt.arena, hunt.school, Math.random, settings.expert));
  start(!!trial);
}
// Results share one body: verdict, figures, highlights, rewards, then a tip.
function results(...parts) {
  return parts.filter(Boolean).join("");
}
function showRewards() {
  skipReveal = reveal($("copy"), {
    still: still.matches,
    onLevel: () => tone(440, 1320, 0.7, 0.08, "triangle"),
  });
}
// Point to the Arcanum only when something there is affordable.
function spendButton() {
  if (!profile.tutorial) return [];
  const can = treeView(profile).schools.some((s) =>
    s.elements.some((e) => e.tiers.some((t) => t.some((n) => n.buy.ok))),
  );
  return can ? [["Spend ◈ " + profile.shards, () => (home(), $("arcanumBtn").click())]] : [];
}
function finishTutorial() {
  const r = completeTutorial(profile);
  saveProfile(profile);
  coach = null;
  overlay(
    "trained",
    "Training complete",
    "You are ready",
    '<p class="lead">You know every spell you need. Next is The Path: twelve stages across three arenas.</p>' +
      rewardsHTML(r, profile.xp),
    "Begin stage 1-1",
  );
  showRewards();
  tone(220, 880, 1.4, 0.15);
}
function finishStage() {
  // A last kill ends the match before the frame loop can score it.
  track(match);
  const { stage, index } = campaign,
    win = match.place === 1 || match.objectiveWon,
    stars = win ? Math.max(1, rate(stage, match)) : 0,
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
    results(
      win
        ? starsHTML(stars, stars < 3 ? stage.starHint : "Every star earned")
        : fallenHTML(defeat()),
      '<p class="goal"><small>Objective</small>' +
        esc(stage.objective.label) +
        (!win && match.objectiveProgress ? " <b>" + esc(match.objectiveProgress) + "</b>" : "") +
        "</p>",
      statsHTML(match),
      highlightsHTML(match),
      !win && tipHTML(match),
      rewardsHTML(r, profile.xp),
    ),
    next ? "Next · " + stages[index + 1].id + " " + stages[index + 1].title : win ? "Replay finale" : "Retry",
    spendButton(),
  );
  $("map").hidden = false;
  showRewards();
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
        Number(localStorage.getItem("moonfall.day." + day)) || 0,
      );
      localStorage.setItem("moonfall.day." + day, best);
    } catch {}
    extra = scoreHTML("Daily score", score, best);
  }
  if (hunt) {
    hunt.score += score;
    const recordKey = hunt.expert ? "moonfall.hunt.expert" : "moonfall.hunt";
    let best = hunt.score;
    try {
      best = Math.max(best, Number(localStorage.getItem(recordKey)) || 0);
      localStorage.setItem(recordKey, best);
    } catch {}
    extra =
      scoreHTML("Hunt score", hunt.score, best) + (hunt.gifts.length ? heldHTML(hunt.gifts) : "");
    if (win && hunt.round < 3) {
      selection = 0;
      overlay(
        "draft",
        "Victory  ·  " + hunt.score + " points",
        "Choose a relic",
        draftHTML(hunt, selection),
        "Enter round " + (hunt.round + 1),
      );
      wireRelics();
      tone(220, 880, 1.4, 0.15);
      return;
    }
  }
  const wasOnline = online;
  disconnect();
  const field = match.mages.filter((m) => !m.absent).length || 16;
  overlay(
    "end",
    (match.expert ? "Expert · " : "") +
    (hunt ? "Eclipse Hunt · Round " + hunt.round : trial ? "Daily trial" : wasOnline ? "Private room" : "Skirmish") +
      " · " + arenas[match.arena].name,
    win ? (hunt ? "Eclipse conquered" : "Last Magus") : "Fallen",
    results(
      placeHTML(
        match.place,
        field,
        win ? (hunt ? "All three Wardens have fallen." : "You outlasted every rival.") : defeat(),
      ),
      statsHTML(match),
      highlightsHTML(match),
      extra,
      win && match.challenge && !match.expert &&
        '<p class="tip"><b>Ready for a tougher fight?</b>Turn on Expert rivals in Settings for your next Skirmish or Eclipse Hunt.</p>',
      !win && tipHTML(match),
      skirmish && rewardsHTML(skirmish, profile.xp),
    ),
    wasOnline ? "Return to title" : hunt ? "New hunt" : "Play again",
    wasOnline ? [] : spendButton(),
  );
  showRewards();
  if (wasOnline) {
    mode = "finished";
    $("back").hidden = true;
  }
}
const defeat = () => "Defeated by " + esc((match.cause || "the eclipse").replace(/^The /, "the "));
const scoreHTML = (label, score, best) =>
  '<p class="best">' + label + " " + score + (score >= best ? " · New best" : " · Best " + best) + "</p>";
// Selection changes in place, so focus and the card art survive it.
function wireRelics() {
  const cards = [...$("copy").querySelectorAll(".gift")];
  cards.forEach((card, i) => (card.onclick = () => pickRelic(i)));
}
function pickRelic(i, focus = false) {
  const cards = [...$("copy").querySelectorAll(".gift")];
  selection = (i + cards.length) % cards.length;
  cards.forEach((card, j) => card.setAttribute("aria-pressed", String(j === selection)));
  if (!focus) return;
  cards[selection].focus({ preventScroll: true });
  cards[selection].scrollIntoView({ block: "nearest" });
}
$("hunt").onclick = () => start(false, new Hunt(arena, school, Math.random, settings.expert));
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
  leftFrom = $("arcanumBtn");
  veil();
  mode = "arcanum";
  $("menu").hidden = true;
  arcanum.open();
};
function openPath(brief) {
  const from = mode === "brief" ? briefed : -1;
  if (mode === "home") leftFrom = document.activeElement?.closest("#home button") ?? $("pathBtn");
  if (mode !== "brief") veil();
  mode = "path";
  $("menu").hidden = true;
  $("path").inert = false;
  $("overlay").hidden = true;
  $("path").hidden = false;
  const u = unlocked(profile);
  $("pathStars").textContent =
    "★ " + Object.values(profile.stars).reduce((a, b) => a + b, 0) + " / " + stages.length * 3;
  $("acts").innerHTML = "";
  acts.forEach((act, a) => {
    const box = document.createElement("section"),
      nodes = document.createElement("div"),
      list = stages.map((s, i) => [s, i]).filter(([s]) => s.act === a);
    box.className = "act" + (list[0][1] > u.stage ? " locked" : "");
    box.innerHTML =
      '<div class="actTop">' + scene(act.arena) + "<div><small>Act " + (a + 1) + " · " + arenas[act.arena].name + "</small><h3>" + act.name + "</h3></div></div><p>" + act.intro + "</p>";
    nodes.className = "nodes";
    for (const [s, i] of list) {
      const b = document.createElement("button"),
        st = profile.stars[s.id] || 0,
        done = profile.cleared.includes(s.id),
        shut = i > u.stage,
        next = i === u.stage && !done;
      b.className = "node" + (next ? " next" : "") + (done ? " done" : "") + (s.warden ? " warden" : "");
      b.disabled = shut;
      b.dataset.stage = i;
      b.innerHTML =
        "<b><u>" + s.id + "</u></b><span>" + s.title + "<small>" +
        (shut ? "Clear " + stages[i - 1].id + " to unlock" : s.objective.label) +
        "</small></span><em>" +
        (next ? "Next" : shut ? "Locked" : '<span aria-hidden="true">' + "★".repeat(st) + "☆".repeat(3 - st) + '</span><span class="sr">' + st + " of 3 stars</span>") +
        "</em>";
      b.onclick = () => briefing(i);
      nodes.append(b);
    }
    box.append(nodes);
    $("acts").append(box);
  });
  hydrate($("acts"));
  $("briefWrap").hidden = true;
  $("pathHead").inert = $("acts").inert = false;
  if (brief !== undefined) briefing(brief);
  else
    (
      $("acts").querySelector('.node[data-stage="' + from + '"]:not(:disabled)') ??
      $("acts").querySelector(".node.next") ??
      $("acts").querySelector(".node:not(:disabled)")
    )?.focus();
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
    ["Best", "★".repeat(profile.stars[s.id] || 0) || "Not cleared yet"],
    ["Reward", s.xp + " XP on the first clear"],
  ];
  $("briefFacts").innerHTML = facts.map(([k, v]) => "<li><b>" + k + "</b>" + v + "</li>").join("");
  $("briefWrap").hidden = false;
  $("pathHead").inert = $("acts").inert = true;
  paintVista($("briefView"), s.arena);
  $("brief").scrollTop = 0;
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
        if (invited) $("online").querySelector("b").textContent = "Join " + invite;
      }
    })
    .catch(() => {});
$("online").onclick = () => {
  overlay(
    "room",
    "Private royale",
    "Gather mages",
    '<p>Enter a six-character code to join friends. Leave it empty to host.</p><input id="joincode" maxlength="6" autocomplete="off" aria-label="Room code" placeholder="Room code"><p class="hint">Gamepad: X adds a digit, up/down changes it, Y deletes it.</p>',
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
  if (!touch) $("joincode").focus();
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

$("guide").onclick = () => openPanel("guide");
$("settingsBtn").onclick = () => openPanel("settings");
$("back").onclick = quit;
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
    return hunt ? start(false, new Hunt(arena, school, Math.random, settings.expert)) : start(!!trial);
  if (panels.includes(mode)) return closePanel();
  if (mode === "finished") home();
};
$("audio").onclick = () => {
  $("audio").textContent = (sound = !sound) ? "Sound on" : "Sound off";
  $("audio").classList.toggle("off", !sound);
  sfx.enabled = sound;
  refreshSettings?.();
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
// The dialog that owns focus right now, if any.
const dialog = () =>
  !$("overlay").hidden ? $("overlay").firstElementChild : mode === "brief" ? $("brief") : null;
// Esc and B do the same thing everywhere: one step back.
function goBack() {
  if (mode === "home") return;
  if (mode === "brief") return openPath();
  if (panels.includes(mode)) return closePanel();
  if (["live", "paused", "leave"].includes(mode)) return pause();
  if (!settling()) quit();
}
// Leaving a relic draft ends the hunt, so the first press asks.
function quit() {
  const back = $("back");
  if (mode === "draft" && !back.dataset.sure) {
    back.dataset.sure = "1";
    back.textContent = "End this hunt?";
    back.focus();
    return;
  }
  home();
}
function confirmAction() {
  if (settling()) return skipReveal?.();
  if (mode === "home") {
    // The stick can walk to any title control; otherwise A plays.
    if (walked && walked === document.activeElement) walked.click();
    else $("start").click();
  } else if (mode === "brief" || mode === "path") {
    const at = document.activeElement;
    if (mode === "brief" && !$("brief").contains(at)) startStage(briefed);
    else at?.click?.();
  } else if (mode !== "live") $("again").click();
}
let walked = null,
  stickAt = 0,
  stickDir = "",
  padShown = null;
// Key caps on the title follow the device in use.
function showKeys(on) {
  padShown = on;
  document.documentElement.classList.toggle("pad", on);
  for (const k of document.querySelectorAll("#modes kbd"))
    k.textContent = (on ? k.dataset.pad : touch ? "" : k.dataset.key) || "";
  $("hints").textContent = on
    ? "A Play · LB/RB School · D-pad Arena · Left stick Browse · Y Guide · Menu Settings"
    : touch
      ? ""
      : "Enter Play · ← → School · ↑ ↓ Arena · O Settings";
}
showKeys(false);
// Left stick as a stepped direction, with a repeat while it is held.
function stickStep() {
  const x = pad.axes[0] || 0,
    y = pad.axes[1] || 0,
    dir =
      Math.max(Math.abs(x), Math.abs(y)) < 0.55
        ? ""
        : Math.abs(x) > Math.abs(y)
          ? x > 0 ? "right" : "left"
          : y > 0 ? "down" : "up",
    now = performance.now();
  if (dir === stickDir && now - stickAt < 260) return "";
  stickDir = dir;
  stickAt = now;
  return dir;
}
// Gamepad movement through menus. Returns true when it used up the frame.
function steerPad(hit) {
  if (mode === "live" || mode === "draft" || mode === "room") return false;
  const root = dialog() ?? (mode === "path" ? $("path") : $("menuScroll")),
    dpad = mode !== "home",
    dir =
      stickStep() ||
      (dpad ? (hit(12) ? "up" : hit(13) ? "down" : hit(14) ? "left" : hit(15) ? "right" : "") : "");
  const pull = pad.axes[3] || 0;
  if (Math.abs(pull) > 0.25) (root.querySelector("#copy") ?? root).scrollTop += pull * 14;
  if (tabs && (hit(4) || hit(5))) return tabs.step(hit(4) ? -1 : 1), true;
  if (dir) {
    const at = steer(
      root,
      (dir === "right") - (dir === "left"),
      (dir === "down") - (dir === "up"),
    );
    if (mode === "home") walked = at;
    return true;
  }
  // A presses the focused control inside a dialog.
  if (hit(0) && dialog() && !settling() && dialog().contains(document.activeElement)) {
    document.activeElement.matches("button") ? document.activeElement.click() : $("again").click();
    return true;
  }
  return false;
}
onkeydown = (e) => {
  if (book.open || mode === "arcanum") return;
  if (e.target.id === "joincode" && e.code !== "Escape" && e.code !== "Enter")
    return;
  if (e.code === "Tab") {
    if (mode !== "live") {
      const box = dialog();
      if (box) trapTab(e, box);
    }
    return;
  }
  // Space plays in a match and presses the focused control in a menu.
  const early = settling();
  if (e.code === "Enter" || (e.code === "Space" && (mode === "live" || e.repeat || early)))
    e.preventDefault();
  if (e.repeat) return;
  if (early && (e.code === "Enter" || e.code === "Space")) return skipReveal?.();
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
  if (mode === "draft") {
    if (["ArrowUp", "ArrowLeft"].includes(e.code)) pickRelic(selection - 1, true);
    if (["ArrowDown", "ArrowRight"].includes(e.code)) pickRelic(selection + 1, true);
    const n = /^(?:Digit|Numpad)([1-4])$/.exec(e.code)?.[1];
    if (n && n <= hunt.choices.length) pickRelic(n - 1, true);
  }
  if (["paused", "leave", "brief", "path"].includes(mode) && e.code.startsWith("Arrow")) {
    e.preventDefault();
    steer(
      dialog() ?? $("path"),
      (e.code === "ArrowRight") - (e.code === "ArrowLeft"),
      (e.code === "ArrowDown") - (e.code === "ArrowUp"),
    );
  }
  if (e.code === "Escape") goBack();
  if (e.code === "Enter")
    document.activeElement?.matches(
      dialog() ? "button:not(.gift[aria-pressed=true])" : "button:focus-visible",
    ) &&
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
    if (e.code === "KeyO") $("settingsBtn").click();
    if (e.code === "ArrowRight") select(school + 1);
    if (e.code === "ArrowLeft") select(school - 1);
  }
  if (mode === "home" && e.code === "KeyP" && !$("online").hidden)
    $("online").click();
  if (e.code === "KeyM") $("audio").click();
};
// Braces matter: a handler that returns false would cancel Space on a button.
onkeyup = (e) => {
  keys[e.code] = false;
};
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
  if (padShown !== !!pad) showKeys(!!pad);
  if (!pad) previous = [];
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
    if (steerPad(hit)) {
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
      else if (hit(3)) $("guide").click();
      else if (hit(2)) $("daily").click();
      else if (hit(8)) quality(!compact);
      else if (hit(9)) $("settingsBtn").click();
    }
    if (mode === "draft") {
      if (hit(12) || hit(14)) pickRelic(selection - 1, true);
      if (hit(13) || hit(15)) pickRelic(selection + 1, true);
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
    if (hit(9) && ["live", "paused", "leave"].includes(mode)) pause();
    if (hit(1) && mode !== "live") goBack();
    previous = pad.buttons.map((a) => a.pressed);
  }
  if (mode === "live") peaks(match);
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
        F.banner = { title: match.omen.name, sub: omenText(match), age: 0, tint: match.omen.tint };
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
    // The browser took the arena's WebGL context, usually to free memory for a
    // heavy cast. Drop the second renderer and hold a solo fight until it is back.
    view.onLost = () => {
      matrixLayer.drop();
      if (mode === "live" && !online) showPause();
    };
    matrixLayer.open();
    if (book.open) book.draw();
    showLoad(1, "Ready");
    if (mode === "room") $("again").disabled = false;
    refreshMenu();
    requestAnimationFrame(frame);
  })
  .catch((e) => {
    console.error(e);
    loadFailed(e);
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
