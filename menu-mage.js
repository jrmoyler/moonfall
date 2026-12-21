// The mage and the rival who act out a move in the Arcanum preview. Each is a
// jointed figure: robe, cape, arms, head and staff are painted once per size
// and colour, then posed every frame. A figure is 96 units tall, faces right,
// and has its feet at y = 46.
import { canvas, cached, css, mix, moonPath } from "./art-kit.js";
import { gem, kit, metals } from "./art-emblems.js";

const { sin, cos, min, max, PI } = Math;
// Highlight to deep shade, for woven cloth in any dye.
const cloth = (dye, dark = 0) => {
  const d = mix(dye, "#141a3a", dark);
  return [mix(d, "#ffffff", 0.42), mix(d, "#ffffff", 0.14), css(d), mix(d, "#0b1030", 0.42), mix(d, "#060a1c", 0.72)];
};
const skin = ["#ffd9b8", "#e0a37c", "#b87450", "#7a4632", "#3c2019"],
  beard = ["#ffffff", "#e9eef6", "#b9c4d6", "#7e8aa4", "#444d68"],
  leather = ["#c79a72", "#8d6142", "#5f3e2b", "#3b261d", "#1d1210"],
  shoulder = [7, -10],
  behind = [-8, -10];

// Everything that differs between the two figures.
const looks = {
  mage(tint) {
    return { robe: cloth("#33457f", 0.12), dye: cloth(tint, 0.3), cape: cloth(tint, 0.58), trim: metals.brass };
  },
  rival() {
    return { robe: cloth("#4a2742", 0.2), dye: cloth("#a8323c", 0.12), cape: cloth("#5a1d33", 0.3), trim: metals.bronze };
  },
};

