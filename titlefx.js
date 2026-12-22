// The living title screen: motes drift up through the moonlight in the
// selected school's colour, and now and then a star falls toward the castle.
// The painting leans a few pixels with the pointer, the moon and the staff
// breathe light, and mist crosses the valley. One 2D canvas, paused whenever
// the menu is hidden, still under reduced motion.
const ART = { w: 1672, h: 941, moon: [0.571, 0.2], staff: [0.715, 0.24] };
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
    box = { x: 0, y: 0, w: 1, h: 1 },
    lean = [0, 0],
    aim = [0, 0],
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
  const art = menu.querySelector("#art");
  addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse")
      aim = [e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5];
  });
  // Where the painting lands on screen, so light sits on its moon and staff.
  function place() {
    if (!art) return;
    const s = getComputedStyle(art),
      aw = art.clientWidth || innerWidth,
      ah = art.clientHeight || innerHeight,
      cover = s.backgroundSize === "cover",
      k = cover
        ? Math.max(aw / ART.w, ah / ART.h)
        : (ah * (parseFloat(s.backgroundSize.split(" ")[1]) || 100)) / 100 / ART.h,
      w = ART.w * k,
      h = ART.h * k;
    box = {
      x: art.offsetLeft + ((aw - w) * (parseFloat(s.backgroundPositionX) || 0)) / 100,
      y: art.offsetTop + ((ah - h) * (parseFloat(s.backgroundPositionY) || 0)) / 100,
      w,
      h,
    };
  }
  function glow(x, y, r, rgb, a) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${rgb},${a.toFixed(3)})`);
    g.addColorStop(0.35, `rgba(${rgb},${(a * 0.36).toFixed(3)})`);
    g.addColorStop(1, `rgba(${rgb},0)`);
    c.fillStyle = g;
    c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function size() {
    place();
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
    for (let i = 0; i < 2; i++)
      lean[i] += ((calm ? 0 : aim[i]) - lean[i]) * Math.min(1, dt * 4);
    if (art) art.style.transform = `translate3d(${(-lean[0] * 20).toFixed(2)}px,${(-lean[1] * 14).toFixed(2)}px,0)`;
    // Light on the painting, moving with it.
    {
      const at = ([u, v]) => [(box.x + u * box.w - lean[0] * 20) * k, (box.y + v * box.h - lean[1] * 14) * k],
        beat = calm ? 0.5 : 0.5 + 0.5 * Math.sin(t * 1.3),
        [mx, my] = at(ART.moon),
        [sx, sy] = at(ART.staff),
        u = box.w * k;
      c.globalCompositeOperation = "lighter";
      glow(mx, my, u * 0.17, "190,220,255", 0.1 + 0.05 * beat);
      glow(sx, sy, u * (0.085 + 0.012 * beat), [r, g, b].join(), 0.34 + 0.2 * beat);
      glow(sx, sy, u * 0.02, "255,255,250", 0.3 + 0.25 * beat);
      // Two slow banks of mist under the castle.
      for (let i = 0; i < 2; i++) {
        const drift = calm ? 0.4 + i * 0.3 : (t * (0.008 + i * 0.005) + i * 0.5) % 1.4,
          x = (box.x + (drift - 0.2) * box.w) * k,
          y = (box.y + (0.56 + i * 0.12) * box.h) * k;
        c.save();
        c.translate(x, y);
        c.scale(1, 0.16);
        glow(0, 0, u * 0.3, "150,195,220", 0.1 * Math.sin(Math.PI * Math.min(1, drift / 1.4)));
        c.restore();
      }
      c.globalCompositeOperation = "source-over";
    }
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
      const x = (m.x + Math.sin(m.sway) * 0.008 + lean[0] * 0.012 * m.r) * W,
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
