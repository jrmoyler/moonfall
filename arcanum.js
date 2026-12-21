// The Arcanum: Moonshard store, constellation of 722 moves, 4-slot loadout and talents.
// DOM shell lives in template.html (#arcanum); all state comes from skilltree.js.
import { moves, moveById, elements } from "./moves.js";
import {
  treeView,
  buy,
  equip,
  slots,
  talents,
  canTalent,
  buyTalent,
  talentRank,
  talentByKey,
  TIER_LEVEL,
  SLOT_LEVEL,
  SHARD,
} from "./skilltree.js";
import { previewMove, glyphURL, inkOf, schoolInk } from "./arcanum-preview.js";

const ROMAN = ["", "I", "II", "III", "IV", "V"];
const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : "");
const esc = (s) =>
  String(s).replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]);
const fmt = (n) => Math.floor(n).toLocaleString("en-US");
const LOCK = '<i class="lock"></i>';

// The dominant accent of each element, for rail dots and headings.
const elementInk = {};
for (const e of elements) {
  const count = {};
  for (const m of moves) if (m.element === e) count[m.tint] = (count[m.tint] || 0) + 1;
  elementInk[e] = Object.entries(count).sort((a, b) => b[1] - a[1])[0][0];
}
const searchable = moves.map((m) => [m, (m.name + " " + m.element + " " + m.shape + " " + m.family).toLowerCase()]);

