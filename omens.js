// Omens: one mutator per match. Every omen binds the player and the rivals alike.
// Match opts.omen takes an id, or true to draw one from the match's own rng.
export const omens = [
  {
    id: "bloodmoon",
    name: "Crimson Tide",
    text: "Wounding a mage restores a fifth of the harm to you. Green shards heal half.",
    tint: "#ff5a6e",
  },
  {
    id: "silence",
    name: "The Hush",
    text: "Learned moves return half as fast. Crowns charge twice as fast.",
    tint: "#9fb4d8",
  },
  {
    id: "comet",
    name: "Comet Night",
    text: "Comets strike where magi linger, and stars fall more often.",
    tint: "#ffb066",
  },
  {
    id: "mirror",
    name: "Mirror Sky",
    text: "Bolts rebound once from pillars and the arena's edge.",
    tint: "#bfeaff",
  },
  {
    id: "gale",
    name: "Turning Gale",
    text: "A slow-turning wind bends every bolt and hurries those who walk with it.",
    tint: "#8ff0d0",
  },
  {
    id: "abundance",
    name: "Harvest Moon",
    text: "Shards grow all match long, and every fallen mage leaves two.",
    tint: "#ffdf8a",
  },
];
export const omenById = (id) => omens.find((o) => o.id === id) ?? null;
export const drawOmen = (random) =>
  omens[Math.min(omens.length - 1, Math.floor(random() * omens.length))];

// Elites: rivals with one affix and one counter each.
//  gilded   35% more vitality, slower casts, and a richer hoard.
//  frenzied faster casts and steps but 15% less vitality; any slow calms it.
//  warded   a 40 point ward that returns after 7 s unharmed; any elemental combo
//           shatters it outright.
export const affixes = ["gilded", "frenzied", "warded"];
export const eliteNames = {
  gilded: "Gilded",
  frenzied: "Frenzied",
  warded: "Warded",
};

// Rival temperaments, used when Match opts.tactics is on.
//  want: preferred range. sway/strafe: sidestep rhythm and width.
//  nerve: vitality ratio at which the rival breaks off to heal.
//  tempo: cast interval multiplier.
export const styles = {
  brawler: { want: 5, sway: 1.1, strafe: 0.75, nerve: 0.26, nova: 4.2, tempo: 0.85 },
  duelist: { want: 7, sway: 1.3, strafe: 1, nerve: 0.36, nova: 3.8, tempo: 0.95 },
  skirmisher: { want: 8.5, sway: 2.1, strafe: 1.35, nerve: 0.4, nova: 3.6, tempo: 1 },
  sniper: { want: 10, sway: 0.8, strafe: 0.7, nerve: 0.34, nova: 4.2, tempo: 1.15 },
};
export const styleNames = Object.keys(styles);
