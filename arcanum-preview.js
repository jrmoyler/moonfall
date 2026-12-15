// Looping 2D studies of a move's pattern for the Arcanum detail panel, plus
// small per-shape glyphs shared with the HUD slot badges.
const { PI, sin, cos, min, max, floor } = Math,
  tau = 2 * PI;
export const schoolInk = ["#65eaff", "#ff923e", "#be97ff"];
const frac = (x) => x - floor(x);
const ease = (x) => 1 - (1 - x) * (1 - x);
const hash = (n) => frac(sin(n * 127.1 + 311.7) * 43758.5453);

export function inkOf(move) {
  return (move && move.tint) || schoolInk[(move && move.type) || 0];
}

// A tiny vector symbol per arena pattern, centred on (0,0) within radius r.
export function glyph(c, shape, r, col) {
  c.save();
  c.strokeStyle = c.fillStyle = col;
  c.lineWidth = max(1, r * 0.16);
  c.lineCap = c.lineJoin = "round";
  const P = (pts, close) => {
    c.beginPath();
    pts.forEach(([x, y], i) => (i ? c.lineTo(x * r, y * r) : c.moveTo(x * r, y * r)));
    if (close) c.closePath();
    c.stroke();
  };
  const dot = (x, y, s = 0.13) => {
    c.beginPath();
    c.arc(x * r, y * r, s * r, 0, tau);
    c.fill();
  };
  const ring = (rr, y = 0) => {
    c.beginPath();
    c.arc(0, y * r, rr * r, 0, tau);
    c.stroke();
  };
  switch (shape) {
    case "needle":
      P([[-0.85, 0.85], [0.85, -0.85]]);
      P([[0.35, -0.85], [0.85, -0.85], [0.85, -0.35]]);
      break;
    case "fan":
      for (const a of [-0.5, 0, 0.5]) P([[0, 0.75], [sin(a) * 0.95, 0.75 - cos(a) * 1.5]]);
      break;
    case "rush":
      for (const x of [-0.7, -0.15, 0.4]) P([[x, -0.5], [x + 0.4, 0], [x, 0.5]]);
      break;
    case "ring":
      ring(0.35);
      for (let i = 0; i < 8; i++) dot(cos((i * tau) / 8) * 0.8, sin((i * tau) / 8) * 0.8, 0.12);
      break;
    case "orbit":
      c.beginPath();
      c.ellipse(0, 0, 0.85 * r, 0.42 * r, -0.4, 0, tau);
      c.stroke();
      dot(0, 0, 0.2);
      dot(0.72, -0.35, 0.15);
      dot(-0.72, 0.35, 0.15);
      break;
    case "rain":
      for (const x of [-0.55, 0, 0.55]) {
        P([[x + 0.15, -0.85], [x - 0.05, 0.2]]);
        dot(x - 0.1, 0.55, 0.14);
      }
      break;
    case "fault":
      P([[-0.9, 0.5], [-0.45, -0.1], [-0.1, 0.35], [0.3, -0.35], [0.55, 0.1], [0.9, -0.5]]);
      break;
    case "zone":
    case "scribe":
      ring(0.82);
      ring(0.42);
      dot(0, 0, 0.13);
      break;
    case "worldshape": {
      const pts = [];
      for (let i = 0; i < 6; i++) pts.push([cos((i * tau) / 6) * 0.9, sin((i * tau) / 6) * 0.9]);
      P(pts, true);
      ring(0.42);
      break;
    }
    case "self":
    case "stance":
      P([[0, -0.9], [0.75, -0.55], [0.65, 0.25], [0, 0.9], [-0.65, 0.25], [-0.75, -0.55]], true);
      if (shape === "stance") P([[0, -0.45], [0, 0.45]]);
      break;
    case "counter":
      P([[0, -0.9], [0.75, -0.55], [0.65, 0.25], [0, 0.9], [-0.65, 0.25], [-0.75, -0.55]], true);
      P([[0.35, -0.2], [-0.25, -0.2], [-0.05, -0.42]]);
      P([[-0.35, 0.2], [0.25, 0.2], [0.05, 0.42]]);
      break;
    case "summon":
      ring(0.24, -0.5);
      P([[-0.45, 0.85], [0, -0.15], [0.45, 0.85]]);
      c.setLineDash([r * 0.15, r * 0.15]);
      ring(0.9);
      c.setLineDash([]);
      break;
    case "gate":
      c.beginPath();
      c.moveTo(-0.6 * r, 0.9 * r);
      c.lineTo(-0.6 * r, -0.2 * r);
      c.arc(0, -0.2 * r, 0.6 * r, PI, 0);
      c.lineTo(0.6 * r, 0.9 * r);
      c.stroke();
      dot(0, 0.15, 0.16);
      break;
    case "weave":
      c.beginPath();
      for (let i = 0; i <= 12; i++) c.lineTo((-0.9 + (i / 12) * 1.8) * r, sin((i / 12) * tau) * 0.45 * r);
      c.stroke();
      c.beginPath();
      for (let i = 0; i <= 12; i++) c.lineTo((-0.9 + (i / 12) * 1.8) * r, -sin((i / 12) * tau) * 0.45 * r);
      c.stroke();
      break;
    case "convergence":
      for (const [x, y] of [[-0.85, -0.7], [-0.85, 0.7], [-0.95, 0]]) P([[x, y], [0.45, 0]]);
      dot(0.6, 0, 0.22);
      break;
    case "drain":
      c.beginPath();
      c.moveTo(0, -0.9 * r);
      c.bezierCurveTo(0.75 * r, 0, 0.6 * r, 0.85 * r, 0, 0.85 * r);
      c.bezierCurveTo(-0.6 * r, 0.85 * r, -0.75 * r, 0, 0, -0.9 * r);
      c.stroke();
      break;
    default: // line
      P([[-0.85, 0.5], [0.75, -0.3]]);
      P([[0.3, -0.5], [0.75, -0.3], [0.45, 0.1]]);
  }
  c.restore();
}

