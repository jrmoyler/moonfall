import { particle, out } from "./adapt.js";
import { colors, spells, rad, dist, crowns } from "./sim.js";
import { glyph } from "./arcanum-preview.js";
const { PI, sin, cos } = Math,
  tau = 2 * PI;
// Last move cast by the local mage, kept here so its name can linger after m.casting clears.
let lastCast = null;
const countdown = (n) =>
  Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0");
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
  if (!i)
    for (let j = 0; j < 6; j++) {
      c.rotate(PI / 3);
      path([
        [0, 0],
        [0, 21],
      ]);
      path([
        [-6, 11],
        [0, 16],
        [6, 11],
      ]);
      path([
        [0, 8],
        [6, 4],
      ]);
    }
  else if (i === 1) {
    path([
      [0, -21],
      [12, -7],
      [12, -12],
      [18, 2],
      [15, 12],
      [5, 19],
      [-6, 19],
      [-16, 10],
      [-16, 0],
      [-8, -12],
      [-9, 0],
      [-3, -5],
      [0, -21],
    ]);
    path([
      [-4, 18],
      [-8, 10],
      [2, -4],
      [8, 10],
      [4, 18],
    ]);
  } else
    path([
      [0, -20],
      [12, -20],
      [1, -3],
      [13, -3],
      [-9, 21],
      [-3, 3],
      [-14, 3],
      [0, -20],
    ]);
  c.restore();
}
export function paint(c, M, project, pad, mouse, F = null) {
  const W = c.canvas.width,
    H = c.canvas.height,
    U = Math.min(W / (W < H ? 535 : 785), H / (H < 550 ? 520 : 710)),
    m = M.me,
    t = M.time,
    P = (o, y = 0) => project(o.x, y, o.z),
    scale = project(1, 0, 0)[0] - project(0, 0, 0)[0];
  c.clearRect(0, 0, W, H);
  // The outro is a clean frame: no panels, names or bars over the moment.
  if (F?.outro) return cinema(c, M, F, P, U, scale);
  function txt(
    s,
    x,
    y,
    size = 14,
    col = "#fff4da",
    font = "J",
    align = "center",
  ) {
    c.fillStyle = col;
    c.font = size + "px " + font;
    c.textAlign = align;
    c.shadowColor = "#030912";
    c.shadowBlur = 4;
    c.fillText(s, x, y);
    c.shadowBlur = 0;
  }
  function circle(x, y, r, col, w = 0, v = 1) {
    c.beginPath();
    c.ellipse(x, y, r, r * v, 0, 0, tau);
    if (w) {
      c.lineWidth = w;
      c.strokeStyle = col;
      c.stroke();
    } else {
      c.fillStyle = col;
      c.fill();
    }
  }
  function glow(x, y, r, col) {
    let g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, col + "dc");
    g.addColorStop(1, col + "00");
    circle(x, y, r, g);
  }
  function line(x, y, X, Y, w, col) {
    c.strokeStyle = col;
    c.lineWidth = w;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(X, Y);
    c.stroke();
  }
  c.globalCompositeOperation = "lighter";
  const hue = ["#ffe095", "#b1f5ff", "#ff8137"][M.arena];
  function rune(a, r, col, phase, alpha) {
    const [x, y] = P(a, 0.03);
    if (x + r < 0 || x - r > W || y + r < 0 || y - r > H) return;
    c.save();
    c.translate(x, y);
    c.scale(1, 0.668);
    c.rotate(phase);
    c.globalAlpha = alpha;
    circle(0, 0, r, col + "26");
    circle(0, 0, r, col, 1.6 * U);
    circle(0, 0, r * 0.89, col, 1.1 * U);
    for (let j = 0; j < 12; j++) {
      c.rotate(tau / 12);
      line(0, r * 0.78, 0, r * 0.96, U, col);
      if (!(j % 2)) {
        line(0, r * 0.76, r * 0.655, -r * 0.38, U, col + "aa");
        circle(0, r * 0.83, 2 * U, col);
      }
    }
    c.restore();
  }
  for (let a of M.pools) rune(a, 3.5 * scale, "#77e9ff", t * 0.1, 0.52);
  for (let a of M.seals) {
    if (a.cooldown) continue;
    rune(a, 2 * scale, "#ffd789", t * 0.32, 0.87);
    let [x, y] = P(a, 0.1);
    glow(x, y, scale * 0.76, "#9e5b13");
    if (a.owner === m.i)
      txt(
        "CLAIMING " + Math.floor(a.progress * 80) + "%",
        x,
        y + scale,
        13 * U,
        "#ffda83",
      );
    else txt("✦", x, y + 8 * U, 25 * U, "#ffd46d");
  }
  for (let h of M.hazards) {
    rune(h, scale * 3, "#ff3929", t, 1);
    let [x, y] = P(h);
    circle(x, y, scale * 3 * (1 - h.left / 1.75), "#ff491ccc", 3 * U, 0.668);
  }
  for (let w of M.walls)
    if (w.hp > 0) {
      let [x, y] = P(w, 2.55);
      glow(x, y, scale * 0.82, "#2587b5");
      circle(x, y, scale * 0.065, "#bcfeff");
    }
  for (let i = 0; i < 90; i++) {
    let x = (i * 97 + t * 13) % W,
      y = (i * i * 31 + H - ((t * 20) % H)) % H;
    c.globalAlpha = 0.4 + 0.35 * sin(i + t * 2);
    circle(x, y, 1.5 * U, hue);
  }
  c.globalAlpha = 1;
  for (let l of M.loot)
    if (!l.used) {
      let [x, y] = P(l, 0.77);
      glow(x, y, scale * 0.92, l.kind === "heal" ? "#168959" : "#be6612");
      txt(l.kind === "heal" ? "+" : "✦", x, y + 5, 18);
    }
  for (let a of M.mages)
    if (a.hp && !a.absent) {
      let [x, y] = P(a, 2);
      if (a.hit) glow(x, y, scale * 1.4, "#ff5e42");
      if (a.burn > 0) glow(x, y + scale, scale, "#ff6200");
      if (a.slow) glow(x, y + scale, scale, "#40baff");
    }
  if (M.aim != null) {
    const [x, y] = P(m, 1.12),
      a = M.aim;
    c.save();
    c.setLineDash([5 * U, 9 * U]);
    line(
      x + sin(a) * scale,
      y + cos(a) * scale * 0.668,
      x + sin(a) * scale * 4.5,
      y + cos(a) * scale * 3,
      1.3 * U,
      colors[m.type] + "93",
    );
    c.restore();
  }
  for (let s of M.shots) {
    // Move projectiles carry their own WebGL ribbon trail.
    if (s.element) continue;
    let [x, y] = P(s, 1.12),
      col = s.tint || colors[s.type];
    glow(x, y, scale * 0.48, col);
  }
  for (let e of M.fx) {
    // Move casts and camera shake are rendered in WebGL (vfx.js).
    if (e.kind === "cast" || e.kind === "shake") continue;
    let p = e.age / e.life,
      [x, y] = P(e, e.kind === "ground" || e.kind === "nova" ? 0.05 : 1),
      col = e.tint || colors[e.type],
      r = scale * e.size * out(p);
    c.globalAlpha = 1 - p;
    if (e.kind === "number") continue;
    if (e.kind === "chain") {
      let [X, Y] = project(e.x2, 1, e.z2);
      for (let j = 1; j <= 12; j++) {
        let u = j / 12,
          xx = x + (X - x) * u,
          yy = y + (Y - y) * u + sin(j * 42 + t) * 8;
        line(x, y, xx, yy, 3, col);
        x = xx;
        y = yy;
      }
      continue;
    }
    if (e.kind === "ground") {
      circle(x, y, scale * 1.3, col + "22", 0, 0.668);
      circle(x, y, scale * 1.2, col + "55", 1, 0.8);
      continue;
    }
    if (e.kind === "reaction") rune(e, r, col, t, 1 - p);
    if (e.kind === "nova") {
      circle(x, y, r, col, 4 * U, 0.668);
      circle(x, y, r * 0.88, col, 2 * U, 0.668);
    }
    // The trail and contact already live in the WebGL pass. Leave the
    // receiver readable under simultaneous hits and elemental reactions.
    if (e.kind === "impact" || e.kind === "reaction") {
      c.globalAlpha *= 0.46;
      glow(x, y, scale * 0.78, col);
    } else glow(x, y, Math.max(0.1, scale * 1.25), col);
    for (let j = 0; j < 16; j++) {
      let a = j * 2.4,
        h = r * (0.8 + sin(j * 28) * 0.3);
      line(
        x + h * 0.65 * cos(a),
        y + h * 0.5 * sin(a),
        x + h * cos(a),
        y + h * 0.8 * sin(a),
        2 * U * particle(p, 0.5 + 0.5 * sin(j)),
        col,
      );
    }
  }
  c.globalAlpha = 1;
  c.globalCompositeOperation = "source-over";
  for (let a of M.mages)
    if (a.hp && !a.absent) {
      let [x, y] = P(a, a.warden ? 4.2 : 3.5),
        w = U * (a !== m ? 48 : 70);
      if (a.windup) {
        const [cx, cy] = P(a);
        circle(
          cx,
          cy,
          scale * (1.1 + Math.max(0, a.windup - t) * 3),
          "#ff7456",
          3 * U,
          0.668,
        );
        txt("VOLLEY", x, y - 26 * U, 15 * U, "#ffac87");
      }
      c.fillStyle = "#020915";
      c.fillRect(x - w / 2 - 2, y - 2, w + 4, 8 * U);
      c.fillStyle = a !== m ? "#ff7368" : "#41ffe4";
      c.fillRect(x - w / 2, y, (w * a.hp) / a.max, 4 * U);
      if (a !== m && (x < 0 || x > W || y < 0 || y > H) && dist(m, a) < 13) {
        let angle = Math.atan2(y - H / 2, x - W / 2);
        const d = Math.min(
          (W / 2 - 20 * U) / Math.abs(cos(angle)),
          (H / 2 - 18 * U) / Math.abs(sin(angle)),
        );
        let u = W / 2 + cos(angle) * d,
          v = H / 2 + sin(angle) * d;
        circle(u, v, 7 * U, "#160d1adc");
        circle(u, v, 5 * U, "#ff7a64", 2 * U);
        continue;
      }
      if (a.marked > 0)
        circle(x - w / 2 - 7 * U, y + 2 * U, 4 * U, colors[a.mark]);
      if (a !== m)
        txt(
          a.warden || a.human ? a.name : a.name.split(" ")[0],
          x,
          y - 6 * U,
          12 * U,
          "#fff8ec",
          "S",
        );
      else {
        txt("YOU", x, y - 8 * U, 11 * U, "#adfff6");
        if (mouse) {
          circle(mouse[0], mouse[1], 10 * U, "#fff6d5", 1.4);
          circle(mouse[0], mouse[1], 2, "white");
        }
      }
    }
  for (let e of M.fx)
    if (e.kind === "number") {
      // Numbers punch in with a short overshoot; heavy hits read larger.
      let [x, y] = P(e, 3.55 + e.age * 2);
      const pop = 1 + 0.55 * Math.max(0, 1 - e.age / 0.14) ** 2,
        heavy = e.value >= 20 ? 1.3 : 1;
      c.globalAlpha = Math.min(1, 3 * (1 - e.age / e.life));
      txt(
        "−" + e.value,
        x + 22 * U,
        y,
        Math.round(18 * U * pop * heavy),
        e.victim === m.i ? "#ff8877" : heavy > 1 ? "#ffd36b" : "#fff2a9",
        "S",
      );
    }
  c.globalAlpha = 1;
  const outside = rad(m) > M.radius;
  let g = c.createRadialGradient(
    W / 2,
    H / 2,
    H * 0.18,
    W / 2,
    H / 2,
    Math.hypot(W, H) * 0.57,
  );
  g.addColorStop(0, "#02051200");
  g.addColorStop(1, outside || m.hit ? "#fe1749df" : "#02041270");
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  c.save();
  c.scale(U, U);
  let w = W / U,
    h = H / U;
  const portrait = W < H;
  const tactile = !pad && !document.getElementById("touch").hidden;
  // Chisel the corners and illuminate only the top rim to keep the field visible.
  function panel(x, y, a, b) {
    const glass = c.createLinearGradient(x, y, x, y + b);
    glass.addColorStop(0, "#142234ed");
    glass.addColorStop(1, "#010919c9");
    c.beginPath();
    c.moveTo(x + 8, y);
    c.lineTo(x + a - 8, y);
    c.lineTo(x + a, y + 8);
    c.lineTo(x + a, y + b - 8);
    c.lineTo(x + a - 8, y + b);
    c.lineTo(x + 8, y + b);
    c.lineTo(x, y + b - 8);
    c.lineTo(x, y + 8);
    c.closePath();
    c.fillStyle = glass;
    c.fill();
    c.strokeStyle = "#e2bf7666";
    c.lineWidth = 1;
    c.stroke();
    line(x + 12, y, x + a - 12, y, 1, "#ffe4a3ad");
  }
  const clock = portrait ? 162 : 0;
  if (M.round)
    txt("HUNT  " + M.round + " / 3", w / 2, clock + 87, 14, "#ffe2a3");
  panel(23, 23, 222, 86);
  txt(M.alive + " LEFT", 42, 51, 19, "#fff4da", "C", "left");
  txt(m.kills + " KILLS", 227, 51, 15, "#f6ca88", "J", "right");
  txt(
    "RANK " + m.level + "   /   " + spells[m.type].label.toUpperCase(),
    42,
    77,
    12,
    colors[m.type],
    "J",
    "left",
  );
  panel(w / 2 - 112, clock + 22, 224, 42);
  txt(
    outside
      ? "RETURN TO THE RING"
      : M.eclipse === false
        ? M.banner || "TRAINING GROUNDS"
        : t < (M.eclipseDelay ?? 9)
          ? "ECLIPSE IN  " + countdown(Math.ceil((M.eclipseDelay ?? 9) - t))
          : "ECLIPSE   " + Math.ceil(M.radius) + " m",
    w / 2,
    clock + 49,
    16,
    outside ? "#ff6d79" : "#f8df9a",
  );
  let X = w - 92,
    Y = 93;
  circle(X, Y, 70, "#07162ae5");
  circle(X, Y, 70, "#dec48c", 1);
  circle(X, Y, 74, "#dec48c85", 1);
  for (let j = 0; j < 32; j++) {
    const a = (j * tau) / 32,
      r = j % 4 === 0 ? 63 : 67;
    line(
      X + r * cos(a),
      Y + r * sin(a),
      X + 70 * cos(a),
      Y + 70 * sin(a),
      1,
      "#edd09b99",
    );
  }
  for (const r of [22, 44]) circle(X, Y, r, "#7dbfcd35", 1);
  circle(X, Y, M.radius * 2, "#ff769a", 1.5);
  for (let a of M.seals)
    if (!a.cooldown) txt("✦", X + a.x * 2, Y + a.z * 2 + 4, 12, "#ffd97d");
  for (let a of [...M.loot, ...M.mages])
    if (!a.used && a.hp !== 0 && !a.absent)
      circle(
        X + a.x * 2,
        Y + a.z * 2,
        a === m ? 5 : a.kind ? 1.8 : 3,
        a === m
          ? "#6affff"
          : a.kind
            ? a.kind === "heal"
              ? "#51f5b0"
              : "#ffc15e"
            : "#ff7066",
      );
  const kit = Array.isArray(m.moves) && m.moves.some(Boolean) ? m.moves : null;
  if (m.casting && m.casting.until > t) {
    const key = m.casting.id + "@" + m.casting.until;
    if (!lastCast || lastCast.key !== key) {
      const mv = (kit || []).find((x) => x && x.id === m.casting.id);
      lastCast = {
        key,
        at: t,
        id: m.casting.id,
        name: (mv && mv.name) || m.casting.name || "",
        tint: m.casting.tint || (mv && mv.tint) || colors[m.type],
      };
    }
  }
  if (lastCast && (t < lastCast.at || t - lastCast.at > 1.6)) lastCast = null;
  const newest = M.events.find(
    (e) => t - e.t < 2.5 && !(lastCast && e.text === lastCast.name),
  );
  if (newest) {
    const width = Math.min(
      w - 40,
      Math.max(140, newest.text.length * 8.8 + 24),
    );
    const eventY = m.rune && (m.echo || m.rune.shape==="rain") ? clock + 102 : h - 185;
    panel(w / 2 - width / 2, eventY, width, 26);
    txt(newest.text, w / 2, eventY+18, 14, "#ffe6a8", "S");
  }
  if (m.rune)
    txt(
      "RUNE " + (m.remaining ?? m.rune.period),
      226,
      101,
      11,
      m.rune.tint,
      "J",
      "right",
    );
  const col = colors[m.type],
    cx = w / 2,
    cy = h - 52;
  const ribbon = c.createLinearGradient(cx - 244, 0, cx + 244, 0);
  [0, 0.2, 0.8, 1].forEach((x, i) =>
    ribbon.addColorStop(x, i === 0 || i === 3 ? "#03091800" : "#030918ed"),
  );
  c.fillStyle = ribbon;
  c.fillRect(cx - 244, h - 104, 488, 107);
  for (const sign of [-1, 1]) {
    line(cx, h - 103, cx + sign * 198, h - 103, 1, "#ebb97095");
  }
  const vital = m.hp / m.max;
  // Lost health lingers as a pale trail that drains after a beat.
  if (F) {
    const step = Math.max(0, Math.min(0.1, t - (F.trailT ?? t)));
    F.trailT = t;
    if ((F.trail ?? 0) < m.hp) {
      F.trail = m.hp;
      F.trailHold = 0;
    } else if ((F.trailHold = (F.trailHold || 0) + step) > 0.45)
      F.trail = Math.max(m.hp, F.trail - m.max * 0.9 * step);
    c.fillStyle = "#fff1d8aa";
    c.fillRect(cx - 180 + 165 * vital, h - 56, 165 * Math.max(0, (F.trail - m.hp) / m.max), 7);
  }
  const low = vital < 0.25 && m.hp > 0 && Math.sin(t * 9) > -0.2;
  txt(Math.ceil(m.hp) + " / " + m.max, cx - 98, h - 65, 16, low ? "#ffb4a6" : "#fff9e8");
  for (const [y, f, color] of [
    [h - 56, vital, vital < 0.25 ? (low ? "#ff5d5d" : "#d84a55") : vital < 0.5 ? "#f2c35c" : "#48f5cb"],
    [h - 43, m.charge / 100, col],
  ]) {
    if (y === h - 56 && F) {
      c.fillStyle = "#40364a";
      c.fillRect(cx - 180 + 165 * Math.max(f, (F.trail - m.hp) / m.max + f), y, 165 * (1 - Math.max(f, (F.trail - m.hp) / m.max + f)), 7);
    } else {
      c.fillStyle = "#40364a";
      c.fillRect(cx - 180, y, 165, 7);
    }
    c.fillStyle = color;
    c.fillRect(cx - 180, y, 165 * f, 7);
    line(cx - 180, y, cx - 180 + 165 * f, y, 1, "#ffffffb0");
    for (let j = 1; j < 4; j++)
      line(
        cx - 180 + (165 * j) / 4,
        y,
        cx - 180 + (165 * j) / 4,
        y + 7,
        2,
        "#02081f88",
      );
  }
  txt(
    (tactile ? "" : pad ? "LT" : "R") +
      "  " +
      crowns[m.type].label.toUpperCase() +
      " " +
      (m.charge >= 100 ? "READY" : Math.floor(m.charge) + "%"),
    cx - 98,
    h - 16,
    12,
    col,
  );
  ["CAST", "BLINK", "NOVA"].forEach((label, i) => {
    const x = cx + 27 + 68 * i,
      k = [m.cd, m.blink, m.nova][i],
      max = [spells[m.type].cooldown, m.haste ? 2 : 3.3, 7][i],
      ink = i ? "#ffda93" : col;
    if (k <= 0) {
      const light = c.createRadialGradient(x, cy - 7, 14, x, cy - 7, 34);
      light.addColorStop(0, ink + "66");
      light.addColorStop(1, ink + "00");
      circle(x, cy - 7, 34, light);
    }
    circle(x, cy - 7, 26, "#081120");
    circle(x, cy - 7, 22, ink + "40", 1);
    circle(x, cy - 7, 26, "#595064", 2);
    c.beginPath();
    c.arc(x, cy - 7, 26, -PI / 2, -PI / 2 + tau * Math.max(0, 1 - k / max));
    c.strokeStyle = ink;
    c.lineWidth = 2;
    c.stroke();
    txt(k > 0 ? k.toFixed(1) : label, x, cy - 3, 13, k > 0 ? "#ccd6e8" : ink);
    txt(
      tactile
        ? k > 0
          ? label
          : ""
        : (pad ? ["RT", "B", "X"] : ["LMB", "SPACE", "E"])[i],
      x,
      h - 13,
      11,
      "#f7f2dd",
    );
  });
  if (kit) {
    // Equipped Arcanum moves: a row of four badges above the ribbon, fixed by slot.
    const by = h - 131;
    const back = c.createLinearGradient(0, by - 30, 0, h - 104);
    back.addColorStop(0, "#03091800");
    back.addColorStop(1, "#030918c8");
    c.fillStyle = back;
    c.beginPath();
    c.ellipse(cx, h - 104, 150, 54, 0, PI, tau);
    c.fill();
    kit.forEach((mv, i) => {
      if (!mv) return;
      const x = cx + (i - 1.5) * 54,
        ink = mv.tint || colors[mv.type ?? m.type],
        max = mv.cooldown || 1,
        k = Math.max(0, (m.moveCd && m.moveCd[i]) || 0),
        f = Math.min(1, k / max),
        flash =
          lastCast && lastCast.id === mv.id ? Math.max(0, 1 - (t - lastCast.at) / 0.5) : 0;
      if (k <= 0) {
        const light = c.createRadialGradient(x, by, 12, x, by, 30);
        light.addColorStop(0, ink + "55");
        light.addColorStop(1, ink + "00");
        circle(x, by, 30, light);
      }
      circle(x, by, 19, "#081120f2");
      c.save();
      c.translate(x, by);
      c.globalAlpha = k > 0 ? 0.45 : 1;
      if (k <= 0) {
        c.shadowColor = ink;
        c.shadowBlur = 6;
      }
      glyph(c, mv.shape, 10.5, ink);
      c.restore();
      if (k > 0) {
        // Remaining cooldown as a darkened sweep, clearing clockwise from the top.
        c.beginPath();
        c.moveTo(x, by);
        c.arc(x, by, 18, -PI / 2 + tau * (1 - f), -PI / 2 + tau);
        c.closePath();
        c.fillStyle = "#01050dc4";
        c.fill();
        circle(x, by, 19, "#595064", 1.6);
        c.beginPath();
        c.arc(x, by, 19, -PI / 2, -PI / 2 + tau * (1 - f));
        c.strokeStyle = ink;
        c.lineWidth = 2;
        c.stroke();
        txt(k < 10 ? k.toFixed(1) : String(Math.ceil(k)), x, by + 5, 13, "#e6edf7");
      } else {
        circle(x, by, 19, ink, 2);
        circle(x, by, 15.5, ink + "55", 1);
      }
      for (let j = 0; j < mv.tier; j++) {
        const a = -PI / 2 + (j - (mv.tier - 1) / 2) * 0.32;
        circle(x + cos(a) * 22.5, by + sin(a) * 22.5, 1.6, "#ffe1a0");
      }
      if (flash) circle(x, by, 19 + (1 - flash) * 14, "#fff6dd", 2.5 * flash);
      if (!tactile) {
        const label = pad ? ["↑", "→", "↓", "←"][i] : String(i + 1);
        c.fillStyle = "#0b1424";
        c.strokeStyle = "#e2bf7699";
        c.lineWidth = 1;
        c.beginPath();
        if (c.roundRect) c.roundRect(x - 8, by + 13, 16, 13, 3);
        else c.rect(x - 8, by + 13, 16, 13);
        c.fill();
        c.stroke();
        txt(label, x, by + 23.5, pad ? 11 : 10, "#f7f2dd");
      }
    });
  }
  if (lastCast && lastCast.name) {
    const age = t - lastCast.at,
      a = Math.min(1, age / 0.12) * Math.min(1, (1.6 - age) / 0.5);
    c.globalAlpha = Math.max(0, a);
    const size = 30 - 4 * Math.min(1, age / 0.3);
    c.save();
    c.shadowColor = lastCast.tint;
    c.shadowBlur = 18;
    c.fillStyle = lastCast.tint;
    c.font = size + "px C";
    c.textAlign = "center";
    c.fillText(lastCast.name, w / 2, h - 200 - age * 8);
    c.restore();
    c.globalAlpha = 1;
  }
  txt(
    tactile ? "SWITCH" : (pad ? "RB" : "Q") + "  SWITCH",
    43,
    101,
    11,
    "#e3dcce",
    "J",
    "left",
  );
  if (outside) {
    let [x, y] = P(m);
    x /= U;
    y /= U;
    let angle = Math.atan2(-m.z * 0.668, -m.x);
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.beginPath();
    c.moveTo(80, 0);
    c.lineTo(61, -9);
    c.lineTo(65, 0);
    c.lineTo(61, 9);
    c.fillStyle = "#ffdfab";
    c.fill();
    c.restore();
  }
  if (M.objective)
    txt(
      M.objective + (M.objectiveProgress ? " · " + M.objectiveProgress : ""),
      w / 2,
      clock + 86,
      14,
      "#ffe093",
      "C",
    );
  else if (M.alive === 2 && !outside && !M.round)
    txt("FINAL DUEL", w / 2, clock + 90, 18, "#ffe093", "C");
  if (t < 5 && !(m.casting && t - (m.casting.until - 0.6) < 1.8) && !M.objective && !M.coach && !(kit && portrait) && !(m.rune && m.events.some(e=>e.text===m.rune.label && t-e.t<2.5)))
    txt(
      portrait
        ? "Hold seals for a Crown  •  Switch to combine"
        : "Hold gold seals for a Crown   •   Switch schools to combine strikes",
      w / 2,
      kit ? h - 238 : h - 121,
      17,
      "#fff8da",
      "S",
    );
  c.restore();
  if (F) cinema(c, M, F, P, U, scale);
}
const ease = (u) => 1 - (1 - Math.min(1, Math.max(0, u))) ** 3;
// Presentation layer: elimination bursts, vital pulses, story banners and
// the letterboxed outro. Drawn last so it sits above every HUD panel.
function cinema(c, M, F, P, U, scale) {
  const W = c.canvas.width,
    H = c.canvas.height;
  c.save();
  c.globalCompositeOperation = "lighter";
  for (const f of F.flashes) {
    const [x, y] = P(f, 1.2),
      u = f.age / 0.6,
      r = scale * (0.6 + 3.2 * ease(u));
    c.globalAlpha = (1 - u) ** 2;
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, "#fffbe8");
    g.addColorStop(0.35, f.tint + "aa");
    g.addColorStop(1, f.tint + "00");
    c.fillStyle = g;
    c.beginPath();
    c.ellipse(x, y, r, r * 0.75, 0, 0, tau);
    c.fill();
    c.strokeStyle = "#fff4d0";
    c.lineWidth = 3 * U * (1 - u);
    c.beginPath();
    c.ellipse(x, y + scale, r * 1.1, r * 0.73, 0, 0, tau);
    c.stroke();
  }
  c.globalCompositeOperation = "source-over";
  c.globalAlpha = 1;
  // Edge pulses for damage taken and a heartbeat at low vitality.
  const me = M.me,
    frail = me.hp > 0 && me.hp / me.max < 0.3 ? 1 - me.hp / me.max / 0.3 : 0;
  const edge = Math.min(0.42, F.hurt * 0.3 + F.pulse * 0.26 + 0.05 + frail * 0.22) - 0.05;
  if (edge > 0.01) {
    const g = c.createRadialGradient(W / 2, H / 2, H * 0.32, W / 2, H / 2, Math.hypot(W, H) * 0.56);
    g.addColorStop(0, "#ff1e3c00");
    g.addColorStop(1, "rgba(255,30,60," + edge + ")");
    c.fillStyle = g;
    c.fillRect(0, 0, W, H);
  }
  c.scale(U, U);
  const w = W / U,
    h = H / U;
  function spaced(s, x, y, size, col, font, track, alpha = 1) {
    c.font = size + "px " + font;
    c.textAlign = "center";
    if ("letterSpacing" in c) c.letterSpacing = track + "px";
    c.globalAlpha = alpha;
    c.shadowColor = "#030912";
    c.shadowBlur = 10;
    c.fillStyle = col;
    c.fillText(s, x + track / 2, y);
    c.shadowBlur = 0;
    if ("letterSpacing" in c) c.letterSpacing = "0px";
    c.globalAlpha = 1;
  }
  function rule(x, y, len, col, alpha) {
    const g = c.createLinearGradient(x - len, y, x + len, y);
    g.addColorStop(0, col + "00");
    g.addColorStop(0.5, col);
    g.addColorStop(1, col + "00");
    c.globalAlpha = alpha;
    c.fillStyle = g;
    c.fillRect(x - len, y, len * 2, 1.2);
    c.save();
    c.translate(x, y + 0.6);
    c.rotate(Math.PI / 4);
    c.fillStyle = col;
    c.fillRect(-3, -3, 6, 6);
    c.restore();
    c.globalAlpha = 1;
  }
  if (F.outro) {
    const u = F.phase,
      bar = ease(u * 2.4) * h * 0.1;
    c.fillStyle = "#02050c";
    c.fillRect(0, 0, w, bar);
    c.fillRect(0, h - bar, w, bar);
    const a = ease((u - 0.12) * 3),
      col = F.win ? "#ffe6a8" : "#ffb3a6";
    const ty = h * 0.8;
    spaced(F.title.toUpperCase(), w / 2, ty, 50, col, "C", 6 + 10 * a, a);
    rule(w / 2, ty + 20, 60 + 160 * a, col, a);
    spaced(
      (F.sub || "").toUpperCase(),
      w / 2,
      ty + 46,
      12,
      F.win ? "#cfe8ff" : "#d9a6b8",
      "J",
      7,
      a * 0.85,
    );
    c.restore();
    return;
  }
  if (F.banner) {
    const b = F.banner,
      a = ease(b.age / 0.45) * (1 - ease((b.age - 2.7) / 0.7)),
      y = h * 0.3 - 10 * (1 - ease(b.age / 0.5));
    spaced(b.title.toUpperCase(), w / 2, y, 42, "#fff1cf", "C", 4 + 6 * ease(b.age / 1.2), a);
    rule(w / 2, y + 16, 40 + 150 * ease(b.age / 0.8), b.tint || "#ffe1a0", a);
    spaced(b.sub.toUpperCase(), w / 2, y + 42, 12, b.tint || "#ffe1a0", "J", 5, a * 0.9);
  }
  if (F.toast) {
    const a = ease(F.toast.age / 0.2) * (1 - ease((F.toast.age - 1.7) / 0.5)),
      y = h - 260 + 8 * (1 - ease(F.toast.age / 0.25));
    spaced("✦  " + F.toast.text.toUpperCase() + "  ✦", w / 2, y, 14, "#ffe6a8", "J", 3, a);
  }
  c.restore();
}

