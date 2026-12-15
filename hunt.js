import { Match } from "./sim.js";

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

export class Hunt {
  constructor(arena, school) {
    this.arena = arena;
    this.school = school;
    this.gifts = [];
    this.score = 0;
  }
  get round() {
    return this.gifts.length + 1;
  }
  get choices() {
    return relics.filter((r) => !this.gifts.includes(r));
  }
  enter(random = Math.random, extra) {
    const match = new Match(
      this.school,
      random,
      (this.arena + this.round - 1) % 3,
      null,
      extra && { rivalMoves: this.round, rivalMoveTier: 2 + this.round, ...extra },
    );
    match.round = this.round;
    for (const r of this.gifts) match.me[r.key] = true;
    if (match.me.star) match.me.charge = 100;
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
