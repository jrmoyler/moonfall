// The panels around the edge of the screen: survivors, ring, objective, map,
// kill feed, and the vitality, Crown and ability cluster at the bottom.
import { colors, spells, rad } from "./sim.js";
import { hit } from "./hud-layout.js";
import { glyph } from "./arcanum-preview.js";
import { ability } from "./feed.js";
import {
  K, PI, sin, cos, min, max, abs, floor, ceil, tau, clamp, ease, ink, pip, icon, txt, measure, fit,
  stamp, disc, ring, line, poly, plate, bar, chip, region, sprite,
} from "./hud-kit.js";

export function sigil(c, i, s) {
  c.save();
  c.translate(s / 2, s / 2);
  c.scale(s / 64, s / 64);
  c.lineWidth = 1.5;
  c.strokeStyle = c.shadowColor = colors[i];
  c.shadowBlur = 6;
  function path(p) {
    c.beginPath();
    for (let [x, y] of p) c.lineTo(x, y);
    c.stroke();
  }
  c.beginPath();
  c.arc(0, 0, 26, 0, tau);
  c.stroke();
  mark(c, i, path);
  c.restore();
}
function mark(c, i, path) {
  if (!i)
    for (let j = 0; j < 6; j++) {
      c.rotate(PI / 3);
      path([[0, 0], [0, 21]]);
      path([[-6, 11], [0, 16], [6, 11]]);
      path([[0, 8], [6, 4]]);
    }
  else if (i === 1) {
    path([[0, -21], [12, -7], [12, -12], [18, 2], [15, 12], [5, 19], [-6, 19], [-16, 10], [-16, 0], [-8, -12], [-9, 0], [-3, -5], [0, -21]]);
    path([[-4, 18], [-8, 10], [2, -4], [8, 10], [4, 18]]);
  } else path([[0, -20], [12, -20], [1, -3], [13, -3], [-9, 21], [-3, 3], [-14, 3], [0, -20]]);
}
// The school mark without its circle, for medallions of any size.
function school(type, x, y, r, dim = 1) {
  const c = K.c,
    col = ink(type),
    b = r * 2.2;
  c.globalAlpha *= dim;
  stamp("s" + type + r, x - b / 2, y - b / 2, b, b, (g) => {
    g.translate(b / 2, b / 2);
    g.scale(r / 21, r / 21);
    g.strokeStyle = col;
    g.lineJoin = g.lineCap = "round";
    g.lineWidth = r < 13 ? 3.4 : 2.4;
    mark(g, type, (p) => {
      g.beginPath();
      for (const [u, v] of p) g.lineTo(u, v);
      g.stroke();
    });
  });
  c.globalAlpha /= dim;
}

// ---------- top left: who is left ----------
const elites = { gilded: "#ffd26a", frenzied: "#ff8a70", warded: "#a9d4ff" };
export const eliteInk = (a) => (a.warden ? K.T.bad : elites[a.elite]);
export function survivors(M, L) {
  const { x, y, w, h } = L.left,
    T = K.T,
    m = M.me;
  plate("survivors", x, y, w, h);
  const n = String(M.alive);
  txt(n, x + 12, y + 27, 26, T.ivory, { font: "C" });
  txt("left", x + 16 + measure(n, 26, "C"), y + 26, 14, T.silver);
  const kills = m.kills + (m.kills === 1 ? " kill" : " kills");
  txt(kills, x + w - 12, y + 26, 15, T.gold, { align: "right" });
  if (w >= 184) icon("kill", x + w - 24 - measure(kills, 15), y + 21, 16);
  // One tick per mage: lit while alive, tall and tinted for elites and Wardens.
  const field = M.mages.filter((a) => !a.absent),
    gap = (w - 24) / field.length,
    c = K.c;
  field.forEach((a, i) => {
    const special = a.hp > 0 && (a === m ? T.good : eliteInk(a));
    c.fillStyle = a.hp > 0 ? special || T.silver : "#3a475c";
    c.fillRect(x + 12 + i * gap, y + (a.hp > 0 ? (special ? 32 : 34) : 35.5), max(2, gap - 3), a.hp > 0 ? (special ? 7 : 4) : 2);
  });
  if (h < 60) return;
  txt("Rank", x + 12, y + 55, 13, T.silver);
  if (L.phone && M.round) {
    txt(String(m.level), x + 56, y + 55, 16, T.gold);
  } else for (let i = 0; i < 5; i++) {
    const on = i < m.level,
      X = x + (L.phone ? 60 : 54) + i * 14;
    poly([X, y + 45, X + 5, y + 50.5, X, y + 56, X - 5, y + 50.5], on ? T.gold : "#1b2638", on ? "#5e4415" : "#71829b", 0.8);
  }
  if (M.round) txt("Hunt " + M.round + (L.phone ? "/3" : " / 3"), x + w - 12, y + 55, 13, T.gold, { align: "right" });
}
// The omen in force and the relics carried through a hunt.
export function boons(M, L, y) {
  const m = M.me,
    x = L.left.x,
    T = K.T;
  let X = x;
  if (M.omen) {
    const tight = L.phone && L.left.w < 162,
      name = floor(measure(M.omen.name, 13)) + (tight ? 33 : 42),
      w = name + (M.wind ? 18 : 0);
    plate("omen", x, y, w, 26, M.omen.tint || "#ffe1a0");
    icon(M.omen.id, x + (tight ? 12 : 17), y + 13, 18, M.omen.tint || T.gold);
    txt(M.omen.name, x + (tight ? 24 : 31), y + 17.5, 13, T.ivory);
    if (M.wind) {
      // The gale's heading, so a shot can be led into it.
      const c = K.c;
      c.save();
      c.translate(x + name + 3, y + 13);
      c.rotate(Math.atan2(M.wind.z, M.wind.x));
      line(-7, 0, 2, 0, T.ivory, 2);
      poly([8, 0, 0, -5, 0, 5], T.ivory);
      c.restore();
    }
    X += w + 6;
  }
  for (const id of ["split", "siphon", "haste", "star", "aegis", "stride", "toll"])
    if (m[id]) {
      // On a narrow phone the relics wrap under the omen, clear of the feed.
      if ((L.portrait || L.phone) && X + 26 > x + L.left.w) {
        X = x;
        y += 32;
      }
      plate("relic", X, y, 26, 26);
      icon(id, X + 13, y + 13, 17);
      X += 32;
    }
  L.chips = y + 26;
}

