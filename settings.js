// Player preferences, shared by the menus, HUD, camera and audio.
// Read fields directly (settings.shake); write through set() so they persist.
export const SETTINGS_KEY = "moonfall.settings";
export const defaults = {
  expert: false, // full challenge in the next Skirmish or Eclipse Hunt
  shake: 1, // camera shake and lens kicks, 0..1
  numbers: true, // floating damage numbers
  hudScale: 1, // 0.85..1.25
  contrast: false, // stronger outlines and shape-coded schools
  volume: 1, // master, 0..1
  ambience: 1, // music and ambience, 0..1
};
const clean = (raw) => {
  const out = { ...defaults };
  for (const [k, v] of Object.entries(defaults)) {
    const x = raw?.[k];
    if (typeof v === "boolean" ? typeof x === "boolean" : Number.isFinite(x))
      out[k] = x;
  }
  for (const k of ["shake", "volume", "ambience"])
    out[k] = Math.min(1, Math.max(0, out[k]));
  out.hudScale = Math.min(1.25, Math.max(0.85, out.hudScale));
  return out;
};
const load = () => {
  try {
    return clean(JSON.parse(globalThis.localStorage?.getItem(SETTINGS_KEY)));
  } catch {
    return clean();
  }
};
export const settings = load();
const listeners = new Set();
export const onSettings = (fn) => (listeners.add(fn), () => listeners.delete(fn));
export function set(key, value) {
  if (!(key in defaults)) return;
  Object.assign(settings, clean({ ...settings, [key]: value }));
  try {
    globalThis.localStorage?.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {}
  for (const fn of listeners) fn(settings, key);
}
