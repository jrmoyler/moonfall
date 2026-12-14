import { schools, schoolForRig, unlocked } from "./schools.js";

// The carousel and the book share a single saved school kit and avatar.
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
        <select aria-label="Choose hero" id="heroRig"></select>
        <button data-emblem="next" aria-label="Next hero"></button>
      </div>
      <div class="heroTools">
        <button data-emblem="hero" aria-pressed="false">Portrait</button>
        <button data-emblem="crown">Creatures</button>
      </div>
    </div>`;
  document.getElementById("path").before(stage);
  const canvas = stage.querySelector("canvas"),
    list = stage.querySelector("select"),
    [prev, next, zoom, equip] = stage.querySelectorAll("button");
  const order = schools.flatMap((school, i) => {
    const group = document.createElement("optgroup");
    list.append(group);
    const rigs = [
      school.rig,
      ...roster
        .map((_, j) => j)
        .filter((j) => schoolForRig(j) === i && j !== school.rig),
    ];
    for (const rig of rigs)
      group.append(new Option(roster[rig].name.replace(/ Sorcerer$/, ""), rig));
    return rigs;
  });
  function choose(rig) {
    select(schoolForRig(rig), rig);
  }
  list.onchange = () => choose(Number(list.value));
  list.onkeydown = (e) => e.stopPropagation();
  const available = () =>
    order.filter((rig) => unlocked(student, schoolForRig(rig)));
  function step(delta) {
    const heroes = available();
    choose(
      heroes[
        (heroes.indexOf(student.rig) + delta + heroes.length) % heroes.length
      ],
    );
  }
  prev.onclick = () => step(-1);
  next.onclick = () => step(1);
  equip.onclick = forms;

  let angle = 0,
    rig,
    pending = 0;
  function draw() {
    if (pending) return;
    pending = requestAnimationFrame(() => {
      pending = 0;
      if (
        canvas.getClientRects().length &&
        !document.querySelector("dialog[open]")
      )
        portrait(canvas, rig, angle);
    });
  }
  canvas.onpointerdown = (e) => canvas.setPointerCapture(e.pointerId);
  canvas.onpointermove = (e) => {
    if (!canvas.hasPointerCapture(e.pointerId)) return;
    angle -= e.movementX * 0.012;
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
    if (rig !== student.rig) angle = 0;
    rig = student.rig;
    const school = schools[student.school];
    stage.style.setProperty("--hero", school.color);
    for (const [i, group] of Array.from(list.children).entries()) {
      group.disabled = !unlocked(student, i);
      group.label =
        schools[i].name +
        (group.disabled
          ? " · " +
            schools[i].at +
            " solo finish" +
            (schools[i].at === 1 ? "" : "es")
          : "");
    }
    list.value = String(rig);
    canvas.setAttribute("aria-label", roster[rig].name + " · drag to rotate");
    stage.querySelector("small").textContent =
      "Choose hero · " +
      school.name +
      " · " +
      available().length +
      "/" +
      order.length;
    draw();
  }
  stage.addEventListener("keydown", (e) => {
    if (e.code !== "ArrowLeft" && e.code !== "ArrowRight") return;
    e.stopPropagation();
    step(e.code === "ArrowLeft" ? -1 : 1);
  });
  return { sync, step };
}