// ---------- top centre: the ring, the goal, the Warden ----------
const clock = (n) => floor(n / 60) + ":" + String(n % 60).padStart(2, "0");
export function stack(M, L) {
  const T = K.T,
    c = K.c,
    { x, w } = L.stack,
    mid = x + w / 2,
    m = M.me,
    dist = rad(m),
    outside = m.hp > 0 && dist > M.radius;
  let y = L.stack.y;
  if (M.eclipse !== false) {
    const wait = (M.eclipseDelay ?? 9) - M.time,
      closing = wait <= 0,
      edge = M.radius - dist;
    plate("ring", x, y, w, 38, outside ? "#ff7a70" : "#dcc48c");
    // A moon that the eclipse swallows as the ring closes.
    const ix = x + 19,
      iy = y + 19,
      cover = closing ? 1 - M.radius / 32 : 0;
    disc(ix, iy, 10, "#f4ead0");
    c.save();
    c.beginPath();
    c.arc(ix, iy, 10.2, 0, tau);
    c.clip();
    disc(ix + 21 * (1 - cover), iy, 10, "#1b1020");
    c.restore();
    ring(ix, iy, 10.5, outside ? T.bad : T.gold, 1);
    const near = closing && !outside && edge < 4;
    const label = outside ? "Return to the ring" : !closing ? "Eclipse in" : M.radius < 0.5 ? "Total eclipse" : near ? "Ring edge close" : "Ring closing";
    const brief = outside ? "Return" : !closing ? "Eclipse" : M.radius < 0.5 ? "Total" : near ? "Edge!" : "Closing";
    txt(measure(label, 14) > w - 94 ? brief : label, x + 38, y + 17, 14, outside ? T.bad : near ? T.warn : T.ivory);
    txt(
      outside ? ceil(-edge) + " m" : closing ? ceil(M.radius) + " m" : clock(ceil(wait)),
      x + w - 12, y + 17, 15, outside ? T.bad : T.gold, { align: "right" },
    );
    // Centre of the arena on the left, its rim on the right: the lit part is
    // safe, and the marker is where the player stands.
    const bx = x + 38,
      bw = w - 50,
      by = y + 25;
    bar(bx, by, bw, 5, closing ? M.radius / 32 : clamp(1 - wait / (M.eclipseDelay || 9)), closing ? "#e9d6a4" : "#8fb4d8", closing ? "#6b1f33" : "#2a3346");
    if (closing) {
      const px = bx + bw * clamp(dist / 32);
      poly([px, by + 6, px - 5, by - 3, px + 5, by - 3], outside ? T.bad : T.good, "#01040a", 1.4);
    }
    y += 44;
  } else if (M.banner && !M.objective) {
    plate("ring", x, y, w, 28);
    txt(fit(M.banner[0] + M.banner.slice(1).toLowerCase(), w - 12, 14), mid, y + 19, 14, T.gold, { align: "center" });
    y += 34;
  }
  const boss = M.mages.find((a) => a.warden && a.hp > 0 && !a.absent),
    goal = M.stage?.objective,
    hunted = goal?.type === "warden";
  if (M.objective && !(hunted && boss && L.small)) {
    const plain = hunted,
      size = L.small ? 13 : 14,
      h = plain ? 27 : 42;
    plate("objective", x, y, w, h);
    const short = { combo: "Combo chain", last: "Be last alive", seal: "Claim seals", survive: "Survive", defeat: "Beat rivals" };
    const title = measure(M.objective, size) > w - 24 ? short[goal?.type] ?? M.objective : M.objective;
    txt(fit(title, w - 24, size), x + 12, y + 18, size, T.ivory);
    if (!plain) {
      const text = M.objectiveProgress || "",
        [, a, b] = text.match(/^(\d+)s? \/ (\d+)/) || [],
        value = goal?.type === "last" ? M.alive - 1 + (M.alive === 2 ? " rival" : " rivals") : text;
      txt(value, x + w - 12, y + 35, 13, T.gold, { align: "right" });
      const room = w - 34 - measure(value, 13);
      if (b && +b <= 8 && +b * 17 <= room)
        for (let i = 0; i < +b; i++) {
          const X = x + 18 + i * 17;
          poly([X, y + 24, X + 6, y + 30.5, X, y + 37, X - 6, y + 30.5], i < +a ? T.gold : "#1b2638", i < +a ? "#5e4415" : "#71829b", 0.8);
        }
      else bar(x + 13, y + 28, room, 6, b ? a / b : 1 - (M.alive - 1) / max(1, M.mages.filter((q) => !q.absent).length - 1), T.gold);
    }
    y += h + 6;
  }
  if (boss) {
    const winding = !!boss.windup;
    plate("warden", x, y, w, 38, winding ? "#ffc766" : "#ff8f84");
    const right = winding ? "Volley!" : ceil((100 * boss.hp) / boss.max) + "%";
    const compact = L.phone && w < 192;
    const available = w - (compact ? 28 : 52) - measure(right, 14);
    const font = compact ? "S" : "C";
    const short = ["", "Ash", "Weaver", "Regent"][boss.warden];
    const name = short && L.phone && measure(boss.name, 15, font) > available ? short : boss.name;
    if (!compact) icon("warden", x + 17, y + 14, 18, winding ? T.warn : T.bad);
    txt(right, x + w - 12, y + 18, 14, winding ? T.warn : T.ivory, { align: "right" });
    txt(fit(name, available, 15, font), x + (compact ? 10 : 31), y + 18, 15, T.ivory, { font });
    bar(x + 13, y + 26, w - 26, 6, boss.hp / boss.max, "#ff6b61");
    for (let i = 1; i < 4; i++) line(x + 13 + ((w - 26) * i) / 4, y + 26, x + 13 + ((w - 26) * i) / 4, y + 32, "#01040a", 1.5);
    y += 44;
  }
  return y;
}

