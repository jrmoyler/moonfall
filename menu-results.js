// Everything shown when play stops: pause status, results and the relic draft.
// Builders return markup; reveal() runs the short count-up and XP animation.
import { colors, crowns, spells, arenas } from "./sim.js";
import { level as levelOf } from "./profile.js";
import { em, esc, omenArt, scene } from "./menu-ui.js";

const GOLD = "#ffe1a0",
  ICE = "#65eaff",
  GREEN = "#7ff0b4",
  ROSE = "#ff9aa8";
const schoolId = ["frost", "ember", "storm"],
  schoolName = ["Frost", "Ember", "Storm"];
const clock = (t) =>
  t < 60 ? Math.floor(t) + " s" : Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0");
const ordinal = (n) =>
  n + (n % 100 > 10 && n % 100 < 14 ? "th" : (["th", "st", "nd", "rd"][n % 10] ?? "th"));

// Remember the best streak and chain while a match runs. The sim only keeps
// the current value of each.
export function peaks(match) {
  const me = match?.me;
  if (!me) return;
  const p = (match.peaks ??= { streak: 0, chain: 0 });
  p.streak = Math.max(p.streak, me.streak ?? 0);
  p.chain = Math.max(p.chain, me.chain ?? 0);
}

const tile = (label, value, unit = "") =>
  `<div class="stat"><dt>${label}</dt><dd><span data-count="${value}">${value}</span>${unit}</dd></div>`;
export function statsHTML(match) {
  const me = match.me;
  return (
    '<dl class="stats">' +
    tile("Kills", me.kills) +
    tile("Damage", Math.floor(me.damage)) +
    tile("Combos", me.combo) +
    `<div class="stat"><dt>Time</dt><dd>${clock(match.time)}</dd></div></dl>`
  );
}
export function highlightsHTML(match) {
  const me = match.me,
    p = match.peaks ?? {},
    out = [];
  if ((p.streak ?? 0) >= 2) out.push(["kill", ROSE, p.streak + " kill streak"]);
  if ((p.chain ?? 0) >= 2) out.push(["storm", colors[2], p.chain + " combo chain"]);
  if ((me.moonsteps ?? 0) > 0)
    out.push(["blink", ICE, me.moonsteps + (me.moonsteps === 1 ? " Moonstep" : " Moonsteps")]);
  if (me.level > 1) out.push(["power", GOLD, "Spell rank " + me.level]);
  return out.length
    ? '<ul class="chips" aria-label="Highlights">' +
        out.map(([id, tint, text]) => `<li>${em(id, tint)}${text}</li>`).join("") +
        "</ul>"
    : "";
}

export const starsHTML = (n, hint = "") =>
  `<div class="starRow" role="img" aria-label="${n} of 3 stars">` +
  [0, 1, 2].map((i) => `<i class="${i < n ? "lit" : ""}" style="--i:${i}">★</i>`).join("") +
  "</div>" +
  (hint ? `<p class="hint">${hint}</p>` : "");
const hero = (place, body) =>
  `<div class="hero"><canvas class="crestArt" data-crest="${place}" aria-hidden="true"></canvas><div>${body}</div></div>`;
export const placeHTML = (place, field, verdict) =>
  hero(
    place,
    `<div class="placing"><strong>${ordinal(place)}</strong><span>of ${field} mages</span></div><p class="verdict">${verdict}</p>`,
  );
export const fallenHTML = (verdict) => hero(16, `<p class="verdict">${verdict}</p>`);

