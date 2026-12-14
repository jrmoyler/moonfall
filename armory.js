import { heroById } from "./painted-roster.js";
import { slots, cleanKit, titleOf } from "./field-kit.js";
import { deployment, groupOf } from "./expedition.js";
import { frameRect, shadeCorners } from "./plates.js";
import sheets from "./sheets.json" with { type: "json" };

const order = [13, 14, 5, 6, 9, 8, 12];
const emblems = ["cast", "hero", "crown", "blink", "play", "gear", "nova"];
const bySlot = new Map(
  order.map((slot) => [
    slot,
    sheets
      .filter((s) => groupOf(s.id) === slot)
      .sort((a, b) => a.title.localeCompare(b.title, "en")),
  ]),
);

export function armory({ getKit, setKit, inspect, defaults }) {
  const trigger = document.createElement("button");
  trigger.id = "armoryOpen";
  trigger.dataset.emblem = "equip";
  trigger.textContent = "Equipment";
  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.onkeydown = (e) => e.stopPropagation();
  document.getElementById("openFieldGuide").before(trigger);
  const dialog = document.createElement("dialog");
  dialog.id = "armory";
  dialog.setAttribute("aria-label", "Equipment");
  dialog.innerHTML = `
    <div class="armTop"><strong>Equipment</strong><small></small><button data-close data-emblem="done">Done</button></div>
    <div class="armBody">
      <nav aria-label="Equipment slots"></nav>
      <section>
        <div class="armStage">
          <button data-minus data-emblem="back" aria-label="Previous item"></button>
          <canvas role="img" width="480" height="300"></canvas>
          <button data-plus data-emblem="next" aria-label="Next item"></button>
        </div>
        <small></small>
        <div aria-live="polite"><h2></h2><p></p><output></output></div>
        <div class="armActions">
          <button data-equip data-emblem="equip"></button>
          <button data-inspect data-emblem="book">Field guide</button>
        </div>
      </section>
    </div>
    <div class="armNote">Applies to solo, Eclipse Hunt and Forty Nights.</div>`;
  document.body.append(dialog);
  const find = (selector) => dialog.querySelector(selector);
  const nav = find("nav"),
    preview = find("canvas"),
    ctx = preview.getContext("2d");
  const equip = find("[data-equip]");
  let slot = 13,
    pos = 0,
    timer,
    image,
    frame;
  const selected = () => bySlot.get(slot)[pos];
  const choices = order.map((g, i) => {
    const b = document.createElement("button");
    b.dataset.emblem = emblems[i];
    b.innerHTML = "<span>" + slots[g] + "<em></em></span>";
    b.onclick = () => choose(g);
    nav.append(b);
    return b;
  });
  function choose(g) {
    slot = g;
    pos = Math.max(
      0,
      bySlot.get(g).findIndex((s) => s.id === getKit()[g]),
    );
    show();
    choices[order.indexOf(g)].scrollIntoView({
      block: "nearest",
      inline: "nearest",
    });
  }
  function refresh() {
    const kit = getKit(),
      active = kit[slot] === selected().id;
    find(".armTop small").textContent = Object.keys(kit).length + " / 7";
    choices.forEach((b, i) => {
      const g = order[i];
      b.setAttribute("aria-pressed", slot === g);
      b.querySelector("em").textContent =
        titleOf(kit[g]) ||
        (g === 9 && heroById.get(defaults?.()[14])?.technique) ||
        titleOf(defaults?.()[g]) ||
        ([5, 6, 13].includes(g) ? "Random" : "Empty");
    });
    find("output").textContent = active
      ? "Equipped"
      : kit[slot]
        ? "Replaces " + titleOf(kit[slot])
        : "";
    equip.textContent =
      (active ? "Remove " : kit[slot] ? "Replace " : "Equip ") + slots[slot];
  }
  function stop() {
    clearInterval(timer);
    image = null;
  }
  function show() {
    stop();
    refresh();
    const item = selected();
    find("section small").textContent =
      slots[slot] + "   ·   " + (pos + 1) + " / " + bySlot.get(slot).length;
    find("h2").textContent = item.title;
    find("p").textContent = deployment(item.id);
    preview.setAttribute("aria-label", item.title);
    ctx.clearRect(0, 0, preview.width, preview.height);
    const source = (image = new Image());
    frame = 0;
    const draw = () => {
      const rect = frameRect(item, frame);
      ctx.clearRect(0, 0, preview.width, preview.height);
      ctx.drawImage(source, ...rect, 0, 0, preview.width, preview.height);
      shadeCorners(ctx);
      frame = (frame + 1) % 16;
    };
    source.onload = () => {
      if (image !== source || !dialog.open) return;
      const [, , w, h] = frameRect(item, 0);
      preview.width = w;
      preview.height = h;
      draw();
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
        timer = setInterval(draw, 100);
    };
    source.onerror = () => {
      if (image === source) find("output").textContent = "Artwork unavailable";
    };
    source.src = item.src;
  }
  function move(n) {
    const count = bySlot.get(slot).length;
    pos = (pos + n + count) % count;
    show();
  }
  trigger.onclick = () => {
    dialog.showModal();
    choose(slot);
  };
  find("[data-close]").onclick = () => dialog.close();
  find("[data-inspect]").onclick = () => {
    dialog.close();
    inspect(selected());
  };
  find("[data-minus]").onclick = () => move(-1);
  find("[data-plus]").onclick = () => move(1);
  equip.onclick = () => {
    const kit = { ...getKit() };
    if (kit[slot] === selected().id) delete kit[slot];
    else kit[slot] = selected().id;
    setKit(cleanKit(kit));
    refresh();
    try {
      localStorage.setItem("moonfall.kit", JSON.stringify(kit));
    } catch {
      find(".armNote").textContent =
        "Storage unavailable. Changes last for this session.";
    }
  };
  dialog.onkeydown = (e) => {
    e.stopPropagation();
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      move(e.key === "ArrowLeft" ? -1 : 1);
    }
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      const i =
        (order.indexOf(slot) + (e.key === "ArrowUp" ? -1 : 1) + order.length) %
        order.length;
      choose(order[i]);
      choices[i].focus();
    }
  };
  dialog.addEventListener("close", stop);
  return dialog;
}
