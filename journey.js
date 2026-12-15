// A crossing changes the actual match arena. Expedition overrides (including
// playable forms) travel with the player, without altering the stored kit.
import { arenas } from "./sim.js";
import { titleOf } from "./field-kit.js";
const key = "moonfall.crossing.1";
const guardians = ["B03_01", "B03_02", "B03_03"];
export function destination() {
  try {
    const id = Number(localStorage.getItem(key));
    if (Number.isInteger(id) && arenas[id]) return id;
  } catch {}
  return 0;
}
export function remember(id) {
  try {
    localStorage.setItem(key, String(id));
  } catch {}
}
export function crossing(match, launch) {
  const next = (match.arena + 1) % arenas.length;
  remember(next);
  const panel = document.createElement("section");
  panel.id = "crossing";
  const id = guardians[next];
  const carried = match.expedition;
  const named = !carried?.id;
  panel.innerHTML = `<img alt="" src="plates/${carried?.id || id}-t.webp">
    <div><small>${arenas[match.arena].name} &nbsp; / &nbsp; Next realm</small>
    <strong>${arenas[next].name}</strong>
    ${named ? titleOf(id) : titleOf(carried.id)} · ${arenas[next].detail}</div>`;
  document.getElementById("copy").after(panel);
  const retry = document.createElement("button");
  retry.id = "retryRealm";
  retry.dataset.emblem = "arena";
  retry.textContent = "Replay " + arenas[match.arena].name;
  retry.onclick = () => launch(match.arena, carried);
  document.getElementById("again").after(retry);
  return () => launch(next, named ? { guardian: id } : carried);
}
export function arrival(index) {
  const world = document.getElementById("world");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  world.animate(
    [
      { filter: "brightness(.45) saturate(.4)", transform: "scale(1.06)" },
      { filter: "brightness(1.12) saturate(1.1)", offset: 0.55 },
      { filter: "none", transform: "scale(1)" },
    ],
    { duration: 720, easing: "ease-out" },
  );
  const border = document.getElementById("arrival");
  border.style.setProperty("--sky", arenas[index].sky);
  border.getAnimations().forEach((a) => a.cancel());
  border.animate([{ opacity: 1 }, { opacity: 0 }], {
    duration: 850,
    easing: "ease-out",
  });
}
