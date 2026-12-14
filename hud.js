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
    U = Math.min(W / 870, H / 710),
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
    else txt("✦", x, y + 8 * U, 25 * U, "#ffd46d");
  }
  for (let h of M.hazards) {
    rune(h, scale * 3, "#ff3929", t, 1);
    let [x, y] = P(h);
    circle(x, y, scale * 3 * (1 - h.left / 1.75), "#ff491ccc", 3 * U, 0.668);
  }
  for (let f of M.fields) {
    let col = f.tint || colors[f.type],
      r = f.radius * scale,
      [x, y] = P(f);
    rune(f, r, col, t * 0.62, Math.min(1, f.left * 3));
    circle(x, y, (r * (f.age % 0.6)) / 0.6, col + "a1", 2.3 * U, 0.668);
    if (f.type === 2)
      for (let i = 0; i < 3; i++) {
        let a = t * 1.8 + (i * tau) / 3,
          u = x + sin(a) * r * 0.83,
          v = y + cos(a) * r * 0.56;
        for (let j = 0; j < 7; j++) {
          let nx = u + sin(j * 34 + t * 50) * 11 * U,
            ny = v - 12 * U;
          line(u, v, nx, ny, 2 * U, col);
          u = nx;
          v = ny;
        }
      }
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
    let [X, Y] = project(s.x - s.ax * 1.8, 1.12, s.z - s.az * 1.8);
    for (let k = 0; k < 4; k++) {
      let off = (k - 2) * 3;
      if (s.type === 2) {
        let u = X,
          v = Y;
        for (let i = 1; i <= 7; i++) {
          let a = X + ((x - X) * i) / 7 + sin(i * 3.4 + t * 46) * 5,
            b = Y + ((y - Y) * i) / 7 + cos(i * 5 + t * 42) * 5;
          line(u, v, a, b, 1.2 * U, col);
          u = a;
          v = b;
        }
        break;
      }
      if (s.type === 0) {
        line(X, Y, x, y, 3 * U, col);
        for (let h of [-1, 1])
          line(
            x,
            y,
            x + (X - x) * 0.36 + h * (Y - y) * 0.12,
            y + (Y - y) * 0.36 - h * (X - x) * 0.12,
            2 * U,
            col,
          );
        break;
      }
      line(X, Y, x + off, y - off, 2 * U, col + "9b");
    }
    glow(x, y, scale * 0.8, col);
    circle(x, y, scale * 0.15, "white");
    for (let j = 1; j < 10; j++)
      circle(
        x + ((X - x) * j) / 10 + sin(j * 7 + t * 13) * 6,
        y + ((Y - y) * j) / 10 + cos(t * 20 + j) * 5,
        1.4 * U,
        col,
      );
  }
  for (let e of M.fx) {
    let p = e.age / e.life,
      [x, y] = P(e, e.kind === "ground" || e.kind === "nova" ? 0.05 : 1),
      col = colors[e.type],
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
    glow(x, y, Math.max(0.1, scale * 1.6), col);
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
    if (a.hp) {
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
    W * 0.65,
  );
  g.addColorStop(0, "#02051200");
  g.addColorStop(1, outside || m.hit ? "#fe1749df" : "#020412b5");
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  c.save();
  c.scale(U, U);
  let w = W / U,
    h = H / U;
  function panel(x, y, a, b) {
    c.fillStyle = "#050e1fdc";
    c.fillRect(x, y, a, b);
    c.strokeStyle = "#e2bf765f";
    c.lineWidth = 1;
    c.strokeRect(x, y, a, b);
  }
  if (M.round) txt("HUNT  " + M.round + " / 3", w / 2, 87, 14, "#ffe2a3");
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
  panel(w / 2 - 112, 22, 224, 42);
  txt(
    outside
      ? "RETURN TO THE RING"
      : t < 9
        ? "ECLIPSE IN  0:0" + Math.ceil(9 - t)
        : "ECLIPSE   " + Math.ceil(M.radius) + " m",
    w / 2,
    49,
    16,
    outside ? "#ff6d79" : "#f8df9a",
  );
  let X = w - 92,
    Y = 93;
  circle(X, Y, 70, "#07162ae5");
  circle(X, Y, 70, "#dec48c", 1);
  circle(X, Y, M.radius * 2, "#ff769a", 1.5);
  for (let a of M.seals)
    if (!a.cooldown) txt("✦", X + a.x * 2, Y + a.z * 2 + 4, 12, "#ffd97d");
  for (let a of [...M.loot, ...M.mages])
    if (!a.used && a.hp !== 0)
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
  const newest = M.events.find((e) => t - e.t < 2.5);
  if (newest) {
    const width = Math.min(
      w - 40,
      Math.max(140, newest.text.length * 8.8 + 24),
    );
    panel(w / 2 - width / 2, h - 185, width, 26);
    txt(newest.text, w / 2, h - 167, 14, "#ffe6a8", "S");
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
  txt(Math.ceil(m.hp) + " / " + m.max, cx - 98, h - 65, 16, "#fff9e8");
  for (const [y, f, color] of [
    [h - 56, m.hp / m.max, "#48f5cb"],
    [h - 43, m.charge / 100, col],
  ]) {
    c.fillStyle = "#40364a";
    c.fillRect(cx - 180, y, 165, 7);
    c.fillStyle = color;
    c.fillRect(cx - 180, y, 165 * f, 7);
  }
  txt(
    (pad ? "LT" : "R") +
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
    circle(x, cy - 7, 26, "#081120");
    circle(x, cy - 7, 26, "#595064", 2);
    c.beginPath();
    c.arc(x, cy - 7, 26, -PI / 2, -PI / 2 + tau * Math.max(0, 1 - k / max));
    c.strokeStyle = ink;
    c.lineWidth = 2;
    c.stroke();
    txt(k > 0 ? k.toFixed(1) : label, x, cy - 3, 13, k > 0 ? "#ccd6e8" : ink);
    txt(
      (pad ? ["RT", "B", "X"] : ["LMB", "SPACE", "E"])[i],
      x,
      h - 13,
      11,
      "#f7f2dd",
    );
  });
  txt((pad ? "RB" : "Q") + "  SWITCH", 43, 101, 11, "#e3dcce", "J", "left");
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
  if (M.alive === 2 && !outside && !M.round)
    txt("FINAL DUEL", w / 2, 90, 18, "#ffe093", "C");
  if (t < 5)
    txt(
      "Hold gold seals for a Crown   •   Switch schools to combine strikes",
      w / 2,
      h - 121,
      17,
      "#fff8da",
      "S",
    );
  c.restore();
}