// ---------- top right: the map and who fell ----------
export function minimap(M, L) {
  const { x, y, r } = L.map,
    T = K.T,
    c = K.c,
    z = r / 33,
    R = r + 5,
    m = M.me;
  stamp("map" + r + M.arena, x - R - 6, y - R - 6, R * 2 + 12, R * 2 + 12, (g, w) => {
    g.translate(w / 2, w / 2);
    const o = (q, col, wide) => {
      g.beginPath();
      g.arc(0, 0, q, 0, tau);
      g.strokeStyle = col;
      g.lineWidth = wide;
      g.stroke();
    };
    g.beginPath();
    g.arc(0, 0, R, 0, tau);
    g.globalAlpha = K.T.alpha;
    g.shadowColor = "#000812";
    g.shadowBlur = 6 * K.U;
    g.fillStyle = K.T.plate;
    g.fill();
    g.shadowBlur = 0;
    g.globalAlpha = 1;
    for (const q of [11, 22]) o(q * z, "#7dbfcd40", 0.8);
    o(R, "#dcc48cb0", 1.4);
    o(R - 3, "#dcc48c45", 0.8);
    g.strokeStyle = "#e8d6a8";
    for (let i = 0; i < 24; i++) {
      const a = (i * tau) / 24,
        q = i % 6 ? R - 2 : R - 6;
      g.lineWidth = i % 6 ? 0.7 : 1.6;
      g.beginPath();
      g.moveTo(q * cos(a), q * sin(a));
      g.lineTo(R * cos(a), R * sin(a));
      g.stroke();
    }
  });
  region("map", x - R, y - R, R * 2, R * 2);
  c.save();
  c.translate(x, y);
  c.beginPath();
  c.arc(0, 0, r, 0, tau);
  c.clip();
  if (M.eclipse !== false) {
    // Lost ground is shaded; the dashed line is where the ring will be in ten
    // seconds, with ticks pointing the way it moves.
    const now = M.radius * z,
      t = M.time + 10,
      next = max(0, min(32, 32 - (t - (M.eclipseDelay ?? 9)) * 0.36)) * z;
    if (M.radius < 32) {
      c.beginPath();
      c.arc(0, 0, r + 2, 0, tau);
      c.arc(0, 0, now, 0, tau, true);
      c.fillStyle = "#c2244a70";
      c.fill();
    }
    ring(0, 0, now, "#ff8d9f", 1.8);
    if (next < now - 0.5) {
      c.setLineDash([3, 3]);
      ring(0, 0, next, "#ffe1a0c0", 1);
      c.setLineDash([]);
      for (let i = 0; i < 4; i++) {
        const a = PI / 4 + (i * PI) / 2,
          q = now - 3;
        if (q < 9) break;
        const u = cos(a),
          v = sin(a);
        line(u * q - v * 3, v * q + u * 3, u * (q - 3.5), v * (q - 3.5), "#ffe1a0", 1.2);
        line(u * q + v * 3, v * q - u * 3, u * (q - 3.5), v * (q - 3.5), "#ffe1a0", 1.2);
      }
    }
  }
  for (const p of M.pools) ring(p.x * z, p.z * z, 3.5 * z, "#77e9ff66", 1);
  for (const l of M.loot) {
    if (l.used) continue;
    const col = { heal: "#51f5b0", power: "#ffc15e", ward: "#a9d4ff", swift: "#f0f7a0" }[l.kind];
    c.fillStyle = col;
    if (l.kind === "heal") {
      c.fillRect(l.x * z - 2, l.z * z - 0.7, 4, 1.4);
      c.fillRect(l.x * z - 0.7, l.z * z - 2, 1.4, 4);
    } else c.fillRect(l.x * z - 1.2, l.z * z - 1.2, 2.4, 2.4);
  }
  for (const s of M.seals) {
    const X = s.x * z,
      Y = s.z * z;
    poly([X, Y - 4, X + 4, Y, X, Y + 4, X - 4, Y], s.cooldown ? "#4c4632" : "#ffd97d", "#030912", 1);
    if (s.owner >= 0) ring(X, Y, 6.5, s.owner === m.i ? T.good : T.bad, 1.6, -PI / 2, -PI / 2 + tau * min(1, s.progress / 1.25));
  }
  for (const h of M.hazards) ring(h.x * z, h.z * z, 3 * z, "#ff8a5c", 1.4);
  if (M.star) {
    const X = M.star.x * z,
      Y = M.star.z * z,
      p = K.still ? 0.5 : (K.t * 1.1) % 1;
    c.globalAlpha = 1 - p;
    ring(X, Y, 3 + 8 * p, "#fff1c4", 1.5);
    c.globalAlpha = 1;
    star(X, Y, 5.5, "#fff1c4");
  }
  for (const a of M.mages) {
    if (!a.hp || a.absent || a === m) continue;
    const X = a.x * z,
      Y = a.z * z,
      e = eliteInk(a);
    if (e) poly([X, Y - 5, X + 4.4, Y, X, Y + 5, X - 4.4, Y], e, "#030912", 1.2);
    else disc(X, Y, r > 50 ? 2.7 : 2.3, "#ff7a70");
  }
  if (m.hp > 0) {
    // North is up, as in the arena; the arrow is the way the player faces.
    const a = m.yaw,
      s = r > 50 ? 7.5 : 6.5,
      X = m.x * z,
      Y = m.z * z,
      u = sin(a),
      v = cos(a);
    poly([X + u * s, Y + v * s, X - u * s * 0.7 - v * s * 0.65, Y - v * s * 0.7 + u * s * 0.65, X - u * s * 0.25, Y - v * s * 0.25, X - u * s * 0.7 + v * s * 0.65, Y - v * s * 0.7 - u * s * 0.65], "#7dfff0", "#01040a", 1.4);
  }
  c.restore();
}
export function star(x, y, r, col) {
  const p = [];
  for (let i = 0; i < 8; i++) {
    const q = i % 2 ? r * 0.36 : r;
    p.push(x + q * sin((i * PI) / 4), y - q * cos((i * PI) / 4));
  }
  poly(p, col, "#030912", 1.2);
}
const short = (a) => (a.warden || a.human ? a.name : a.name.replace(/ Sorcerer$/, ""));
export function callName(M, a) {
  return a === M.me ? "You" : short(a);
}
export function killFeed(M, L, s, rivals = []) {
  const { x, y, w, row, n } = L.feed,
    T = K.T,
    c = K.c,
    size = K.min;
  let k = 0;
  for (const f of s.list) {
    if (k >= n) break;
    // A rival's name and health take priority over the feed on phones.
    if (L.phone) {
      while (k < n && rivals.some((r) => hit(r, { x: x - w, y: y + k * row, w, h: row }, 6))) k++;
      if (k >= n) break;
    }
    const age = M.time - f.t;
    if (age > 8 || age < 0) continue;
    const victim = M.mages[f.victim],
      killer = M.mages[f.killer];
    if (!victim) continue;
    const mine = killer === M.me,
      lost = victim === M.me,
      tail = f.streak > 1 ? "×" + f.streak : "",
      extra = tail ? measure(tail, size) + 6 : 0,
      room = (w - 44 - extra) / 2;
    let left = killer && killer !== victim ? callName(M, killer) : f.cause === "meteor" ? "Meteor" : f.cause === "star" ? "Starfall" : f.cause === "eclipse" ? "Eclipse" : "Fell",
      right = callName(M, victim);
    // A short name lends its room to a long one.
    const lw = measure(left, size),
      rw = measure(right, size);
    left = fit(left, max(room, room * 2 - rw), size);
    right = fit(right, max(room, room * 2 - measure(left, size)), size);
    const width = ceil((measure(left, size) + measure(right, size) + 44 + extra) / 6) * 6,
      X = x - width,
      Y = y + k * row,
      mid = Y + (row - 3) / 2,
      base = mid + size * 0.35;
    c.globalAlpha = K.still ? 1 : min(1, (8 - age) * 2, 0.4 + age * 4);
    plate("feed", X, Y, width, row - 3, mine ? "#ffe1a0" : lost ? "#ff8f84" : "#8d9db3");
    if (mine || lost) {
      c.fillStyle = mine ? T.gold : T.bad;
      c.fillRect(X, Y + 5, 2.5, row - 13);
    }
    let q = X + 10;
    txt(left, q, base, size, mine ? T.gold : killer ? T.silver : T.bad);
    q += measure(left, size) + 12;
    if (f.cause === "nova" && killer) icon("nova", q, mid, 14, ink(f.type >= 0 ? f.type : killer.type));
    else if (f.type >= 0 && killer) pip(f.type, q, mid, 5.5);
    else icon(f.cause === "meteor" ? "comet" : f.cause === "star" ? "star" : f.cause === "eclipse" ? "eclipse" : "skull", q, mid, 13, T.bad);
    q += 12;
    txt(right, q, base, size, lost ? T.bad : (f.elite && eliteInk(victim)) || T.ivory);
    if (tail) txt(tail, q + measure(right, size) + 6, base, size, T.gold);
    k++;
  }
  c.globalAlpha = 1;
}

