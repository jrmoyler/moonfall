import sheets from "./sheets.json" with { type: "json" };
import {
  slotOf,
  purchase,
  item,
  upgrades,
  prices,
  describe,
  bond,
  paths,
} from "./forge.js";
import { deployment } from "./expedition.js";
import { titleOf, slots } from "./field-kit.js";
import { heroKit } from "./painted-roster.js";
import { advance, catalog, rank, cost } from "./mastery.js";
import { icon } from "./icons.js";
import { record, tier } from "./squads.js";

export function exchange(ledger, guide, refresh, play) {
  const box = document.createElement("dialog");
  box.id = "exchange";
  box.setAttribute("aria-label", "Moonfall store and ladder");
  document.body.append(box);
  const data = ledger.data,
    book = data.book;
  let tab = "13",
    choice,
    channel = 0;
  const find = (s) => box.querySelector(s);
  function open(next) {
    tab = next;
    box.innerHTML = `<div class="exBar"><h2>${tab === "rank" ? "Ladder" : "Moonstone store"}</h2><strong></strong><button data-close>Done</button></div><main></main>`;
    find("[data-close]").onclick = () => box.close();
    find("strong").textContent = "◆ " + ledger.stones;
    if (!box.open) box.showModal();
    if (tab === "rank") {
      find("main").innerHTML =
        '<p>Local ladder · AI rivals · Each format has its own rating. Win +24, lose −18. Leaving counts as a loss.</p><div class="exRanks"></div>';
      for (const n of [1, 3]) {
        const r = record(data, n),
          card = document.createElement("section");
        card.innerHTML = `<img alt="" src="plates/B14_0${n}-t.webp"><small>${tier(r.rating)} · ${r.rating}</small><h2>${n}v${n} ${n === 1 ? "Duel" : "Triad"}</h2><p>${r.wins} wins · ${r.losses} losses · Peak ${r.peak}</p><p>${r.history.join("  ") || "Unranked season"}</p><button class="primary" data-size="${n}">Fight · ${n}v${n}</button>`;
        card.querySelector("button").onclick = () => {
          box.close();
          play(n);
        };
        find(".exRanks").append(card);
      }
      return;
    }
    find("main").innerHTML =
      `<div class="exFilters"><select aria-label="Store category"></select><input type="search" placeholder="Find gear or moves" aria-label="Search store"></div><div class="exBody"><div class="exList"></div><section></section></div><output></output>`;
    const category = find("select"),
      search = find("input"),
      list = find(".exList");
    for (const n of [13, 5, 6, 14, 9, 8, 12, "moves"])
      category.add(new Option(slots[n] || "Moves · 722", n));
    category.value = tab;
    category.onchange = () => {
      tab = category.value;
      search.value = "";
      populate();
    };
    search.oninput = populate;
    function populate() {
      const q = search.value.toLowerCase().trim();
      const pool =
        tab === "moves"
          ? [...catalog.values()]
          : sheets.filter((s) => slotOf(s.id) === +tab);
      list.replaceChildren();
      for (const s of pool) {
        const label = s.label || s.title;
        if (![label, s.element, s.id].join(" ").toLowerCase().includes(q))
          continue;
        const button = document.createElement("button");
        button.dataset.key = s.uid || s.id;
        if (s.thumb) {
          const img = new Image();
          img.src = s.thumb;
          img.alt = "";
          button.append(img);
        }
        button.append(label);
        button.onclick = () => {
          choice = button.dataset.key;
          detail();
        };
        list.append(button);
      }
      choice = list.firstChild?.dataset.key;
      list.scrollTop = 0;
      detail();
    }
    function detail() {
      find("strong").textContent = "◆ " + ledger.stones;
      const section = find("section");
      section.replaceChildren();
      for (const b of list.children)
        b.setAttribute("aria-pressed", b.dataset.key === choice);
      const kit = { ...heroKit(book.heroId), ...guide.kit },
        current = bond(data, kit);
      find("output").textContent =
        titleOf(current.id) +
        " · Bond " +
        current.level +
        " · " +
        current.xp +
        "/10 fights · " +
        describe(current.aid, current.strength) +
        " · " +
        (current.reasons.join(" + ") || "No matching gear") +
        (current.reasons.length >= 2
          ? " · Combo assist +50%"
          : " · Match 2 for combo assist");
      if (!choice) {
        section.textContent = "No matches";
        return;
      }
      const key = choice;
      const action = (label, disabled, run) => {
        const b = document.createElement("button");
        b.textContent = label;
        b.disabled = disabled;
        b.onclick = () => {
          run();
          refresh();
          detail();
        };
        section.append(b);
      };
      if (tab === "moves") {
        const move = catalog.get(key),
          level = rank(book, key),
          price = cost(book, key);
        section.innerHTML = `<canvas width="128" height="128"></canvas><small>${move.element} · Rank ${level}/5</small><h3></h3><p>${move.cast} · Range ${move.range} · ${move.cooldown}s</p><select aria-label="Channel"><option>Frost</option><option>Ember</option><option>Storm</option></select>`;
        section.querySelector("h3").textContent = move.label;
        section
          .querySelector("canvas")
          .getContext("2d")
          .drawImage(icon(key, 128), 0, 0);
        const sel = section.querySelector("select");
        sel.selectedIndex = channel;
        sel.onchange = () => {
          channel = sel.selectedIndex;
          detail();
        };
        if (level < 5)
          action(
            (level ? "Upgrade" : "Unlock") +
              " · " +
              (price ? "◆ " + price : "1 key (" + book.keys + ")"),
            price > ledger.stones,
            () => advance(ledger, key),
          );
        action(
          book.slots[channel] === key ? "Equipped" : "Equip move",
          !level || book.slots[channel] === key,
          () => {
            book.slots[channel] = key;
            ledger.save();
          },
        );
      } else {
        const { level, path } = item(data, key),
          g = slotOf(key),
          price = prices[level];
        const preview = bond(data, { ...kit, [g]: key });
        section.innerHTML = `<img src="plates/${key}-t.webp" alt=""><small>${path || "Forge"} · ${level}/3</small><h3>${titleOf(key)}</h3><p>${deployment(key)}</p><p>${level ? "Active" : "Forged"} · ${describe(upgrades[g], level || 1)}${path ? " · " + describe(paths[path], level - 1) : ""}</p><p>Bond if equipped · ${describe(preview.aid, preview.strength)}</p>`;
        if (level < 3)
          for (const route of level === 1 ? ["Sun", "Moon"] : [path]) {
            const label =
              level === 1
                ? route + " · " + describe(paths[route], 1)
                : level
                  ? "Master " + route
                  : "Buy forged gear";
            action(label + " · ◆ " + price, price > ledger.stones, () => {
              if (purchase(ledger, key, route)) guide.equip(key);
            });
          }
        action(
          kit[g] === key ? "Equipped" : "Equip " + (level ? "forged" : "base"),
          kit[g] === key,
          () => guide.equip(key),
        );
      }
    }
    populate();
  }
  box.addEventListener("close", refresh);
  for (const [id, label, type] of [
    ["store", "Store", "13"],
    ["ladder", "Ladder", "rank"],
  ]) {
    const b = document.createElement("button");
    b.id = id;
    b.textContent = label;
    b.dataset.emblem = id === "store" ? "gear" : "crown";
    b.onclick = () => open(type);
    document.getElementById("stones").before(b);
  }
  return box;
}
