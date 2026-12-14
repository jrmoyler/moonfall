import { armory } from "./armory.js";
import { slots, cleanKit, titleOf } from "./field-kit.js";
import { deployment, beast, groupOf } from "./expedition.js";
import { frameRect, shadeCorners } from "./plates.js";
import sheets from "./sheets.json";

export function fieldGuide(enter, inspect3D, defaults) {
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
      <input type="search" aria-label="Find an item or creature" placeholder="Find an item or creature">
      <select aria-label="Category"><option value="">All categories</option><option value="kit">Equipment</option><option value="forms">Playable creatures</option></select>
      <button data-close>Close</button>
    </div>
    <div class="fgBody">
      <div class="fgList"></div>
      <div class="fgPaper" tabindex="0"></div>
    </div>
    <div class="fgBar">
      <button data-prev>Previous</button><output></output>
      <button data-bind></button><button data-deploy>Solo</button><button data-form>Play as</button><button data-model data-emblem="hero">3D model</button><button data-play>Play</button><button data-zoom>Zoom</button><button data-next>Next</button>
    </div>`;
  document.body.append(dialog);
  const find = (sel) => dialog.querySelector(sel);
  const search = find("input"),
    category = find("select:not([data-kit])"),
    list = find(".fgList"),
    paper = find(".fgPaper");
  for (const name of [...new Set(sheets.map((s) => s.category))].sort())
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
  function inspect(sheet) {
    search.value = category.value = "";
    dialog.showModal();
    filter(sheet);
  }
  const equipment = armory({
    getKit: () => kit,
    setKit: (next) => {
      kit = cleanKit(next);
      binding();
    },
    inspect,
    defaults,
  });
  function launch(asForm) {
    if (enter(current.id, asForm)) {
      dialog.close();
      equipment.close();
    }
  }
  deploy.onclick = () => launch(false);
  form.onclick = () => launch(true);
  // Keep the source image detached, even while loading, pausing and zooming.
  const toggle = find("[data-model]");
  let in3D = false;
  toggle.onclick = () => {
    in3D = !in3D;
    if (!in3D) inspect3D(null, null);
    show(current, false);
  };
  let timer,
    drawNext,
    request = 0;
  let autoplay = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  function stop() {
    clearInterval(timer);
    timer = null;
    play.textContent = "Play";
  }
  function resume() {
    if (timer || !drawNext || !dialog.open) return;
    timer = setInterval(drawNext, 100);
    play.textContent = "Pause";
  }
  dialog.addEventListener("close", () => {
    if (dialog.open) return;
    stop();
    if (in3D) inspect3D(null, null);
    in3D = false;
    request++;
    drawNext = null;
    paper.replaceChildren();
  });
  play.onclick = () => {
    autoplay = !timer;
    if (autoplay) resume();
    else stop();
  };
  function animate(art, sheet) {
    const canvas = document.createElement("canvas");
    const [, , w, h] = frameRect(sheet, 0);
    canvas.width = w;
    canvas.height = h;
    canvas.setAttribute("aria-label", sheet.title + " animation");
    const ctx = canvas.getContext("2d");
    let frame = 0;
    drawNext = () => {
      ctx.drawImage(art, ...frameRect(sheet, frame), 0, 0, w, h);
      shadeCorners(ctx);
      canvas.dataset.frame = frame;
      frame = (frame + 1) % 16;
    };
    drawNext();
    paper.replaceChildren(canvas);
    play.disabled = false;
    if (autoplay) resume();
  }
  function show(sheet, scroll = true) {
    stop();
    const token = ++request;
    drawNext = null;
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
    for (const key of ["prev", "next", "zoom", "model"])
      find("[data-" + key + "]").disabled = !sheet;
    find("output").textContent = sheet
      ? `${index + 1} / ${results.length} · ${sheet.title}`
      : "No matches";
    const hint = deployment(sheet?.id);
    deploy.hidden = !hint;
    form.hidden = !hint || (!beast(sheet.id) && groupOf(sheet.id) !== 14);
    if (groupOf(sheet?.id) === 14) deploy.hidden = true;
    if (hint) {
      find("output").textContent += " · " + hint;
      deploy.textContent = "Enter solo";
      form.textContent = groupOf(sheet.id) === 14 ? "Play as hero" : "Play as";
      form.title = "Solo royale · Earn mastery and moonstones";
    }
    if (!sheet) return;
    toggle.textContent = in3D ? "Artwork" : "3D model";
    if (in3D) {
      const canvas = document.createElement("canvas");
      canvas.width = 640;
      canvas.height = 448;
      canvas.style.cssText =
        "cursor:grab;pointer-events:auto;touch-action:none";
      canvas.setAttribute("aria-label", sheet.title + " · drag to rotate");
      let angle = 0.28,
        t = 0.2;
      const render = () => inspect3D(canvas, sheet.id, angle, t);
      drawNext = () => {
        t += 0.1;
        render();
      };
      canvas.onpointerdown = (e) => canvas.setPointerCapture(e.pointerId);
      canvas.onpointermove = (e) => {
        if (canvas.hasPointerCapture(e.pointerId)) {
          angle -= e.movementX * 0.014;
          render();
        }
      };
      paper.replaceChildren(canvas);
      play.disabled = false;
      render();
      if (autoplay) resume();
      return;
    }
    const art = new Image();
    paper.textContent = "Loading " + sheet.title + "…";
    art.onerror = () => {
      if (token === request) paper.textContent = "Artwork unavailable.";
    };
    art.onload = () => {
      if (token === request && dialog.open) animate(art, sheet);
    };
    art.src = sheet.src;

    paper.scrollTo(0, 0);
  }
  function filter(selected) {
    const term = search.value.toLowerCase().trim();
    results = sheets
      .filter(
        (s) =>
          (!category.value ||
            category.value === s.category ||
            (category.value === "kit" && slots[groupOf(s.id)]) ||
            (category.value === "forms" && beast(s.id))) &&
          [s.id, s.title, s.category, slots[groupOf(s.id)]]
            .join(" ")
            .toLowerCase()
            .includes(term),
      )
      .sort(
        (a, b) =>
          a.category.localeCompare(b.category) ||
          a.title.localeCompare(b.title),
      );
    list.replaceChildren(
      ...results.map((sheet) => {
        const button = document.createElement("button"),
          thumb = new Image();
        thumb.loading = "lazy";
        thumb.alt = "";
        thumb.src = sheet.thumb;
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
    filter(current);
  };
  search.oninput = category.onchange = filter;
  find("[data-prev]").onclick = () => move(-1);
  find("[data-next]").onclick = () => move(1);
  find("[data-close]").onclick = () => dialog.close();
  find("[data-zoom]").onclick = () => {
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
    pad(hit) {
      if (equipment.open) {
        for (const [i, key] of [
          "ArrowUp",
          "ArrowDown",
          "ArrowLeft",
          "ArrowRight",
        ].entries())
          if (hit(i + 12))
            equipment.dispatchEvent(new KeyboardEvent("keydown", { key }));
        if (hit(0)) equipment.querySelector("[data-equip]").click();
        if (hit(3)) equipment.querySelector("[data-inspect]").click();
        return;
      }
      if (hit(14) || hit(4)) move(-1);
      if (hit(15) || hit(5)) move(1);
      if (hit(0) && !deploy.hidden) deploy.click();
      else if (hit(3) && !form.hidden) form.click();
      else if (hit(2) && !bind.hidden) bind.click();
    },
    forms() {
      search.value = "";
      category.value = "forms";
      dialog.showModal();
      filter();
    },
    get kit() {
      return { ...kit };
    },
    get open() {
      return dialog.open || equipment.open;
    },
    close: () => {
      dialog.close();
      equipment.close();
    },
    lookup: (id) => index.get(id),
    inspect,
    defaults,
  };
}