// ---------- the bottom cluster ----------
function medallion(x, y, r, a, tint, draw, { label, count = true, segments, tier = 0 } = {}) {
  const c = K.c,
    b = r * 2 + 16,
    k = K.still ? 1 : 1 - 0.1 * a.pressed + 0.06 * a.popped;
  c.save();
  c.translate(x, y);
  c.scale(k, k);
  // Setting: a dark well in a bevelled metal rim, lit from above when ready.
  stamp(["m", r, tint, a.ready].join(), -b / 2, -b / 2, b, b, (g) => {
    g.translate(b / 2, b / 2);
    const well = g.createRadialGradient(0, -r * 0.5, r * 0.1, 0, 0, r);
    well.addColorStop(0, a.ready ? "#22324c" : "#121b2b");
    well.addColorStop(1, "#050b16");
    g.shadowColor = a.ready ? tint : "#000";
    g.shadowBlur = (a.ready ? 7 : 3) * K.U;
    g.fillStyle = well;
    g.beginPath();
    g.arc(0, 0, r, 0, tau);
    g.fill();
    g.shadowBlur = 0;
    const metal = g.createLinearGradient(0, -r, 0, r);
    metal.addColorStop(0, a.ready ? "#fff3d2" : "#8b97ab");
    metal.addColorStop(0.5, a.ready ? "#c39a5a" : "#4d5a70");
    metal.addColorStop(1, a.ready ? "#7a5526" : "#303b4e");
    g.strokeStyle = metal;
    g.lineWidth = 2;
    g.stroke();
    g.beginPath();
    g.arc(0, 0, r - 3, 0, tau);
    g.strokeStyle = tint + (a.ready ? "90" : "30");
    g.lineWidth = 1;
    g.stroke();
    // Small studs give the rim its cardinal points.
    g.fillStyle = a.ready ? "#ffe9bd" : "#66748b";
    for (let i = 0; i < 4; i++) {
      g.beginPath();
      g.arc(cos((i * PI) / 2 + PI / 4) * r, sin((i * PI) / 2 + PI / 4) * r, 1.5, 0, tau);
      g.fill();
    }
  });
  const numbered = count && a.left > 0.05;
  c.globalAlpha = a.ready ? 1 : numbered ? 0.3 : 0.7;
  draw();
  c.globalAlpha = 1;
  if (!a.ready) {
    if (count) {
      c.beginPath();
      c.moveTo(0, 0);
      c.arc(0, 0, r - 3, -PI / 2 + tau * a.f, PI * 1.5);
      c.closePath();
      c.fillStyle = "#01050db0";
      c.fill();
    }
    ring(0, 0, r, tint, 2.6, -PI / 2, -PI / 2 + tau * a.f);
    if (numbered) txt(a.left < 9.95 ? a.left.toFixed(1) : String(ceil(a.left)), 0, 5, r > 18 ? 15 : 13, "#ffffff", { align: "center", on: "world", group: "cd" });
  }
  if (segments)
    for (let i = 0; i < segments.of; i++) {
      const q = tau / segments.of;
      ring(0, 0, r + 4, i < segments.on ? segments.tint : "#46546a", 2.4, -PI / 2 + i * q + 0.09, -PI / 2 + (i + 1) * q - 0.09);
    }
  for (let j = 0; j < tier; j++) {
    const q = -PI / 2 + (j - (tier - 1) / 2) * 0.36;
    disc(cos(q) * (r + 4.5), sin(q) * (r + 4.5), 1.6, K.T.gold);
  }
  if (a.popped > 0 && !K.still) {
    c.globalAlpha = a.popped;
    ring(0, 0, r + 12 * (1 - a.popped), "#fff6dd", 3 * a.popped);
    c.globalAlpha = 1;
  }
  c.restore();
  if (label) chip(label, x, y + r + 13);
}
// The Crown: a moon that waxes with charge and burns at the full.
function crownMoon(M, x, y, r, s, prompt) {
  const c = K.c,
    m = M.me,
    f = clamp(m.charge / 100),
    full = f >= 1,
    col = ink(m.type),
    b = r * 2 + 4;
  const face = (lit) => (g) => {
    g.translate(b / 2, b / 2);
    const q = g.createRadialGradient(-r * 0.3, -r * 0.4, r * 0.1, 0, 0, r);
    if (lit) {
      q.addColorStop(0, "#ffffff");
      q.addColorStop(0.45, col);
      q.addColorStop(1, col + "c8");
    } else {
      q.addColorStop(0, "#1d2b44");
      q.addColorStop(1, "#070d19");
    }
    if (lit) {
      g.fillStyle = "#0b1424";
      g.beginPath();
      g.arc(0, 0, r, 0, tau);
      g.fill();
    }
    g.fillStyle = q;
    g.beginPath();
    g.arc(0, 0, r, 0, tau);
    g.fill();
    // Seas and craters, the same on both faces so the phase reads as light.
    for (const [u, v, z] of [[-0.35, -0.25, 0.27], [0.15, -0.5, 0.15], [0.36, -0.02, 0.22], [-0.12, 0.34, 0.24], [0.42, 0.5, 0.12], [-0.56, 0.2, 0.1]]) {
      g.beginPath();
      g.arc(u * r, v * r, z * r, 0, tau);
      g.fillStyle = lit ? "#10203a30" : "#00000050";
      g.fill();
      g.beginPath();
      g.arc(u * r, v * r, z * r, 0.4, 2.6);
      g.strokeStyle = lit ? "#ffffff70" : "#5b729840";
      g.lineWidth = 0.9;
      g.stroke();
    }
  };
  if (full) {
    // Rays and a slow halo: unmistakable, and below three flashes a second.
    const glow = r * 3.4,
      p = K.still ? 0.8 : 0.72 + 0.28 * sin(s.clock * 5);
    c.globalAlpha = p;
    stamp("halo" + r + col, x - glow / 2, y - glow / 2, glow, glow, (g) => {
      g.translate(glow / 2, glow / 2);
      const q = g.createRadialGradient(0, 0, r * 0.8, 0, 0, glow / 2);
      q.addColorStop(0, col + "c0");
      q.addColorStop(0.35, col + "40");
      q.addColorStop(1, col + "00");
      g.fillStyle = q;
      g.fillRect(-glow / 2, -glow / 2, glow, glow);
      g.fillStyle = "#fff6dd";
      for (let i = 0; i < 16; i++) {
        g.rotate(tau / 16);
        g.beginPath();
        g.moveTo(-1.3, -r - 4);
        g.lineTo(0, -r - (i % 2 ? 9 : 14));
        g.lineTo(1.3, -r - 4);
        g.fill();
      }
    });
    c.globalAlpha = 1;
  }
  stamp("moon0" + r, x - b / 2, y - b / 2, b, b, face(false));
  if (f > 0.005) {
    c.save();
    c.translate(x, y);
    c.beginPath();
    c.arc(0, 0, r, -PI / 2, PI / 2);
    c.ellipse(0, 0, r * abs(1 - 2 * f), r, 0, PI / 2, -PI / 2, f < 0.5);
    c.clip();
    c.drawImage(...lit("moon1" + r + col, b, face(true)));
    c.restore();
  }
  ring(x, y, r + 1.5, full ? "#fff3d0" : "#b99a62", full ? 2.4 : 1.6);
  ring(x, y, r + 4.5, full ? col : "#b99a6255", 1);
  if (full) {
    icon("crown", x, y, r * 1.05, "#10192c");
    const since = s.clock - s.readyAt;
    if (since < 0.7 && !K.still) {
      c.globalAlpha = 1 - since / 0.7;
      ring(x, y, r + 34 * ease(since / 0.7), "#fff6dd", 3);
      c.globalAlpha = 1;
    }
  }
  if (prompt) chip(prompt, x, y + r + 5, full);
}
const lit = (key, b, draw) => [sprite(key, b, b, draw), -b / 2, -b / 2, b, b];

