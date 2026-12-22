import { Match } from "./sim.js";
import { omens } from "./omens.js";

export const relics = [
  {
    name: "Mirror choir",
    text: "Each primary cast sends two weaker bolts out to the sides.",
    key: "split",
  },
  {
    name: "Blood moon",
    text: "Recover 12 vitality per elemental combo and 20 per kill.",
    key: "siphon",
  },
  {
    name: "Afterimage",
    text: "Blink every two seconds. Echoes hit twice as hard.",
    key: "haste",
  },
  {
    name: "Star eater",
    text: "Start charged. Each combo restores 35 Crown energy.",
    key: "star",
  },
];
// Drafted alongside the core four, never in place of the first two.
export const rareRelics = [
  {
    name: "Pearl aegis",
    text: "Enter each arena behind a full ward. Combos mend 8 of it.",
    key: "aegis",
  },
  {
    name: "Silver stride",
    text: "A Moonstep readies Blink at once and quickens you for 3 seconds.",
    key: "stride",
  },
  {
    name: "Reaper's toll",
    text: "Each kill readies Nova and halves your move cooldowns.",
    key: "toll",
  },
];

export class Hunt {
  constructor(arena, school, random = Math.random, expert = false) {
    this.arena = arena;
    this.school = school;
    this.expert = expert;
    this.gifts = [];
    this.score = 0;
    // One deal per hunt, so the draft never reshuffles while it is on screen.
    this.deck = [...relics.slice(2), ...rareRelics]
      .map((r) => [random(), r])
      .sort((a, b) => a[0] - b[0])
      .map(([, r]) => r);
    const draw = Math.floor(random() * omens.length);
    this.omens = [0, 1, 2].map((i) => omens[(draw + i * 2 + (i > 1)) % omens.length].id);
  }
  get round() {
    return this.gifts.length + 1;
  }
  get choices() {
    return [...relics.slice(0, 2), ...this.deck]
      .filter((r) => !this.gifts.includes(r))
      .slice(0, 5 - this.round);
  }
  enter(random = Math.random, extra) {
    const match = new Match(
      this.school,
      random,
      (this.arena + this.round - 1) % 3,
      null,
      (extra || this.expert) && {
        challenge: true,
        expert: this.expert,
        rivalMoves: this.round + Number(this.expert),
        rivalMoveTier: 2 + this.round,
        omen: this.omens[this.round - 1],
        starfall: true,
        elites: this.round,
        tactics: 0.3 + 0.1 * this.round,
        mastery: true,
        rivalHp: 1.1,
        ...extra,
      },
    );
    match.round = this.round;
    for (const r of this.gifts) match.me[r.key] = true;
    if (match.me.star) match.me.charge = 100;
    if (match.me.aegis) match.me.ward = 40;
    // Across the circle, the Warden starts farther from the player than any other rival.
    const boss = match.mages[8];
    boss.name = ["Ashkeeper", "Nightweaver", "Eclipse Regent"][this.round - 1];
    boss.warden = this.round;
    boss.max = boss.hp = 120 + 40 * this.round;
    boss.charge = 25 * this.round;
    boss.level = this.round;
    boss.volleyAt = 5;
    match.event("Hunt " + this.round + "/3  ·  " + boss.name);
    return match;
  }
}
