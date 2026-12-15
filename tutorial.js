// Training Grounds: an interactive, step-by-step onboarding match.
// createTutorial(Match) builds a passive 3-dummy match; Coach.update() is
// called once per frame after match.tick() and returns the current prompt.

const GRACE = 1.2,
  WALL = 1.6,
  TRAINING_HP = 150; // dummies carry a deep buffer until the final fight

const near = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const rivalsOf = (match) => match.mages.filter((m) => m.i && !m.absent);
const clearOfWalls = (match, x, z, pad = WALL + 0.6) =>
  Math.hypot(x, z) < 29 &&
  match.walls.every((w) => w.hp <= 0 || Math.hypot(w.x - x, w.z - z) > pad);
// Distance from wall w to the segment a→b, used to keep sightlines open.
const segDist = (w, a, b) => {
  const dx = b.x - a.x,
    dz = b.z - a.z,
    t = Math.max(
      0,
      Math.min(
        1,
        ((w.x - a.x) * dx + (w.z - a.z) * dz) / (dx * dx + dz * dz || 1),
      ),
    );
  return Math.hypot(a.x + dx * t - w.x, a.z + dz * t - w.z);
};

const say = (keyboard, pad, touch) => (device) =>
  ({ keyboard, pad, touch })[device] ?? keyboard;

export class Coach {
  constructor() {
    this.index = 0;
    this.state = {};
    this.entered = -1;
    this.celebrateUntil = -1;
    this.finished = false;
    this.celebrate = false;
    this.steps = [
      {
        id: "move",
        title: "Move",
        text: say(
          "Walk around with W A S D.",
          "Walk around with the left stick.",
          "Drag on the left side of the screen to walk.",
        ),
        enter: (m, s) =>
          Object.assign(s, { px: m.me.x, pz: m.me.z, walked: 0 }),
        check: (m, input, s) => {
          s.walked += Math.hypot(m.me.x - s.px, m.me.z - s.pz);
          s.px = m.me.x;
          s.pz = m.me.z;
          return s.walked >= 6;
        },
      },
      {
        id: "cast",
        title: "Cast",
        text: say(
          "Aim with the mouse and hold left click to cast at a training dummy. Hold F to auto-target.",
          "Aim with the right stick and hold RT to cast at a training dummy. Centre the stick to auto-target.",
          "Hold Cast to auto-target and hit a training dummy.",
        ),
        enter: (m, s) => {
          s.damage = m.me.damage;
          s.hp = rivalsOf(m).map((r) => r.hp);
        },
        check: (m, input, s) =>
          m.me.damage > s.damage || rivalsOf(m).some((r, i) => r.hp < s.hp[i]),
      },
      {
        id: "switch",
        title: "Switch school",
        text: say(
          "Press Q to switch school (Shift+Q goes back). Frost slows, Ember burns, Storm chains.",
          "Press RB to switch school (LB goes back). Frost slows, Ember burns, Storm chains.",
          "Tap Switch to change school. Frost slows, Ember burns, Storm chains.",
        ),
        enter: (m, s) => (s.type = m.me.type),
        check: (m, input, s) => m.me.type !== s.type,
      },
      {
        id: "combo",
        title: "Combo",
        text: say(
          "Hit a dummy to mark it, press Q, then hit the same dummy with the other school within 3 seconds.",
          "Hit a dummy to mark it, press RB, then hit the same dummy with the other school within 3 seconds.",
          "Hit a dummy with Cast to mark it, tap Switch, then hit it again within 3 seconds.",
        ),
        enter: (m, s) => (s.combo = m.me.combo),
        check: (m, input, s) => m.me.combo > s.combo,
      },
      {
        id: "blink",
        title: "Blink",
        text: say(
          "Press Space to Blink. Your echo stays behind for 2 seconds and repeats your casts.",
          "Press B to Blink. Your echo stays behind for 2 seconds and repeats your casts.",
          "Tap Blink to dash. Your echo stays behind for 2 seconds and repeats your casts.",
        ),
        check: (m) => m.me.blink > 0 || !!m.me.echo,
      },
      {
        id: "nova",
        title: "Nova",
        text: say(
          "Press E for Nova: it pushes rivals back, shields you and returns bolts within 2.8 m.",
          "Press X for Nova: it pushes rivals back, shields you and returns bolts within 2.8 m.",
          "Tap Nova: it pushes rivals back, shields you and returns bolts within 2.8 m.",
        ),
        check: (m) => m.me.nova > 0,
      },
      {
        id: "moves",
        title: "Your moves",
        text: say(
          "Press 1 and 2 to cast your equipped moves. Earn Moonshards to unlock more of the 722 moves in the Arcanum.",
          "Press D-pad up and right to cast your equipped moves. Earn Moonshards to unlock more of the 722 moves in the Arcanum.",
          "Tap the numbered move buttons to cast your equipped moves. Earn Moonshards to unlock more in the Arcanum.",
        ),
        enter: (m, s) => (s.moveCasts = 0),
        // Without a loadout (tests, old saves) the step passes immediately.
        check: (m) => !m.me.moves?.some(Boolean) || m.me.moveCd.some((c, i) => m.me.moves[i] && c > 0),
      },
      {
        id: "shards",
        title: "Shards",
        text: say(
          "Walk over the gold shard. Gold raises spell power, green restores health.",
          "Walk over the gold shard. Gold raises spell power, green restores health.",
          "Walk over the gold shard. Gold raises spell power, green restores health.",
        ),
        enter: (m, s) => {
          const me = m.me;
          if (me.level >= 5) me.level = 4;
          const yaw = Number.isFinite(me.yaw) ? me.yaw : Math.PI;
          let spot = null;
          for (const turn of [0, 0.6, -0.6, 1.2, -1.2, 1.8, -1.8, Math.PI]) {
            const x = me.x + Math.sin(yaw + turn) * 3,
              z = me.z + Math.cos(yaw + turn) * 3;
            if (clearOfWalls(m, x, z)) {
              spot = { x, z };
              break;
            }
          }
          spot ??= { x: me.x * 0.9, z: me.z * 0.9 };
          s.shard = { ...spot, kind: "power" };
          m.loot.push(s.shard);
        },
        check: (m, input, s) => !!s.shard?.used,
      },
      {
        id: "crown",
        title: "Crown",
        text: say(
          "Your Crown is charged. Press R to unleash your school's field on the dummies.",
          "Your Crown is charged. Press LT to unleash your school's field on the dummies.",
          "Your Crown is charged. Tap Crown to unleash your school's field on the dummies.",
        ),
        enter: (m, s) => {
          m.me.charge = 100;
          s.fields = m.fields.length;
        },
        check: (m) =>
          m.fields.some((f) => f.owner === m.me.i) || m.me.charge <= 0,
      },
      {
        id: "fight",
        title: "Final drill",
        text: say(
          "The dummies fight back now. Defeat all three using everything you learned.",
          "The dummies fight back now. Defeat all three using everything you learned.",
          "The dummies fight back now. Defeat all three using everything you learned.",
        ),
        enter: (m) => {
          m.passive = false;
          for (const r of rivalsOf(m)) {
            r.max = r.baseMax ?? r.max;
            r.hp = Math.min(r.hp, r.max) || r.max;
          }
        },
        check: (m) => !rivalsOf(m).some((r) => r.hp > 0),
      },
    ];
  }
  get done() {
    return this.finished;
  }
  get current() {
    return this.steps[Math.min(this.index, this.steps.length - 1)];
  }
  skip() {
    this.finished = true;
    this.celebrate = false;
  }
  prompt(device, justAdvanced = false) {
    const step = this.current;
    return {
      index: Math.min(this.index, this.steps.length - 1),
      total: this.steps.length,
      id: step.id,
      title: step.title,
      text: this.finished ? "Training complete" : step.text(device),
      done: this.finished,
      celebrate: this.celebrate,
      justAdvanced,
    };
  }
  update(match, input = {}, device = "keyboard") {
    input ??= {};
    if (this.finished || !match) return this.prompt(device);
    const t = match.time ?? 0,
      fight = this.current.id === "fight";
    let justAdvanced = false;
    // Safety rails before the final drill: dummies and the player can't die.
    if (!fight) {
      for (const r of rivalsOf(match))
        if (r.hp > 0 && r.hp < r.max * 0.6) r.hp = r.max;
      const me = match.me;
      if (me.hp > 0 && me.hp < me.max * 0.5) me.hp = me.max * 0.5;
    }
    if (this.celebrateUntil >= 0) {
      if (t < this.celebrateUntil) return this.prompt(device);
      this.celebrateUntil = -1;
      this.celebrate = false;
      this.index++;
      justAdvanced = true;
    }
    if (this.entered !== this.index) {
      this.entered = this.index;
      this.state = {};
      this.current.enter?.(match, this.state);
    }
    if (this.current.check(match, input, this.state)) {
      this.celebrate = true;
      if (this.index >= this.steps.length - 1) {
        this.finished = true;
        justAdvanced = true;
      } else this.celebrateUntil = t + GRACE;
    }
    return this.prompt(device, justAdvanced);
  }
}

