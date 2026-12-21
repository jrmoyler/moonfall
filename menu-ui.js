// Shared menu plumbing: artwork slots, focus handling and directional
// navigation. Keyboard, pad and touch all drive the same focusable elements.
import { crest, emblem, omenPlate, vista, warm } from "./art.js";

export const esc = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch],
  );

// Markup for a decorative emblem; hydrate() paints it.
export const em = (id, tint = "#ffe1a0", cls = "") =>
  `<canvas class="em ${cls}" data-em="${id}" data-tint="${tint}" aria-hidden="true"></canvas>`;
export const scene = (arena, cls = "") =>
  `<canvas class="vista ${cls}" data-vista="${arena}" aria-hidden="true"></canvas>`;

export const omenArt = (id) => `<canvas class="plate" data-omen="${id}" aria-hidden="true"></canvas>`;

// Every screen shares one painting per arena, cropped by CSS. A new size would
// repaint the whole scene, which is slow enough to break a transition.
const SCENE = [960, 384],
  scenes = [];
function sceneOf(arena) {
  if (!scenes[arena]) {
    const k = document.createElement("canvas");
    [k.width, k.height] = SCENE;
    vista(k.getContext("2d"), arena, ...SCENE);
    scenes[arena] = k;
  }
  return scenes[arena];
}
let waiting = new Map(); // canvases that asked before their scene was painted
export function paintVista(canvas, arena) {
  if (waiting && !scenes[arena]) return void waiting.set(canvas, arena);
  waiting?.delete(canvas);
  if (canvas.width !== SCENE[0]) [canvas.width, canvas.height] = SCENE;
  canvas.getContext("2d").drawImage(sceneOf(arena), 0, 0);
}
// Paints the scenes one per task while the arena loads.
export function prepareArt() {
  const jobs = [
    warm,
    ...[0, 1, 2].map((arena) => () => {
      sceneOf(arena);
      for (const [canvas, wanted] of waiting) if (wanted === arena) paintVista(canvas, arena);
    }),
    () => (waiting = null),
  ];
  (function next() {
    const job = jobs.shift();
    if (job) setTimeout(() => (job(), next()), 30);
  })();
}
export function hydrate(root) {
  for (const canvas of root.querySelectorAll("canvas[data-em],canvas[data-crest]")) {
    const { em, tint, crest: place } = canvas.dataset,
      s = Math.max(48, Math.min(320, Math.round((canvas.clientWidth || 48) * 2)));
    canvas.width = canvas.height = s;
    const c = canvas.getContext("2d");
    c.translate(s / 2, s / 2);
    em ? emblem(c, em, s * 0.88, tint) : crest(c, +place, s * 0.96);
  }
  for (const canvas of root.querySelectorAll("canvas[data-omen]")) {
    canvas.width = 240;
    canvas.height = 200;
    omenPlate(canvas.getContext("2d"), canvas.dataset.omen, 240, 200);
  }
  for (const canvas of root.querySelectorAll("canvas[data-vista]"))
    paintVista(canvas, +canvas.dataset.vista);
}

const CAN =
  'button:not(:disabled),input:not(:disabled),select:not(:disabled),a[href],[tabindex="0"]';
export const focusables = (root) =>
  [...root.querySelectorAll(CAN)].filter(
    (e) =>
      e.tabIndex >= 0 &&
      e.getClientRects().length &&
      !e.closest("[inert]") &&
      getComputedStyle(e).visibility !== "hidden",
  );

// Tab stays inside the open dialog and wraps at both ends (APG dialog pattern).
export function trapTab(e, root) {
  const list = focusables(root);
  if (!list.length) {
    e.preventDefault();
    return;
  }
  const at = list.indexOf(document.activeElement);
  if (at < 0 || (e.shiftKey ? at === 0 : at === list.length - 1)) {
    e.preventDefault();
    list[e.shiftKey ? list.length - 1 : 0].focus();
  }
}