const parts = {
  cape(k, l) {
    k.piece("M6 -15C-8 -16 -15 -8 -19 6C-23 20 -27 30 -36 38C-30 39 -27 43 -22 41C-17 39 -13 45 -7 43L8 38Z", l.cape);
    k.cut("M-10 -8C-13 10 -17 26 -25 38M-3 -6C-5 14 -8 28 -12 40", 1.1, l.cape);
    k.tube("M-36 38C-30 39 -27 43 -22 41C-17 39 -13 45 -7 43", 1.3, l.trim);
  },
  body(k, l, tint, foe) {
    // Boots, then the robe in three layers.
    k.piece("M-11 37L-3 37L-2 46L-13 46Q-13 41 -11 37Z", leather);
    k.piece("M6 37L14 37Q15 42 21 43Q23 46 20 46L6 46Z", leather);
    k.piece("M-9 2C-12 14 -17 28 -20 40Q-9 45 1 41Q11 45 20 39C17 26 13 13 10 2Z", l.robe);
    k.cut("M-7 12C-9 22 -12 32 -14 41M12 13C14 23 15 31 16 40", 1.1, l.robe);
    k.tube("M-20 40Q-9 45 1 41Q11 45 20 39", 1.7, l.trim);
    k.piece("M-10 -14C-12 -5 -10 2 -10 6Q0 9 11 6C12 0 13 -6 11 -14Q0 -18 -10 -14Z", l.robe);
    k.piece("M-3 4L8 4C10 14 11 24 11 34L4 40L-4 35C-4 24 -4 14 -3 4Z", l.dye);
    k.tube("M-4 35L4 40L11 34", 1.3, l.trim);
    k.piece(foe ? gem(4, 24, 3.4, 6) : moonPath(5, 3, 4, -40, 4, 24), l.trim, 0.5);
    k.piece("M-10.5 3Q1 7 11.5 3L11.5 7.500Q1 11.5 -10.5 7.500Z", leather);
    k.piece(gem(4, 7, 3.6, 3.6), l.trim, 0.5);
  },
  // Layered mantle over the shoulders, clasped with the school's stone.
  mantle(k, l) {
    k.piece("M-15 -11C-12 -18 -5 -20 1 -20C8 -20 14 -18 17 -11C19 -6 18 -2 16 1L11 -3L7 4L2 -2L-3 4L-7 -3L-13 2C-17 -3 -17 -7 -15 -11Z", l.dye);
    k.tube("M16 1L11 -3L7 4L2 -2L-3 4L-7 -3L-13 2", 1.2, l.trim);
    k.cut("M-11 -11C-4 -14 8 -14 13 -11", 1.1, l.dye);
    k.piece(gem(3, -9, 3.2, 4.2), k.light, 0.5);
  },
  head(k, l, tint, foe) {
    if (foe) {
      // A deep cowl under swept horns; only the eyes show.
      k.piece("M-5 -36C-10 -38 -14 -43 -11 -52C-19 -46 -19 -35 -10 -29Z", metals.steel, 0.6);
      k.piece("M5 -37C10 -39 14 -43 12 -52C20 -45 19 -34 11 -30Z", metals.steel, 0.6);
      k.piece("M-12 -13C-15 -26 -9 -40 3 -40C13 -39 15 -27 11 -14Q0 -8 -12 -13Z", l.dye);
      k.tone("M3 -34C11 -33 12 -24 9 -16C4 -13 -2 -16 -3 -24C-3 -30 -1 -34 3 -34Z", "#080611");
      k.tone("M1 -25L5 -23.500L1 -22ZM7 -23.500L10 -25L9.5 -22Z", css(tint));
      k.cut("M-7 -34C-11 -28 -11 -20 -8 -15", 1.1, l.dye);
      return;
    }
    k.piece("M-6 -29L10 -29L10 -21L13 -17L10 -15Q4 -11 -1 -12Q-7 -16 -6 -29Z", skin, 0.6);
    k.tone("M-6 -29L10 -29L10 -22Q2 -20 -6 -20Z", "#1a1026", 0.5);
    k.piece("M-7 -25C-5 -17 -4 -15 1 -15Q6 -17 11 -14C12 -7 9 -2 6 4C0 -1 -5 -4 -8 -10C-10 -16 -9 -21 -7 -25Z", beard, 0.7);
    k.cut("M2 -12C3 -8 4 -4 5 0M7 -13C8 -10 7 -6 6 -3", 0.9, beard);
    k.tone("O7 -19.5 1.6", "#0c0a18");
    k.tone("O7.4 -19.8 0.9", mix(tint, "#ffffff", 0.55));
    // Wide brim, then the crooked cone that sits into it.
    k.piece("M-21 -26C-17 -33 13 -35 23 -28C24 -24 12 -24 1 -23C-9 -22 -22 -21 -21 -26Z", l.dye);
    k.tube("M-21 -26C-20 -22 -9 -22 1 -23C12 -24 22 -24 23 -28", 1.2, l.trim);
    k.piece("M-10 -30C-8 -36 -7 -41 -12 -45C-16 -48 -20 -46 -24 -42C-21 -51 -11 -55 -3 -50C5 -45 9 -38 12 -30Q1 -27 -10 -30Z", l.dye);
    k.cut("M-6 -33C-3 -39 -4 -44 -9 -48M4 -32C3 -38 1 -43 -2 -47", 1, l.dye);
    k.piece("M-10.5 -32.500Q1 -29 11.5 -32.500L12.5 -28.500Q1 -25 -11 -28.500Z", l.trim, 0.6);
    k.piece(gem(5, -29.5, 3, 3.6), k.light, 0.5);
  },
  // Hangs straight down from the shoulder at the origin.
  arm(k, l) {
    k.piece("O0 20 3.6", skin, 0.6);
    k.piece("M-4 -3C-5 5 -8 11 -8 16Q0 20 8 15C6 9 5 3 4 -3Q0 -6 -4 -3Z", l.robe);
    k.tube("M-8 16Q0 20 8 15", 1.8, l.trim);
  },
  // Held at the origin, head up.
  staff(k, l, tint, foe) {
    k.tube("M0 42L0 -32", 2.4, leather);
    k.tube("M0 -4L0 4M0 38L0 42", 3, l.trim);
    if (foe) {
      k.piece("M0 -30L-9 -36L-7 -48L-3 -40L0 -44L3 -40L7 -48L9 -36Z", l.trim, 0.6);
      k.piece(gem(0, -37, 3, 5), k.light, 0.5);
    } else {
      k.piece(moonPath(10, 4.5, 8, -90, 0, -39), l.trim, 0.7);
      k.piece("O0 -40 4.8", k.light, 0.6);
      k.tone("O-1.5 -41.5 1.5", "#ffffff");
    }
  },
};

