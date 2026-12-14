import { particle, out } from "./adapt.js";
import { colors, spells, rad, dist } from "./sim.js";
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
    U = Math.min(W / 1152, H / 700),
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
  for (let w of M.walls)
    if (w.hp > 0) {
      let [x, y] = P(w, 2.97);
      glow(x, y, scale * 0.82, "#2587b5");
      circle(x, y, scale * 0.065, "#bcfeff");
    }
  for (let i = 0; i < 90; i++) {
    let x = (i * 97 + t * 13) % W,
      y = (i * i * 31 + H - ((t * 20) % H)) % H;
    c.globalAlpha = 0.4 + 0.35 * sin(i + t * 2);
    circle(x, y, 1.5 * U, "#ffc470");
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
  for (let s of M.shots) {
    let [x, y] = P(s, 1.12),
      col = colors[s.type];
    let [X, Y] = project(s.x - s.ax * 1.8, 1.12, s.z - s.az * 1.8);
    for (let k = 0; k < 4; k++) {
      let off = (k - 2) * 3;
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
      circle(x, y, scale * 1.3, col + "22", 0, 0.8);
      circle(x, y, scale * 1.2, col + "55", 1, 0.8);
      continue;
    }
    if (e.kind === "nova") {
      circle(x, y, r, col, 4 * U, 0.8);
      circle(x, y, r * 0.88, col, 2 * U, 0.8);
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
      let [x, y] = P(a, 3.24),
        w = U * (a.i ? 48 : 70);
      c.fillStyle = "#020915";
      c.fillRect(x - w / 2 - 2, y - 2, w + 4, 8 * U);
      c.fillStyle = a.i ? "#ff7368" : "#41ffe4";
      c.fillRect(x - w / 2, y, (w * a.hp) / a.max, 4 * U);
      if (a.i) txt(a.name.split(" ")[0], x, y - 6 * U, 12 * U, "#fff8ec", "S");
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
        e.player ? "#ff8877" : "#fff2a9",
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
  panel(23, 23, 222, 69);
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
  M.events
    .filter((e) => t - e.t < 3.5)
    .forEach((e, i) =>
      txt(e.text, 32, 125 + i * 24, 16, "#ffe6a8", "S", "left"),
    );
  panel(w / 2 - 234, h - 98, 468, 82);
  txt("VITALITY", w / 2 - 214, h - 68, 13, "#bff8f5", "J", "left");
  txt(
    Math.ceil(m.hp) + " / " + m.max,
    w / 2 - 35,
    h - 68,
    14,
    "#fff4da",
    "J",
    "right",
  );
  c.fillStyle = "#3e293d";
  c.fillRect(w / 2 - 214, h - 54, 179, 12);
  c.fillStyle = "#2cdfbd";
  c.fillRect(w / 2 - 214, h - 54, (179 * m.hp) / m.max, 12);
  ["CAST", "BLINK", "NOVA"].forEach((s, i) => {
    let x = w / 2 + 15 + i * 83,
      k = [m.cd, m.blink, m.nova][i];
    txt(
      k > 0 ? k.toFixed(1) : s,
      x,
      h - 63,
      15,
      k > 0 ? "#aab3c9" : i ? "#ffde9c" : colors[m.type],
    );
    txt(
      (pad ? ["RT", "B", "X"] : ["LMB", "SPACE", "E"])[i],
      x,
      h - 37,
      12,
      "#cddbea",
    );
  });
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
  if (t < 5)
    txt(
      "Stay inside the ring   •   Collect gold shards to power up",
      w / 2,
      h - 122,
      17,
      "#fff8da",
      "S",
    );
  c.restore();
}