function vitality(M, x, y, w, h, s, L) {
  const m = M.me,
    T = K.T,
    c = K.c,
    ward = max(0, m.ward || 0),
    whole = max(m.max, m.hp + ward),
    v = m.hp / m.max,
    beat = v < 0.3 && m.hp > 0 && (K.still || sin(s.clock * 9) > -0.2),
    col = v < 0.3 ? (beat ? "#ff7468" : "#d84a55") : v < 0.55 ? "#f2c35c" : "#41e8c2";
  const hp = String(ceil(m.hp));
  txt(hp, x, y - 8, 20, v < 0.3 ? T.bad : T.ivory);
  let X = x + measure(hp, 20) + 4;
  txt("/ " + m.max, X, y - 8, 13, T.silver);
  X += measure("/ " + m.max, 13) + 8;
  if (ward) {
    icon("ward", X + 6, y - 13, 14, T.ward);
    txt(String(ceil(ward)), X + 16, y - 8, 14, T.ward);
    X += 20 + measure(String(ceil(ward)), 14) + 6;
  }
  // What is acting on the player, in words.
  let R = x + w;
  for (const [on, text, tint] of [
    [m.stun > 0, "Stunned", T.warn],
    [m.burn > 0, "Burning", ink(1)],
    [m.slow > 0, "Slowed", ink(0)],
    [m.swift > 0, "Swift", T.good],
    [v < 0.3 && m.hp > 0, "Low", T.bad],
  ]) {
    if (!on) continue;
    const q = measure(text, K.min);
    if (R - q < X) break;
    txt(text, R, y - 8, K.min, tint, { align: "right" });
    R -= q + 9;
  }
  c.fillStyle = "#01040a";
  c.fillRect(x - 2, y - 2, w + 4, h + 4);
  c.fillStyle = "#2b3448";
  c.fillRect(x, y, w, h);
  c.fillStyle = "#fff1d8";
  c.fillRect(x, y, (w * min(whole, s.trail)) / whole, h);
  c.fillStyle = col;
  c.fillRect(x, y, (w * m.hp) / whole, h);
  c.fillStyle = "#ffffff50";
  c.fillRect(x, y, (w * m.hp) / whole, h * 0.32);
  if (ward) {
    const a = x + (w * m.hp) / whole,
      q = (w * ward) / whole;
    c.fillStyle = "#b9d8ff";
    c.fillRect(a, y, q, h);
    c.save();
    c.beginPath();
    c.rect(a, y, q, h);
    c.clip();
    for (let i = -h; i < q; i += 6) line(a + i, y + h, a + i + h, y, "#4f78b8", 1.6);
    c.restore();
  }
  // A notch every 25 points gives hits a scale.
  for (let p = 25; p < whole && whole <= 400; p += 25) line(x + (w * p) / whole, y + h * 0.4, x + (w * p) / whole, y + h, "#01040aa0", 1.2);
  c.lineWidth = K.strong ? 2 : 1;
  c.strokeStyle = K.strong ? "#fff" : "#dcc48c90";
  c.strokeRect(x - 2.5, y - 2.5, w + 5, h + 5);
  const crown = m.charge >= 100 ? "Crown ready" : "Crown " + floor(m.charge) + "%",
    size = K.min,
    cw = measure(crown, size),
    name = spells[m.type].label;
  txt(crown, x + w, y + h + size + 4, size, m.charge >= 100 ? T.gold : T.silver, { align: "right" });
  if (measure(name, size) + cw + 8 < w) txt(name, x, y + h + size + 4, size, ink(m.type));
}
function selector(M, x, y, r, q, next, prompt) {
  const m = M.me,
    then = (m.type + 1) % 3,
    k = K.still ? 0 : clamp(m.swapping / 0.22);
  // Current school in its own shape, the next one waiting beside it.
  const T = K.T;
  pip(m.type, x, y, r * (1.08 + 0.12 * k), "#0a1424", ink(m.type));
  school(m.type, x, y + (m.type === 1 ? r * 0.12 : 0), r * (m.type === 1 ? 0.52 : 0.62));
  pip(then, next[0], next[1], q, "#0a1424", ink(then));
  school(then, next[0], next[1] + (then === 1 ? 1.5 : 0), q * 0.6);
  const mx = (x + next[0]) / 2 + (next[0] < x ? -r + q : r - q) / 2,
    d = next[0] < x ? 1 : -1;
  line(mx - 2 * d, y - 4, mx + 2 * d, y, T.gold, 1.6);
  line(mx + 2 * d, y, mx - 2 * d, y + 4, T.gold, 1.6);
  if (prompt) chip(prompt, next[0], y + 34);
}
function tray(L, x, y, w, h, moon) {
  // One dark sill with tapered ends, rising into an arch around the moon.
  const pad = 10,
    rise = moon ? moon.r + 11 : 0,
    top = moon ? max(0, rise - (moon.y - y)) : 0,
    H = h + top;
  stamp(["tray", w, h, moon?.x, moon?.r].join(), x - pad, y - top - pad, w + pad * 2, H + pad * 2, (c) => {
    c.translate(pad, pad + top);
    const path = () => {
      const t = min(16, h / 2);
      c.beginPath();
      c.moveTo(0, h * 0.55);
      c.lineTo(t, 0);
      if (moon) {
        const u = moon.x - x,
          v = moon.y - y,
          half = Math.sqrt(max(0, rise * rise - v * v)),
          a = Math.atan2(-v, -half);
        c.lineTo(u - half - 8, 0);
        c.quadraticCurveTo(u - half, 0, u + cos(a + 0.12) * rise, v + sin(a + 0.12) * rise);
        c.arc(u, v, rise, a + 0.12, -PI - a - 0.12 + tau, false);
        c.quadraticCurveTo(u + half, 0, u + half + 8, 0);
      }
      c.lineTo(w - t, 0);
      c.lineTo(w, h * 0.55);
      c.lineTo(w - t * 0.7, h);
      c.lineTo(t * 0.7, h);
      c.closePath();
    };
    path();
    c.globalAlpha = K.T.alpha;
    c.shadowColor = "#000812";
    c.shadowBlur = 8 * K.U;
    c.fillStyle = K.T.plate;
    c.fill();
    c.shadowBlur = 0;
    c.globalAlpha = 1;
    const g = c.createLinearGradient(0, -top, 0, h);
    g.addColorStop(0, K.strong ? "#ffffff" : "#f6e6bd");
    g.addColorStop(0.45, K.strong ? "#ffffff" : "#b08b4e90");
    g.addColorStop(1, K.strong ? "#ffffff" : "#b08b4e18");
    c.strokeStyle = g;
    c.lineWidth = K.strong ? 2 : 1.3;
    c.stroke();
  });
  region("base", x, y - top, w, H);
}
export function cluster(M, L, s, pad) {
  const m = M.me,
    B = L.base,
    T = K.T,
    y = B.y,
    kit = L.kit ? m.moves : null,
    keys = pad ? ["RT", "B", "X", "LT", "RB"] : ["LMB", "Space", "E", "R", "Q"],
    slots = pad ? ["↑", "→", "↓", "←"] : ["1", "2", "3", "4"];
  const cd = {
    cast: ability(s, "cast", m.cd),
    blink: ability(s, "blink", m.blink),
    nova: ability(s, "nova", m.nova),
    moves: kit?.map((v, i) => v && ability(s, "m" + i, max(0, m.moveCd?.[i] || 0))),
  };
  const rune = m.rune && { of: m.rune.period, on: m.rune.period - (m.remaining ?? m.rune.period), tint: m.rune.tint || T.gold };
  const row = (x0, y0, big, small, r1, r2, gap) => {
    medallion(x0, y0, r1, cd.cast, ink(m.type), () => school(m.type, 0, m.type === 1 ? 1 : 0, r1 * 0.56), { label: keys[0], count: false, segments: rune?.of < 13 ? rune : null });
    medallion(x0 + big, y0, r1, cd.blink, T.gold, () => icon("blink", 0, 0, r1 * 1.15), { label: keys[1] });
    medallion(x0 + big * 2, y0, r1, cd.nova, T.gold, () => icon("nova", 0, 0, r1 * 1.15), { label: keys[2] });
    [0, 1, 2, 3].forEach((i) => {
      const v = kit?.[i];
      if (!v) {
        // An empty socket: quiet, but plainly a place for a move.
        const X = x0 + big * 2 + gap + small * i;
        disc(X, y0, r2 * 0.72, "#01040a80");
        ring(X, y0, r2 * 0.72, K.strong ? "#b9c4d6" : "#8b97ab70", 1.2);
        disc(X, y0, 1.8, K.strong ? "#b9c4d6" : "#8b97ab90");
        return;
      }
      const tint = v.tint || ink(v.type ?? m.type);
      medallion(x0 + big * 2 + gap + small * i, y0, r2, cd.moves[i], tint, () => {
        const b = r2 * 1.5;
        stamp("g" + v.shape + tint + r2, -b / 2, -b / 2, b, b, (g) => {
          g.translate(b / 2, b / 2);
          glyph(g, v.shape, r2 * 0.55, tint);
        });
      }, { label: slots[i], tier: v.tier || 0 });
    });
  };
  if (B.mode === "wide") {
    const x = B.x;
    tray(L, x - 368, y - 34, 736, 76, { x, y: y - 6, r: 29 });
    selector(M, x - 296, y - 6, 19, 11, [x - 342, y - 6], keys[4]);
    vitality(M, x - 262, y - 4, 212, 13, s, L);
    crownMoon(M, x, y - 6, 29, s, keys[3]);
    row(x + 66, y - 6, 49, 41, 20, 17, 49);
    if (m.charge >= 100) region("ready", x - 56, y - 76, 112, 20);
    if (m.charge >= 100) txt("Crown ready", x, y - 60, 15, T.gold, { font: "C", align: "center", on: "world", group: "ready" });
  } else {
    const x0 = B.x - B.w / 2,
      x1 = B.x + B.w / 2,
      touch = B.mode === "touch";
    tray(L, x0, y - 34, B.w, touch ? 66 : 72, { x: x1 - 36, y: y - 3, r: 24 });
    const tight = L.phone && touch && B.w < 306;
    if (tight) school(m.type, x0 + 26, y - 3, 16);
    else selector(M, x0 + 28, y - 3, 16, 9, [x0 + 63, y - 3]);
    const inset = tight ? 50 : 84;
    vitality(M, x0 + inset, y - 3, B.w - inset - 74, 11, s, L);
    crownMoon(M, x1 - 36, y - 3, 24, s, touch ? "" : keys[3]);
    if (!touch) {
      if (!kit) row(B.x - 56, y + 60, 56, 0, 19, 0, 0);
      else {
        tray(L, x0, y + 38, B.w, 72);
        row(x0 + 34, y + 62, 48, 43, 19, 16, 52);
      }
    }
  }
  if (L.tactile) thumbs(M, L, cd, rune);
}
// On touch the page's own buttons carry the controls; the canvas adds a
// cooldown ring around each so readiness is seen where the thumb already is.
function thumbs(M, L, cd, rune) {
  const m = M.me,
    T = K.T,
    c = K.c;
  const at = {
    tf: [cd.cast, ink(m.type)],
    tb: [cd.blink, T.gold],
    tn: [cd.nova, T.gold],
    tr: [{ f: m.charge / 100, ready: m.charge >= 100, popped: 0 }, ink(m.type)],
  };
  cd.moves?.forEach((a, i) => a && (at["m" + i] = [a, m.moves[i].tint || ink(m.type)]));
  for (const r of L.dom) {
    const x = r.x + r.w / 2,
      y = r.y + r.h / 2,
      q = r.w / 2 + 3.5;
    if (r.id === "ts") {
      ring(x, y, q, "#01040ac0", 5);
      ring(x, y, q, ink((m.type + 1) % 3), 3);
      pip((m.type + 1) % 3, x + q * 0.72, y - q * 0.72, 7);
      continue;
    }
    const v = at[r.id];
    if (!v) continue;
    const [a, col] = v;
    ring(x, y, q, "#01040ac0", 5);
    if (!a.ready) ring(x, y, q, "#4b5970", 2);
    ring(x, y, q, a.ready ? col : T.ivory, 3.2, -PI / 2, -PI / 2 + tau * clamp(a.f));
    if (a.popped > 0 && !K.still) {
      c.globalAlpha = a.popped;
      ring(x, y, q + 9 * (1 - a.popped), "#fff6dd", 3);
      c.globalAlpha = 1;
    }
  }
}

