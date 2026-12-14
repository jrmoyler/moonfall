import entries from "./grimoire.json" with { type: "json" };
import { profile } from "./inscription.js";

export const catalog = new Map(entries.map((e) => [e.uid, e]));
export const thresholds = [0, 4, 12, 24, 40];
const valid = (n) => Number.isSafeInteger(n) && n >= 0;
export function restoreBook(raw) {
  const xp = {};
  for (const [id, n] of Object.entries(raw?.xp ?? {}))
    if (catalog.has(id) && valid(n)) xp[id] = Math.min(40, n);
  const slots = [0, 1, 2].map((i) =>
    Object.hasOwn(xp, raw?.slots?.[i]) && typeof raw.slots[i] === "string"
      ? raw.slots[i]
      : null,
  );
  return {
    xp,
    slots,
    keys: valid(raw?.keys) ? raw.keys : 3,
    rig: valid(raw?.rig) && raw.rig < 15 ? raw.rig : -1,
  };
}
export function rank(book, id) {
  return thresholds.filter((v) => v <= book.xp[id]).length;
}
export function cost(book, id) {
  const level = rank(book, id);
  return !catalog.has(id) || level === 5
    ? Infinity
    : level
      ? level * 4
      : book.keys
        ? 0
        : 4;
}
export function advance(ledger, id) {
  const book = ledger.data.book,
    price = cost(book, id);
  if (!Number.isFinite(price) || !(ledger.stones >= price)) return false;
  const level = rank(book, id);
  if (!level && book.keys) book.keys--;
  ledger.data.stones -= price;
  book.xp[id] = thresholds[level];
  ledger.save();
  return true;
}
export function award(book, mage) {
  book.keys++;
  const gained = [];
  for (const [id, n] of Object.entries(mage.runeUses ?? {})) {
    if (!catalog.has(id) || !valid(n) || !n) continue;
    const old = rank(book, id);
    book.xp[id] = Math.min(40, (book.xp[id] ?? 0) + n);
    if (rank(book, id) > old)
      gained.push(catalog.get(id).label + " · R" + rank(book, id));
  }
  return gained;
}
export function dailySlots(day) {
  const start = Math.floor(Date.parse(day + "T00:00:00Z") / 86400000) * 3;
  return [0, 1, 2].map((i) => entries[(start + i) % entries.length].uid);
}
export function install(mage, ids, book) {
  mage.runes = [0, 1, 2].map((i) => {
    const id = ids?.[i],
      level = book ? rank(book, id) : 1;
    if (!catalog.has(id) || !level) return null;
    return profile(catalog.get(id), level);
  });
  mage.countdowns = mage.runes.map((r) => r?.period ?? 0);
  mage.runeUses = {};
  activate(mage);
}
export function activate(mage) {
  if (!mage.runes) return;
  mage.rune = mage.runes[mage.type];
  mage.remaining = mage.countdowns[mage.type];
}
