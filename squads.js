import { heroes } from "./painted-roster.js";
// Alternating seats let two friends face one another even in a partially filled room.
export function allied(a, b) {
  return a?.side != null && a.side === b?.side;
}
export function teams(game, size, rating = 1000) {
  if (size !== 1 && size !== 3)
    throw RangeError("Expected one or three fighters per side");
  game.size = size;
  game.mages.length = game.alive = size * 2;
  const picks = heroes.filter(
    (h) => !game.mages.some((m) => m.heroId === h.id),
  );
  for (const a of game.mages) {
    if (!a.human) {
      const [hero] = picks.splice(Math.floor(game.rng() * picks.length), 1);
      a.heroId = hero.id;
      a.name = hero.name.split(" /")[0];
    }
    a.side = a.i % 2;
    a.x = (Math.floor(a.i / 2) - (size - 1) / 2) * 5;
    a.z = a.side ? -8 : 8;
    a.yaw = a.side ? 0 : Math.PI;
    a.cd = a.human ? 0 : 0.65;
    if (!game.network && a.side === 1) {
      a.hp = a.max = Math.round(
        110 * Math.min(1.55, Math.max(0.92, 1 + (rating - 1000) / 1200)),
      );
    }
    game.move(a, 0, 0, 0);
  }
}
export function elimination(game, down) {
  if (game.mages.some((a) => a.side === down.side && a.hp > 0)) return;
  game.ended = true;
  for (const a of game.mages) a.place = a.side === down.side ? 2 : 1;
  if (!game.network) {
    game.place = game.me.place;
    game.cause = down.cause;
  }
}
export function record(data, size) {
  return (
    data.ladders?.[size] ?? {
      rating: 1000,
      wins: 0,
      losses: 0,
      peak: 1000,
      history: [],
    }
  );
}
export const tier = (r) =>
  r >= 1500
    ? "Eclipse"
    : r >= 1300
      ? "Astral"
      : r >= 1120
        ? "Gold"
        : r >= 950
          ? "Silver"
          : "Bronze";
export function settle(ledger, game, forfeit = false) {
  if (game.network || !game.size || game.settled || (!game.ended && !forfeit))
    return;
  game.settled = true;
  const { size } = game,
    r = record(ledger.data, size),
    won = !forfeit && game.place === 1;
  const delta = won ? 24 : -18;
  r.rating = Math.max(0, r.rating + delta);
  r.peak = Math.max(r.peak, r.rating);
  r[won ? "wins" : "losses"]++;
  r.history = [won ? "W" : "L", ...r.history].slice(0, 8);
  (ledger.data.ladders ??= {})[size] = r;
  const stones = ledger.grant(forfeit ? 0 : won ? 10 : 2);
  ledger.save();
  return { r, won, stones };
}
