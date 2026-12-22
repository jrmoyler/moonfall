// The settings panel: native controls bound to settings.js. main.js owns
// quality and mute because they predate the shared settings object.
import { settings, set, defaults } from "./settings.js";
import { controlsHTML } from "./menu-ui.js";

const slider = (key, label, hint, min, max, step) =>
  `<div class="setting"><label for="set-${key}">${label}<small id="hint-${key}">${hint}</small></label>` +
  `<input type="range" id="set-${key}" data-set="${key}" min="${min}" max="${max}" step="${step}" aria-describedby="hint-${key}"><output for="set-${key}"></output></div>`;
const toggle = (key, label, hint) =>
  `<div class="setting"><span id="name-${key}">${label}<small id="hint-${key}">${hint}</small></span>` +
  `<button class="switch" role="switch" id="set-${key}" data-set="${key}" aria-labelledby="name-${key}" aria-describedby="hint-${key}"><i></i><b></b></button></div>`;

export const settingsHTML = (device) =>
  '<div class="settings"><section class="wide">' +
  toggle("expert", "Expert rivals", "Next Skirmish or Hunt, faster rivals match your talents. All healing and spell shield durations are halved. Guards block half of field and defensive pulse damage.") +
  '</section><section><h3>Picture</h3>' +
  toggle("deck", "Deck quality", "Fewer effects, for handhelds and older computers.") +
  slider("shake", "Camera shake", "0% keeps the camera still.", 0, 100, 10) +
  "</section><section><h3>Interface</h3>" +
  slider("hudScale", "HUD size", "Health, cooldowns and map.", 85, 125, 5) +
  toggle("numbers", "Damage numbers", "Show the damage of every hit.") +
  toggle("contrast", "High contrast", "Stronger outlines and brighter text.") +
  "</section><section><h3>Sound</h3>" +
  toggle("sound", "Sound", "Mutes everything. Shortcut: M.") +
  slider("volume", "Master volume", "All sound.", 0, 100, 5) +
  slider("ambience", "Music and ambience", "Background only. Spells stay audible.", 0, 100, 5) +
  '</section><section class="wide"><h3>Controls</h3>' +
  controlsHTML(device) +
  '</section><button id="resetSettings" class="quiet wide">Restore defaults</button></div>';

// `extra` = { deck: {get, set}, sound: {get, set} }
export function bindSettings(root, extra) {
  const read = (k) => (extra[k] ? extra[k].get() : settings[k]);
  const write = (k, v) => (extra[k] ? extra[k].set(v) : set(k, v));
  function refresh() {
    for (const el of root.querySelectorAll("[data-set]")) {
      const v = read(el.dataset.set);
      if (el.type === "range") {
        el.value = Math.round(v * 100);
        el.setAttribute("aria-valuetext", el.value + "%");
        el.style.setProperty(
          "--fill",
          (100 * (el.value - el.min)) / (el.max - el.min) + "%",
        );
        el.nextElementSibling.textContent = el.value + "%";
      } else {
        el.setAttribute("aria-checked", String(!!v));
        el.lastElementChild.textContent = v ? "On" : "Off";
      }
    }
  }
  for (const el of root.querySelectorAll("[data-set]")) {
    const k = el.dataset.set;
    if (el.type === "range")
      el.oninput = () => {
        write(k, el.value / 100);
        refresh();
      };
    else
      el.onclick = () => {
        write(k, !read(k));
        refresh();
      };
  }
  root.querySelector("#resetSettings").onclick = () => {
    for (const [k, v] of Object.entries(defaults)) set(k, v);
    write("deck", false);
    write("sound", true);
    refresh();
  };
  refresh();
  return refresh;
}