const glyphCache = new Map();
// Data URL of a glyph inside a tinted medallion, for DOM use.
export function glyphURL(shape, col, size = 48) {
  const key = shape + col + size;
  if (glyphCache.has(key)) return glyphCache.get(key);
  const cv = document.createElement("canvas");
  cv.width = cv.height = size;
  const c = cv.getContext("2d");
  c.translate(size / 2, size / 2);
  c.shadowColor = col;
  c.shadowBlur = size * 0.12;
  glyph(c, shape, size * 0.3, col);
  const url = cv.toDataURL();
  glyphCache.set(key, url);
  return url;
}

// Deterministic star field so the background does not shimmer between frames.
function backdrop(c, w, h, col) {
  const g = c.createRadialGradient(w / 2, h * 0.62, 10, w / 2, h * 0.62, w * 0.7);
  g.addColorStop(0, "#14243c");
  g.addColorStop(1, "#050b16");
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  c.fillStyle = "#cfe6ff";
  for (let i = 0; i < 38; i++) {
    c.globalAlpha = 0.15 + 0.35 * hash(i + 9);
    c.fillRect(hash(i) * w, hash(i + 50) * h * 0.8, 1, 1);
  }
  c.globalAlpha = 1;
  // Ground plane ellipse lines.
  c.strokeStyle = col + "1c";
  c.lineWidth = 1;
  for (let i = 1; i < 4; i++) {
    c.beginPath();
    c.ellipse(w / 2, h * 0.68, i * 48, i * 13, 0, 0, tau);
    c.stroke();
  }
}