// r is the reward from profile.js; `xp` is the total after it was granted.
export function rewardsHTML(r, xp) {
  const now = levelOf(xp),
    was = levelOf(xp - r.xp);
  return (
    `<section class="earned" aria-label="Rewards"><div class="earnedTop"><span class="lv">Level <b id="xpLevel">${was.level}</b></span>` +
    `<span class="gain">+${r.xp} XP</span>` +
    (r.shards ? `<span class="shardgain">+${r.shards} ◈<span class="sr"> Moonshards</span></span>` : "") +
    "</div>" +
    `<div class="xpbar" role="img" aria-label="Level ${now.level}, ${now.into} of ${now.need} XP"><i id="xpFill" data-from="${was.level}:${was.into / was.need}" data-to="${now.level}:${now.into / now.need}" style="width:${(100 * now.into) / now.need}%"></i></div>` +
    (r.levelUp
      ? `<p class="levelup">Level ${r.newLevel} reached<small>+${r.levelShards} ◈ level bonus included</small></p>`
      : `<p class="hint">${now.need - now.into} XP to level ${now.level + 1}</p>`) +
    (r.unlocks.length
      ? '<ul class="unlocks">' +
        r.unlocks.map((u) => `<li class="unlock">${/^Title: /.test(u) ? "New title: " + esc(u.slice(7)) : "Unlocked: " + esc(u)}</li>`).join("") +
        "</ul>"
      : "") +
    "</section>"
  );
}

// One tip, chosen from what ended the run.
export function tipFor(match) {
  const cause = match.cause || "",
    last = match.feed?.find?.((f) => f.victim === (match.me?.i ?? 0)),
    boss = match.mages?.find((m) => m.warden && m.name === cause);
  if (last?.cause === "burn")
    return "Ember keeps burning after the hit. Collect a green shard as soon as you catch fire.";
  if ((!boss && /eclipse/i.test(cause)) || last?.cause === "eclipse")
    return "Watch the eclipse timer and move toward the centre before the circle reaches you.";
  if (/meteor/i.test(cause) || last?.cause === "meteor")
    return "Red circles mark where a meteor lands. You have just under two seconds to leave one.";
  if (last?.cause === "star" || /falling star/i.test(cause))
    return "A beam marks a falling star four seconds before it lands. Wait outside the circle, then take the shards.";
  if (last?.cause === "nova")
    return "A rival’s Nova hits everyone close to it. Fight from beyond its ring.";
  if (last?.cause === "chain")
    return "Storm jumps between magi who stand close together. Keep your distance from other rivals.";
  if (last?.cause === "reaction")
    return "Plasma flare hits everyone near its target. Keep clear of a rival who is under attack.";
  if (last?.cause === "field")
    return "Leave a rival’s Crown field at once. Blink crosses its edge fastest.";
  if (boss)
    return "When " + esc(boss.name) + " raises a volley, use Nova within 2.8 metres of the bolts to send them back.";
  if (match.me && match.me.combo === 0)
    return "Switch school between hits. A marked rival takes a reaction from your second element.";
  if (match.me && match.me.nova === 0)
    return "Your Nova was ready. It returns nearby bolts and shields you for a moment.";
  return "Keep a pillar between you and one group of rivals, and fight the other.";
}
export const tipHTML = (match) =>
  `<p class="tip"><b>Next time</b>${tipFor(match)}</p>`;

const relicChip = (r) => `<li>${em(r.key, GOLD)}${esc(r.name)}</li>`;
export const heldHTML = (gifts) =>
  '<div class="held"><h3>Relics held</h3>' +
  (gifts.length
    ? '<ul class="chips">' + gifts.map(relicChip).join("") + "</ul>"
    : '<p class="hint">None yet. This is your first.</p>') +
  "</div>";

// Keep the opening banner and the pause screen in sync.
export function omenText(match) {
  return match.expert && match.omen.id === "bloodmoon"
    ? "Recover 10% of damage dealt. Green shards heal half as much."
    : match.omen.text;
}

export function draftHTML(hunt, selection) {
  const next = (hunt.arena + hunt.round) % 3;
  const detail = (r) => hunt.expert && r.key === "siphon"
    ? "Recover 6 vitality per elemental combo and 10 per kill."
    : r.text;
  return (
    '<p class="lead">It stays with you for the rest of the hunt.</p><div class="gifts" role="group" aria-label="Relics">' +
    hunt.choices
      .map(
        (r, i) =>
          `<button class="gift" aria-pressed="${i === selection}"><kbd>${i + 1}</kbd>${em(r.key, GOLD)}<strong>${esc(r.name)}</strong><span>${esc(detail(r))}</span></button>`,
      )
      .join("") +
    `</div><div class="draftFoot">${heldHTML(hunt.gifts)}<div class="nextUp">${scene(next)}<p><small>Round ${hunt.round + 1} of 3</small>${arenas[next].name}</p></div></div>`
  );
}

