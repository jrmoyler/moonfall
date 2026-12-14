import { slots, cleanKit, titleOf } from "./field-kit.js";
import { deployment, beast, groupOf } from "./expedition.js";
import { frameRect } from "./plates.js";
import sheets from "./sheets.json";

export function fieldGuide(enter) {
  const trigger = document.createElement("button");
  trigger.textContent = "Field kit";
  trigger.id = "openFieldGuide";
  trigger.setAttribute("aria-haspopup", "dialog");
  document.getElementById("library").after(trigger);
  const dialog = document.createElement("dialog");
  dialog.id = "fieldGuide";
  dialog.setAttribute("aria-label", "Illustrated field guide");
  dialog.innerHTML = `
    <div class="fgBar"><strong>Field guide</strong><select data-kit aria-label="Equipped field kit"></select>
      <input type="search" aria-label="Search plates" placeholder="Search plates">
      <select aria-label="Category"><option value="">All categories</option></select>
      <button data-close>Close</button>
    </div>
    <div class="fgList"></div>
    <div class="fgPaper" tabindex="0"></div>
    <div class="fgBar">
      <button data-prev>Previous</button><output></output>
      <button data-bind></button><button data-deploy>Solo</button><button data-form>Play as</button><button data-play>Play</button><button data-zoom>Zoom</button><button data-next>Next</button>
    </div>`;
  document.body.append(dialog);
  const find = (sel) => dialog.querySelector(sel);
  const search = find("input"),
    category = find("select:not([data-kit])"),
    list = find(".fgList"),
    paper = find(".fgPaper");
  for (const name of new Set(sheets.map((s) => s.category)))
    category.add(new Option(name, name));
  let results = [],
    current;
  const play = find("[data-play]");
  const deploy = find("[data-deploy]"),
    form = find("[data-form]");
  const bind = find("[data-bind]");
  let kit = {};
  try {
    kit = cleanKit(JSON.parse(localStorage.getItem("moonfall.kit")));
  } catch {}
  const preview = find("[data-kit]");
  preview.onchange = () => {
    if (!preview.value) return;
    category.value = "";
    search.value = preview.value;
    filter();
  };
  function binding() {
    preview.replaceChildren(
      new Option("Solo kit · " + Object.keys(kit).length + "/7", ""),
    );
    for (const [g, id] of Object.entries(kit))
      preview.add(new Option(slots[g] + " · " + titleOf(id), id));
    const g = groupOf(current?.id);
    bind.hidden = !slots[g];
    bind.textContent = (kit[g] ? "Replace " : "Equip ") + slots[g];
    if (current && kit[g] === current.id)
      bind.textContent = "Remove " + slots[g];
    bind.title = titleOf(kit[g]) || "Use in solo, Hunt and Forty Nights";
    trigger.textContent =
      "Field kit" +
      (Object.keys(kit).length ? " · " + Object.keys(kit).length : "");
  }
  bind.onclick = () => {
    const g = groupOf(current.id);
    if (kit[g] === current.id) delete kit[g];
    else kit[g] = current.id;
    binding();
    try {
      localStorage.setItem("moonfall.kit", JSON.stringify(kit));
    } catch {
      find("output").textContent = "Equipped for this session only";
    }
  };
  binding();
  function launch(asForm) {
    if (enter(current.id, asForm)) dialog.close();
  }
  deploy.onclick = () => launch(false);
  form.onclick = () => launch(true);
  let timer;
  function stop() {
    clearInterval(timer);
    play.textContent = "Play";
    paper.querySelector("canvas")?.remove();
    const image = paper.querySelector("img");
    if (image) image.style.display = "";
  }
  dialog.addEventListener("close", stop);
  play.onclick = () => {
    if (paper.querySelector("canvas")) return stop();
    const image = paper.querySelector("img");
    if (!image?.naturalWidth) return;
    paper.classList.remove("magnify");
    find("[data-zoom]").textContent = "Zoom";
    const canvas = document.createElement("canvas");
    const [, , width, height] = frameRect(current, 0);
    canvas.width = width;
    canvas.height = height;
    canvas.setAttribute("aria-label", current.title + " animation");
    const ctx = canvas.getContext("2d");
    let frame = 0;
    function draw() {
      ctx.drawImage(image, ...frameRect(current, frame), 0, 0, width, height);
      frame = (frame + 1) % 16;
    }
    draw();
    image.style.display = "none";
    paper.append(canvas);
    play.textContent = "Sheet";
    timer = setInterval(draw, 100);
  };
  function show(sheet, scroll = true) {
    stop();
    play.disabled = true;
    current = sheet;
    binding();
    const index = results.indexOf(sheet);
    Array.from(list.children).forEach((item, i) =>
      item.setAttribute("aria-current", String(i === index)),
    );
    if (scroll && sheet)
      list.children[index].scrollIntoView({
        block: "nearest",
        inline: "nearest",
      });
    paper.replaceChildren();
    paper.classList.remove("magnify");
    find("[data-zoom]").textContent = "Zoom";
    for (const key of ["prev", "next", "zoom"])
      find("[data-" + key + "]").disabled = !sheet;
    find("output").textContent = sheet
      ? `${index + 1} / ${results.length} · ${sheet.title}`
      : "No matching plates";
    const hint = deployment(sheet?.id);
    deploy.hidden = !hint;
    form.hidden = !hint || !beast(sheet.id);
    if (hint) {
      find("output").textContent += " · " + hint;
      deploy.textContent = "Enter solo";
      form.textContent = "Play as";
      form.title = "Solo royale · Earn mastery and moonstones";
    }
    if (!sheet) return;
    const art = new Image();
    art.alt = sheet.title;
    art.onerror = () => {
      if (art.parentNode === paper)
        paper.textContent = "Unable to load this plate.";
    };
    art.onload = () => {
      if (art.parentNode === paper) play.disabled = false;
    };
    art.src = sheet.src;
    paper.append(art);
    paper.scrollTo(0, 0);
  }
  function filter(selected) {
    const term = search.value.toLowerCase().trim();
    results = sheets.filter(
      (s) =>
        (!category.value || category.value === s.category) &&
        [s.id, s.title, s.category].join(" ").toLowerCase().includes(term),
    );
    list.replaceChildren(
      ...results.map((sheet) => {
        const button = document.createElement("button"),
          thumb = new Image();
        thumb.loading = "lazy";
        thumb.alt = "";
        thumb.src = sheet.thumb || sheet.src;
        button.append(thumb, sheet.title);
        button.onclick = () => show(sheet);
        return button;
      }),
    );
    show(results.includes(selected) ? selected : results[0]);
  }
  function move(delta) {
    if (results.length)
      show(
        results[
          (results.indexOf(current) + delta + results.length) % results.length
        ],
      );
  }
  trigger.onclick = () => {
    dialog.showModal();
    if (!current) filter();
  };
  search.oninput = category.onchange = filter;
  find("[data-prev]").onclick = () => move(-1);
  find("[data-next]").onclick = () => move(1);
  find("[data-close]").onclick = () => dialog.close();
  find("[data-zoom]").onclick = () => {
    stop();
    if (current)
      find("[data-zoom]").textContent = paper.classList.toggle("magnify")
        ? "Fit"
        : "Zoom";
  };
  dialog.onkeydown = (e) => {
    e.stopPropagation();
    if (e.target === search || e.target === category || e.target === preview)
      return;
    if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
      e.preventDefault();
      move(e.key === "ArrowLeft" ? -1 : 1);
    }
  };
  const index = new Map(sheets.map((sheet) => [sheet.id, sheet]));
  return {
    get kit() {
      return { ...kit };
    },
    get open() {
      return dialog.open;
    },
    close: () => dialog.close(),
    lookup: (id) => index.get(id),
    inspect(sheet) {
      search.value = category.value = "";
      dialog.showModal();
      filter(sheet);
    },
  };
}