export function previewMove(cv, move, t) {
  const c = cv.getContext("2d"),
    W = cv.width,
    H = cv.height,
    s = min(W / 260, H / 160),
    w = W / s,
    h = H / s;
  c.setTransform(s, 0, 0, s, 0, 0);
  c.globalCompositeOperation = "source-over";
  c.globalAlpha = 1;
  c.shadowBlur = 0;
  const col = inkOf(move);
  backdrop(c, w, h, col);
  if (!move) return;
  const tier = max(1, min(5, move.tier || 1)),
    shape = move.shape || "line",
    gy = h * 0.68;
  const glow = (x, y, r, k = col, a = 1) => {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, k + "ff");
    g.addColorStop(0.25, k + "aa");
    g.addColorStop(1, k + "00");
    c.globalAlpha = a;
    c.fillStyle = g;
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    c.fill();
    c.globalAlpha = 1;
  };
  const core = (x, y, r, a = 1) => {
    c.globalAlpha = a;
    c.fillStyle = "#fffaf0";
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    c.fill();
    c.globalAlpha = 1;
  };
  // A projectile with a tapering tail along angle a.
  const bolt = (x, y, a, len, k = col, size = 1, alpha = 1) => {
    const tx = x - cos(a) * len,
      ty = y - sin(a) * len,
      g = c.createLinearGradient(tx, ty, x, y);
    g.addColorStop(0, k + "00");
    g.addColorStop(1, k + "ee");
    c.globalAlpha = alpha;
    c.strokeStyle = g;
    c.lineWidth = 3.2 * size;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(tx, ty);
    c.lineTo(x, y);
    c.stroke();
    c.globalAlpha = 1;
    glow(x, y, 9 * size, k, alpha);
    core(x, y, 1.8 * size, alpha);
  };
  const ellipse = (x, y, rx, ry, k, lw = 1.5, a = 1, fill) => {
    c.globalAlpha = a;
    c.beginPath();
    c.ellipse(x, y, max(0.1, rx), max(0.1, ry), 0, 0, tau);
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    c.strokeStyle = k;
    c.lineWidth = lw;
    c.stroke();
    c.globalAlpha = 1;
  };
  const caster = (x, y, k = "#fff2d0", a = 1) => {
    c.globalAlpha = a;
    ellipse(x, y + 2, 9, 3, col + "88", 1, a);
    c.fillStyle = "#0b1526";
    c.strokeStyle = k;
    c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(x - 6, y);
    c.lineTo(x, y - 17);
    c.lineTo(x + 6, y);
    c.closePath();
    c.fill();
    c.stroke();
    c.beginPath();
    c.arc(x, y - 21, 4, 0, tau);
    c.fill();
    c.stroke();
    c.globalAlpha = 1;
  };
  const dummy = (x, y, hitAt = -1, p = 0) => {
    const flash = hitAt >= 0 && p > hitAt && p < hitAt + 0.18 ? 1 - (p - hitAt) / 0.18 : 0;
    ellipse(x, y + 2, 10, 3, "#ff7a6488", 1);
    c.strokeStyle = flash ? "#ffffff" : "#ff8c7a99";
    c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x, y - 18);
    c.moveTo(x - 7, y - 13);
    c.lineTo(x + 7, y - 13);
    c.stroke();
    if (flash) glow(x, y - 12, 18 * flash + 4, col, flash);
  };
  // Engraving-driven rune seal (ground projected).
  const seal = (x, y, R, phase, alpha, k = col) => {
    const n = 3 + (((move.engraving | 0) % 7) + 7) % 7,
      step = n % 2 ? 2 : n > 4 ? 2 : 1;
    c.save();
    c.translate(x, y);
    c.scale(1, 0.42);
    c.rotate(phase);
    c.globalAlpha = alpha;
    const fill = c.createRadialGradient(0, 0, 0, 0, 0, R);
    fill.addColorStop(0, k + "00");
    fill.addColorStop(1, k + "38");
    c.fillStyle = fill;
    c.beginPath();
    c.arc(0, 0, R, 0, tau);
    c.fill();
    c.strokeStyle = k;
    c.shadowColor = k;
    c.shadowBlur = 8;
    c.lineWidth = 2.2;
    c.beginPath();
    c.arc(0, 0, R, 0, tau);
    c.stroke();
    c.lineWidth = 1.2;
    c.beginPath();
    c.arc(0, 0, R * 0.86, 0, tau);
    c.stroke();
    c.beginPath();
    for (let i = 0; i <= n; i++) {
      const a = ((i * step) % n) * (tau / n) - PI / 2;
      i ? c.lineTo(cos(a) * R * 0.8, sin(a) * R * 0.8) : c.moveTo(cos(a) * R * 0.8, sin(a) * R * 0.8);
    }
    c.closePath();
    c.stroke();
    for (let i = 0; i < n * 2; i++) {
      const a = (i * tau) / (n * 2);
      c.beginPath();
      c.moveTo(cos(a) * R * 0.86, sin(a) * R * 0.86);
      c.lineTo(cos(a) * R * (i % 2 ? 0.93 : 1), sin(a) * R * (i % 2 ? 0.93 : 1));
      c.stroke();
    }
    c.beginPath();
    c.arc(0, 0, R * 0.28, 0, tau);
    c.stroke();
    c.restore();
    c.globalAlpha = 1;
  };
  c.globalCompositeOperation = "lighter";
  const sx = 38,
    tx = 226,
    L = tx - sx;
  switch (shape) {
    case "needle": {
      const p = frac(t / 1.1);
      c.globalCompositeOperation = "source-over";
      dummy(tx, gy, 0.42, p);
      caster(sx, gy);
      c.globalCompositeOperation = "lighter";
      c.globalAlpha = 0.25;
      c.strokeStyle = col;
      c.setLineDash([3, 6]);
      c.beginPath();
      c.moveTo(sx + 10, gy - 12);
      c.lineTo(w, gy - 12);
      c.stroke();
      c.setLineDash([]);
      c.globalAlpha = 1;
      const count = tier >= 4 ? 2 : 1;
      for (let i = 0; i < count; i++) {
        const q = (p - i * 0.12) / 0.45;
        if (q > 0 && q < 1.2) bolt(sx + 10 + q * (L + 20), gy - 12 - i * 5, 0, 46 + tier * 6, col, 0.7 + tier * 0.06);
      }
      break;
    }
    case "line":
    case "drain":
    case "rush": {
      const p = frac(t / 1.6),
        count = shape === "rush" ? 2 + tier : 1 + floor(tier / 2);
      c.globalCompositeOperation = "source-over";
      dummy(tx, gy, 0.5, p);
      caster(sx, gy);
      c.globalCompositeOperation = "lighter";
      for (let i = 0; i < count; i++) {
        const speed = shape === "rush" ? 0.55 + i * 0.22 : 1,
          off = shape === "rush" ? 0 : (i - (count - 1) / 2) * 9,
          q = ((p - (shape === "rush" ? 0 : i * 0.06)) * speed) / 0.5;
        if (q > 0 && q < 1.05) bolt(sx + 10 + q * L, gy - 12 + off * (1 - q), 0, 34 + tier * 5, col, 0.8 + tier * 0.08);
      }
      if (shape === "drain" && p > 0.5)
        for (let i = 0; i < 6; i++) {
          const q = frac((p - 0.5) * 2 + i * 0.16);
          glow(tx - q * L, gy - 12 + sin(q * PI * 2 + i) * 10, 5, "#7dffb4", 1 - q);
        }
      break;
    }
    case "fan":
    case "convergence":
    case "weave": {
      const p = frac(t / 1.5),
        count = shape === "weave" ? 2 : shape === "convergence" ? 3 + 2 * floor((tier - 1) / 2) : 2 + tier,
        spread = shape === "weave" ? 0.25 : 0.32 + tier * 0.05;
      c.globalCompositeOperation = "source-over";
      caster(sx, gy);
      c.globalCompositeOperation = "lighter";
      const q = ease(min(1, p / 0.7)),
        fade = p > 0.75 ? 1 - (p - 0.75) / 0.25 : 1;
      for (let i = 0; i < count; i++) {
        const u = count === 1 ? 0 : i / (count - 1) - 0.5,
          k = shape === "fan" ? col : schoolInk[(i + (move.type || 0)) % 3];
        let a = u * 2 * spread,
          d = q * L * 0.95,
          x = sx + 10 + cos(a) * d,
          y = gy - 12 + sin(a) * d * 0.62;
        if (shape === "weave") y += sin(q * PI * 3) * 14 * (i ? 1 : -1);
        bolt(x, y, a, 26 + tier * 4, k, 0.8 + tier * 0.06, fade);
      }
      break;
    }
    case "ring":
    case "orbit": {
      const p = frac(t / 1.8),
        cx = w / 2,
        count = shape === "ring" ? 4 + tier * 2 : 4;
      c.globalCompositeOperation = "source-over";
      caster(cx, gy);
      c.globalCompositeOperation = "lighter";
      const waves = shape === "orbit" ? 2 : 1;
      for (let wv = 0; wv < waves; wv++) {
        const q = shape === "ring" ? ease(min(1, p / 0.8)) : min(1, max(0, (p - wv * 0.22) / 0.7)),
          fade = q >= 1 ? 0 : p > 0.7 ? 1 - (p - 0.7) / 0.3 : 1;
        for (let i = 0; i < count + (shape === "orbit" ? tier - 1 : 0); i++) {
          const n = count + (shape === "orbit" ? tier - 1 : 0),
            a = (i * tau) / n + (shape === "orbit" ? q * PI * 1.5 + wv * 0.4 : 0),
            r = 14 + q * (shape === "ring" ? 95 : 70);
          const x = cx + cos(a) * r,
            y = gy - 10 + sin(a) * r * 0.42;
          bolt(x, y, shape === "orbit" ? a + PI / 2 : a, shape === "orbit" ? 18 : 22, col, 0.75 + tier * 0.05, fade);
        }
      }
      break;
    }
    case "rain":
    case "fault": {
      const p = frac(t / 2),
        count = 2 + tier;
      c.globalCompositeOperation = "source-over";
      caster(sx, gy + 6);
      c.globalCompositeOperation = "lighter";
      for (let i = 0; i < count; i++) {
        const u = count === 1 ? 0.5 : i / (count - 1),
          x = 100 + u * 135,
          y = gy + 4 + sin(i * 2.3) * 6,
          start = i * (0.5 / count),
          q = (p - start) / 0.22,
          R = 9 + tier * 2.2;
        if (shape === "rain") {
          if (q > 0 && q < 1) bolt(x + (1 - q) * 18, y - (1 - q) * 90, PI / 2 + 0.2, 26, col, 0.9);
          if (q >= 1) {
            const k = min(1, (q - 1) / 1.6);
            ellipse(x, y, R * (0.4 + k), R * 0.38 * (0.4 + k), col, 2, 1 - k, col + "22");
            glow(x, y - 4, R * (1 - k) + 3, col, 1 - k);
          } else ellipse(x, y, R, R * 0.38, col + "55", 1, 0.6);
        } else if (q > 0) {
          const k = min(1, q / 1.5);
          c.globalAlpha = 1 - k * 0.7;
          c.strokeStyle = col;
          c.lineWidth = 2.2;
          c.shadowColor = col;
          c.shadowBlur = 10;
          c.beginPath();
          for (let j = 0; j <= 6; j++) c.lineTo(x - 12 + j * 4, y + (j % 2 ? -1 : 1) * 4 * min(1, q * 2));
          c.stroke();
          c.shadowBlur = 0;
          c.globalAlpha = 1;
          if (q < 1.4) {
            for (let j = 0; j < 4; j++) glow(x - 8 + j * 5, y - q * 20 - hash(i * 7 + j) * 12, 3, col, max(0, 1 - q));
          }
          glow(x, y, R, col, max(0, 0.6 - k * 0.6));
        }
      }
      break;
    }
    case "zone":
    case "worldshape":
    case "scribe": {
      const p = frac(t / (shape === "worldshape" ? 3 : 2)),
        cx = shape === "scribe" ? w / 2 : 158,
        R = (28 + tier * 7) * (shape === "worldshape" ? 1.25 : 1),
        grow = ease(min(1, p / 0.3)),
        alpha = shape === "worldshape" ? 1 : p > 0.75 ? 1 - (p - 0.75) / 0.25 : 1,
        pulse = 1 + 0.05 * sin(t * 6);
      c.globalCompositeOperation = "source-over";
      if (shape !== "scribe") caster(46, gy + 8);
      c.globalCompositeOperation = "lighter";
      if (shape !== "scribe" && p < 0.3) {
        const q = p / 0.3;
        bolt(52 + (cx - 52) * q, gy - 4 - sin(q * PI) * 40, -0.6 + q * 1.2, 20, col, 0.8);
      }
      seal(cx, gy, R * grow * pulse, t * 0.6, alpha);
      for (let i = 0; i < 6 + tier * 2; i++) {
        const a = hash(i) * tau,
          r = hash(i + 3) * R * grow,
          rise = frac(t * 0.6 + hash(i + 7));
        glow(cx + cos(a) * r, gy + sin(a) * r * 0.42 - rise * 34, 3, col, alpha * (1 - rise));
      }
      if (shape === "scribe") {
        c.globalCompositeOperation = "source-over";
        caster(cx, gy);
      }
      break;
    }
    case "self":
    case "stance":
    case "counter": {
      const p = frac(t / 2),
        cx = w / 2,
        R = 30 + tier * 4,
        up = ease(min(1, p / 0.25)),
        fade = p > 0.85 ? 1 - (p - 0.85) / 0.15 : 1;
      c.globalCompositeOperation = "source-over";
      caster(cx, gy);
      c.globalCompositeOperation = "lighter";
      if (shape === "counter")
        for (let i = 0; i < 2 + tier; i++) {
          const side = i % 2 ? 1 : -1,
            q = frac(p * 1.4 + i * 0.27),
            d = R + 90 * (1 - q),
            a = (side > 0 ? 0 : PI) + (hash(i) - 0.5) * 0.8,
            x = cx + cos(a) * d,
            y = gy - 14 + sin(a) * d * 0.5;
          if (q < 0.95) bolt(x, y, a + PI, 18, "#ff6b5c", 0.7, 0.85);
          else glow(cx + cos(a) * R, gy - 14 + sin(a) * R * 0.5, 12, col, 1);
        }
      // Dome: half ellipse with a sheen and hexagonal ribs.
      c.save();
      c.globalAlpha = fade;
      const dome = c.createRadialGradient(cx, gy - R * 0.4, 2, cx, gy, R * up);
      dome.addColorStop(0, col + "10");
      dome.addColorStop(1, col + "55");
      c.fillStyle = dome;
      c.beginPath();
      c.ellipse(cx, gy, R * up, R * up * 0.95, 0, PI, tau);
      c.ellipse(cx, gy, R * up, R * up * 0.36, 0, 0, PI);
      c.fill();
      c.strokeStyle = col;
      c.shadowColor = col;
      c.shadowBlur = 10;
      c.lineWidth = 1.8;
      c.beginPath();
      c.ellipse(cx, gy, R * up, R * up * 0.95, 0, PI, tau);
      c.stroke();
      c.lineWidth = 1;
      for (let i = 1; i < 4; i++) {
        c.beginPath();
        c.ellipse(cx, gy, R * up * (i / 4), R * up * 0.95, 0, PI, tau);
        c.stroke();
      }
      c.beginPath();
      c.ellipse(cx, gy - R * up * 0.5, R * up * 0.86, R * up * 0.18, 0, 0, tau);
      c.stroke();
      c.beginPath();
      c.ellipse(cx, gy, R * up, R * up * 0.36, 0, 0, tau);
      c.stroke();
      c.restore();
      if (shape !== "counter")
        for (let i = 0; i < 5; i++) {
          const rise = frac(t * 0.7 + i * 0.2);
          glow(cx + sin(i * 2.1) * 12, gy - 6 - rise * 30, 3, "#7dffb4", (1 - rise) * fade);
        }
      break;
    }
    case "summon":
    case "gate": {
      const p = frac(t / 2.4),
        ex = 150,
        appear = min(1, max(0, (p - (shape === "gate" ? 0.18 : 0.05)) / 0.2)),
        fade = p > 0.85 ? 1 - (p - 0.85) / 0.15 : 1;
      c.globalCompositeOperation = "source-over";
      caster(70, gy);
      c.globalCompositeOperation = "lighter";
      if (shape === "gate") {
        const open = ease(min(1, p / 0.18)) * fade;
        ellipse(ex, gy - 20, 13 * open, 26 * open, col, 2, open, col + "26");
        ellipse(ex, gy - 20, 9 * open, 21 * open, col + "aa", 1, open);
      } else seal(ex, gy, 22 * ease(min(1, p / 0.12)), t, fade * 0.8);
      c.globalCompositeOperation = "source-over";
      caster(ex, gy, col, appear * fade * 0.85);
      c.globalCompositeOperation = "lighter";
      glow(ex, gy - 14, 22, col, appear * fade * 0.35);
      for (let i = 0; i < tier; i++) {
        const q = (p - 0.35 - i * 0.1) / 0.3;
        if (q > 0 && q < 1) bolt(ex + 10 + q * 100, gy - 12, 0, 22, col, 0.75);
        const q2 = (p - 0.38 - i * 0.1) / 0.3;
        if (q2 > 0 && q2 < 1) bolt(80 + q2 * 150, gy - 12, 0, 22, col, 0.6, 0.6);
      }
      break;
    }
    default: {
      const p = frac(t / 1.6);
      c.globalCompositeOperation = "source-over";
      caster(sx, gy);
      c.globalCompositeOperation = "lighter";
      bolt(sx + 10 + p * L, gy - 12, 0, 30, col);
    }
  }
  c.globalCompositeOperation = "source-over";
  c.globalAlpha = 1;
  c.shadowBlur = 0;
  // Tier pips in the corner.
  for (let i = 0; i < 5; i++) {
    c.fillStyle = i < tier ? "#ffe1a0" : "#ffffff22";
    c.beginPath();
    const x = w - 12 - (4 - i) * 9,
      y = 12;
    c.moveTo(x, y - 3.5);
    c.lineTo(x + 3.5, y);
    c.lineTo(x, y + 3.5);
    c.lineTo(x - 3.5, y);
    c.fill();
  }
}
