import {allied} from "./squads.js";
import {emblem} from "./emblems.js";
import {lesson,titleOf} from "./field-kit.js";
import { invocationFrame,fieldFrame } from "./plates.js";
import { icon } from "./icons.js";
import { particle, out } from "./adapt.js";
import { colors, spells, rad, dist, crowns } from "./sim.js";
const { PI, sin, cos } = Math,
  tau = 2 * PI;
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
export function paint(c, M, project, pad, mouse) {
  const W = c.canvas.width,
    H = c.canvas.height,
    U = Math.min(W / (W < H ? 535 : 785), H / (H < 550 ? 520 : 710)),
    m = M.me,
    t = M.time,
    P = (o, y = 0) => project(o.x, y, o.z),
    scale = project(1, 0, 0)[0] - project(0, 0, 0)[0];
  c.clearRect(0, 0, W, H);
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
    if (a.hp) {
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
    let [x, y] = P(s, 1.12),
      col = s.tint || colors[s.type];
    glow(x, y, scale * 0.48, col);
    // Project the approach onto the player's plane. Suppress near misses,
    // outgoing shots and the player's own shots in both snapshot formats.
    if (allied(m,M.mages[s.owner?.i ?? s.owner]) || (s.owner?.i ?? s.owner) === m.i || !m.hp || (m.blink && m.nova))
      continue;
    const dx = s.x - m.x,
      dz = s.z - m.z,
      d = Math.hypot(dx, dz);
    if (
      d > 6 ||
      dx * s.ax + dz * s.az >= 0 ||
      Math.abs(dx * s.az - dz * s.ax) > 0.85
    )
      continue;
    const [px, py] = P(m, 1.12),
      angle = Math.atan2(y - py, x - px);
    const perfect = !m.blink && d < 2.1,
      reflect = !m.nova && d <= 2.8;
    c.beginPath();
    c.arc(px, py, scale * 1.12, angle - 0.31, angle + 0.31);
    c.lineWidth = U * (perfect || reflect ? 3.2 : 1.6);
    c.strokeStyle = perfect ? "#86ffe2" : reflect ? "#ffda81" : "#ff775cbb";
    c.stroke();
  }
  for (let e of M.fx) {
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
  for(const s of M.sites||[]){
    if(s.hp<=0||dist(s,m)>5.5)continue;
    const [x,y]=P(s,0), [px,py]=P(m,0);
    const above = Math.abs(px-x)<104*U && y<py+15*U;
    const labelY = above ? Math.min(y-2.3*scale,py-3.45*scale) : y+17*U;
    txt(s.title+(s.ready>t?" · "+Math.ceil(s.ready-t)+"s":""),x,labelY,12*U,s.ready>t?"#a0b5ce":"#ffe5a6");
  }
  for (let a of M.mages)
    if (a.hp) {
      let [x, y] = P(a, a.form ? (a.patterns?4.2:2.1) : a.warden ? 4.2 : 3.5),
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
        txt(
          {
            spiral: "SPIRAL",
            stream: "BARRAGE",
            fan: "FAN",
            cross: "STARBURST",
            meteors: "METEORS",
            ring: "ECLIPSE RING",
            field: "CROWN",
            blink: "LUNGE",
          }[a.pattern] || "VOLLEY",
          x,
          y - 26 * U,
          15 * U,
          "#ffac87",
        );
      }
      c.fillStyle = "#020915";
      c.fillRect(x - w / 2 - 2, y - 2, w + 4, 8 * U);
      c.fillStyle = a !== m && !allied(a,m) ? "#ff7368" : "#41ffe4";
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
        circle(u, v, 5 * U, allied(a,m)?"#41ffe4":"#ff7a64", 2 * U);
        continue;
      }
      if (m.weave?.target === a.i && m.weave.until > M.time) {
        const { mask, until } = m.weave;
        for (let j = 0; j < 3; j++) {
          const active = mask & (1 << j),
            px = x + (j - 1) * 12 * U;
          circle(px, y + 12 * U, 5 * U, "#071322");
          circle(px, y + 12 * U, 3.6 * U, colors[j], active ? 0 : 1.2 * U);
        }
        line(
          x - 18 * U,
          y + 19 * U,
          x + (-18 + 12 * (until - M.time)) * U,
          y + 19 * U,
          1.5 * U,
          "#fff1bc",
        );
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
      let [x, y] = P(e, 3.55 + e.age * 2);
      c.globalAlpha = Math.min(1, 3 * (1 - e.age / e.life));
      txt(
        "−" + e.value,
        x + 22 * U,
        y,
        18 * U,
        e.victim === m.i ? "#ff8877" : "#fff2a9",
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
  else if (M.banner) {
    txt(M.banner, w / 2, clock + 87, 14, "#ffe2a3");
    if (M.objective && M.progress) {
      const done = Math.min(1, M.progress());
      txt(
        M.objective.label.toUpperCase() + "   " + Math.floor(done * 100) + "%",
        w / 2,
        clock + 109,
        12,
        done >= 1 ? "#9dffb8" : "#b9f3ff",
        "J",
      );
      line(
        w / 2 - 90,
        clock + 118,
        w / 2 - 90 + 180 * done,
        clock + 118,
        2,
        "#9ef4ffcc",
      );
    }
  }
  panel(23, 23, 222, m.rune ? 112 : 86);
  txt(M.size ? M.mages.filter(a=>a.hp&&allied(a,m)).length+" vs "+M.mages.filter(a=>a.hp&&!allied(a,m)).length : M.alive + " LEFT", 42, 51, 19, "#fff4da", "C", "left");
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
      : t < 9
        ? "ECLIPSE IN  0:0" + Math.ceil(9 - t)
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
    if (!a.used && a.hp !== 0)
      circle(
        X + a.x * 2,
        Y + a.z * 2,
        a === m ? 5 : a.kind ? 1.8 : 3,
        a === m || allied(a,m)
          ? "#6affff"
          : a.kind
            ? a.kind === "heal"
              ? "#51f5b0"
              : "#ffc15e"
            : "#ff7066",
      );
  const newest = M.events.find((e) => t - e.t < 2.5);
  if (newest && !(M.flare && t-M.flare.at<1.25)) {
    const width = Math.min(
      w - 40,
      Math.max(140, newest.text.length * 8.8 + 24),
    );
    const eventY =
      m.rune && (m.echo || m.rune.shape === "rain") ? clock + 102 : h - 185;
    panel(w / 2 - width / 2, eventY, width, 26);
    txt(newest.text, w / 2, eventY + 18, 14, "#ffe6a8", "S");
  }
  if (m.rune) {
    if (!invocationFrame(c, m, M.time)) c.drawImage(icon(m.rune.uid), 250, 78, 54, 54);
    const key = tactile ? "RUNE" : pad ? "Y" : "G";
    txt(
      key + " · " + (m.invokeCd > 0 ? m.invokeCd.toFixed(1) + "s" : "25 CROWN"),
      226,
      101,
      11,
      m.charge >= 25 && !m.invokeCd ? "#78ffe3" : "#c2bfd2",
      "J",
      "right",
    );
    txt(
      m.rune.label +
        " · R" +
        (m.rune.rank ?? 1) +
        " · " +
        (m.remaining ?? m.rune.period),
      226,
      123,
      Math.min(11, 309 / (m.rune.label.length + 9)),
      m.rune.tint,
      "J",
      "right",
    );
  }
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
  c.drawImage(icon(crowns[m.type].uid), cx - 234, h - 74, 46, 46);
  txt(Math.ceil(m.hp) + " / " + m.max, cx - 98, h - 65, 16, "#fff9e8");
  for (const [y, f, color] of [
    [h - 56, m.hp / m.max, "#48f5cb"],
    [h - 43, m.charge / 100, col],
  ]) {
    c.fillStyle = "#40364a";
    c.fillRect(cx - 180, y, 165, 7);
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
    if (i === 0) {
      const count = (m.casts || 0) % 4;
      for (let j = 0; j < 3; j++)
        circle(
          x + (j - 1) * 10,
          cy + 7,
          2.6,
          j < count ? "#ffdf91" : "#46556b",
        );
      if (count === 3) {
        label = "SURGE";
        circle(x, cy - 7, 29, "#ffdf91", 1.5);
      }
    }
    if (i === 2 && m.echo?.until > M.time && k < m.echo.until - M.time) {
      label = "ECHO";
      c.beginPath();
      c.arc(
        x,
        cy - 7,
        29,
        -PI / 2,
        -PI / 2 + (tau * (m.echo.until - M.time)) / 2.1,
      );
      c.strokeStyle = col;
      c.lineWidth = 2;
      c.stroke();
    }
    const artId =
      i === 0 ? spells[m.type].uid : i === 1 ? "collective/blink" : "core/nova";
    c.save();
    c.globalAlpha = k > 0 ? 0.33 : 1;
    c.drawImage(icon(artId), x - 18, cy - (i === 0 ? 28 : 25), 36, 36);
    c.restore();
    if (k > 0) txt(k.toFixed(1), x, cy - 3, 14, "#fff8e5");
    txt(
      tactile
        ? label
        : (pad ? ["RT", "B", "X"] : ["LMB", "SPACE", "E"])[i] + " " + label,
      x,
      h - 13,
      9.5,
      "#f7f2dd",
    );
  });
  txt(
    tactile ? "SWITCH" : (pad ? "RB" : "Q") + "  SWITCH",
    43,
    101,
    11,
    "#e3dcce",
    "J",
    "left",
  );
  const seekingSeal = M.heroGoal?.bonus===12 && !m.seals;
  let beacon;
  if(seekingSeal && !outside){
    const range=a=>Math.hypot(a.x-m.x,a.z-m.z);
    for(const s of M.seals)
      if(!s.cooldown && Math.hypot(s.x,s.z)<M.radius && (!beacon || range(s)<range(beacon))) beacon=s;
    if(beacon && range(beacon)<3) beacon=null;
  }
  if (outside || beacon) {
    let [x, y] = P(m);
    x /= U;
    y /= U;
    let angle = Math.atan2(((beacon?.z??0)-m.z) * 0.668, (beacon?.x??0)-m.x);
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
  if (M.size && !m.hp) txt("SPECTATING",w/2,clock+90,16,"#74fff4","C");
  else if (M.alive === 2 && !outside && !M.round)
    txt("FINAL DUEL", w / 2, clock + 90, 18, "#ffe093", "C");
  const task=M.learning || M.lessons?.complete || t<12 ? lesson(M,tactile,pad) : null;
  c.save();
  if(tactile && portrait)c.translate(0,492-h);
  const flare=M.flare;
  if(flare && !M.size && !task && t-flare.at<1.25){
    panel(w/2-126,h-207,252,48);
    fieldFrame(c,flare.id,t-flare.at,w/2-120,h-203,40);
    txt(titleOf(flare.id),w/2+20,h-178,14,"#ffe3a3","S");
  }
  const trialWindow = !task || (!M.learning && !M.lessons?.complete && t<4);
  if (M.heroGoal && trialWindow && !M.goalMet && !(flare && t-flare.at<1.25) && (t<16 || t%30<4)) {
    panel(w/2-165,h-149,330,36);
    const cue = seekingSeal ? "Follow gold · Hold a seal for 1.25s" :
      M.heroGoal.bonus===12 ? (m.charge>=100 ? (tactile?"Tap Crown":pad?"Press LT":"Press R") + " to cast Crown" : "Deal damage to refill Crown") : M.heroGoal.label;
    txt(cue,w/2,h-126,15,"#ffe1a6","S");
    c.restore();
    c.restore();
    return;
  }
  if(task && (M.learning||M.lessons.complete||t<12)){
    const next = ["move","cast","blink","nova","switch"].find((_,i)=>!(M.lessons.steps & (1 << i)));
    panel(w/2-193,h-149,386,39);
    c.drawImage(emblem(next || "crown"),w/2-185,h-144,28,28);
    c.font="16px S";
    const size = Math.min(16, 16 * 334 / c.measureText(task).width);
    txt(task,w/2+15,h-124,size,"#ffecbf","S");
    for(let i=0;i<5;i++)line(w/2-156+i*63,h-111,w/2-96+i*63,h-111,2,M.lessons.steps&(1<<i)?"#64ffd4":"#786746");
    c.restore();
    c.restore();
    return;
  }
  c.restore();
  const learning = M.learning && t < 25 && m.rune && !m.combo;
  const firstCast = learning && !Object.keys(m.runeUses).length;
  const hint = firstCast
    ? "Hold " +
      (tactile ? "Cast" : pad ? "RT" : "F") +
      " · " +
      m.remaining +
      " to trigger " +
      m.rune.label
    : m.type === m.baseType
      ? (tactile ? "Switch" : pad ? "RB" : "Q") +
        " · Change spells to combine hits"
      : "Hit the same rival again within 3 seconds";
  if (
    (learning || t < 5) &&
    !(m.rune && M.events.some((e) => e.text === m.rune.label && t - e.t < 2.5))
  )
    txt(
      learning
        ? hint
        : portrait
          ? "Hold seals for a Crown  •  Switch to combine"
          : "Hold seals for a Crown   •   Hit one rival with all 3 channels for Convergence",
      w / 2,
      h - 121,
      17,
      "#fff8da",
      "S",
    );
  c.restore();
}
