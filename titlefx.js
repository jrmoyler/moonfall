// The living title screen: motes drift up through the moonlight in the
// selected school's colour, and now and then a star falls toward the castle.
// One small 2D canvas, paused whenever the menu is hidden.
export function titleSky(menu, paused = () => false) {
  const canvas = document.createElement("canvas");
  canvas.id = "sky";
  canvas.setAttribute("aria-hidden", "true");
  menu.prepend(canvas);
  const c = canvas.getContext("2d"),
    still = matchMedia("(prefers-reduced-motion: reduce)");
  let W = 0,
    H = 0,
    tint = [170, 240, 255],
    target = tint.slice(),
    stars = [],
    falling = null,
    nextFall = 2.5,
    last = performance.now();
  const motes = Array.from({ length: 56 }, () => spawn(true));
  function spawn(anywhere) {
    return {
      x: Math.random(),
      y: anywhere ? Math.random() : 1.05,
      r: 0.5 + Math.random() ** 2 * 1.9,
      v: 0.012 + Math.random() * 0.03,
      sway: Math.random() * 6.28,
      a: 0.25 + Math.random() * 0.6,
    };
  }
  function size() {
    const d = Math.min(2, devicePixelRatio || 1);
    W = canvas.width = Math.round(innerWidth * d);
    H = canvas.height = Math.round(innerHeight * d);
    // Faint twinkling stars in the upper sky, away from the title column.
    stars = Array.from({ length: 60 }, () => ({
      x: 0.42 + Math.random() * 0.58,
      y: Math.random() * 0.42,
      p: Math.random() * 6.28,
      s: 0.5 + Math.random() * 1.1,
    }));
  }
  size();
  addEventListener("resize", size);
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const rest = paused();
    if (rest !== menu.classList.contains("rest")) menu.classList.toggle("rest", rest);
    if (menu.hidden || document.hidden || rest) return;
    const k = W / innerWidth,
      t = now / 1000,
      calm = still.matches;
    for (let i = 0; i < 3; i++) tint[i] += (target[i] - tint[i]) * Math.min(1, dt * 3);
    const [r, g, b] = tint.map(Math.round);
    c.clearRect(0, 0, W, H);
    for (const s of stars) {
      const tw = calm ? 0.5 : 0.35 + 0.35 * Math.sin(t * 1.7 + s.p * 3);
      c.fillStyle = "rgba(235,244,255," + tw.toFixed(3) + ")";
      c.fillRect(s.x * W, s.y * H, s.s * k, s.s * k);
    }
    c.globalCompositeOperation = "lighter";
    for (const m of motes) {
      if (!calm) {
        m.y -= m.v * dt;
        m.sway += dt * 0.8;
      }
      if (m.y < -0.05) Object.assign(m, spawn(false));
      const x = (m.x + Math.sin(m.sway) * 0.008) * W,
        y = m.y * H,
        rr = m.r * k * 2.1,
        fade = m.a * Math.min(1, (1.05 - m.y) * 4) * Math.min(1, m.y * 6);
      const grad = c.createRadialGradient(x, y, 0, x, y, rr);
      grad.addColorStop(0, `rgba(255,252,240,${fade.toFixed(3)})`);
      grad.addColorStop(0.18, `rgba(${r},${g},${b},${(fade * 0.8).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
      c.fillStyle = grad;
      c.fillRect(x - rr, y - rr, rr * 2, rr * 2);
    }
    // A falling star: a short bright streak with a tapering tail.
    if (!calm) {
      nextFall -= dt;
      if (!falling && nextFall <= 0) {
        falling = {
          x: 0.55 + Math.random() * 0.4,
          y: 0.02 + Math.random() * 0.18,
          a: 2.3 + Math.random() * 0.5,
          age: 0,
          life: 0.9 + Math.random() * 0.5,
        };
        nextFall = 5 + Math.random() * 7;
      }
      if (falling) {
        const f = falling,
          u = (f.age += dt) / f.life,
          len = 0.11 * W * Math.sin(Math.PI * Math.min(1, u)),
          x = f.x * W + Math.cos(f.a) * u * 0.22 * W,
          y = f.y * H + Math.sin(f.a) * u * 0.22 * W,
          tx = x - Math.cos(f.a) * len,
          ty = y - Math.sin(f.a) * len;
        const grad = c.createLinearGradient(x, y, tx, ty);
        grad.addColorStop(0, "rgba(255,250,235,.95)");
        grad.addColorStop(0.2, "rgba(255,226,170,.45)");
        grad.addColorStop(1, "rgba(255,226,170,0)");
        c.strokeStyle = grad;
        c.lineWidth = 1.6 * k;
        c.lineCap = "round";
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(tx, ty);
        c.stroke();
        if (u >= 1) falling = null;
      }
    }
    c.globalCompositeOperation = "source-over";
  }
  requestAnimationFrame(frame);
  return {
    // Selecting a school recolours the motes: frost, ember or storm.
    tint(hex) {
      const n = parseInt(hex.slice(1), 16);
      target = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(v * 0.7 + 255 * 0.3));
    },
  };
}