// Directional focus: the nearest control that way, else wrap in reading order.
export function steer(root, dx, dy) {
  const list = focusables(root),
    now = document.activeElement;
  if (!list.length) return null;
  if (!list.includes(now)) {
    list[0].focus();
    return list[0];
  }
  if (dx && now.matches('input[type="range"]')) {
    dx > 0 ? now.stepUp() : now.stepDown();
    now.dispatchEvent(new Event("input", { bubbles: true }));
    return now;
  }
  const a = now.getBoundingClientRect(),
    ax = a.left + a.width / 2,
    ay = a.top + a.height / 2;
  let best = null,
    score = Infinity;
  for (const b of list) {
    if (b === now) continue;
    const r = b.getBoundingClientRect();
    // Measure from facing edges so wide rows and narrow buttons compare fairly.
    const along = dx
        ? dx > 0
          ? r.left - a.right
          : a.left - r.right
        : dy > 0
          ? r.top - a.bottom
          : a.top - r.bottom,
      across = dx
        ? Math.max(0, r.top - ay, ay - r.bottom)
        : Math.max(0, r.left - ax, ax - r.right);
    if (along < -4 || (dx && across > a.height)) continue;
    const s = along + across * 2;
    if (s < score) (score = s), (best = b);
  }
  if (!best && dy) best = list[dy > 0 ? 0 : list.length - 1];
  best?.focus();
  best?.scrollIntoView?.({ block: "nearest" });
  return best;
}

// Tabs with automatic activation and a roving tabindex (APG tabs pattern).
export function wireTabs(root, onShow) {
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  function show(i, focus) {
    i = (i + tabs.length) % tabs.length;
    tabs.forEach((t, j) => {
      t.setAttribute("aria-selected", String(i === j));
      t.tabIndex = i === j ? 0 : -1;
      root.querySelector("#" + t.getAttribute("aria-controls")).hidden = i !== j;
    });
    if (focus) tabs[i].focus();
    onShow?.(i);
  }
  tabs.forEach((t, i) => {
    t.onclick = () => show(i, true);
    t.onkeydown = (e) => {
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      e.stopPropagation();
      show(to, true);
    };
  });
  show(Math.max(0, tabs.findIndex((t) => t.getAttribute("aria-selected") === "true")));
  return {
    step(d) {
      show(tabs.findIndex((t) => t.tabIndex === 0) + d, true);
    },
  };
}

// The same reference serves the settings panel and the guide.
export const devices = [
  {
    id: "keys",
    name: "Keyboard and mouse",
    rows: [
      ["Move", "W A S D"],
      ["Aim", "Mouse"],
      ["Cast", "Left click"],
      ["Auto-aim cast", "Hold F"],
      ["Switch school", "Q / Shift Q"],
      ["Blink", "Space"],
      ["Nova", "E"],
      ["Crown", "R"],
      ["Moves", "1 2 3 4"],
      ["Pause", "Esc"],
      ["Sound", "M"],
    ],
  },
  {
    id: "pad",
    name: "Gamepad",
    rows: [
      ["Move", "Left stick"],
      ["Aim", "Right stick"],
      ["Cast", "RT"],
      ["Auto-aim cast", "RT, stick centred"],
      ["Switch school", "RB / LB"],
      ["Blink", "B"],
      ["Nova", "X"],
      ["Crown", "LT"],
      ["Moves", "D-pad"],
      ["Pause", "Menu"],
    ],
  },
  {
    id: "hands",
    name: "Touch",
    rows: [
      ["Move", "Drag on the left"],
      ["Cast, auto-aim", "Hold Cast"],
      ["Switch school", "Switch"],
      ["Blink", "Blink"],
      ["Nova", "Nova"],
      ["Crown", "Crown, at 100%"],
      ["Moves", "Numbered buttons"],
      ["Pause", "II"],
    ],
  },
];
export const controlsHTML = (current) =>
  '<div class="devices">' +
  devices
    .map(
      (d) =>
        `<section class="device${d.id === current ? " now" : ""}"><h4>${d.name}${d.id === current ? "<em>In use</em>" : ""}</h4><dl>` +
        d.rows.map(([a, k]) => `<div><dt>${a}</dt><dd>${k}</dd></div>`).join("") +
        "</dl></section>",
    )
    .join("") +
  "</div>";