// ---------- announcements ----------
export function announce(M, L, s, top, banner) {
  const T = K.T,
    c = K.c;
  // Use one line above the vitality tray on phones. Stacking announcements
  // here would cover the thumb controls or the mage on a short screen.
  if (L.phone) {
    const move = s.move?.age < 1.5 && s.move.name;
    const call = !L.coach && s.call;
    if (!move && !call && !banner && !s.toast) s.toast = s.toasts.shift() ?? null;
    const message = move || (call && call.title + " · " + call.sub) || (!banner && s.toast?.text);
    if (!message) return;
    const text = fit(message, L.base.w - 26, K.min);
    const w = ceil(measure(text, K.min)) + 24;
    const y = L.base.top - 28;
    plate("notice", L.base.x - w / 2, y, w, 22);
    txt(text, L.base.x, y + 16, K.min, T.gold, { align: "center" });
    return;
  }
  if (!banner && !s.toast) s.toast = s.toasts.shift() ?? null;
  if (s.toast && !banner) {
    const q = s.toast,
      size = L.small ? 13 : 14,
      room = min(360, L.w - 20),
      text = fit(q.text, room - 28, size),
      w = ceil((measure(text, size) + 28) / 6) * 6,
      a = ease(q.age / 0.18) * (1 - ease((q.age - q.long) / 0.25)),
      y = L.portrait ? L.base.top - 62 : top + 2,
      x = L.w / 2 - w / 2;
    c.globalAlpha = a;
    plate("toast", x, y, w, 26);
    txt(text, L.w / 2, y + 18, size, T.gold, { align: "center" });
    c.globalAlpha = 1;
  }
  const v = s.call;
  if (v && !L.coach) {
    const { x, w } = L.call,
      // On a tall phone callouts sit above the fight unless a banner is there.
      y = L.portrait && !banner ? max(L.call.y - 60, (L.chips || 0) + 8) : L.portrait ? max(L.call.y, L.bannerEnd || 0) : L.call.y,
      tint = v.tint === "school" ? ink(M.me.type) : T[v.tint],
      a = min(1, v.age / 0.12) * (1 - ease((v.age - 1.7) / 0.3)),
      size = L.small ? 20 : 26,
      slide = K.still ? 0 : 14 * (1 - ease(v.age / 0.2));
    const title = fit(v.title, w - 44, size, "C"),
      sub = fit(v.sub, w - 44, L.small ? 12 : 14),
      wide = ceil((max(measure(title, size, "C"), measure(sub, L.small ? 12 : 14)) + 58) / 6) * 6;
    c.globalAlpha = max(0, a);
    plate("call", x - slide, y, min(w, wide), L.small ? 46 : 58, tint);
    icon(v.icon, x - slide + 22, y + (L.small ? 23 : 29), L.small ? 22 : 28, tint);
    txt(title, x - slide + 42, y + (L.small ? 21 : 28), size, tint, { font: "C" });
    txt(sub, x - slide + 42, y + (L.small ? 37 : 47), L.small ? 12 : 14, T.ivory);
    c.globalAlpha = 1;
  }
  if (s.move?.name && s.move.age < 1.5) {
    const age = s.move.age,
      size = L.small ? 16 : 20,
      full = M.me.charge >= 100 && L.base.mode === "wide";
    c.globalAlpha = min(1, age / 0.1) * min(1, (1.5 - age) / 0.4);
    const name = fit(s.move.name, L.portrait ? L.w - 20 : 300, size, "C"),
      wide = measure(name, size, "C"),
      y = L.base.top - (full ? 34 : 14);
    region("move", L.base.x - wide / 2, y - size, wide, size + 4);
    txt(name, L.base.x, y, size, K.strong ? T.ivory : s.move.tint || ink(M.me.type), { font: "C", align: "center", on: "world", group: "move" });
    c.globalAlpha = 1;
  }
}
