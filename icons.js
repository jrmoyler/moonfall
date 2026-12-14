import { cuts, regalia } from "./icon-paths.js";
import art from "./icon-art.json" with { type: "json" };
import entries from "./grimoire.json" with { type: "json" };
const elements = new Map(entries.map((e) => [e.uid, e.element]));
const paths = new Map();
function path(d) {
  if (typeof d !== "string") return d;
  if (!paths.has(d)) paths.set(d, new Path2D(d));
  return paths.get(d);
}
const tau = Math.PI * 2;
function oval(r, y = r, x = 50, h = 50) {
  const p = new Path2D();
  p.ellipse(x, h, r, y, 0, 0, tau);
  return p;
}
function gradient(g, ...stops) {
  stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s));
  return g;
}
const frame = "M12 2H88L98 12V88L88 98H12L2 88V12Z";
export function drawIcon(c, id, size) {
  const nova = id === "core/nova",
    motif = nova ? "burst" : art.mapping[id],
    element = nova ? "arcane" : elements.get(id),
    hue = nova ? "#ffcd70" : art.palette[element];
  if (!motif || !hue) throw Error("Missing icon " + id);
  c.save();
  c.scale(size / 100, size / 100);
  const ink = "#03071a",
    pale = "#fff8dc",
    metal = gradient(
      c.createLinearGradient(27, 0, 73, 100),
      "#ae783c",
      "#fff3bb",
      "#ad7740",
      "#4f3226",
      "#f8cd78",
    ),
    body = gradient(
      c.createLinearGradient(31, 12, 67, 87),
      "#ffffff",
      "#fffde7",
      hue,
      hue,
      "#f6fffe",
    ),
    shade = gradient(
      c.createLinearGradient(24, 12, 69, 88),
      hue,
      ink,
      "#171329",
    );
  function paint(d, fill, outline, width = 1) {
    const p = path(d);
    if (outline) {
      c.strokeStyle = outline;
      c.lineWidth = width;
      c.stroke(p);
    }
    if (fill) {
      c.fillStyle = fill;
      c.fill(p, "evenodd");
    }
  }
  function place(x, y, a, k, fn, ky = k) {
    c.save();
    c.translate(x, y);
    c.rotate(a);
    c.scale(k, ky);
    c.translate(-50, -50);
    fn();
    c.restore();
  }
  function repeat(n, fn, phase = 0) {
    for (let i = 0; i < n; i++)
      place(50, 50, phase + (i * tau) / n, 1, () => fn(i));
  }
  c.lineJoin = "round";
  paint(frame, metal);
  place(50, 50, 0, 0.958, () => paint(frame, ink));
  c.save();
  place(50, 50, 0, 0.91, () =>
    paint(
      frame,
      gradient(
        c.createRadialGradient(48, 49, 4, 50, 50, 58),
        hue + "c0",
        hue + "44",
        "#0d1023",
        "#060817",
      ),
    ),
  );
  c.clip(path(frame));
  // Element-specific fields stay behind the large, high-contrast silhouette.
  c.globalAlpha = 0.34;
  const rays = (n, d) => repeat(n, () => paint(d, hue));
  switch (element) {
    case "frost":
    case "crystal":
      rays(
        element === "frost" ? 6 : 8,
        "M50 4L58 26 50 40 42 26ZM49 11V32L45 25Z",
      );
      break;
    case "fire":
    case "blood":
    case "earth":
      rays(element === "earth" ? 5 : 9, "M25 14Q54 31 56 49L39 31 40 35Z");
      break;
    case "nature":
    case "poison":
      rays(7, "M50 8Q30 23 48 42Q72 26 50 8Z");
      break;
    case "tech":
    case "force":
    case "time":
      repeat(4, () => paint("M8 38V23L23 8H39L23 24V33L15 41Z", hue));
      break;
    case "storm":
    case "motion":
    case "wind":
      rays(5, "M20 12L36 18 32 7 58 41 40 30 49 48Z");
      break;
    case "holy":
    case "light":
    case "arcane":
      rays(16, "M50 3L54 38H46Z");
      break;
    case "water":
    case "sound":
    case "gravity":
    case "cosmic":
      for (let i = 0; i < 3; i++)
        place(50, 50, -0.55 + i * 0.1, 1, () =>
          paint(oval(47 - i * 5, 20 + i * 7), null, hue, 1.6),
        );
      break;
    case "illusion":
    case "shadow":
    case "void":
      repeat(3, (i) =>
        place(50, 50, 0.18 * i, 1, () =>
          paint("M50 5L90 73H10Z", null, hue, 2),
        ),
      );
      break;
    default:
      throw Error(element);
  }
  c.globalAlpha = 1;
  const sparkle = "M50 42L52 48 57 50 52 52 50 58 48 52 43 50 48 48Z";
  for (const [x, y, r] of [
    [16, 21, 0.5],
    [80, 15, 0.33],
    [76, 75, 0.45],
    [24, 83, 0.33],
    [87, 55, 0.24],
  ])
    place(x, y, 0, r, () => paint(sparkle, pale));
  function gem(d, fill = body) {
    const [shape, hole] = typeof d === "string" ? d.split("|") : [d];
    paint(shape, fill, ink, 4.4);
    c.save();
    c.clip(path(shape));
    // Countercut facets, edge glints and dark enamel recesses.
    paint("M50 50L0 18V88ZM50 50L96 7V65ZM50 50L75 100H44Z", "#090d343d");
    paint("M50 50L16 0H45ZM50 50L93 76 100 94Z", "#ffffff40");
    paint(shape, null, "#fffde78c", 1.6);
    if (hole) paint(hole, shade, "#fffbd48c", 1.6);
    c.restore();
  }
  function ring(r, w, ry = r, color = body) {
    paint(oval(r, ry), null, ink, w + 3);
    paint(oval(r, ry), null, color, w);
  }
  function jewel(r) {
    gem(oval(r));
    paint(oval(r * 0.54), shade);
    paint(oval(r * 0.2, r * 0.2, 50 - r * 0.19, 50 - r * 0.23), pale);
  }
  const symbol = (name, x, y, k, a = 0) =>
    place(x, y, a, k, () => gem(cuts[name]));
  function spiral(n) {
    repeat(n, () => gem("M49 52Q22 26 64 8Q30 16 25 40Q25 68 49 52Z"));
  }
  if (regalia[id]) gem(regalia[id]);
  else if (cuts[motif]) gem(cuts[motif]);
  else
    switch (motif) {
      case "spiral":
        spiral(3);
        jewel(10);
        break;
      case "swirl":
        spiral(2);
        symbol("drop", 50, 50, 0.35);
        break;
      case "vortex":
        spiral(5);
        paint(oval(11), ink, pale, 1.5);
        break;
      case "compass":
        ring(29, 4);
        repeat(4, () => gem("M50 5L61 50 50 45 39 50Z"));
        jewel(10);
        break;
      case "fan":
        for (let i of [-1, 1, 0])
          place(50, 79, 0.54 * i, i === 0 ? 1 : 0.84, () =>
            gem("M50 -16L62 13 54 10 50 56 46 10 38 13Z|M50 -4L55 6 50 4Z"),
          );
        break;
      case "rush":
        for (let j = 0; j < 3; j++)
          symbol("bolt", 31 + j * 18, 68 - j * 18, 0.6, -0.42);
        break;
      case "wheel":
        ring(34, 7);
        repeat(6, () => gem("M47 18H55L58 49H42Z"));
        jewel(14);
        break;
      case "pool":
        for (let i = 0; i < 3; i++)
          place(50, 66 - i * 14, 0, 1, () => ring(36 - i * 8, 4, 10));
        symbol("drop", 50, 30, 0.42);
        break;
      case "reel":
        ring(32, 8);
        repeat(3, () => paint(oval(9, 9, 50, 30), body, ink, 2));
        jewel(8);
        break;
      case "halo":
        place(50, 49, -0.41, 1, () => ring(40, 9, 21));
        symbol("star", 68, 23, 0.4);
        break;
      case "buoy":
        symbol("pin", 50, 44, 0.77);
        place(50, 63, 0, 1, () => ring(33, 6, 10));
        break;
      case "snow":
        repeat(6, () =>
          gem("M47 8H53V22L62 14 63 22 53 32V51H47V32L37 22 38 14 47 22Z"),
        );
        jewel(12);
        break;
      case "net":
      case "loom":
      case "network":
      case "gear":
      case "burr":
      case "sun":
      case "burst": {
        const [n, d, r] = {
          net: [6, "M50 7L88 30 50 19 18 28Z", 15],
          loom: [4, "M24 18L35 10 34 69 68 70 63 80H24Z", 11],
          network: [5, "M50 9L60 19 53 28V50H47V28L40 19Z", 13],
          gear: [8, "M44 11H56V21L64 24 60 35H40L36 24 44 21Z", 21],
          burr: [9, "M47 12L53 6 57 17 51 14 57 36H42Z", 20],
          sun: [12, "M50 7L56 25H44Z", 21],
          burst: [7, "M50 6L58 35 50 50 43 31 50 33Z", 9],
        }[motif];
        repeat(n, () => gem(d));
        jewel(r);
        break;
      }
      case "rain":
        for (const i of [-1, 0, 1])
          symbol("drop", 50 + 23 * i, i === 0 ? 64 : 39, 0.52, 0.38);
        break;
      case "flower":
        repeat(6, () => gem("M50 10Q26 26 50 49Q74 26 50 10Z"));
        jewel(12);
        break;
      case "clock":
        ring(33, 6);
        repeat(12, () => paint("M48 21H52V27H48Z", body));
        gem("M45 30H53V48L70 60 64 65 45 54Z");
        break;
      case "wings":
      case "faces":
        for (const i of [-1, 1])
          place(
            50,
            50,
            0,
            i,
            () =>
              symbol(
                motif === "faces" ? "mask" : "wing",
                68,
                48,
                0.62,
                motif === "faces" ? 0.23 : -0.22,
              ),
            1,
          );
        if (motif === "wings") symbol("star", 50, 66, 0.45);
        break;
      case "chain":
        for (const i of [-1, 1, 0])
          place(50 + 19 * i, 50 - 19 * i, 0.78, 1, () => ring(10, 6, 18));
        break;
      case "merge":
        repeat(2, () => gem("M13 13L48 30 39 39 30 48Z"));
        place(50, 50, 0.785, 1, () => jewel(19));
        break;
      case "pearl":
        jewel(31);
        place(50, 50, 0.42, 1, () =>
          paint("M10 50Q60 94 90 24Q78 96 10 50Z", metal, ink, 3),
        );
        break;
      case "seed":
        symbol("leaf", 65, 30, 0.55);
        symbol("leaf", 34, 37, 0.44, -1.57);
        symbol("drop", 48, 66, 0.55, Math.PI);
        break;
      case "eclipse":
        paint(oval(32), ink, body, 4);
        gem(cuts.crescent, metal);
        break;
      case "planet":
      case "orbit":
        jewel(motif === "planet" ? 26 : 13);
        place(50, 50, -0.56, 1, () => ring(41, 5, 14));
        if (motif === "orbit") symbol("star", 76, 30, 0.4);
        break;
      case "helix":
        repeat(2, () =>
          gem(
            "M26 13H36C36 44 74 47 74 87H64C64 57 26 53 26 13ZM38 21H58L52 28H42Z",
          ),
        );
        break;
      default:
        throw Error(motif);
    }
  if (motif === "eye" || motif === "mirror")
    place(50, motif === "eye" ? 50 : 41, 0, 1, () => jewel(14));
  if (motif === "lamp") symbol("flame", 50, 53, 0.38);
  if (motif === "book") symbol("star", 62, 51, 0.28);
  c.restore();
  repeat(4, () => paint("M5 24V14L14 5H31L17 8 8 17Z", metal));
  paint("M40 95L50 91 60 95 50 99Z", metal, ink, 1);
  paint("M45 95L50 93 55 95 50 97Z", hue);
  c.restore();
}
const cache = new Map();
export function icon(id, size = 112) {
  const key = id + ":" + size;
  if (!cache.has(key)) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    drawIcon(canvas.getContext("2d"), id, size);
    if (cache.size >= 240) cache.delete(cache.keys().next().value);
    cache.set(key, canvas);
  }
  return cache.get(key);
}