export function pauseHTML(match, ctx) {
  const me = match.me,
    type = me.type,
    alive = match.alive ?? match.mages?.filter((m) => m.hp > 0).length,
    fact = (k, v) => `<div class="stat"><dt>${k}</dt><dd>${v}</dd></div>`,
    circle =
      match.eclipse === false
        ? "Held back"
        : match.time < (match.eclipseDelay ?? 9)
          ? "In " + Math.ceil((match.eclipseDelay ?? 9) - match.time) + " s"
          : Math.round(match.radius) + " m";
  const goal = match.objective
    ? esc(match.objective) + (match.objectiveProgress ? ` <b>${esc(match.objectiveProgress)}</b>` : "")
    : ctx.coach
      ? "Finish the training steps"
      : ctx.hunt
        ? "Win round " + ctx.hunt.round + " of 3"
        : "Be the last mage standing";
  const moves = (me.moves ?? []).map((m, i) => m && `<li><kbd>${i + 1}</kbd>${esc(m.name)}</li>`).filter(Boolean);
  return (
    `<div class="status"><p class="goal"><small>Objective</small>${goal}</p>` +
    '<dl class="stats">' +
    fact("Remaining", alive) +
    fact("Kills", me.kills) +
    fact("Health", Math.ceil(me.hp) + "<small> / " + me.max + "</small>") +
    fact("Eclipse", circle) +
    "</dl>" +
    (match.expert
      ? '<p class="tip"><b>Expert rivals</b>Healing and rune or move shield durations are halved. Guards block half of field and defensive pulse damage.</p>'
      : "") +
    (match.omen
      ? `<p class="omen">${omenArt(match.omen.id)}<span><b>${esc(match.omen.name)}</b>${esc(omenText(match))}</span></p>`
      : "") +
    `<div class="kit"><h3>Loadout</h3><ul class="chips"><li>${em(schoolId[type], colors[type])}${schoolName[type]}: ${spells[type].label}</li><li>${em("crown", colors[type])}${crowns[type].label}</li>${moves.join("")}` +
    (me.rune ? `<li>${em("star", me.rune.tint || GREEN)}${esc(me.rune.name ?? me.rune.label ?? "Inscription")}</li>` : "") +
    (ctx.hunt?.gifts ?? []).map(relicChip).join("") +
    "</ul></div></div>"
  );
}

// Count the figures up and run the XP bar from the old total to the new one.
// Returns a function that jumps to the end, so any input can skip it.
export function reveal(root, { still = false, onLevel } = {}) {
  const fill = root.querySelector("#xpFill"),
    lv = root.querySelector("#xpLevel"),
    counts = [...root.querySelectorAll("[data-count]")];
  const [l0, r0] = (fill?.dataset.from ?? "1:0").split(":").map(Number),
    [l1, r1] = (fill?.dataset.to ?? "1:0").split(":").map(Number);
  const from = l0 + r0,
    span = l1 + r1 - from;
  let raf = 0,
    shown = l0;
  function paint(u) {
    for (const el of counts) el.textContent = Math.round(el.dataset.count * Math.min(1, u * 1.6));
    if (!fill) return;
    const at = u >= 1 ? l1 + r1 : from + span * (1 - (1 - u) ** 3),
      l = u >= 1 ? l1 : Math.min(l1, Math.floor(at));
    fill.style.width = 100 * (at - l) + "%";
    if (l !== shown) {
      shown = l;
      if (!still) onLevel?.(l);
    }
    lv.textContent = l;
  }
  const finish = () => {
    cancelAnimationFrame(raf);
    root.classList.add("settled");
    paint(1);
  };
  root.classList.remove("settled");
  if (still) return finish(), finish;
  const start = performance.now();
  (function step() {
    // Another screen may have replaced this one.
    if (fill && !fill.isConnected) return;
    const u = Math.min(1, (performance.now() - start) / 1300);
    if (u >= 1) return finish();
    paint(u);
    raf = requestAnimationFrame(step);
  })();
  return finish;
}
