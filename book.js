import { icon } from "./icons.js";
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
import {
  rank,
  advance,
  cost,
  thresholds,
  catalog,
  dailySlots,
} from "./mastery.js";
export function grimoire(portrait, ledger, school) {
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

  const data = ledger.data.book,
    tabs = [...by("bindings").children],
    names = ["Frost", "Ember", "Storm"];
  const scope = by("scope"),
    family = by("family"),
    element = by("element"),
    upgrade = by("upgrade"),
    equip = by("equip");
  let slot = 0,
    filtered = [],
    daily = [];
  for (const filter of [family, element]) {
    for (const name of [...new Set(entries.map((e) => e[filter.id]))].sort())
      filter.add(new Option(name, name));
  }
  const folio = by("folio"),
    large = by("insignia");
  const pageSize = 12;
  function stamp(canvas, id, size) {
    canvas.width = canvas.height = size;
    canvas.getContext("2d").drawImage(icon(id, size), 0, 0);
  }
  function gallery() {
    const current = list.selectedIndex;
    const first = Math.max(0, Math.floor(current / pageSize) * pageSize);
    const buttons = filtered.slice(first, first + pageSize).map((e, j) => {
      const tile = document.createElement("button"),
        art = document.createElement("canvas");
      tile.title = optionName(e);
      tile.setAttribute("aria-label", tile.title);
      tile.setAttribute("aria-pressed", String(current === first + j));
      tile.dataset.uid = e.uid;
      stamp(art, e.uid, 160);
      tile.append(art);
      const level = rank(data, e.uid);
      if (level) {
        const badge = document.createElement("i");
        badge.textContent = "R" + level;
        tile.append(badge);
      }
      tile.onclick = () => {
        list.selectedIndex = first + j;
        show();
        folio.children[j]?.focus({ preventScroll: true });
      };
      return tile;
    });
    folio.replaceChildren(...buttons);
    by("leaf").textContent = filtered.length
      ? 1 + first / pageSize + " / " + Math.ceil(filtered.length / pageSize)
      : "0 / 0";
    by("earlier").disabled = first === 0;
    by("later").disabled = first + pageSize >= filtered.length;
    large.hidden = current < 0;
    if (current >= 0) {
      stamp(large, filtered[current].uid, 240);
      large.setAttribute("aria-label", optionName(filtered[current]));
    }
  }
  function shift(delta) {
    if (!filtered.length) return;
    list.selectedIndex = Math.max(
      0,
      Math.min(filtered.length - 1, list.selectedIndex + delta),
    );
    show();
  }
  by("earlier").onclick = () =>
    shift(-pageSize - (list.selectedIndex % pageSize));
  by("later").onclick = () => shift(pageSize - (list.selectedIndex % pageSize));
  folio.onkeydown = (event) => {
    const columns =
      getComputedStyle(folio).gridTemplateColumns.split(" ").length;
    const delta = {
      ArrowRight: 1,
      ArrowLeft: -1,
      ArrowUp: -columns,
      ArrowDown: columns,
      PageDown: pageSize,
      PageUp: -pageSize,
    }[event.key];
    if (!delta) return;
    event.preventDefault();
    shift(delta);
    folio.querySelector('[aria-pressed="true"]')?.focus();
  };
  function summary() {
    const count = Object.keys(data.xp).length;
    button.textContent =
      "Grimoire · " +
      count +
      " / " +
      entries.length +
      "   ·   " +
      data.slots.filter(Boolean).length +
      "/3 bound";
    by("balance").textContent =
      count +
      "/" +
      entries.length +
      " · " +
      data.keys +
      " keys · ◆ " +
      ledger.stones +
      (ledger.temporary ? " · Session only" : "");
    by("stones").textContent = "◆ " + ledger.stones;
    tabs.forEach((tab, i) => {
      const name = catalog.get(data.slots[i])?.label ?? "Empty";
      const label = document.createElement("span"),
        schoolName = document.createElement("strong");
      schoolName.textContent = names[i];
      label.append(schoolName, name);
      tab.replaceChildren();
      if (data.slots[i]) {
        const art = document.createElement("canvas");
        stamp(art, data.slots[i], 96);
        tab.append(art);
      }
      tab.append(label);
      tab.title = name;
      tab.setAttribute("aria-pressed", String(slot === i));
    });
  }
  function show() {
    gallery();
    const e = filtered[list.selectedIndex];
    equip.disabled = upgrade.disabled = true;
    by("tryRune").disabled = !e || by("start").disabled;
    by("clearRune").disabled = !data.slots[slot];
    if (!e) {
      detail.textContent = "No matches. Try another filter.";
      equip.textContent = "Equip";
      upgrade.textContent = "Upgrade";
      return;
    }
    const r = rank(data, e.uid),
      p = profile(e, r || 1),
      price = cost(data, e.uid);
    const stat = ["gate", "summon"].includes(p.shape)
      ? "echo duration"
      : ["counter", "stance", "self"].includes(p.shape)
        ? p.shape === "counter"
          ? "guard"
          : "guard / recovery"
        : p.shape === "drain"
          ? "damage / recovery"
          : "damage";
    detail.style.color = p.tint;
    const next =
      r === 5
        ? "Mastered"
        : r
          ? data.xp[e.uid] + " / " + thresholds[r] + " triggers"
          : "Locked";
    detail.textContent =
      e.label +
      " · " +
      e.element +
      " · " +
      e.family +
      "\n" +
      p.description +
      " Every " +
      p.period +
      " casts.\n" +
      next +
      " · +" +
      Math.round(100 * (p.power - 1)) +
      "% " +
      stat +
      (r === 5
        ? " · −1 cast"
        : r
          ? " · Next +8%" + (r === 4 ? " and −1 cast" : "")
          : "");
    const heading = document.createElement("strong");
    heading.textContent = e.label;
    detail.replaceChildren(
      heading,
      detail.textContent.slice(e.label.length + 3),
    );
    equip.disabled = !r;
    equip.textContent =
      data.slots[slot] === e.uid ? "Equipped" : "Equip " + names[slot];
    upgrade.disabled = r === 5 || price > ledger.stones;
    upgrade.textContent =
      r === 5
        ? "Rank 5"
        : (r ? "Rank " + (r + 1) : "Unlock") +
          " · " +
          (price ? "◆ " + price : "1 key");
  }
  function refresh(id = data.slots[slot]) {
    summary();
    const words = query.value.toLowerCase().trim().split(/\s+/);
    filtered = entries.filter((e) => {
      const level = rank(data, e.uid);
      return (
        (!family.value || e.family === family.value) &&
        (!element.value || e.element === element.value) &&
        {
          all: true,
          owned: level > 0,
          new: !level,
          daily: daily.includes(e.uid),
          max: level === 5,
        }[scope.value] &&
        words.every((word) =>
          [e.uid, e.label, e.element, e.family, e.cast]
            .join(" ")
            .toLowerCase()
            .includes(word),
        )
      );
    });
    list.replaceChildren(
      ...filtered.map(
        (e) =>
          new Option(
            (rank(data, e.uid) ? "R" + rank(data, e.uid) : "—") +
              " · " +
              (scope.value === "daily"
                ? names[daily.indexOf(e.uid)] + " / "
                : "") +
              optionName(e),
            e.uid,
          ),
      ),
    );
    list.selectedIndex = filtered.length
      ? Math.max(
          0,
          filtered.findIndex((e) => e.uid === id),
        )
      : -1;
    show();
  }
  function selectSlot(i) {
    slot = i;
    query.value = family.value = element.value = "";
    scope.value = "all";
    refresh();
  }
  tabs.forEach((tab, i) => (tab.onclick = () => selectSlot(i)));
  function bind(id) {
    if (id && !rank(data, id)) return;
    data.slots[slot] = id;
    ledger.save();
    summary();
    show();
  }
  button.onclick = () => {
    daily = dailySlots(new Date().toISOString().slice(0, 10));
    body.value = String(data.rig);
    selectSlot(school());
    dialog.showModal();
    angle = -0.33;
    draw();
    dialog.scrollTop = 0;
  };
  for (const filter of [scope, family, element])
    filter.onchange = () => refresh();
  query.oninput = () => refresh();
  list.onchange = show;
  upgrade.onclick = () => {
    const id = list.value;
    if (advance(ledger, id)) {
      if (scope.value === "new") scope.value = "all";
      refresh(id);
    }
  };
  equip.onclick = () => bind(list.value);
  by("clearRune").onclick = () => bind(null);
  by("cancelRune").onclick = () => dialog.close();
  body.onchange = () => {
    data.rig = Number(body.value);
    ledger.save();
    draw();
  };
  dialog.onclose = summary;
  summary();
  return {
    draw,
    summary,
    show,
    reopen(id) {
      const original = slot;
      button.click();
      selectSlot(original);
      query.value = id;
      refresh(id);
    },
    get rig() {
      return data.rig;
    },
    get slots() {
      return data.slots;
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
        body.onchange();
      } else if (hit(1)) dialog.close();
      else if (hit(0)) by("equip").click();
      else if (hit(2)) by("clearRune").click();
      else if (hit(3)) upgrade.click();
      else if (hit(9)) by("tryRune").click();
      else if (hit(6) || hit(7)) selectSlot((slot + (hit(6) ? 2 : 1)) % 3);
      else if (filtered.length) {
        const delta = hit(12)
          ? -1
          : hit(13)
            ? 1
            : hit(4)
              ? -pageSize
              : hit(5)
                ? pageSize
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