const BOX = 116,
  sprites = new Map();
function sprite(name, look, tint, px) {
  return cached(sprites, [name, look, tint, px].join(), 60, () => {
    const k = canvas(px, px);
    if (!k) return null;
    const c = k.getContext("2d");
    c.scale(px / BOX, px / BOX);
    c.translate(BOX / 2, BOX / 2);
    parts[name](kit(c, min(79, max(30, px * 0.8)), tint), looks[look](tint), tint, look === "rival");
    return k;
  });
}

// Arm angle, staff tilt, how far the staff slides through the hand, free arm
// angle and body lean; angles in degrees, turned toward the foe.
const poses = {
  idle: [52, 3, 0, 14, 0],
  cast: [86, 71, 8, -38, 7],
  raise: [148, 8, 8, -122, -3],
  guard: [64, 0, -3, -104, -2],
  dash: [72, 74, 10, -62, 17],
  struck: [30, -16, 0, 44, -14],
};
const rad = PI / 180;

// Draws a figure `size` tall standing on (x, y). `k` blends from idle to `act`.
// Returns where the head of the staff is, for spells to leave from.
export function figure(c, x, y, size, { look = "mage", tint = "#65eaff", act = "idle", k = 1, t = 0, side = 1, alpha = 1 } = {}) {
  const u = size / 96,
    [arm, tilt, slide, free, lean] = poses.idle.map((v, i) => v + (poses[act][i] - v) * k),
    breath = sin(t * 2.4),
    hand = [shoulder[0] + 20 * sin(arm * rad), shoulder[1] + breath * 0.4 + 20 * cos(arm * rad)],
    head = [hand[0] + (40 - slide) * sin(tilt * rad), hand[1] - (40 - slide) * cos(tilt * rad)],
    q = Math.tan(lean * rad); // the feet stay planted, so a lean is a shear
  const tip = {
    x: x + side * u * (head[0] - (head[1] - 46) * q),
    y: y + u * (head[1] - 46),
  };
  if (!(alpha > 0.01)) return tip;
  const scale = Math.hypot(c.getTransform().a, c.getTransform().b),
    px = Math.round(BOX * u * scale);
  const paint = (g) => {
    const put = (name, dx = 0, dy = 0, turn = 0) => {
      const s = sprite(name, look, tint, px);
      if (!s) return;
      g.save();
      g.translate(dx, dy);
      g.rotate(turn * rad);
      g.drawImage(s, -BOX / 2, -BOX / 2, BOX, BOX);
      g.restore();
    };
    g.scale(side * u, u);
    g.transform(1, 0, -q, 1, 0, 0);
    g.translate(0, -46);
    // The cape hangs from the shoulders, so it swings about them.
    put("cape", 0, 0, max(0, lean) * 0.9 + 2 + breath * 1.6);
    put("arm", behind[0], behind[1] + breath * 0.4, -free);
    put("body");
    put("staff", hand[0] + slide * -sin(tilt * rad), hand[1] + slide * cos(tilt * rad), tilt);
    put("mantle", 0, breath * 0.4);
    put("head", 0, breath * 0.6, lean * -0.35);
    put("arm", shoulder[0], shoulder[1] + breath * 0.4, -arm);
  };
  if (alpha > 0.99) {
    c.save();
    c.translate(x, y);
    paint(c);
    c.restore();
    return tip;
  }
  // A fading figure is flattened first, or its layers would show through.
  const side2 = Math.ceil(px * 1.7),
    flat = cached(sprites, "flat" + side2, 60, () => canvas(side2, side2));
  if (!flat) return tip;
  const g = flat.getContext("2d");
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, side2, side2);
  g.translate(side2 / 2, side2 * 0.8);
  g.scale(scale, scale);
  paint(g);
  c.save();
  c.globalAlpha = alpha;
  c.drawImage(flat, x - side2 / 2 / scale, y - (side2 * 0.8) / scale, side2 / scale, side2 / scale);
  c.restore();
  return tip;
}
// Kept beside the poses so callers can aim before the figure is drawn.
export const reach = (act, size) => figure(null, 0, 0, size, { act, alpha: 0 });
