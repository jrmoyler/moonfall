import { Match } from "./sim.js";
import { profile } from "./inscription.js";
import entries from "./grimoire.json" with { type: "json" };
import { paint } from "./hud.js";

// Test entry point only. A complete solo round starts at the ordinary spawn.
// Charge the rune with real shots. Schedule the last shot at the same match
// tick for every cooldown, leading the moving rival on the right.
export function reviewRun(view, index, width = 384) {
  let seed = 1;
  const match = new Match(
    0,
    () => (seed = (seed * 16807) % 2147483647) / 2147483647,
  );
  const player = match.me;
  if (index >= 0) player.rune = profile(entries[index]);
  const period = player.rune?.period ?? 7;
  const canvas = document.getElementById("world");
  const height = Math.round((width * 9) / 16);
  const hud = document.createElement("canvas");
  hud.width = width;
  hud.height = height;
  const ctx = hud.getContext("2d");
  const frames = [];
  let previous = 162,
    fired = 0,
    activated = false;
  for (let tick = 0; tick < 162 + 31; tick++) {
    const launch = tick === 162;
    const input = {
      fire: tick <= 162 && tick >= 162 - 27 * (period - 1) && tick % 27 === 0,
      ax: tick >= 162 ? 1 : 0,
      az: tick >= 162 ? 0.32 : 1,
    };
    const before = player.cd;
    match.tick(1 / 60, input);
    if (player.cd > before) fired++;
    if (launch) {
      if (
        fired !== period ||
        match.ended ||
        (index >= 0 &&
          (!match.events.some((e) => e.text === player.rune.label) ||
            player.remaining !== period))
      )
        throw Error("Missed activation " + index);
      activated = true;
    }
    const age = tick - 162 + 1;
    if (![9, 16, 31].includes(age)) continue;
    match.aim = Math.atan2(input.ax, input.az);
    view.render(match, width, height, (tick + 1 - previous) / 60, true);
    previous = tick + 1;
    const rgb = canvas.toDataURL("image/png");
    paint(ctx, match, view.project, null, null);
    ctx.globalCompositeOperation = "destination-over";
    ctx.drawImage(canvas, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    frames.push({
      age,
      rgb,
      hud: hud.toDataURL("image/jpeg", 0.91),
      hp: player.hp,
      enemyHP: match.mages[1].hp,
      alive: match.alive,
    });
  }
  if (!activated || (!match.mages[1].moving && !match.mages[1].hp))
    throw Error("Invalid combat take");
  return frames;
}
