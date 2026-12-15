// Hand-drawn 32-unit silhouettes, inset foil and engraved accents. Rasterize once
// at three times design size for both the touch controls and the combat HUD.
const turquoise = "#44f0d0",
  ice = "#80ccff",
  gold = "#ffbd55",
  violet = "#bb9aff",
  rose = "#ff8084";
const cuts = {
  hero: [
    gold,
    "M3 28L5 15Q6 5 16 2Q26 5 27 15L29 28L21 25L16 30L11 25Z",
    "M8 16L16 9L24 16L20 23L16 26L12 23Z",
    "M11 17L14 18M21 17L18 18",
  ],
  book: [
    violet,
    "M2 5Q10 3 16 9Q22 3 30 5V26Q23 24 16 29Q9 24 2 26Z",
    "M13 10H19V22L16 26L13 22Z",
    "M5 11L10 12M5 16L10 17M27 11L22 12M27 16L22 17",
  ],
  map: [
    turquoise,
    "M2 6L11 3L21 7L30 4V26L21 29L11 25L2 28Z",
    "M11 3L21 7V29L11 25Z",
    "M5 21L13 13L20 19L27 10M23 10H27V14",
  ],
  arena: [
    gold,
    "M3 29V11L16 2L29 11V29H21V16L16 11L11 16V29Z",
    "M16 15L20 22L16 30L12 22Z",
    "M7 14V24M25 14V24",
  ],
  world: [
    ice,
    "M16 3A13 13 0 1 1 15.99 3Z",
    "M3 17L9 9L13 15L21 7L29 19L16 14Z",
    "M2 26Q14 28 30 13",
  ],
  play: [turquoise, "M6 3L29 16L6 29Z", "M10 10L20 16L10 22Z"],
  gear: [
    ice,
    "M12 2H20L21 6L25 5L30 12L27 16L30 20L25 27L21 26L20 30H12L11 26L7 27L2 20L5 16L2 12L7 5L11 6Z",
    "M16 9A7 7 0 1 1 15.99 9Z",
    "M16 13L18 16L16 19L14 16Z",
  ],
  audio: [
    turquoise,
    "M2 11H8L17 4V28L8 21H2Z",
    "M12 12V20L7 16Z",
    "M21 10Q26 16 21 22M24 5Q34 16 24 27",
  ],
  nights: [
    violet,
    "M22 2Q2 5 4 20Q9 35 28 26Q14 24 14 15Q13 8 22 2Z",
    "M24 6L26 12L31 14L26 16L24 22L22 16L17 14L22 12Z",
  ],
  hunt: [
    rose,
    "M16 4L28 9L25 23L16 29L7 23L4 9Z",
    "M9 15Q16 6 23 15Q16 25 9 15Z",
    "M16 2V11M16 20V30M2 15H8M24 15H30",
  ],
  daily: [
    gold,
    "M16 1L20 9L28 5L24 13L31 16L24 19L28 27L20 23L16 31L12 23L4 27L8 19L1 16L8 13L4 5L12 9Z",
    "M16 9L22 16L16 23L10 16Z",
  ],
  online: [
    ice,
    "M2 23L16 3L30 23L16 29Z",
    "M16 9L23 21H9Z",
    "M16 14V28M3 22L16 14L29 22",
  ],
  feats: [
    gold,
    "M6 3H26L23 15L18 20V25L24 27V29H8V27L14 25V20L9 15Z",
    "M16 6L20 11L16 16L12 11Z",
    "M6 7H2Q3 16 10 16M26 7H30Q29 16 22 16",
  ],
  cast: [
    rose,
    "M2 30L12 9L14 13L23 2L30 8L19 21L23 20Z",
    "M7 25L17 11L23 7L24 13Z",
    "M3 17L8 8M16 29L26 23",
  ],
  blink: [turquoise, "M10 2L30 16L10 30L19 16Z", "M2 6L14 16L2 26L7 16Z"],
  nova: [
    violet,
    "M16 1L20 10L29 6L23 16L30 25L20 22L16 31L12 22L2 26L9 16L3 6L12 10Z",
    "M16 10L21 16L16 22L11 16Z",
    "M2 13Q-1 26 26 16M30 18Q33 6 9 14",
  ],
  crown: [
    gold,
    "M3 8L10 14L16 3L22 14L29 8L25 26H7Z",
    "M16 12L20 18L16 22L12 18Z",
    "M7 29H25",
  ],
  move: [ice, "M16 2L29 28L16 22L3 28Z", "M16 11L20 21L16 18L12 21Z"],
  switch: [
    turquoise,
    "M2 12L10 3V8H23L27 14H10V18Z",
    "M30 20L22 29V24H9L5 18H22V14Z",
  ],
  pause: [gold, "M6 5H13V27H6ZM19 5H26V27H19Z"],
  equip: [
    turquoise,
    "M4 6L16 2L28 6L26 20L16 30L6 20Z",
    "M16 7L22 15L16 23L10 15Z",
  ],
  upgrade: [
    gold,
    "M3 14L16 2L29 14V20L16 10L3 20Z",
    "M5 24L16 15L27 24V30L16 22L5 30Z",
  ],
  lock: [
    gold,
    "M5 13H27V29H5Z",
    "M16 16L19 20L16 26L13 20Z",
    "M10 13V9A6 6 0 0 1 22 9V13",
  ],
  back: [ice, "M16 3L2 16L16 29V21H29V11H16Z", "M13 11L8 16L13 21Z"],
  next: [ice, "M16 3L30 16L16 29V21H3V11H16Z", "M19 11L24 16L19 21Z"],
  done: [turquoise, "M2 16L7 11L13 17L26 4L30 9L13 28Z"],
  close: [
    rose,
    "M4 8L8 4L16 12L24 4L28 8L20 16L28 24L24 28L16 20L8 28L4 24L12 16Z",
  ],
  zoom: [
    ice,
    "M13 3A10 10 0 1 1 12.99 3ZM19 22L22 19L30 27L27 30Z",
    "M13 6A7 7 0 1 1 12.99 6Z",
    "M13 9V17M9 13H17",
  ],
};
const cache = new Map();
export function emblem(name) {
  if (cache.has(name)) return cache.get(name);
  const [tone, body, inset, line] = cuts[name];
  const image = document.createElement("canvas");
  image.width = image.height = 96;
  const c = image.getContext("2d");
  c.scale(3, 3);
  c.lineJoin = c.lineCap = "round";
  const grad = c.createLinearGradient(6, 3, 20, 29);
  grad.addColorStop(0, "#fff8d3");
  grad.addColorStop(0.42, tone);
  grad.addColorStop(1, "#354567");
  const p = new Path2D(body);
  c.lineWidth = 2.8;
  c.strokeStyle = "#071123";
  c.stroke(p);
  c.fillStyle = grad;
  c.fill(p);
  c.strokeStyle = tone;
  c.lineWidth = 1.3;
  c.stroke(p);
  if (inset) {
    const gem = new Path2D(inset);
    c.fillStyle = "#111933";
    c.fill(gem);
    c.strokeStyle = "#fff0c4";
    c.stroke(gem);
  }
  if (line) {
    const etching = new Path2D(line);
    c.strokeStyle = "#081025";
    c.lineWidth = 3;
    c.stroke(etching);
    c.strokeStyle = "#fff4c8";
    c.lineWidth = 1.8;
    c.stroke(etching);
  }
  cache.set(name, image);
  return image;
}
const targets = {
  gear: "#options",
  audio: "#audio",
  book: "#guide,#library",
  map: "#openFieldGuide,#relatedPlate",
  arena: "#start",
  world: "#realm",
  nights: "#nights",
  hunt: "#hunt",
  daily: "#daily",
  online: "#online",
  zoom: "#observatory,#closeup,[data-zoom]",
  feats: "#feats",
  play: "#again,#tryRune,[data-deploy],[data-play]",
  back: "#back,#prev,#earlier,[data-prev]",
  next: "#next,#later,[data-next]",
  equip: "#equip,[data-bind]",
  hero: "[data-form]",
  upgrade: "#upgrade",
  close: "#clearRune,[data-close]",
  done: "#cancelRune,.gift[aria-pressed=true] strong",
  lock: ".gift[data-off][aria-pressed=false] strong",
  move: ".gift:not([data-off])[aria-pressed=false] strong",
  switch: "#ts,#rotate",
  cast: "#tf",
  nova: "#tn",
  blink: "#tb",
  crown: "#tr",
  pause: "#tp",
};
if (typeof document !== "undefined" && typeof Path2D !== "undefined") {
  const style = document.createElement("style");
  const selectors = Object.keys(cuts).map((name) => {
    const target = targets[name]
      ? ":where(" + targets[name] + "):not([data-emblem]),"
      : "";
    const selector = target + '[data-emblem="' + name + '"]';
    style.textContent +=
      selector + "{--crest:url(" + emblem(name).toDataURL() + ")}";
    return selector;
  });
  style.textContent +=
    ":is(" +
    selectors.join(",") +
    ")::before" +
    `{
    content:"";display:inline-block;width:1.36em;height:1.36em;vertical-align:-.32em;
    margin-right:.36em;background:var(--crest) center/contain no-repeat;pointer-events:none;
  }
  :is(#prev,#next,#earlier,#later){color:transparent!important;position:relative}
  :is(#prev,#next,#earlier,#later)::before{position:absolute;inset:0;margin:auto;width:.95em;height:.95em}
  #menu button:empty::before{margin:0}
  #realm{width:min(20em,65%)}
  #touch button:not(#ti)::before{display:block;margin:0 auto;width:1.8em;height:1.8em}
  #touch #tp{color:transparent;font-size:0}
  #touch button#tp:not(#ti)::before{width:22px;height:22px}
  #modes button{padding-inline:.42em}
  #menu header button{padding-inline:.56em}
  @media(max-width:520px){
    #menu header button{padding-inline:.25em;font-size:.87em}
    #modes button::before{display:block;margin:0 auto .14em}
    #modes{width:100%}
  }`;
  document.head.append(style);
}
