import { heroes } from "./painted-roster.js";
import { schools } from "./schools.js";
import sheets from "./sheets.json" with { type: "json" };

// Keep the picker, controls and thumbnail rail in the same order as the artwork.
export function heroStage(student, roster, select, portrait, forms) {
  const stage = document.createElement("section");
  stage.id = "heroStage";
  stage.setAttribute("aria-label", "Hero selection");
  stage.innerHTML = `
    <canvas width="480" height="600" role="img"></canvas>
    <div class="heroDetails">
      <small aria-live="polite"></small>
      <div class="heroPicker">
        <button data-emblem="back" aria-label="Previous hero"></button>
        <label><span aria-hidden="true"></span><select aria-label="Choose hero" id="heroRig"></select></label>
        <button data-emblem="next" aria-label="Next hero"></button>
      </div>
      <div class="heroTools">
        <button data-emblem="hero" aria-pressed="false">Portrait</button>
        <button data-emblem="crown">Creatures</button>
      </div>
    </div>
    <div class="heroRail" role="group" aria-label="Heroes"></div>`;
  document.getElementById("path").before(stage);
  const canvas = stage.querySelector("canvas"),
    list = stage.querySelector("select"),
    rail = stage.querySelector(".heroRail"),
    name = stage.querySelector(".heroPicker span"),
    [prev, next, zoom, equip] = stage.querySelectorAll("button");
  function choose(hero) {
    select(hero.school, undefined, hero.id);
  }
  for (const hero of heroes) {
    const thumb = document.createElement("button");
    thumb.type = "button";
    thumb.title = hero.name;
    thumb.dataset.hero = hero.id;
    thumb.setAttribute("aria-label", hero.name);
    thumb.style.setProperty("--tint", hero.color);
    const art = new Image();
    art.alt = "";
    art.src = sheets.find((sheet) => sheet.id === hero.id).thumb;
    thumb.append(art);
    thumb.onclick = () => choose(hero);
    rail.append(thumb);
    list.append(new Option(hero.name, hero.id));
  }
  list.onchange = () => choose(heroes[list.selectedIndex]);
  list.onkeydown = (e) => e.stopPropagation();
  function step(delta) {
    choose(
      heroes[(list.selectedIndex + delta + heroes.length) % heroes.length],
    );
  }
  prev.onclick = () => step(-1);
  next.onclick = () => step(1);
  equip.onclick = forms;

  let angle = 0,
    selected,
    pending = 0;
  function draw() {
    if (pending) return;
    pending = requestAnimationFrame(() => {
      pending = 0;
      if (
        canvas.getClientRects().length &&
        !document.querySelector("dialog[open]")
      )
        portrait(canvas, student.rig, angle, selected.id);
    });
  }
  let dragX = 0;
  canvas.onpointerdown = (e) => {
    dragX = e.clientX;
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (!canvas.hasPointerCapture(e.pointerId)) return;
    angle -= (e.clientX - dragX) * 0.012;
    dragX = e.clientX;
    draw();
  };
  zoom.onclick = () => {
    const close = canvas.classList.toggle("closeup");
    zoom.setAttribute("aria-pressed", close);
    zoom.textContent = close ? "Full body" : "Portrait";
    angle = 0;
    draw();
  };
  function sync() {
    const current =
      heroes.find((h) => h.id === student.heroId) ??
      heroes.find((h) => h.school === student.school) ??
      heroes[0];
    if (current !== selected) angle = 0;
    selected = current;
    stage.style.setProperty("--hero", selected.color);
    list.value = selected.id;
    name.textContent = selected.name;
    name.classList.toggle("long", selected.name.length > 15);
    canvas.setAttribute("aria-label", selected.name + " · drag to rotate");
    stage.querySelector("small").textContent =
      "Choose hero · " +
      schools[student.school].name +
      " · " +
      (list.selectedIndex + 1) +
      "/" +
      heroes.length;
    for (const thumb of rail.children)
      thumb.setAttribute("aria-pressed", thumb.dataset.hero === selected.id);
    draw();
  }
  stage.addEventListener("keydown", (e) => {
    if (e.code !== "ArrowLeft" && e.code !== "ArrowRight") return;
    e.stopPropagation();
    e.preventDefault();
    step(e.code === "ArrowLeft" ? -1 : 1);
    if (rail.contains(e.target)) rail.children[list.selectedIndex].focus();
  });
  return { sync, step };
}
