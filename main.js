import { Match, spells, colors } from "./sim.js";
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
function home() {
  mode = "home";
  $("menu").hidden = false;
  $("overlay").hidden = $("touch").hidden = true;
  $("record").textContent = wins + " victories  /  " + played + " matches";
  select(school);
}
home();
function overlay(type, sub, title, copy, action) {
  mode = type;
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
    "Defeat 15 AI mages. The pink eclipse drains life outside its edge. Green shards restore health. Gold raises spell damage. Break pillars to expose rivals.<br><br>Move with WASD or the left stick. Aim with the mouse or right stick. Hold left click or RT to cast. With no aim, RT or F tracks the closest rival.<br><br>Space / B blinks through danger and leaves a two-second echo that copies your shots. E / X unleashes a nova that repels rivals, clears enemy shots and shields you briefly. Hit a burning, slowed or charged-ground rival with Nova for bonus damage. Esc / Menu pauses.<br><br>Touch the left side to move. Hold Cast to auto-aim.",
    "Return",
  );
}
function resume() {
  pending = {};
  mode = "live";
  $("overlay").hidden = $("menu").hidden = true;
  $("touch").hidden = !touch || !!pad;
  mouse = null;
  last = performance.now();
  debt = 0;
}
function start() {
  if (!view) return;
  try {
    ctx ??= new AudioContext();
    ctx.resume();
  } catch {}
  match = new Match(school);
  resume();
  tone(147, 294, 0.9);
  tone(220, 440, 0.86);
}
function pause() {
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
  overlay(
    "end",
    "Placement  " + match.place + " / 16",
    win ? "Last Magus" : "Fallen",
    (win ? "You claimed the moon." : "Defeated by " + match.cause) +
      "<br><br>" +
      match.me.kills +
      " kills &nbsp; · &nbsp; Rank " +
      match.me.level +
      " &nbsp; · &nbsp; " +
      Math.floor(match.time) +
      " seconds",
    "Play again",
  );
  tone(win ? 220 : 180, win ? 880 : 40, 1.4, 0.15);
}
$("start").onclick = start;
$("guide").onclick = help;
$("back").onclick = home;
$("again").onclick = () =>
  mode === "guide" ? home() : mode === "paused" ? resume() : start();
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
  if (e.code === "Space" || e.code === "Enter") e.preventDefault();
  if (e.repeat) return;
  keys[e.code] = true;
  if (mode === "live") {
    if (e.code === "KeyE") pending.nova = true;
    if (e.code === "Space") pending.blink = true;
    if (e.code === "KeyF") pending.fire = true;
  }
  if (e.code === "Escape")
    mode === "guide" || mode === "end" ? home() : pause();
  if (e.code === "Enter")
    document.activeElement?.matches("button:focus-visible") &&
    mode !== "live" &&
    !document.activeElement.closest("[hidden]")
      ? document.activeElement.click()
      : confirmAction();
  if (mode === "home") {
    if (e.code === "ArrowRight") select(school + 1);
    if (e.code === "ArrowLeft") select(school - 1);
  }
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
  if (finger === e.pointerId) joy = [e.clientX - ox, e.clientY - oy];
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
    $("touch").hidden = false;
    if (e.clientX < innerWidth * 0.5) {
      ox = e.clientX;
      oy = e.clientY;
      finger = e.pointerId;
    }
    let key = { tf: "KeyF", tn: "KeyE", tb: "Space" }[e.target.id];
    if (key) {
      pending[{ Space: "blink", KeyE: "nova", KeyF: "fire" }[key]] = true;
      keys[key] = true;
      held.set(e.pointerId, key);
    }
    if (e.target.id === "tp") pause();
  }
};
onpointerup = onpointercancel = (e) => {
  if (e.pointerType === "mouse") firing = false;
  else if (e.pointerId === finger) {
    joy = [0, 0];
    finger = null;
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
    previous = [];
    if (mode === "home") $("guide").textContent = "How to play";
  }
  if (pad) {
    let hit = (n) => pad.buttons[n]?.pressed && !previous[n];
    if (mode === "home") {
      if (hit(14) || hit(4)) select(school - 1);
      if (hit(15) || hit(5)) select(school + 1);
      if (hit(3)) help();
    }
    if (hit(0)) confirmAction();
    if (hit(9)) pause();
    if (hit(1) && mode !== "live") home();
    previous = pad.buttons.map((a) => a.pressed);
    if (mode === "home")
      $("guide").textContent =
        "LB / RB   School      ·      A   Play      ·      Y   Guide";
  }
  if (mode === "live") {
    let W = Math.min(innerWidth, 1600),
      H = Math.round((W * innerHeight) / innerWidth);
    if (c.canvas.width !== W || c.canvas.height !== H) {
      c.canvas.width = W;
      c.canvas.height = H;
    }
    let input = controls(),
      m = match.me,
      cd = m.cd,
      hp = m.hp,
      n = m.nova,
      b = m.blink,
      t = match.time;
    for (const k of ["fire", "blink", "nova"]) if (input[k]) pending[k] = true;
    debt += dt;
    while (debt >= 1 / 60) {
      match.tick(1 / 60, { ...input, ...pending });
      pending = {};
      debt -= 1 / 60;
    }
    if (m.cd > cd) tone([900, 370, 640][school], 85, 0.22, 0.052, "triangle");
    if (m.hp < hp - 3) tone(130, 34, 0.31, 0.12, "triangle");
    if (m.nova > n) tone(90, 820, 0.7, 0.12);
    if (m.blink > b) tone(380, 1160, 0.27);
    if (Math.floor(t * 2) !== Math.floor(match.time * 2)) {
      let j = Math.floor(match.time * 2);
      let f = [146.83, 220, 293.66, 349.23, 329.63, 220, 174.61, 196][j % 8];
      tone(f, f * 0.99, 1.25, 0.019);
      if (j % 4 === 0) tone(j % 16 < 8 ? 73.42 : 58.27, 54, 2.8, 0.07);
    }
    view.render(match, W, H, dt);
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
    $("start").disabled = false;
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
