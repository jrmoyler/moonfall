import { icon } from "./icons.js";
import { heroes, heroById, firstHero } from "./painted-roster.js";
import entries from "./grimoire.json" with { type: "json" };
import { schools, schoolForElement, unlocked, enroll } from "./schools.js";
import { profile, combination, passives } from "./inscription.js";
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
import { relatedPlate } from "./plates.js";
export { relatedPlate };
export function grimoire(portrait, ledger, guide) {
  const by = (id) => document.getElementById(id);
  const dialog = by("book"),
    query = by("query"),
    list = by("entries"),
    detail = by("effect"),
    button = by("library");
  const body = by("bodyRig");
  body.replaceChildren();
  body.setAttribute("aria-label", "Choose hero");
  for (const hero of heroes) body.add(new Option(hero.name, hero.id));
  by("rotate").textContent = "Rotate hero";
  const affiliation = document.createElement("select");
  affiliation.id = "schoolFilter";
  affiliation.setAttribute("aria-label", "School of magic");
  affiliation.add(new Option("All schools", ""));
  schools.forEach((s, i) => affiliation.add(new Option(s.name, i)));
  by("filters").prepend(affiliation);

  const lineage = document.createElement("figcaption");
  lineage.id = "lineage";
  by("rotate").after(lineage);
  const channelHelp = document.createElement("p");
  channelHelp.id = "channelHelp";
  channelHelp.textContent =
    "Pick a channel, then equip any unlocked spell. Switch with Q, RB or Switch.";
  by("bindings").setAttribute("aria-label", "Spell channels");
  by("bindings").before(channelHelp);
  const synergy = document.createElement("p");
  synergy.id = "synergy";
  synergy.setAttribute("aria-live", "polite");
  by("bindings").after(synergy);
  const preview = document.createElement("p");
  preview.id = "comboPreview";
  preview.setAttribute("aria-live", "polite");
  by("focusArt").after(preview);
  const related = document.createElement("button");
  related.id = "relatedPlate";
  related.setAttribute("aria-haspopup", "dialog");
  preview.after(related);
  const model = by("portrait");
  const zoom = document.createElement("button");
  zoom.id = "closeup";
  zoom.textContent = "Inspect face";
  by("rotate").after(zoom);
  zoom.onclick = () => {
    model.classList.toggle("closeup");
    zoom.textContent = model.classList.contains("closeup")
      ? "Full figure"
      : "Inspect face";
    draw();
  };
  let angle = 0,
    drag,
    scheduled;
  function draw() {
    if (scheduled) return;
    scheduled = requestAnimationFrame(() => {
      scheduled = null;
      if (dialog.open) portrait(model, data.rig, angle, body.value);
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
  // Keep each inscription's source number stable through filtering and sorting.
  const numbers = new Map(
    entries.map((e, i) => [e.uid, String(i + 1).padStart(3, "0")]),
  );
  const search = document.createElement("div");
  search.id = "runeSearch";
  query.before(search);
  query.placeholder = "Search spells or #001";
  query.setAttribute("aria-label", "Search by name, element, family or number");
  const sort = document.createElement("select");
  sort.id = "runeOrder";
  sort.setAttribute("aria-label", "Sort inscriptions");
  for (const [name, key] of [
    ["Book order", "book"],
    ["By element", "element"],
    ["By family", "family"],
    ["By rank", "rank"],
  ]) {
    sort.add(new Option(name, key));
  }
  search.append(query, sort);
  sort.onchange = () => refresh(list.value);
  function centerSelection() {
    const selected = folio.querySelector('[aria-pressed="true"]');
    if (selected && dialog.open)
      folio.scrollLeft =
        selected.offsetLeft - (folio.clientWidth - selected.offsetWidth) / 2;
  }
  new ResizeObserver(centerSelection).observe(folio);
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
      const num = numbers.get(e.uid);
      const level = rank(data, e.uid);
      const status = level ? "Rank " + level : "Locked";
      tile.title = "#" + num + " · " + optionName(e) + " · " + status;
      tile.tabIndex = current === first + j ? 0 : -1;
      tile.style.setProperty(
        "--ink",
        e.accent || schools[schoolForElement(e.element)].color,
      );
      art.setAttribute("aria-hidden", "true");
      tile.setAttribute("aria-label", tile.title);
      tile.setAttribute("aria-pressed", String(current === first + j));
      tile.dataset.uid = e.uid;
      stamp(art, e.uid, 160);
      const caption = document.createElement("span");
      const line = document.createElement("strong");
      line.textContent = "#" + num + " · " + status;
      caption.append(line, e.label);
      tile.append(art, caption);
      tile.onclick = () => {
        list.selectedIndex = first + j;
        show();
        folio.children[j]?.focus({ preventScroll: true });
        // Expose the selected spell and its actions below the gallery on short screens.
        if (
          by("cancelRune").getBoundingClientRect().bottom >
          dialog.getBoundingClientRect().bottom
        ) {
          by("cancelRune").scrollIntoView({ block: "nearest" });
        }
      };
      return tile;
    });
    folio.replaceChildren(...buttons);
    centerSelection();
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
    const delta = {
      ArrowRight: 1,
      ArrowLeft: -1,
      ArrowUp: -1,
      ArrowDown: 1,
      Home: -filtered.length,
      End: filtered.length,
      PageDown: pageSize,
      PageUp: -pageSize,
    }[event.key];
    if (!delta) return;
    event.preventDefault();
    shift(delta);
    folio.querySelector('[aria-pressed="true"]')?.focus();
  };
  function summary() {
    const current = schools[data.school];
    const active = heroById.get(data.heroId) ?? firstHero(data.school);
    for (const [i, hero] of heroes.entries()) {
      const school = schools[hero.school];
      body.options[i].text =
        hero.name +
        " · " +
        school.name +
        (unlocked(data, hero.school)
          ? ""
          : " at " + school.at + (school.at === 1 ? " finish" : " finishes"));
    }
    body.value = active.id;
    body.style.color = active.color;
    model.setAttribute("aria-label", active.name + " · drag to rotate");
    const heroName = document.createElement("span");
    heroName.style.color = active.color;
    heroName.textContent = active.name;
    dialog.style.setProperty("--affinity", current.color);
    const schoolName = document.createElement("strong");
    schoolName.textContent = current.name + " school";
    lineage.replaceChildren(
      heroName,
      schoolName,
      passives[data.school] + " on each inscription.",
    );
    synergy.textContent =
      "Equipped · " + combination(data.slots.map((id) => catalog.get(id)));
    const count = Object.keys(data.xp).length;
    button.textContent = "Grimoire";
    button.title =
      "Grimoire · " +
      count +
      " / " +
      entries.length +
      "   ·   " +
      data.slots.filter(Boolean).length +
      "/3 bound";
    button.setAttribute("aria-label", button.title);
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
      tab.title = names[i] + " channel · " + name;
      tab.setAttribute("aria-label", tab.title);
      tab.setAttribute("aria-pressed", String(slot === i));
    });
  }
  function show() {
    gallery();
    const e = filtered[list.selectedIndex];
    equip.disabled = upgrade.disabled = true;
    by("tryRune").disabled = !e || by("start").disabled;
    by("clearRune").disabled = !data.slots[slot];
    preview.hidden = true;
    related.hidden = true;
    if (!e) {
      detail.textContent = "No matches. Try another filter.";
      equip.textContent = "Equip";
      upgrade.textContent = "Upgrade";
      return;
    }
    const r = rank(data, e.uid),
      p = profile(e, r || 1),
      price = cost(data, e.uid);
    const plate = guide?.lookup(relatedPlate(e.element, p.shape));
    if (plate) {
      const thumb = new Image();
      thumb.alt = "";
      thumb.src = plate.thumb;
      related.replaceChildren(thumb, "Field guide · " + plate.title);
      related.hidden = false;
      related.onclick = () => guide.inspect(plate);
    }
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
      schools[schoolForElement(e.element)].name +
      " school · " +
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
    const bound = data.slots[slot] === e.uid;
    equip.disabled = !r || bound;
    equip.textContent = bound
      ? "Equipped · " + names[slot]
      : "Equip to " + names[slot];
    if (!bound) {
      const candidate = data.slots.map((id, i) =>
        i === slot ? e : catalog.get(id),
      );
      const before = catalog.get(data.slots[slot])?.label;
      preview.textContent =
        (before ? "Replaces " + before : "Fills " + names[slot]) +
        " · " +
        combination(candidate);
      preview.hidden = false;
    }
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
        (!affiliation.value ||
          schoolForElement(e.element) === Number(affiliation.value)) &&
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
          /^#?\d{1,3}$/.test(word)
            ? Number(numbers.get(e.uid)) === Number(word.replace("#", ""))
            : [e.uid, e.label, e.element, e.family, e.cast]
                .join(" ")
                .toLowerCase()
                .includes(word),
        )
      );
    });
    if (sort.value === "rank") {
      filtered.sort((a, b) => rank(data, b.uid) - rank(data, a.uid));
    } else if (sort.value !== "book") {
      filtered.sort((a, b) => a[sort.value].localeCompare(b[sort.value], "en"));
    }
    list.replaceChildren(
      ...filtered.map(
        (e) =>
          new Option(
            "#" +
              numbers.get(e.uid) +
              " · " +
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
    query.value = affiliation.value = family.value = element.value = "";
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
    selectSlot(schools[data.school].channel);
    dialog.showModal();
    centerSelection();
    angle = 0;
    draw();
    dialog.scrollTop = 0;
  };
  for (const filter of [scope, affiliation, family, element])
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
    const hero = heroById.get(body.value);
    if (!hero) return summary();
    const id = unlocked(data, hero.school) ? hero.school : data.school;
    enroll(data, id);
    data.heroId = hero.id;
    ledger.save();
    angle = 0;
    selectSlot(schools[id].channel);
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
        const choices = Array.from(body.options).filter((o) => !o.disabled);
        const index = choices.findIndex((o) => o.selected);
        body.value =
          choices[
            (index + choices.length + (hit(14) ? -1 : 1)) % choices.length
          ].value;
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
