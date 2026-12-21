import { roster } from "./sim.js";
import entries from "./grimoire.json" with { type: "json" };
import { profile } from "./inscription.js";
// Four name/element pairs are shared by distinct records.
const duplicates = new Set(),
  seen = new Set();
const title = (e) => e.label + "  ·  " + e.element;
for (const entry of entries) {
  const key = title(entry);
  if (seen.has(key)) duplicates.add(key);
  seen.add(key);
}
export function optionName(e) {
  const key = title(e);
  return duplicates.has(key)
    ? key + " · " + (e.family === "shipped" ? e.uid.split("/")[0] : e.family)
    : key;
}
export function grimoire(portrait) {
  const by = (id) => document.getElementById(id);
  const dialog = by("book"),
    query = by("query"),
    list = by("entries"),
    detail = by("effect"),
    button = by("library");
  const body = by("bodyRig");
  roster.forEach((actor, i) =>
    body.add(
      new Option(String(i + 1).padStart(2, "0") + " · " + actor.name, i),
    ),
  );
  const model = by("portrait");
  let angle = -0.33,
    drag,
    scheduled;
  function draw() {
    if (scheduled) return;
    scheduled = requestAnimationFrame(() => {
      scheduled = null;
      if (dialog.open) portrait(model, Number(body.value), angle);
    });
  }
  body.onchange = draw;
  list.ondblclick = () => by("equip").click();
  model.onpointerdown = (e) => {
    model.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, angle };
  };
  model.onpointermove = (e) => {
    if (!drag) return;
    angle = drag.angle + ((drag.x - e.clientX) * 5) / model.clientWidth;
    draw();
  };
  model.onlostpointercapture = () => (drag = null);
  by("rotate").onclick = () => {
    angle += Math.PI / 2;
    draw();
  };
  let rig = -1;
  let chosen = null,
    filtered = [];
  function show() {
    const entry = filtered[list.selectedIndex];
    by("equip").disabled = !entry;
    if (!entry) {
      detail.textContent = "No matching inscriptions";
      return;
    }
    const rune = profile(entry);
    detail.style.color = rune.tint;
    detail.textContent =
      entry.element.toUpperCase() +
      " · Every " +
      rune.period +
      " casts · " +
      rune.description;
  }
  function refresh() {
    const words = query.value.toLowerCase().trim().split(/\s+/);
    filtered = entries.filter((e) =>
      words.every((word) =>
        [e.uid, e.label, e.element, e.family, e.cast]
          .join(" ")
          .toLowerCase()
          .includes(word),
      ),
    );
    list.replaceChildren(
      ...filtered.map((e) => new Option(optionName(e), e.uid)),
    );
    list.selectedIndex = filtered.length
      ? Math.max(0, filtered.indexOf(chosen))
      : -1;
    show();
  }
  const label = () =>
    chosen
      ? "Equipped: " + (duplicates.has(title(chosen)) ? optionName(chosen) : chosen.label)
      : "Pick 1 of " + entries.length + " inscriptions";
  function equip(entry) {
    rig = Number(body.value);
    chosen = entry;
    button.querySelector("span").textContent = label();
    dialog.close();
  }
  button.onclick = () => {
    body.value = String(rig);
    query.value = "";
    refresh();
    dialog.showModal();
    angle = -0.33;
    draw();
    query.focus();
  };
  query.oninput = refresh;
  list.onchange = show;
  by("equip").onclick = () => equip(filtered[list.selectedIndex]);
  by("clearRune").onclick = () => equip(null);
  by("cancelRune").onclick = () => dialog.close();
  return {
    draw,
    get label() {
      return label();
    },
    get rig() {
      return rig;
    },
    get rune() {
      return chosen && profile(chosen);
    },
    get open() {
      return dialog.open;
    },
    pad(hit) {
      if (!dialog.open) {
        if (hit(10)) button.click();
        return;
      }
      if (hit(14) || hit(15)) {
        body.selectedIndex = (body.selectedIndex + (hit(14) ? 15 : 1)) % 16;
        draw();
      } else if (hit(1)) dialog.close();
      else if (hit(0)) by("equip").click();
      else if (hit(2)) equip(null);
      else if (filtered.length) {
        const delta = hit(12)
          ? -1
          : hit(13)
            ? 1
            : hit(4)
              ? -15
              : hit(5)
                ? 15
                : 0;
        if (delta) {
          list.selectedIndex =
            (list.selectedIndex + delta + filtered.length * 16) %
            filtered.length;
          show();
          list.focus();
        }
      }
    },
  };
}