// Spread the dummies 7–9 m ahead of the player (toward the arena centre),
// clear of pillars and with open sightlines from the spawn.
function placeDummies(match, dummies) {
  const me = match.me,
    base = Math.atan2(-me.x, -me.z),
    taken = [];
  const offsets = [0, 0.5, -0.5, 0.25, -0.25, 0.75, -0.75, 1, -1];
  for (const d of dummies) {
    let spot = null;
    for (const range of [8, 7.5, 8.5, 7, 9])
      for (const off of offsets) {
        if (spot) break;
        const p = {
          x: me.x + Math.sin(base + off) * range,
          z: me.z + Math.cos(base + off) * range,
        };
        if (
          clearOfWalls(match, p.x, p.z) &&
          match.walls.every((w) => w.hp <= 0 || segDist(w, me, p) > 1.5) &&
          taken.every((q) => near(p, q) > 3.5)
        )
          spot = p;
      }
    spot ??= { x: me.x * 0.7, z: me.z * 0.7 };
    taken.push(spot);
    Object.assign(d, spot, {
      yaw: Math.atan2(me.x - spot.x, me.z - spot.z),
      moving: false,
    });
  }
}

export function createTutorial(Match, random = Math.random) {
  const coach = new Coach();
  const match = new Match(0, random, 0, null, {
    rivals: 3,
    rivalHp: 0.6,
    rivalDamage: 0.4,
    rivalTempo: 0.5,
    passive: true,
    eclipse: false,
  });
  Object.assign(match, { coach, banner: "TRAINING GROUNDS", tutorial: true });
  const dummies = rivalsOf(match);
  placeDummies(match, dummies);
  for (const d of dummies) {
    d.baseMax = d.max;
    d.max = d.hp = Math.max(TRAINING_HP, d.max);
  }
  // Remove arena shards near the lesson area so the shard step is unambiguous.
  match.loot = match.loot.filter((l) => near(l, match.me) > 12);
  return { match, coach };
}
