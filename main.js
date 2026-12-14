import { profile } from "./inscription.js";
import entries from "./grimoire.json" with { type: "json" };
import { grimoire } from "./book.js";
const book = grimoire();
import { Hunt } from "./hunt.js";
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
function select(i) {
  school = (i + 3) % 3;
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
function choose(n) {
  arena = (n + 3) % 3;
  $("realm").textContent = arenas[arena].name;
  $("detail").textContent = arenas[arena].detail;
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
  hunt = null;
  disconnect();
  trial = "";
  $("again").disabled = false;
  $("guide").textContent = "How to play";
  mode = "home";
  $("menu").hidden = false;
  $("overlay").hidden = $("touch").hidden = true;
  $("record").textContent = wins + " victories  /  " + played + " matches";
  select(school);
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
  $("back").hidden = type === "guide";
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
function start(daily = false, run = null) {
  if (!view) return;
  try {
    ctx ??= new AudioContext();
    ctx.resume();
  } catch {}
  trial = daily ? "daily" : "";
  day = new Date().toISOString().slice(0, 10);
  let random = daily ? randomDay(day) : Math.random;
  hunt = run;
  match = hunt
    ? hunt.enter()
    : new Match(school, random, daily ? Math.floor(random() * 3) : arena);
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
function end() {
  played++;
  if (match.place === 1) wins++;
  try {
    localStorage.setItem("moonfall1", JSON.stringify([wins, played]));
  } catch {}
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
      " combos" +
      extra,
    wasOnline ? "Return to title" : hunt ? "New hunt" : "Play again",
  );
  if (wasOnline) {
    mode = "finished";
    $("back").hidden = true;
  }
  tone(win ? 220 : 180, win ? 880 : 40, 1.4, 0.15);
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
$("start").onclick = () => start();
$("daily").onclick = () => start(true);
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
  if (mode === "end")
    return hunt ? start(false, new Hunt(arena, school)) : start(!!trial);
  if (mode === "guide" || mode === "finished") home();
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
  if (book.open) return;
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
  }
  if (mode === "draft" && ["ArrowUp", "ArrowDown"].includes(e.code)) {
    selection += e.code === "ArrowUp" ? -1 : 1;
    drawRelics();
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
    if (e.code === "KeyT") start(true);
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
      else if (hit(2)) start(true);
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
    }
    if (hit(0)) confirmAction();
    if (hit(9)) pause();
    if (hit(1) && mode !== "live") home();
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
      debt += dt;
      while (debt >= 1 / 60) {
        match.tick(1 / 60, { ...input, ...pending });
        pending = {};
        debt -= 1 / 60;
      }
    }
    if (charge > m.charge) {
      tone(70, 34, 1, 0.2);
      tone(1250, 280, 0.85, 0.08, "triangle");
    }
    if (charge < 100 && m.charge >= 100) {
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
    if (mode === "room") $("again").disabled = false;
    $("start").disabled = $("hunt").disabled = false;
    $("start").textContent = "Enter the arena";
    requestAnimationFrame(frame);
  })
  .catch((e) => {
    console.error(e);
    $("start").textContent = "WebGL 2 required";
    $("desc").textContent = e.message;
  });
if (__TEST__)
  window.qa = {
    sample(index, width = 384, ticks = 14) {
      const arena = new Match(0, () => 0.5);
      Object.assign(arena.me, { x: -3, z: 1, yaw: Math.PI / 2 });
      Object.assign(arena.mages[8], { x: 3.25, z: 1, stun: 1 });
      if (index >= 0) {
        arena.me.rune = profile(entries[index]);
        arena.me.remaining = 1;
      }
      for (let i = 0; i < ticks; i++)
        arena.tick(1 / 60, { ax: 1, az: 0, fire: i === 0 });
      if (
        index >= 0 &&
        !arena.events.some((e) => e.text === entries[index].label)
      )
        throw Error(entries[index].uid);
      // Keep the same rig bindings while resetting the simulation for every take.
      this.take ??= arena;
      Object.assign(this.take, { echo: null }, arena);
      // Settle the camera and rig at the controlled cast angle before taking the baseline.
      view.render(
        this.take,
        width,
        Math.round((width * 9) / 16),
        index < 0 ? 0.8 : 0,
        true,
      );
      return $("world").toDataURL("image/png");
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