export function createArcanum({ getProfile, save, onClose }) {
  const $ = (id) => document.getElementById(id);
  const root = $("arcanum"),
    search = $("arcSearch"),
    preview = $("arcPreview"),
    toastBox = $("arcToast");
  const st = {
    tab: "moves",
    element: null,
    sel: null,
    slot: 0,
    query: "",
    talent: talents[0].key,
  };
  let open = false,
    raf = 0,
    view = null,
    toastTimer = 0,
    linesQueued = 0;

  const prof = () => getProfile();
  const flatElements = () => view.schools.flatMap((s) => s.elements);
  const nodeOf = (id) => {
    for (const s of view.schools)
      for (const e of s.elements) for (const tier of e.tiers) for (const n of tier) if (n.id === id) return n;
    return null;
  };
  const elementView = (el) => flatElements().find((e) => e.element === el);

  function toast(text, bad) {
    toastBox.textContent = text;
    toastBox.className = "show" + (bad ? " bad" : "");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (toastBox.className = bad ? "bad" : ""), 1900);
  }
  function bumpShards() {
    const el = $("arcShards");
    el.classList.remove("bump");
    void el.offsetWidth;
    el.classList.add("bump");
  }

  function pickDefault(el) {
    const ev = elementView(el);
    const all = ev.tiers.flat();
    return (all.find((n) => n.buy.ok) || all.find((n) => n.owned) || all[0]).id;
  }
  function chooseElement(el, keepSel) {
    st.element = el;
    if (!keepSel) st.sel = pickDefault(el);
  }

  // ---------- render ----------
  function render(focusSel) {
    const p = prof();
    view = treeView(p);
    if (!st.element) {
      const lo = (p.loadout || []).map(moveById).find(Boolean);
      chooseElement(lo ? lo.element : "frost");
      if (lo) st.sel = lo.id;
    }
    if (st.slot >= 4) st.slot = 0;
    $("arcShards").textContent = SHARD + " " + fmt(view.shards);
    $("arcLevel").textContent = "Level " + view.level + " · " + view.owned + "/" + view.total + " moves";
    for (const b of $("arcTabs").children) {
      b.setAttribute("aria-selected", String(b.dataset.tab === st.tab));
      b.tabIndex = b.dataset.tab === st.tab ? 0 : -1;
    }
    $("arcMoves").hidden = st.tab !== "moves";
    $("arcTalents").hidden = st.tab !== "talents";
    renderLoadout(p);
    if (st.tab === "moves") {
      renderRail();
      renderSky();
      renderDetail();
    } else renderTalents();
    queueLines();
    if (focusSel) focusSelected();
  }

  function renderLoadout(p) {
    const box = $("arcLoadout"),
      lo = p.loadout || [];
    box.innerHTML = "";
    for (let i = 0; i < 4; i++) {
      const b = document.createElement("button"),
        locked = i >= view.slots,
        m = !locked && lo[i] ? moveById(lo[i]) : null;
      b.className = "arcSlot" + (locked ? " locked" : m ? "" : " empty") + (i === st.slot && !locked ? " target" : "");
      b.dataset.slot = i;
      const tint = m ? inkOf(m) : "#5d6d80";
      b.style.setProperty("--tint", tint);
      if (locked)
        b.innerHTML =
          '<span class="num">' + (i + 1) + '</span><img alt="" src="' + glyphURL("self", "#6f7c8c") + '"><span><b>' + LOCK +
          "Level " + SLOT_LEVEL[i] + "</b><i>or Fourfold mind</i></span>";
      else if (m)
        b.innerHTML =
          '<span class="num">' + (i + 1) + '</span><img alt="" src="' + glyphURL(m.shape, tint) + '"><span><b>' + esc(m.name) +
          '</b><i><span class="pips">' + "◆".repeat(m.tier) + "<u>" + "◆".repeat(5 - m.tier) + "</u></span> · " + m.cooldown.toFixed(1) +
          " s</i></span>";
      else
        b.innerHTML =
          '<span class="num">' + (i + 1) + '</span><img alt="" src="' + glyphURL("zone", "#6f7c8c") +
          '"><span><b>Empty slot</b><i>Pick a move</i></span>';
      if (!locked) b.setAttribute("aria-pressed", String(i === st.slot));
      b.title = locked ? "Opens at level " + SLOT_LEVEL[i] : "Slot " + (i + 1) + (m ? " · " + m.name : "");
      b.onclick = () => selectSlot(i, true);
      box.append(b);
    }
  }

  function renderRail() {
    const box = $("arcSchools");
    box.innerHTML = "";
    for (const s of view.schools) {
      const h = document.createElement("div");
      h.className = "arcSchool";
      h.style.setProperty("--ink", schoolInk[s.school]);
      h.textContent = s.name;
      box.append(h);
      for (const e of s.elements) {
        const b = document.createElement("button");
        b.className = "arcEl" + (e.element === st.element && !st.query ? " on" : "");
        if (e.element === st.element && !st.query) b.setAttribute("aria-current", "true");
        b.style.setProperty("--ink", schoolInk[s.school]);
        b.style.setProperty("--tint", elementInk[e.element]);
        b.dataset.el = e.element;
        b.innerHTML =
          "<span>" + cap(e.element) + "</span><i>" + e.owned + "/" + e.total + '</i><u><s style="width:' +
          Math.round((100 * e.owned) / e.total) + '%"></s></u>';
        b.onclick = () => {
          st.query = search.value = "";
          chooseElement(e.element);
          render();
        };
        box.append(b);
      }
    }
  }

  function nodeButton(n, withElement) {
    const b = document.createElement("button"),
      tint = n.tint || elementInk[n.element];
    b.className =
      "arcNode " + (n.owned ? "owned" : n.buy.ok ? "buyable" : "locked") + (n.id === st.sel ? " sel" : "");
    b.dataset.id = n.id;
    b.style.setProperty("--tint", tint);
    const status = n.owned ? (n.equippedSlot >= 0 ? "Equipped" : "Owned") : n.buy.ok ? SHARD + " " + n.price : LOCK + SHARD + " " + n.price;
    b.innerHTML =
      (n.equippedSlot >= 0 ? '<i class="slotTag">' + (n.equippedSlot + 1) + "</i>" : "") +
      '<img class="arcGlyph" alt="" src="' + glyphURL(n.shape, tint) + '">' +
      (withElement ? '<i class="elTag">' + n.element + " · " + ROMAN[n.tier] + "</i>" : "") +
      "<span>" + esc(n.name) + "</span><em>" + status + "</em>";
    b.title = n.name + (n.owned ? "" : n.buy.ok ? " · unlock for " + n.price + " " + SHARD : " · " + n.buy.reason);
    b.onclick = () => {
      select(n.id, false);
      if (matchMedia("(max-aspect-ratio:1/1)").matches) $("arcDetail").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    };
    b.ondblclick = () => primary();
    return b;
  }

  function renderSky() {
    const title = $("arcTitleRow"),
      tiers = $("arcTiers");
    tiers.innerHTML = "";
    const q = st.query.trim().toLowerCase();
    if (q) {
      const hits = searchable.filter(([, s]) => q.split(/\s+/).every((w) => s.includes(w))).map(([m]) => m);
      title.style.setProperty("--tint", "#ffe7b3");
      title.innerHTML = "<h3>Search</h3><small>" + hits.length + " of 722 · “" + esc(st.query.trim()) + "”</small>";
      if (!hits.length) {
        tiers.innerHTML = '<p class="arcEmpty">No move matches. Try an element, a shape such as “fan”, or part of a name.</p>';
        return;
      }
      const grid = document.createElement("div");
      grid.className = "arcResults";
      hits
        .sort((a, b) => a.tier - b.tier || a.name.localeCompare(b.name))
        .slice(0, 160)
        .forEach((m) => grid.append(nodeButton(nodeOf(m.id), true)));
      if (hits.length > 160) {
        const more = document.createElement("p");
        more.className = "arcEmpty";
        more.textContent = "Showing 160 of " + hits.length + ". Refine the search to see more.";
        grid.append(more);
      }
      tiers.append(grid);
      return;
    }
    const ev = elementView(st.element),
      school = view.schools[ev.school];
    title.style.setProperty("--tint", elementInk[ev.element]);
    title.innerHTML =
      "<h3>" + cap(ev.element) + "</h3><small>" + school.name + " school · " + ev.owned + " / " + ev.total + " unlocked</small>";
    ev.tiers.forEach((row, t) => {
      const tier = t + 1,
        sealed = view.level < TIER_LEVEL[tier],
        box = document.createElement("div");
      box.className = "arcTier" + (sealed ? " sealed" : "");
      box.dataset.tier = tier;
      box.innerHTML =
        '<div class="arcTierHead"><b>Tier ' + ROMAN[tier] + "</b>" + (sealed ? LOCK : "") + "Level " + TIER_LEVEL[tier] +
        " · " + SHARD + " " + (row[0]?.price ?? "") + "</div>";
      const nodes = document.createElement("div");
      nodes.className = "arcNodes";
      for (const n of row) nodes.append(nodeButton(n));
      box.append(nodes);
      tiers.append(box);
    });
  }

  function renderDetail() {
    const info = $("arcInfo"),
      m = moveById(st.sel),
      n = m && nodeOf(m.id);
    if (!m) {
      info.innerHTML = '<p class="arcEmpty">Select a move.</p>';
      return;
    }
    const tint = inkOf(m),
      open = st.slot < view.slots;
    info.style.setProperty("--tint", tint);
    const desc = m.description.replace(/^Tier \d+ · /, "");
    const area = ["zone", "worldshape", "scribe", "rain", "fault", "ring", "counter"].includes(m.shape);
    let why = "";
    if (!n.owned) why = n.buy.ok ? '<p class="why ok">Ready to unlock</p>' : '<p class="why">' + LOCK + esc(n.buy.reason) + "</p>";
    else if (n.equippedSlot >= 0) why = '<p class="why ok">Equipped in slot ' + (n.equippedSlot + 1) + "</p>";
    info.innerHTML =
      '<div class="meta">Tier ' + ROMAN[m.tier] + " · " + cap(m.element) + " · " + cap(m.shape) + "</div><h3>" + esc(m.name) +
      "</h3><p>" + esc(desc) + "</p><dl>" +
      "<div><dt>Cooldown</dt><dd>" + m.cooldown.toFixed(1) + " s</dd></div>" +
      "<div><dt>Power</dt><dd>×" + m.power.toFixed(2) + "</dd></div>" +
      "<div><dt>Range</dt><dd>" + Math.round(m.range) + " m</dd></div>" +
      "<div><dt>" + (area ? "Radius" : "School") + "</dt><dd>" +
      (area ? (+m.radius).toFixed(1) + " m" : view.schools[m.type].name) + "</dd></div></dl>" + why +
      '<div class="arcAct"></div>';
    const act = info.querySelector(".arcAct");
    const btn = (label, cls, fn, disabled) => {
      const b = document.createElement("button");
      b.className = cls;
      b.innerHTML = label;
      b.disabled = !!disabled;
      b.onclick = fn;
      act.append(b);
      return b;
    };
    if (!n.owned) btn("Unlock " + SHARD + " " + n.price, "buy", () => buySel(), !n.buy.ok);
    else {
      if (n.equippedSlot !== st.slot)
        btn(open ? "Equip to slot " + (st.slot + 1) : LOCK + "Slot " + (st.slot + 1) + " locked", "buy", () => equipSel(st.slot), !open);
      if (n.equippedSlot >= 0) btn("Remove from slot " + (n.equippedSlot + 1), "", () => unequip(n.equippedSlot));
    }
  }

  function renderTalents() {
    const p = prof(),
      tree = $("arcTree");
    tree.innerHTML = "";
    const depth = {};
    const d = (t) =>
      (depth[t.key] ??= Object.keys(t.requires).length
        ? 1 + Math.max(...Object.keys(t.requires).map((k) => d(talentByKey(k))))
        : 0);
    talents.forEach(d);
    const rows = [];
    for (const t of talents) (rows[depth[t.key]] ??= []).push(t);
    // Order each circle so prerequisites sit above the talents they open (free roots lead).
    for (let r = rows.length - 2; r >= 0; r--) {
      const fed = [];
      for (const t of rows[r + 1])
        for (const k of Object.keys(t.requires)) {
          const q = talentByKey(k);
          if (rows[r].includes(q) && !fed.includes(q)) fed.push(q);
        }
      rows[r] = [...rows[r].filter((t) => !fed.includes(t)), ...fed];
    }
    rows.forEach((row, r) => {
      const head = document.createElement("div");
      head.className = "arcRowHead";
      head.textContent = r ? "Circle " + ROMAN[r + 1] + " · requires the circle above" : "Circle I · foundations";
      tree.append(head);
      const box = document.createElement("div");
      box.className = "arcRow";
      for (const t of row) {
        const rank = talentRank(p, t.key),
          c = canTalent(p, t.key),
          maxed = rank >= t.ranks,
          reqs = Object.entries(t.requires),
          blocked = reqs.some(([k, need]) => talentRank(p, k) < need),
          card = document.createElement("div");
        card.className =
          "arcTalent" + (maxed ? " maxed" : c.ok ? " ready" : blocked ? " locked" : "") + (t.key === st.talent ? " sel" : "");
        card.dataset.talent = t.key;
        card.innerHTML =
          "<b>" + esc(t.name) + '</b><div class="rank">' +
          Array.from({ length: t.ranks }, (_, i) => '<i class="' + (i < rank ? "on" : "") + '"></i>').join("") +
          "</div><p>" + (rank ? esc(t.text(rank)) : "Not learned") + "</p>" +
          (maxed ? "" : '<p class="next">Next: ' + esc(t.text(rank + 1)) + "</p>") +
          (reqs.length
            ? '<small class="' + (blocked ? "bad" : "") + '">Requires ' +
              reqs.map(([k, need]) => esc(talentByKey(k).name) + " " + need).join(" · ") + "</small>"
            : "");
        const b = document.createElement("button");
        b.className = "learn";
        b.dataset.talent = t.key;
        b.innerHTML = maxed ? "Mastered" : c.ok ? "Learn · " + SHARD + " " + t.cost(rank + 1) : blocked ? LOCK + "Locked" : esc(c.reason);
        b.disabled = !c.ok;
        b.onclick = () => {
          st.talent = t.key;
          learn(t.key);
        };
        b.onfocus = () => {
          if (st.talent !== t.key) {
            st.talent = t.key;
            for (const el of tree.querySelectorAll(".arcTalent")) el.classList.toggle("sel", el.dataset.talent === t.key);
          }
        };
        card.onclick = (e) => {
          if (e.target === b) return;
          st.talent = t.key;
          render();
          tree.querySelector('.arcTalent[data-talent="' + t.key + '"] .learn')?.focus({ preventScroll: true });
        };
        card.append(b);
        box.append(card);
      }
      tree.append(box);
    });
  }

  // Connector lines: tier-to-tier in the constellation, requirement links in the talent tree.
  function queueLines() {
    if (linesQueued) return;
    linesQueued = requestAnimationFrame(() => {
      linesQueued = 0;
      if (open) drawLines();
    });
  }
  function sizeCanvas(cv, host) {
    const dpr = Math.min(2, devicePixelRatio || 1),
      w = host.scrollWidth,
      h = host.scrollHeight;
    cv.style.width = w + "px";
    cv.style.height = h + "px";
    cv.width = Math.max(1, w * dpr);
    cv.height = Math.max(1, h * dpr);
    const c = cv.getContext("2d");
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, w, h);
    return c;
  }
  function centre(el, host) {
    const r = el.getBoundingClientRect(),
      h = host.getBoundingClientRect();
    return { x: r.left - h.left + r.width / 2, y: r.top - h.top + r.height / 2, top: r.top - h.top, bottom: r.bottom - h.top };
  }
  function drawLines() {
    if (st.tab === "moves") {
      const host = $("arcSkyIn"),
        c = sizeCanvas($("arcLines"), host);
      if (st.query) return;
      const ev = elementView(st.element),
        tint = elementInk[ev.element];
      const rows = [...host.querySelectorAll(".arcTier")].map((t) =>
        [...t.querySelectorAll(".arcNode")].map((b) => ({ ...centre(b, host), n: nodeOf(b.dataset.id) })),
      );
      for (let t = 1; t < rows.length; t++) {
        const lower = rows[t - 1],
          upper = rows[t];
        if (!lower.length || !upper.length) continue;
        const lowRow = Math.max(...lower.map((a) => a.bottom)),
          lowEdge = lower.filter((a) => a.bottom >= lowRow - 2);
        for (const b of upper.filter((a) => a.top <= Math.min(...upper.map((u) => u.top)) + 2)) {
          const near = [...lowEdge].sort((u, v) => Math.abs(u.x - b.x) - Math.abs(v.x - b.x)).slice(0, 2);
          for (const a of near) {
            const lit = a.n.owned && b.n.owned,
              open = a.n.owned && !b.n.owned && b.n.buy.ok;
            c.strokeStyle = lit ? tint + "cc" : open ? "#ffe1a088" : "#9fc4cf22";
            c.lineWidth = lit ? 1.6 : 1;
            c.setLineDash(lit ? [] : [3, 5]);
            c.beginPath();
            c.moveTo(a.x, a.bottom);
            c.bezierCurveTo(a.x, a.bottom + 14, b.x, b.top - 14, b.x, b.top);
            c.stroke();
          }
        }
      }
      // Faint star links inside each tier row.
      c.setLineDash([]);
      for (const row of rows)
        for (let i = 1; i < row.length; i++) {
          const a = row[i - 1],
            b = row[i];
          if (Math.abs(a.y - b.y) > 4) continue;
          c.strokeStyle = a.n.owned && b.n.owned ? tint + "66" : "#9fc4cf14";
          c.lineWidth = 1;
          c.beginPath();
          c.moveTo(a.x, a.y - 14);
          c.lineTo(b.x, b.y - 14);
          c.stroke();
        }
    } else {
      const host = $("arcTreeIn"),
        c = sizeCanvas($("arcTreeLines"), host),
        p = prof();
      for (const t of talents)
        for (const [k, need] of Object.entries(t.requires)) {
          const from = host.querySelector('.arcTalent[data-talent="' + k + '"]'),
            to = host.querySelector('.arcTalent[data-talent="' + t.key + '"]');
          if (!from || !to) continue;
          const a = centre(from, host),
            b = centre(to, host),
            met = talentRank(p, k) >= need;
          c.strokeStyle = met ? "#ffe1a0cc" : "#9fc4cf44";
          c.lineWidth = met ? 2 : 1.2;
          c.setLineDash(met ? [] : [4, 5]);
          c.beginPath();
          c.moveTo(a.x, a.bottom);
          c.bezierCurveTo(a.x, a.bottom + 30, b.x, b.top - 30, b.x, b.top);
          c.stroke();
          c.setLineDash([]);
          c.fillStyle = met ? "#ffe1a0" : "#9fc4cf66";
          c.beginPath();
          c.moveTo(b.x, b.top);
          c.lineTo(b.x - 4, b.top - 7);
          c.lineTo(b.x + 4, b.top - 7);
          c.fill();
        }
    }
  }

  // ---------- actions ----------
  function select(id, focus = true) {
    st.sel = id;
    const m = moveById(id);
    if (m && !st.query) st.element = m.element;
    if (!$("arcTiers").querySelector('.arcNode[data-id="' + CSS.escape(id) + '"]')) return render(focus);
    for (const b of root.querySelectorAll(".arcNode")) b.classList.toggle("sel", b.dataset.id === id);
    renderDetail();
    if (focus) focusSelected();
  }
  function focusSelected(scroll = true) {
    const el =
      st.tab === "moves"
        ? root.querySelector('.arcNode[data-id="' + CSS.escape(st.sel || "") + '"]')
        : root.querySelector('.arcTalent[data-talent="' + st.talent + '"] .learn');
    if (!el) return;
    el.focus({ preventScroll: true });
    if (scroll) {
      // Scroll only the panel that holds the node, never the whole page.
      const box = el.closest("#arcSky, #arcTalents");
      if (box && getComputedStyle(box).overflowY !== "visible") {
        const r = el.getBoundingClientRect(),
          b = box.getBoundingClientRect();
        if (r.top < b.top + 8) box.scrollTop -= b.top + 8 - r.top;
        else if (r.bottom > b.bottom - 8) box.scrollTop += r.bottom - b.bottom + 8;
      } else el.scrollIntoView({ block: "nearest" });
    }
  }
  function selectSlot(i, fromClick) {
    if (i >= view.slots) {
      toast("Slot " + (i + 1) + " opens at level " + SLOT_LEVEL[i], true);
      return;
    }
    st.slot = i;
    const id = prof().loadout?.[i];
    if (fromClick && id && st.tab === "moves") {
      st.query = search.value = "";
      st.sel = id;
      st.element = moveById(id).element;
    }
    render(!fromClick);
  }
  function buySel() {
    const p = prof(),
      m = moveById(st.sel),
      n = nodeOf(st.sel);
    if (!m || n.owned) return;
    if (!buy(p, m.id)) return toast(n.buy.reason || "Cannot unlock", true);
    save();
    bumpShards();
    toast("Unlocked " + m.name + "  ·  −" + n.price + " " + SHARD);
    // Fill an empty open slot automatically so a fresh unlock is usable at once.
    const lo = p.loadout || [];
    const empty = [0, 1, 2, 3].find((i) => i < slots(p) && !lo[i]);
    if (empty !== undefined && equip(p, empty, m.id)) save();
    render(true);
  }
  function equipSel(slot) {
    const p = prof(),
      m = moveById(st.sel);
    if (!m) return;
    if (slot >= slots(p)) return toast("Slot " + (slot + 1) + " opens at level " + SLOT_LEVEL[slot], true);
    if (!equip(p, slot, m.id)) return toast("Unlock " + m.name + " first", true);
    save();
    toast(m.name + " → slot " + (slot + 1));
    render(true);
  }
  function unequip(slot) {
    const p = prof();
    if (equip(p, slot, null)) {
      save();
      toast("Slot " + (slot + 1) + " cleared");
      render(true);
    }
  }
  function learn(key) {
    const p = prof(),
      t = talentByKey(key),
      c = canTalent(p, key);
    if (!buyTalent(p, key)) return toast(c.reason, true);
    save();
    bumpShards();
    toast(t.name + " " + ROMAN[talentRank(p, key)] + "  ·  −" + c.cost + " " + SHARD);
    render(true);
  }
  // Enter / A: unlock, else equip into the target slot.
  function primary() {
    if (st.tab === "talents") return learn(st.talent);
    const n = nodeOf(st.sel);
    if (!n) return;
    if (!n.owned) return n.buy.ok ? buySel() : toast(n.buy.reason, true);
    if (n.equippedSlot === st.slot) return toast("Already in slot " + (st.slot + 1));
    equipSel(st.slot);
  }
  // X: equip into the target slot, then advance the target so repeated presses fill the bar.
  function equipNext() {
    const open = view.slots,
      n = nodeOf(st.sel);
    if (n?.owned && n.equippedSlot !== st.slot) {
      const slot = st.slot;
      st.slot = (slot + 1) % open;
      equipSel(slot);
    } else {
      st.slot = (st.slot + 1) % open;
      render(true);
    }
  }
  function cycleElement(dir) {
    const list = flatElements().map((e) => e.element);
    const i = list.indexOf(st.element);
    st.query = search.value = "";
    chooseElement(list[(i + dir + list.length) % list.length]);
    render(true);
  }
  function setTab(tab) {
    st.tab = tab;
    render(true);
  }

  // Spatial navigation among the visible node buttons.
  function navigate(dx, dy) {
    const items =
      st.tab === "moves"
        ? [...root.querySelectorAll("#arcTiers .arcNode")]
        : [...root.querySelectorAll(".arcTalent")];
    if (!items.length) return;
    const cur =
      st.tab === "moves"
        ? items.find((b) => b.dataset.id === st.sel)
        : items.find((b) => b.dataset.talent === st.talent);
    let best = null;
    if (!cur) best = items[0];
    else {
      const a = cur.getBoundingClientRect(),
        ax = a.left + a.width / 2,
        ay = a.top + a.height / 2;
      let score = Infinity;
      for (const b of items) {
        if (b === cur) continue;
        const r = b.getBoundingClientRect(),
          x = r.left + r.width / 2 - ax,
          y = r.top + r.height / 2 - ay,
          along = x * dx + y * dy,
          across = Math.abs(x * dy) + Math.abs(y * dx);
        if (along <= 4) continue;
        const s = along + across * (dy ? 0.6 : 3);
        if (s < score) (score = s), (best = b);
      }
    }
    if (!best) return;
    if (st.tab === "moves") select(best.dataset.id);
    else {
      st.talent = best.dataset.talent;
      render(true);
    }
  }

  // ---------- input ----------
  for (const b of $("arcTabs").children) b.onclick = () => setTab(b.dataset.tab);
  $("arcBack").onclick = () => onClose?.();
  search.oninput = () => {
    st.query = search.value;
    renderRail();
    renderSky();
    queueLines();
  };
  function onKey(e) {
    if (!open) return;
    const k = e.key;
    if (e.target === search) {
      if (k === "Escape") {
        e.preventDefault();
        if (search.value) {
          search.value = st.query = "";
          render();
        } else search.blur();
      } else if (k === "Enter" || k === "ArrowDown") {
        e.preventDefault();
        const first = root.querySelector("#arcTiers .arcNode");
        if (first) select(first.dataset.id);
      }
      e.stopPropagation();
      return;
    }
    const nodeFocus = document.activeElement?.closest?.(".arcNode, .arcTalent");
    if (nodeFocus === null && document.activeElement?.closest?.("#arcTabs") && /^Arrow(Left|Right)$/.test(k)) {
      e.preventDefault();
      e.stopPropagation();
      st.tab = st.tab === "moves" ? "talents" : "moves";
      render();
      root.querySelector("#arcTabs [aria-selected=true]").focus();
      return;
    }
    const otherButton =
      document.activeElement?.tagName === "BUTTON" && root.contains(document.activeElement) && !nodeFocus;
    let used = true;
    if (k === "Escape") onClose?.();
    else if (k === "ArrowLeft") navigate(-1, 0);
    else if (k === "ArrowRight") navigate(1, 0);
    else if (k === "ArrowUp") navigate(0, -1);
    else if (k === "ArrowDown") navigate(0, 1);
    else if ((k === "Enter" || k === " ") && !otherButton) primary();
    else if (/^[1-4]$/.test(k)) selectSlot(+k - 1);
    else if (k === "[" || k === "PageUp") cycleElement(-1);
    else if (k === "]" || k === "PageDown") cycleElement(1);
    else if (k === "/" ) search.focus();
    else if (k === "Tab" && e.shiftKey === false && e.ctrlKey) setTab(st.tab === "moves" ? "talents" : "moves");
    else used = false;
    if (used) {
      e.preventDefault();
      e.stopPropagation();
    }
  }
  function onResize() {
    if (open) queueLines();
  }

  function loop(now) {
    if (!open) return;
    if (st.tab === "moves") previewMove(preview, moveById(st.sel), now / 1000);
    raf = requestAnimationFrame(loop);
  }

  return {
    open(tab = "moves") {
      st.tab = tab === "talents" ? "talents" : "moves";
      root.hidden = false;
      open = true;
      addEventListener("keydown", onKey, true);
      addEventListener("resize", onResize);
      render();
      root.scrollTop = 0;
      focusSelected(false);
      if (st.tab === "moves") {
        // Bring the selected node into view inside the constellation panel only.
        const sky = $("arcSky");
        if (getComputedStyle(sky).overflowY !== "visible") focusSelected(true);
      }
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    },
    close() {
      if (!open) return;
      open = false;
      root.hidden = true;
      cancelAnimationFrame(raf);
      removeEventListener("keydown", onKey, true);
      removeEventListener("resize", onResize);
      toastBox.className = "";
    },
    get isOpen() {
      return open;
    },
    refresh() {
      if (open) render();
    },
    pad(hit) {
      if (!open) return;
      if (hit(12)) navigate(0, -1);
      if (hit(13)) navigate(0, 1);
      if (hit(14)) navigate(-1, 0);
      if (hit(15)) navigate(1, 0);
      if (hit(0)) primary();
      if (hit(2) && st.tab === "moves") equipNext();
      if (hit(3)) setTab(st.tab === "moves" ? "talents" : "moves");
      if (st.tab === "moves") {
        if (hit(4)) cycleElement(-1);
        if (hit(5)) cycleElement(1);
      }
      if (hit(1)) onClose?.();
    },
  };
}
