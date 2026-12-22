import { inscribe, imprint } from "./inscription.js";
import { castMove, moves as allMoves, moveById } from "./moves.js";
import { createBiomeSurfaceLayer } from "./surface/index.mjs";
import { segSeg, clamp } from "./combat.js";
import {
  affixes,
  drawOmen,
  eliteNames,
  omenById,
  styleNames,
  styles,
} from "./omens.js";
import map from "./baked.json" with { type: "json" };
import catalog from "./catalog.json" with { type: "json" };
export const { spells, roster, crowns } = catalog;
export const colors = ["#65eaff", "#ff923e", "#be97ff"];
export const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z),
  rad = (a) => Math.hypot(a.x, a.z);
const unit = (x, z) => {
  let d = Math.hypot(x, z) || 1;
  return [x / d, z / d];
};
export const arenas = [
  {
    name: "Mooncourt",
    detail: "Hold the golden seals to charge your crown.",
    tint: "#ffffff",
    sky: "#95cfff",
  },
  {
    name: "Rime Gardens",
    detail: "Frozen pools speed up movement and amplify Storm.",
    tint: "#9bdaff",
    sky: "#66fff9",
  },
  {
    name: "Caldera",
    detail: "Dodge the red circles before meteors fall.",
    tint: "#ffbb95",
    sky: "#ff8643",
  },
];
/*
 * Match opts for the living-sky systems. All default to off, and with all of
 * them off a match plays exactly as it did before they existed:
 *  omen     omen id, or true to draw one from the match rng
 *  starfall contested mid-arena objective, plus ward and swift shards
 *  elites   how many rivals carry an affix (0..3)
 *  tactics  true or 0..1: rivals dodge, lead, retreat, share targets
 *  challenge skirmish or Hunt only: rivals react to successful opponents
 *  expert   start at full aggression and apply the shared Expert combat rules
 *  mastery  rewards for streaks, combo chains and Moonsteps, and input buffering
 */
const LIFE = {
  break: 1.8,
  ground: 3,
  streak: 1.4,
  moonstep: 0.8,
  "star-land": 1.2,
  "ward-hit": 0.35,
  "ward-break": 0.7,
};
const WARD = 40,
  STREAK = 12,
  CHAIN = 5,
  BUFFER = 0.15,
  STAR_LEAD = 4;
export class Match {
  constructor(
    school,
    random = Math.random,
    arena = 0,
    players = null,
    opts = {},
  ) {
    this.rng = random;
    this.opts = opts;
    this.passive = !!opts.passive;
    this.eclipse = opts.eclipse ?? true;
    this.eclipseDelay = opts.eclipseDelay ?? 9;
    this.arena = arena;
    this.network = !!players;
    this.ended = false;
    this.hazards = [];
    this.nextRain = 5;
    this.fields = [];
    this.seals = Array.from({ length: 4 }, (_, i) => {
      const a = Math.PI * (0.25 + i * 0.5);
      return {
        x: Math.sin(a) * 7,
        z: Math.cos(a) * 7,
        owner: -1,
        progress: 0,
        cooldown: 0,
      };
    });
    this.pools =
      arena === 1
        ? Array.from({ length: 6 }, (_, i) => ({
            x: Math.sin((i * Math.PI) / 3) * 14,
            z: Math.cos((i * Math.PI) / 3) * 14,
          }))
        : [];
    this.time = 0;
    this.radius = 32;
    this.fx = [];
    this.feed = [];
    this.omen =
      opts.omen === true ? drawOmen(random) : (omenById(opts.omen) ?? null);
    const omen = this.omen?.id;
    this.wind = omen === "gale" ? { x: 0, z: 0, a: random() * Math.PI * 2 } : null;
    this.nextComet = 7;
    this.nextGrowth = 5;
    this.mastery = !!opts.mastery;
    this.tactics = opts.tactics === true ? 0.5 : clamp(+opts.tactics || 0);
    this.challenge = !!opts.challenge && !!this.tactics && !players && !this.passive;
    this.expert = this.challenge && !!opts.expert;
    this.recovery = this.expert ? 0.5 : 1;
    this.starfall = !!opts.starfall;
    this.star = null;
    this.stars = 0;
    this.nextStar = omen === "comet" ? 9 : 13;
    this.shots = [];
    this.loot = [];
    this.events = [];
    this.seq = 0;
    this.projectile = 0;
    this.alive = 16;
    this.surface = createBiomeSurfaceLayer("amazon", {
      materialAt: () => "soil",
      cellSize: 1.5,
      maxCells: 1600,
    });
    this.walls = map.pillars.map(([x, z]) => ({
      x,
      z,
      hp: arena === 2 ? 40 : 60,
    }));
    this.mages = map.spawns.map(([x, z], i) => ({
      i,
      x,
      z,
      name: i ? roster[i - 1].name : "You",
      height: i ? roster[i - 1].height : 1.85,
      hp: i ? 104 : 110,
      max: i ? 104 : 110,
      type: i ? (i + Math.floor(random() * 3)) % 3 : school,
      cd: i ? 1 + random() * 2 : 0,
      blink: 0,
      nova: i ? 5 + 6 * random() : 0,
      guard: 0,
      slow: 0,
      burn: 0,
      hit: 0,
      kills: 0,
      level: 1,
      yaw: Math.PI + (i * Math.PI) / 8,
      route: 1,
      moving: false,
      cast: 0,
    }));
    this.me = this.mages[0];
    for (let m of this.mages) {
      Object.assign(m, {
        human: players ? players.has(m.i) : !m.i,
        charge: 0,
        swapping: 0,
        mark: -1,
        marked: 0,
        stun: 0,
        place: 0,
        damage: 0,
        combo: 0,
        chainCount: 0,
        events: [],
        baseType: m.type,
        moves: [null, null, null, null],
        moveCd: [0, 0, 0, 0],
        casting: null,
        ward: 0,
        swift: 0,
        streak: 0,
        streakUntil: 0,
        chain: 0,
        chainUntil: 0,
        moonsteps: 0,
      });
      if (m.human) {
        m.type = m.baseType = players?.get(m.i) ?? school;
        m.max = m.hp = 110;
        m.cd = m.nova = 0;
        if (players) m.name = "Magus " + (m.i + 1);
        if (opts.playerHp) m.max = m.hp = opts.playerHp;
        if (opts.loadout)
          m.moves = [0, 1, 2, 3].map((k) => {
            const v = opts.loadout[k];
            return (typeof v === "string" ? moveById(v) : v) || null;
          });
        const tal = opts.talents;
        if (tal) {
          if (tal.hp) {
            m.max += tal.hp;
            m.hp += tal.hp;
          }
          if (tal.cdMul) m.moveHaste = tal.cdMul;
          if (tal.dmgMul) m.movePower = tal.dmgMul;
          if (tal.speedMul) m.speedMul = tal.speedMul;
          if (tal.chargeMul) m.chargeMul = tal.chargeMul;
          if (tal.blinkCd) m.blinkCut = Math.abs(tal.blinkCd);
          if (tal.novaCd) m.novaCut = Math.abs(tal.novaCd);
        }
      }
    }
    const present = new Set(
      [8, 4, 12, 2, 10, 6, 14, 1, 9, 5, 13, 3, 11, 7, 15].slice(
        0,
        clamp(Math.floor(opts.rivals ?? 15), 0, 15),
      ),
    );
    for (const m of this.mages) {
      if (m.human) continue;
      if (!present.has(m.i))
        Object.assign(m, { absent: true, hp: 0, max: 104, place: 0 });
      else if (opts.rivalHp) m.max = m.hp = Math.round(m.max * opts.rivalHp);
    }
    // Expert opponents bring the same talent investment and as many active
    // slots as the player, with an independently rolled loadout.
    const rank = this.expert ? Math.max(0, ...this.me.moves.map((v) => v?.tier ?? 0)) : 0;
    if (this.expert)
      for (const m of this.mages) {
        if (m.human || m.absent) continue;
        m.max = m.hp = m.max + (opts.talents?.hp ?? 0);
        m.moveHaste = this.me.moveHaste;
        m.speedMul = this.me.speedMul;
        m.chargeMul = this.me.chargeMul;
        m.blinkCut = this.me.blinkCut;
        m.novaCut = this.me.novaCut;
      }
    // Rival skills: only when asked for. Passive matches never cast them.
    const equipped = this.expert ? this.me.moves.filter(Boolean).length : 0;
    const rivalMoves = clamp(Math.max(Math.floor(opts.rivalMoves ?? 0), equipped), 0, 4);
    if (rivalMoves && !this.passive) {
      const maxTier = Math.max(opts.rivalMoveTier ?? 3, rank);
      const pool = allMoves.filter((v) => v.tier <= maxTier && v.tier >= rank - 2);
      for (const m of this.mages) {
        if (m.human || m.absent) continue;
        const own = [];
        if (this.expert) {
          const signature = m.i % 2 ? "convergence" : "worldshape";
          const roles = [signature, "stance"];
          if (rank >= 4 && rivalMoves > 2)
            roles.push(signature === "worldshape" ? "convergence" : "worldshape");
          for (const shape of roles) {
            const options = allMoves.filter((v) => v.type === m.type && v.shape === shape);
            own.push(options[Math.floor(random() * options.length)]);
          }
        }
        // Keep historical seeded draws, but a constant RNG cannot hang a
        // multi-slot Hunt. Fall back to an unused move after repeated draws.
        for (let misses = 0; own.length < rivalMoves; ) {
          let v = pool[Math.floor(random() * pool.length)];
          if (own.includes(v)) {
            if (!this.expert && ++misses < 8) continue;
            v = pool.find((candidate) => !own.includes(candidate));
          }
          if (!v) break;
          own.push(v);
        }
        m.moves = [0, 1, 2, 3].map((k) => own[k] || null);
        const power = this.expert ? this.me.movePower ?? 1 : 1;
        m.movePower = (rank >= 4 ? 1 : 0.75) * (opts.rivalDamage ?? 1) * power;
        m.moveAt = 2 + random() * 4;
      }
    }
    if (this.tactics)
      for (const m of this.mages) {
        if (m.human || m.absent) continue;
        m.skill = clamp(this.tactics - 0.35 + random() * 0.7, 0.05, 0.95);
        if (this.expert) m.skill = Math.max(m.skill, 0.75);
        m.style = styleNames[Math.floor(random() * styleNames.length)];
        m.foe = -1;
        m.thinkAt = random() * 0.6;
        m.focus = 0;
      }
    // Never the Warden's seat (8), nor the seats beside the player's start.
    const pool = this.mages.filter(
      (m) => !m.human && !m.absent && ![1, 8, 15].includes(m.i),
    );
    for (let n = clamp(Math.floor(opts.elites ?? 0), 0, 3); n > 0 && pool.length; n--) {
      const [m] = pool.splice(Math.floor(random() * pool.length), 1);
      this.anoint(m, affixes[Math.floor(random() * affixes.length)]);
    }

    if (this.expert)
      for (const m of this.mages) {
        if (m.human || m.absent) continue;
        if (m.elite || m.i % 2) m.split = true;
        if (m.elite) {
          m.level = 3;
          m.charge = 75;
          m.ward = WARD;
          m.style = "duelist";
        }
      }
    this.alive = this.mages.filter((m) => !m.absent).length;
    this.events = this.me.events;
    if (arena === 1)
      for (const w of this.walls) {
        [w.x, w.z] = [w.x * 0.924 - w.z * 0.383, w.z * 0.924 + w.x * 0.383];
      }
    if (arena === 2)
      this.walls.forEach((w, i) => {
        if (i % 4 === 0) w.hp = 0;
      });
    for (let i = 0; i < 8; i++) {
      let a = (i * Math.PI) / 4 + 0.39;
      this.loot.push({
        x: 15 * Math.sin(a),
        z: 15 * Math.cos(a),
        kind:
          this.starfall && i % 4 > 1
            ? i % 2
              ? "ward"
              : "swift"
            : i % 2
              ? "heal"
              : "power",
      });
    }
    if (this.omen && !players) this.event(this.omen.name);
  }
  anoint(m, affix) {
    m.elite = affix;
    m.name = eliteNames[affix] + " " + m.name;
    if (affix === "gilded") m.max = m.hp = Math.round(m.max * 1.35);
    if (affix === "frenzied") m.max = m.hp = Math.round(m.max * 0.85);
    if (affix === "warded") {
      m.ward = WARD;
      m.wardAt = 0;
    }
  }
  // A shard kind for spots that may hold any of the four.
  shard() {
    const n = this.rng();
    return n < 0.44 ? "heal" : n < 0.76 ? "power" : n < 0.88 ? "ward" : "swift";
  }
  // Drop shards in a ring, clear of standing pillars and inside the arena.
  scatter(x, z, kinds, radius) {
    kinds.forEach((kind, i) => {
      const a = (i * Math.PI * 2) / kinds.length + 0.4;
      const spot = { x: x + Math.sin(a) * radius, z: z + Math.cos(a) * radius };
      this.move(spot, 0, 0, 0);
      this.loot.push({ ...spot, kind });
    });
  }
  event(text, recipient = this.me) {
    recipient.events.unshift({ text, t: this.time });
    recipient.events.length = Math.min(4, recipient.events.length);
  }
  effect(x, z, type, kind = "impact", size = 1, rune) {
    this.fx.push({
      x,
      z,
      type,
      kind,
      ...(rune?.element
        ? { element: rune.element, tint: rune.tint, engraving: rune.engraving }
        : {}),
      size,
      age: 0,
      life: LIFE[kind] ?? 0.56,
    });
    return this.fx.at(-1);
  }
  impact(x, z, type, radius = 1.6) {
    this.surface.impact({
      eventId: "spell" + this.seq++,
      position: [x, 0, z],
      radius,
      intensity: 1,
      element: spells[type].element,
    });
  }
  castCrown(m, x, z) {
    const type = m.type,
      radius = crowns[type].zoneRadius;
    m.charge = 0;
    this.fields.push({
      x,
      z,
      type,
      radius,
      age: 0,
      left: 3,
      pulse: 0,
      owner: m.i,
    });
    this.impact(x, z, type, radius);
    this.event(crowns[type].label, m);
  }
  advanceArena(dt) {
    for (const s of this.seals) {
      s.cooldown = Math.max(0, s.cooldown - dt);
      if (s.cooldown) continue;
      let holders = this.mages.filter((m) => m.hp && dist(s, m) < 2);
      if (holders.length !== 1) {
        s.progress = 0;
        s.owner = -1;
        continue;
      }
      let a = holders[0];
      if (s.owner !== a.i) s.progress = 0;
      s.owner = a.i;
      s.progress += dt;
      if (s.progress >= 1.25) {
        s.progress = 0;
        s.owner = -1;
        s.cooldown = 15;
        a.charge = 100;
        a.hp = Math.min(a.max, a.hp + this.recovery * 16);
        this.effect(s.x, s.z, a.type, "loot", 2);
        this.event("Seal claimed • Crown ready", a);
      }
    }
    if (this.arena === 2 && this.eclipse && this.time >= this.nextRain) {
      this.nextRain += 5;
      for (let a of this.mages
        .filter((m) => m.hp)
        .sort((a, b) => b.hp - a.hp)
        .slice(0, 4))
        this.hazards.push({ x: a.x, z: a.z, left: 1.75 });
    }
    this.hazards = this.hazards.filter((h) => {
      h.left -= dt;
      if (h.left > 0) return true;
      this.effect(h.x, h.z, 1, "nova", 3);
      this.impact(h.x, h.z, 1, 3);
      for (let a of this.mages)
        if (a.hp && dist(h, a) < 3) this.hurt(a, 25, null, -1, false, true);
      return false;
    });
    this.fields = this.fields.filter((f) => {
      f.left -= dt;
      f.age += dt;
      f.pulse -= dt;
      if (f.pulse <= 0 && f.left > 0) {
        f.pulse += 0.6;
        let owner = this.mages[f.owner];
        for (let a of this.mages)
          if (a.hp && a !== owner && dist(a, f) < f.radius) {
            this.hurt(a, f.damage ?? [9, 13, 10][f.type], owner, f.type, true);
            imprint(this, owner, a, f.element);
            if (!a.guard && f.type === 0) a.slow = 1.8;
          }
        if (f.type === 0)
          this.shots = this.shots.filter(
            (s) => s.owner === owner || dist(s, f) > f.radius,
          );
      }
      return f.left > 0;
    });
  }
  // The sky's own calendar: starfall, comets, wind and harvest. Solo opt-in.
  advanceSky(dt) {
    const omen = this.omen?.id,
      t = this.time;
    if (this.wind) {
      const a = this.wind.a + t * 0.16;
      this.wind.x = Math.sin(a) * 2.6;
      this.wind.z = Math.cos(a) * 2.6;
    }
    if (omen === "comet" && t >= this.nextComet) {
      this.nextComet += 4.5;
      const pool = this.mages.filter((m) => m.hp);
      for (let n = 0; n < 3 && pool.length; n++) {
        const [m] = pool.splice(Math.floor(this.rng() * pool.length), 1);
        this.hazards.push({ x: m.x, z: m.z, left: 1.75 });
      }
    }
    if (omen === "abundance" && t >= this.nextGrowth) {
      this.nextGrowth += 3.5;
      if (this.radius > 6 && this.loot.filter((l) => !l.used).length < 20) {
        const a = this.rng() * Math.PI * 2,
          r = (0.25 + 0.6 * this.rng()) * Math.min(this.radius, 24);
        this.scatter(Math.sin(a) * r, Math.cos(a) * r, [this.shard()], 0);
      }
    }
    if (!this.starfall) return;
    if (!this.star) {
      if (t < this.nextStar) return;
      this.nextStar = t + (omen === "comet" ? 13 : 20);
      const then = this.eclipse
        ? 32 - Math.max(0, t + STAR_LEAD - this.eclipseDelay) * 0.36
        : 32;
      if (then < 7) return;
      // Near mid-map, inside the light when it lands, and clear of pillars.
      const spot = { x: 0, z: 0 };
      for (let tries = 0; tries < 8; tries++) {
        const a = this.rng() * Math.PI * 2,
          r = this.rng() * Math.min(7, then - 5);
        spot.x = Math.sin(a) * r;
        spot.z = Math.cos(a) * r;
        if (this.walls.every((w) => w.hp <= 0 || dist(w, spot) > 3.4)) break;
      }
      this.stars++;
      this.star = { ...spot, left: STAR_LEAD, landed: false };
      for (const m of this.mages)
        if (m.human && m.hp) this.event("A star is falling", m);
      return;
    }
    const s = this.star;
    s.left -= dt;
    if (s.landed) {
      // Stays marked while its shards wait, eight seconds at most.
      if (s.left < -8 || !this.loot.some((l) => !l.used && dist(l, s) < 2.6))
        this.star = null;
      return;
    }
    if (s.left > 0) return;
    s.landed = true;
    s.left = 0;
    this.effect(s.x, s.z, 2, "star-land", 4);
    this.impact(s.x, s.z, 2, 3);
    this.scatter(s.x, s.z, ["ward", "power", "swift", "heal", "power"], 1.7);
    for (const m of this.mages)
      if (m.hp && dist(m, s) < 2.4) {
        const [u, v] = unit(m.x - s.x, m.z - s.z);
        this.move(m, u, v, 1.6);
        this.hurt(m, 18, null, -1, false, true, "star");
      }
  }
  // Everything a defeat leaves behind besides the placement.
  chronicle(m, k, element, cause) {
    let streak = 0;
    if (k && k !== m) {
      k.streak = this.time <= k.streakUntil ? k.streak + 1 : 1;
      k.streakUntil = this.time + STREAK;
      streak = k.streak;
      if (streak > 1) {
        this.effect(k.x, k.z, k.type, "streak", 1.6 + 0.3 * streak).value = streak;
        if (this.mastery && k.human && k.hp) {
          k.hp = Math.min(k.max, k.hp + this.recovery * Math.min(12, 4 * (streak - 1)));
          k.charge = Math.min(100, k.charge + 8);
          this.event("Streak ×" + streak, k);
        }
      }
    }
    this.feed.unshift({
      t: this.time,
      killer: k && k !== m ? k.i : -1,
      victim: m.i,
      type: element < 0 ? ({ burn: 1, chain: 2 }[cause] ?? -1) : element,
      cause,
      streak,
      ...(m.elite ? { elite: m.elite } : {}),
    });
    this.feed.length = Math.min(6, this.feed.length);
    if (m.elite) {
      const hoard = ["ward", "swift", "power"];
      this.scatter(m.x, m.z, m.elite === "gilded" ? hoard : hoard.slice(0, 2), 1.5);
      if (k && k !== m && k.hp) k.charge = Math.min(100, k.charge + 40);
    }
    if (this.omen?.id === "abundance")
      this.scatter(m.x, m.z, [this.shard()], 0.9);
  }
  hurt(
    m,
    n,
    k,
    element = -1,
    field = false,
    meteor = false,
    cause = meteor ? "meteor" : field ? "field" : k ? "bolt" : "eclipse",
  ) {
    if (this.ended || m.absent || m.hp <= 0) return;
    // Expert fields and defensive pulses deal half damage through guard.
    // Guard still blocks the accompanying elemental status effects.
    if (m.guard > 0 && (k || meteor)) {
      if (!this.expert || !field) return;
      n *= 0.5;
    }
    const charging = this.omen?.id === "silence" ? 2 : 1;
    if (element >= 0 && k && !field) {
      if (m.marked > 0 && m.mark !== element) {
        const pair = m.mark + element;
        const label = ["", "Thermal shock", "Conductive ice", "Plasma flare"][
          pair
        ];
        if (pair === 1) {
          n += 14;
          m.burn = m.slow = 0;
        }
        if (pair === 2) {
          m.stun = 0.48;
          n += 6;
        }
        if (pair === 3) {
          n += 8;
          for (const other of this.mages)
            if (other !== k && other !== m && other.hp && dist(other, m) < 3.6)
              this.hurt(other, 12, k, -1, false, false, "reaction");
        }
        m.marked = 0;
        k.combo++;
        k.chain = this.time <= k.chainUntil ? k.chain + 1 : 1;
        k.chainUntil = this.time + CHAIN;
        const link = this.mastery && k.human ? Math.min(k.chain, 5) - 1 : 0;
        if (link) {
          n += 3 * link;
          k.charge = Math.min(100, k.charge + 6 * link);
        }
        // Any reaction shatters a ward: the answer to a warded rival.
        if (m.ward > 0) this.shatter(m, element);
        if (k.aegis && k.hp) k.ward = Math.min(WARD, k.ward + 8);
        if (k.siphon && k.hp) k.hp = Math.min(k.max, k.hp + this.recovery * 12);
        if (k.star) k.charge = Math.min(100, k.charge + 35);
        this.event(link ? label + " ×" + k.chain : label, k);
        this.effect(m.x, m.z, element, "reaction", 3);
        // A splash can end the match before the marked mage takes the hit.
        if (this.ended) return;
      } else {
        m.mark = element;
        m.marked = 3;
      }
      if (element === 2 && this.pools.some((p) => dist(p, m) < 3.5)) n += 7;
    }
    if (k && k !== m) {
      const dealt = Math.min(n, m.hp + m.ward);
      k.damage += dealt;
      if (!field && n > 4)
        k.charge = Math.min(
          100,
          k.charge + dealt * 0.74 * (k.chargeMul ?? 1) * charging,
        );
    }
    if (m.elite === "warded" && n > 1) m.wardAt = this.time + 7;
    // A ward soaks blows before vitality. The eclipse itself walks through it.
    if (m.ward > 0 && cause !== "eclipse") {
      const soaked = Math.min(m.ward, n);
      m.ward -= soaked;
      n -= soaked;
      if (m.ward <= 0) this.shatter(m, element);
      else if (soaked > 4)
        this.effect(m.x, m.z, m.type, "ward-hit", 1.3).value = Math.round(soaked);
      // A blow soaked whole leaves no chill, burn or arc.
      if (n <= 0) return;
    }
    if (k && k !== m && k.hp && this.omen?.id === "bloodmoon")
      k.hp = Math.min(k.max, k.hp + this.recovery * 0.2 * Math.min(n, m.hp));
    m.hp = Math.max(0, m.hp - n);
    if (n > 4)
      this.fx.push({
        x: m.x,
        z: m.z,
        kind: "number",
        age: 0,
        life: 0.66,
        value: Math.round(n),
        victim: m.i,
        type: m.type,
        from: k?.i,
        element,
      });
    if (n >= 5) m.hit = 0.2;
    if (m.hp === 0) {
      this.alive--;
      if (k && k !== m) {
        k.kills++;
        if (k.siphon && k.hp) k.hp = Math.min(k.max, k.hp + this.recovery * 20);
        k.charge = Math.min(100, k.charge + 22 * (k.chargeMul ?? 1) * charging);
        if (k.toll && k.hp) {
          k.nova = 0;
          k.moveCd = k.moveCd.map((c) => c * 0.5);
        }
        if (k.human) this.event("Vanquished " + m.name, k);
      }
      this.chronicle(m, k, element, cause);
      this.effect(m.x, m.z, m.type, "death", 2.6);
      this.loot.push({
        x: m.x,
        z: m.z,
        kind: this.starfall ? this.shard() : this.rng() < 0.52 ? "heal" : "power",
      });
      m.place = this.alive + 1;
      m.cause = k
        ? k.name
        : cause === "star"
          ? "A falling star"
          : meteor
            ? "Meteor fall"
            : "The eclipse";
      if (!m.i && !this.network) {
        this.place = m.place;
        this.cause = m.cause;
      }
      if (this.alive === 1) {
        let winner = this.mages.find((a) => a.hp);
        winner.place = 1;
        this.ended = true;
        if (!this.network && winner === this.me) this.place = 1;
      }
      return;
    }
    if (m.guard > 0 && this.expert && field) return;
    if (element === 0) m.slow = 1.25;
    if (element === 1) {
      m.burn = 1.3;
      m.source = k;
    }
    if (element === 2) {
      let near = this.nearest(m, 5, k);
      if (near) {
        this.hurt(near, 9, k, -1, false, false, "chain");
        this.fx.push({
          x: m.x,
          z: m.z,
          x2: near.x,
          z2: near.z,
          kind: "chain",
          age: 0,
          life: 0.26,
          type: 2,
        });
      }
    }
  }
  shatter(m, element = m.type) {
    m.ward = 0;
    this.effect(m.x, m.z, element < 0 ? m.type : element, "ward-break", 2.4);
  }
  nearest(m, max = 1e3, skip) {
    let best;
    for (let a of this.mages)
      if (a.hp > 0 && !a.absent && a !== m && a !== skip && dist(m, a) < max) {
        best = a;
        max = dist(m, a);
      }
    return best;
  }
  move(m, x, z, d) {
    m.x += x * d;
    m.z += z * d;
    for (let w of this.walls)
      if (w.hp > 0 && dist(w, m) < 1.58) {
        let [u, v] = unit(m.x - w.x, m.z - w.z);
        m.x = w.x + 1.59 * (u || (!v ? 1 : 0));
        m.z = w.z + 1.59 * v;
      }
    let r = rad(m);
    if (r > 31.7) {
      m.x *= 31.7 / r;
      m.z *= 31.7 / r;
    }
  }
  // True when a standing pillar covers the line from a to b.
  covered(a, b) {
    const dx = b.x - a.x,
      dz = b.z - a.z,
      l = dx * dx + dz * dz || 1;
    return this.walls.some((w) => {
      if (w.hp <= 0) return false;
      const k = clamp(((w.x - a.x) * dx + (w.z - a.z) * dz) / l);
      return Math.hypot(a.x + dx * k - w.x, a.z + dz * k - w.z) < 1.15;
    });
  }
  // How many rivals already hold an attack ticket on this mage.
  hunters(target, except) {
    let n = 0;
    for (const m of this.mages)
      if (!m.human && m !== except && m.hp && m.foe === target.i && dist(m, target) < 17)
        n++;
    return n;
  }
  // Respond to the record on the field, equally for humans and rivals.
  // No player input, equipment, saved progress or previous matches are read.
  pressure(a) {
    if (!this.challenge) return 0;
    if (this.expert) return 1;
    const escalation = 0.12 * ((this.round ?? 1) - 1);
    const mastery = 0.21 * a.moonsteps + 0.055 * a.combo + 0.05 * Math.max(0, a.kills - 2);
    return Math.min(0.73 + escalation, escalation + mastery);
  }
  // Pick a foe by distance and weakness. Only a few rivals hold a ticket on a
  // human at once (one at the opening bell, three from 16 s on).
  // Expert starts with all three available.
  choose(m) {
    const tickets = this.expert ? 3 : 1 + Math.min(2, Math.floor(this.time / 8));
    let best = null,
      score = 1e9;
    for (const a of this.mages) {
      if (a === m || !a.hp) continue;
      let s = dist(m, a) + (a.hp / a.max) * 3;
      if (this.expert) {
        s -= Math.min(12, a.kills * 2 + a.damage / 70);
        if (this.covered(m, a)) s += 3;
      } else if (this.challenge) s -= Math.min(4, a.kills) * 1.6 * this.pressure(a);
      if (a.i === m.foe) s -= 2.5;
      if (a.human && !m.warden && this.hunters(a, m) >= tickets) s += 14;
      if (s < score) {
        score = s;
        best = a;
      }
    }
    return best;
  }
  // One frame of rival judgement (opts.tactics). Mirrors the default brain's
  // outputs; reads only what a player could see.
  plan(m, a, d, dt) {
    const t = this.time,
      style = styles[m.style],
      pressure = this.pressure(a),
      sk = m.skill + (1 - m.skill) * pressure,
      safe = this.radius - 1.6;
    let [u, v] = unit(a.x - m.x, a.z - m.z);
    const hurtBadly = m.hp < m.max * style.nerve,
      covered = this.covered(m, a);
    // Footwork.
    const want = Math.min(style.want + (hurtBadly ? 5 : 0), spells[m.type].range - 2),
      chase = covered ? 0.5 : clamp((d - want) / 3, -1, 1),
      side = covered
        ? m.i % 2 ? 1 : -1
        : Math.sin(t * style.sway + m.i * 3) * style.strafe;
    let x = u * chase - v * side,
      z = v * chase + u * side;
    if (d > 15 && (!this.expert || this.alive > 5)) {
      const point = map.routes[m.i][m.route] || [0, 0];
      if (Math.hypot(point[0] - m.x, point[1] - m.z) < 1.4) m.route++;
      [x, z] = rad(m) < 10 ? [u, v] : unit(point[0] - m.x, point[1] - m.z);
    }
    // Errands: mend, contest a star, hold a seal, pick up what lies near.
    let goal = null,
      reach = hurtBadly ? 14 : 4.5 + 2 * pressure;
    for (const l of this.loot) {
      if (l.used || rad(l) > safe - 0.5) continue;
      const useful =
        l.kind === "heal"
          ? m.hp < m.max * 0.7
          : l.kind === "ward"
            ? m.ward < 12
            : l.kind === "swift"
              ? !m.swift
              : m.level < 5;
      if (!useful || (hurtBadly && l.kind !== "heal" && l.kind !== "ward")) continue;
      const r = dist(l, m);
      if (r < reach) {
        reach = r;
        goal = l;
      }
    }
    const star = this.star;
    // A third or so of the field answers each star.
    if (star && !goal && !hurtBadly && (m.i + this.stars) % 3 === 0 && dist(star, m) < 18)
      goal = star;
    if (!goal && m.i % 4 === 0 && m.charge < 60)
      goal = this.seals.find((s) => !s.cooldown && dist(s, m) < 6 && rad(s) < safe);
    if (goal) {
      const r = dist(m, goal),
        ring = goal === star && !star.landed ? 3.8 : 0.4;
      if (r > ring) [x, z] = unit(goal.x - m.x, goal.z - m.z);
      else if (goal === star) [x, z] = r < 3 ? unit(m.x - star.x, m.z - star.z) : [-v * side, u * side];
      else [x, z] = [0, 0];
    }
    // Round pillars.
    for (const w of this.walls)
      if (w.hp > 0 && dist(w, m) < 2.25) {
        const [p, q] = unit(w.x - m.x, w.z - m.z);
        if (p * x + q * z > 0.35) [x, z] = m.i % 2 ? [-q, p] : [q, -p];
      }
    // Read some bolts inside 5.5–7.5 m. Faster or closer casts can still land.
    let duck = false;
    if (t < (m.dodgeUntil ?? 0)) [x, z] = m.dodge;
    else
      for (const s of this.shots) {
        if (s.owner === m) continue;
        const px = m.x - s.x,
          pz = m.z - s.z,
          along = px * s.ax + pz * s.az;
        if (along < 1.2 || along > 5.5 + 2 * pressure) continue;
        const off = px * s.az - pz * s.ax;
        if (Math.abs(off) > 1.1) continue;
        if (((s.id * 73 + m.i * 31) % 97) / 97 > 0.08 + 0.45 * sk + 0.22 * pressure) continue;
        const way = off < 0 ? -1 : 1;
        let p = [s.az * way, -s.ax * way];
        if (Math.hypot(m.x + p[0] * 2, m.z + p[1] * 2) > safe) p = [-p[0], -p[1]];
        m.dodge = p;
        m.dodgeUntil = t + 0.34;
        [x, z] = p;
        duck = sk > 0.6 && m.hp < m.max * (0.6 + 0.4 * pressure);
        break;
      }
    // Leave warning circles and hostile fields.
    const hazard =
      this.hazards.find((h) => dist(m, h) < 3.4) ||
      (star && !star.landed && star.left < 1.2 && dist(m, star) < 2.8 && star) ||
      this.fields.find((f) => f.owner !== m.i && dist(m, f) < f.radius + 0.3);
    if (hazard && sk > 0.2) {
      [x, z] = unit(m.x - hazard.x, m.z - hazard.z);
      if (Math.hypot(x, z) < 0.5) [x, z] = unit(-m.x || 1, -m.z);
    }
    // Blink away from persistent hazards, never knowingly into the eclipse.
    if (pressure > 0.45 && hazard) duck = true;
    if (this.expert && !m.guard && a.novaAt && a.novaAt - t < 0.17 && d < 6) duck = true;
    if (pressure && Math.hypot(m.x + 5.16 * x, m.z + 5.16 * z) > safe)
      duck = false;
    // The light comes first.
    if (rad(m) > this.radius - 1.2) [x, z] = unit(-m.x, -m.z);
    // Aim: lead by skill, settle over the first second on a new foe.
    const speed = 13 + 6 * pressure,
      flight = (d / speed) * (0.15 + 0.8 * sk),
      wind = this.wind;
    let tx = a.x + (a.vx || 0) * flight,
      tz = a.z + (a.vz || 0) * flight;
    if (wind) {
      tx -= (wind.x * d) / speed;
      tz -= (wind.z * d) / speed;
    }
    [u, v] = unit(tx - m.x, tz - m.z);
    m.focus = Math.min(1, m.focus + dt);
    const err = (this.rng() - 0.5) * (0.46 - 0.24 * sk) * (1.8 - 0.8 * m.focus) * (1 - 0.55 * pressure);
    return {
      x,
      z,
      ax: u - v * err,
      az: v + u * err,
      fire: !covered && d < Math.min(14 + 5 * pressure, spells[m.type].range),
      blink: (d < 2.6 && hurtBadly) || duck,
      nova: d < style.nova,
    };
  }
  // Keep a press made just before its cooldown, swap or stun ends (0.15 s).
  remember(m, c) {
    const t = this.time,
      h = (m.held ??= { blink: 0, nova: 0, move: 0, slot: -1 });
    for (const k of ["blink", "nova"])
      if (c[k] && m[k] <= BUFFER && (m[k] > 0 || m.stun > 0)) h[k] = t + BUFFER;
    const k = c.move;
    if (
      Number.isInteger(k) &&
      m.moves[k] &&
      m.moveCd[k] <= BUFFER &&
      (m.moveCd[k] > 0 || m.stun > 0 || m.swapping > 0)
    ) {
      h.slot = k;
      h.move = t + (m.swapping > 0 ? 0.24 : BUFFER);
    }
  }
  tick(dt, input = {}) {
    if (this.ended || this.place) {
      // The outro keeps drawing, so effects still have to run their course.
      this.fx = this.fx.filter((e) => (e.age += dt) < e.life);
      return;
    }
    this.time += dt;
    let t = this.time;
    this.radius = this.eclipse
      ? clamp(32 - (t - this.eclipseDelay) * 0.36, 0, 32)
      : 32;
    this.surface.update(dt, { temperature: this.arena === 1 ? -5 : 12 });
    this.advanceArena(dt);
    if (this.starfall || this.omen) this.advanceSky(dt);
    this.fx = this.fx.filter((e) => (e.age += dt) < e.life);
    for (let m of this.mages) {
      if (!m.hp) continue;
      for (let k of [
        "cd",
        "blink",
        "nova",
        "guard",
        "slow",
        "hit",
        "cast",
        "marked",
        "swapping",
        "stun",
        "swift",
      ])
        m[k] = Math.max(0, m[k] - dt);
      if (m.streak && m.streakUntil < t) m.streak = 0;
      if (m.chain && m.chainUntil < t) m.chain = 0;
      if (m.elite === "warded" && m.ward < WARD && t >= m.wardAt) {
        m.ward = WARD;
        this.effect(m.x, m.z, m.type, "loot", 1.8);
      }
      const mc = m.moveCd;
      for (let k = 0; k < 4; k++) if (mc[k]) mc[k] = Math.max(0, mc[k] - dt);
      if (m.casting && m.casting.until < t) m.casting = null;
      if (m.burn > 0) {
        m.burn -= dt;
        this.hurt(m, dt * 4, m.source, -1, false, false, "burn");
      }
      if (m.hp && this.eclipse && (rad(m) > this.radius || !this.radius))
        this.hurt(m, (t > 100 ? 32 : 11) * dt, null);
      if (!m.hp) continue;
      const command = this.network ? input.get(m.i) || {} : input;
      if (this.mastery && m.human) this.remember(m, command);
      if (m.stun > 0 || this.ended) continue;
      const planned = !m.human && this.tactics && !this.passive;
      if (planned && (t >= m.thinkAt || !(this.mages[m.foe]?.hp > 0))) {
        const foe = this.choose(m)?.i ?? -1;
        if (foe !== m.foe) m.focus = 0;
        m.foe = foe;
        m.thinkAt = t + 0.6 + this.rng() * 0.5;
      }
      const a = planned ? this.mages[m.foe] : this.nearest(m),
        d = a ? dist(m, a) : 100,
        pressure = planned && a ? this.pressure(a) : 0;
      let {
        x = 0,
        z = 0,
        ax = 0,
        az = 0,
        fire,
        blink,
        nova,
        swap,
        crown,
      } = command;
      const held = this.mastery && m.human && m.held;
      if (held) {
        blink ||= held.blink > t;
        nova ||= held.nova > t;
      }
      if (!m.human && this.passive) {
        if (a) m.yaw = Math.atan2(a.x - m.x, a.z - m.z);
        m.moving = false;
        continue;
      }
      if (!m.human) {
        swap =
          !!a && !m.domain &&
          a.marked > 0 &&
          a.mark === m.type &&
          (planned ? m.skill > 0.45 : m.i % 3 === 0) &&
          m.cd < 0.1;
        crown = d < 9;
      }
      if (swap && !m.swapping) {
        m.type = (m.type + (swap === -1 ? 2 : 1)) % 3;
        m.swapping = m.human ? 0.22 : 2 - 1.75 * pressure;
        this.effect(m.x, m.z, m.type, "loot", 1);
      }
      const spell = spells[m.type];
      if (planned) {
        if (!a) continue;
        ({ x, z, ax, az, fire, blink, nova } = this.plan(m, a, d, dt));
        // Rival Novas are foretold: a widening ring, then the burst.
        if (m.novaAt) {
          nova = t >= m.novaAt;
          if (nova) m.novaAt = 0;
        } else if (nova && !m.nova) {
          m.novaAt = t + 0.5;
          this.effect(m.x, m.z, m.type, "warning", 5);
          nova = false;
        }
      } else if (!m.human) {
        if (!a) continue;
        let [u, v] = unit(a.x - m.x, a.z - m.z),
          side = Math.sin(t * 1.3 + m.i * 3),
          chase = clamp((d - 7) / 3, -1, 1);
        x = u * chase - v * side;
        z = v * chase + u * side;
        if (rad(m) > this.radius - 3 || d > 14) {
          let route = map.routes[m.i],
            point = route[m.route] || [0, 0];
          if (Math.hypot(point[0] - m.x, point[1] - m.z) < 1.4) m.route++;
          [x, z] =
            rad(m) > this.radius - 1 || rad(m) < 10
              ? unit(-m.x, -m.z)
              : unit(point[0] - m.x, point[1] - m.z);
        }
        for (let w of this.walls)
          if (w.hp > 0 && dist(w, m) < 2.25) {
            let [p, q] = unit(w.x - m.x, w.z - m.z);
            if (p * x + q * z > 0.35) {
              x = -q;
              z = p;
            }
          }
        let goal = this.loot.find(
          (l) =>
            !l.used &&
            l.kind === "heal" &&
            m.hp < 52 &&
            dist(l, m) < 5 &&
            rad(l) < this.radius - 1,
        );
        if (!goal && m.i % 4 === 0 && m.charge < 60)
          goal = this.seals.find(
            (s) => !s.cooldown && dist(s, m) < 6 && rad(s) < this.radius - 1,
          );
        // Even untutored rivals drift toward a landed star.
        if (!goal && this.star?.landed && m.i % 3 === 0 && dist(this.star, m) < 12)
          goal = this.loot.find((l) => !l.used && dist(l, this.star) < 2.6);
        let hazard =
          this.hazards.find((h) => dist(m, h) < 3.4) ||
          this.fields.find((f) => f.owner !== m.i && dist(m, f) < f.radius);
        if (hazard && m.i % 3 !== 1 && rad(m) < this.radius - 3) {
          [x, z] = unit(m.x - hazard.x, m.z - hazard.z);
          if (!x && !z) [x, z] = unit(-m.x, -m.z);
        } else if (goal)
          [x, z] =
            dist(m, goal) < 0.5 ? [0, 0] : unit(goal.x - m.x, goal.z - m.z);
        let err = (this.rng() - 0.5) * 0.38;
        ax = u - v * err;
        az = v + u * err;
        fire = d < Math.min(14, spell.range);
        blink = d < 2.4 && m.hp < 42;
        nova = d < 4.2;
      } else if (!ax && !az && a) {
        ax = a.x - m.x;
        az = a.z - m.z;
        if (this.wind) {
          ax -= (this.wind.x * d) / 20;
          az -= (this.wind.z * d) / 20;
        }
      }
      if (!ax && !az) az = -1;
      [ax, az] = unit(ax, az);
      m.yaw = Math.atan2(ax, az);
      if (crown && m.charge >= 100) {
        let reach = Math.min(9, d);
        this.castCrown(m, m.x + ax * reach, m.z + az * reach);
      }
      if (!m.swapping) {
        let slot = -1;
        if (m.human) {
          const k = command.move;
          if (Number.isInteger(k) && k >= 0 && k < 4) slot = k;
          else if (held && held.move > t) slot = held.slot;
        } else if (
          this.expert && m.moves[1]?.shape === "stance" && !m.guard && !m.moveCd[1] &&
          (this.fields.some((f) => f.owner !== m.i && dist(m, f) <= f.radius) ||
            this.shots.some((s) => s.owner !== m && dist(s, m) < 2.1 &&
              (m.x - s.x) * s.ax + (m.z - s.z) * s.az > 0))
        ) {
          // Reserve the second slot for a timed defensive response.
          slot = 1;
          blink = false;
        } else if (m.domain) {
          if (t >= m.domain.at) {
            const { target, index } = m.domain;
            m.domain = null;
            // The target can guard, get clear or break line of sight.
            if (a.i === target && d <= 10 && !this.covered(m, a)) slot = index;
            m.moveAt = t + 1.5;
          }
        } else if (m.moveAt !== undefined && a && t >= m.moveAt) {
          slot = m.moves.findIndex((v, k) => {
            if (!v || m.moveCd[k]) return false;
            if (this.expert) {
              if (v.shape === "stance") return !m.guard && m.hp < 0.45 * m.max;
              if (a.guard) return false;
              if (v.shape === "worldshape")
                return !m.windup && d <= 10 && !this.covered(m, a);
            }
            if (["zone", "worldshape", "rain", "fault"].includes(v.shape))
              return d <= Math.min(v.range, 10) + v.radius;
            if (["self", "stance", "counter"].includes(v.shape)) return d < 5;
            return d < Math.min(14, v.range);
          });
          if (this.expert && m.moves[slot]?.shape === "worldshape") {
            this.effect(m.x, m.z, m.moves[slot].type, "warning", 10);
            m.domain = { at: t + 0.5, target: a.i, index: slot };
            slot = -1;
          } else if (slot >= 0) {
            const delay = 1.5 + this.rng() * 3;
            m.moveAt = t + delay * (1 - 0.55 * pressure);
          }
        }
        const mv = slot >= 0 ? m.moves[slot] : null;
        if (mv && !m.moveCd[slot]) {
          if (this.expert && !m.human && mv.shape === "worldshape") {
            const [x, z] = unit(a.x - m.x, a.z - m.z);
            castMove(this, m, mv, x, z, d);
          } else castMove(this, m, mv, ax, az, d);
          m.moveCd[slot] =
            mv.cooldown *
            (m.human || this.expert ? (m.moveHaste ?? 1) : 1.6 - 0.6 * pressure) *
            (this.omen?.id === "silence" ? 2 : 1);
          if (held) held.move = 0;
        }
      }
      m.moving = !!(x || z);
      if (m.moving) [x, z] = unit(x, z);
      let surface = this.surface.sample(m.x, m.z);
      const fromX = m.x,
        fromZ = m.z,
        frenzy = m.elite === "frenzied" && !m.slow;
      this.move(
        m,
        x,
        z,
        dt *
          (m.human ? 5.9 : 3.55 + 2.15 * pressure) *
          (m.speedMul ?? 1) *
          (this.pools.some((p) => dist(p, m) < 3.5) ? 1.38 : 1) *
          (m.slow ? 0.56 : 1) *
          (m.swift ? 1.3 : 1) *
          (frenzy ? 1.15 : 1) *
          (this.wind ? 1 + 0.07 * (x * this.wind.x + z * this.wind.z) : 1) *
          (1 - 0.35 * surface.ice),
      );
      if (this.tactics) {
        m.vx = (m.x - fromX) / dt;
        m.vz = (m.z - fromZ) / dt;
      }
      if (blink && !m.blink) {
        if (held) held.blink = 0;
        // Moonstep: the blink that leaves as a bolt arrives.
        const grazed =
          this.mastery &&
          (m.human || this.expert) &&
          this.shots.some(
            (s) =>
              s.owner !== m &&
              dist(s, m) < 2.2 &&
              (m.x - s.x) * s.ax + (m.z - s.z) * s.az > 0 &&
              Math.abs((m.x - s.x) * s.az - (m.z - s.z) * s.ax) < 1.1,
          );
        if (m.human || this.expert) {
          m.echo = { x: m.x, z: m.z, until: t + 2.1 };
          this.event("Echo awakened • 2s", m);
          if (!m.i) this.echo = m.echo;
        }
        m.blink = m.haste ? 2 : m.human ? 3.3 : 8 - 4.5 * pressure;
        if (m.blinkCut) m.blink = Math.max(1, m.blink - m.blinkCut);
        m.guard = 0.39;
        if (grazed) {
          m.moonsteps++;
          m.blink = m.stride ? 0.25 : m.blink * 0.3;
          if (m.stride) m.swift = Math.max(m.swift, 3);
          m.charge = Math.min(100, m.charge + 14 * (m.chargeMul ?? 1));
          this.effect(m.x, m.z, m.type, "moonstep", 2.2);
          this.event("Moonstep • Blink returns", m);
        }
        for (let i = 0; i < 6; i++) {
          this.effect(m.x, m.z, m.type, "blink", 0.7);
          this.move(m, m.moving ? x : ax, m.moving ? z : az, 0.86);
        }
      }
      if (nova && !m.nova) {
        if (held) held.nova = 0;
        m.nova = m.human ? 7 : 11 - 4 * pressure;
        if (m.novaCut) m.nova = Math.max(1, m.nova - m.novaCut);
        m.guard = 1.25;
        this.effect(m.x, m.z, m.type, "nova", 5);
        for (let b of this.mages)
          if (b !== m && b.hp && dist(m, b) < 5) {
            let [u, v] = unit(b.x - m.x, b.z - m.z);
            this.move(b, u, v, 2);
            let execute =
              b.burn > 0 ||
              b.slow > 0 ||
              this.surface.sample(b.x, b.z).charge > 0.05;
            this.hurt(
              b,
              !m.human && !this.expert ? 16 * (this.opts.rivalDamage ?? 1) : execute ? 52 : 34,
              m,
              m.type,
              false,
              false,
              "nova",
            );
            if (execute && m.human) this.event("Resonance  +18", m);
          }
        this.shots = this.shots.filter((s) => {
          const distance = dist(m, s);
          if (s.owner === m || distance > 5) return true;
          // Only a close, incoming shot can be returned. Outer shots dissipate.
          if (
            (!m.human && !this.expert) ||
            distance > 2.8 ||
            (s.x - m.x) * s.ax + (s.z - m.z) * s.az >= 0
          )
            return false;
          const target = s.owner;
          [s.ax, s.az] = unit(target.x - s.x, target.z - s.z);
          s.owner = m;
          s.type = m.type;
          s.left = 20;
          s.damage = 26;
          s.speed = 23;
          s.id = ++this.projectile;
          this.event("Nova return", m);
          return true;
        });
      }
      if (m.echo && m.echo.until < t) {
        m.echo = null;
        if (!m.i) this.echo = null;
      }
      if (m.warden && !m.domain && t >= m.volleyAt && d < 15) {
        if (!m.windup) {
          m.windup = t + 0.95;
          this.effect(m.x, m.z, m.type, "warning", 2);
        }
        if (t >= m.windup) {
          for (let i = 0; i < 8 + 4 * m.warden; i++) {
            const angle = (i * Math.PI * 2) / (8 + 4 * m.warden);
            this.shots.push({
              id: ++this.projectile,
              x: m.x,
              z: m.z,
              ax: Math.sin(angle),
              az: Math.cos(angle),
              type: m.type,
              owner: m,
              left: 16,
              speed: 10,
              damage: 16,
            });
          }
          m.windup = 0;
          m.volleyAt = t + 7 - m.warden;
        }
      } else if (m.windup) m.windup = 0;
      if (fire && !m.cd && !m.windup) {
        m.cd =
          (planned ? styles[m.style].tempo : 1) *
          spell.cooldown *
          (!m.human ? (1.95 + this.rng()) * (1 - 0.55 * pressure) / (this.opts.rivalTempo ?? 1) : 1) *
          (frenzy ? 0.65 : m.elite === "gilded" ? 1.2 : 1);
        m.cast = 0.21;
        this.shots.push({
          id: ++this.projectile,
          x: m.x,
          z: m.z,
          ax,
          az,
          type: m.type,
          owner: m,
          left: spell.range,
          speed: !m.human ? 13 + 6 * pressure : 20,
          damage:
            (!m.human && !this.expert ? 14 * (this.opts.rivalDamage ?? 1) : 18) *
            (1 + 0.14 * (m.level - 1)),
        });
        if (m.split) {
          const shot = this.shots.at(-1);
          for (const angle of [-0.19, 0.19])
            this.shots.push({
              ...shot,
              id: ++this.projectile,
              ax: ax * Math.cos(angle) - az * Math.sin(angle),
              az: az * Math.cos(angle) + ax * Math.sin(angle),
              damage: shot.damage * 0.48,
            });
        }
        if (m.rune) inscribe(this, m, ax, az, d);
        if ((m.human || this.expert) && m.echo && a) {
          const e = m.echo,
            [u, v] = unit(a.x - e.x, a.z - e.z);
          this.shots.push({
            id: ++this.projectile,
            x: e.x,
            z: e.z,
            ...(e.element
              ? { element: e.element, tint: e.tint, engraving: e.engraving }
              : {}),
            ...(e.veiled ? { veiled: e.veiled } : {}),
            ax: u,
            az: v,
            type: m.type,
            owner: m,
            left: spell.range,
            speed: 18,
            damage: e.damage ?? (m.haste ? 16 : 8),
          });
        }
      }
      for (let l of this.loot)
        if (!l.used && dist(l, m) < 1.35) {
          if (l.kind === "heal") {
            if (m.hp >= m.max) continue;
            m.hp = Math.min(m.max, m.hp + this.recovery * (this.omen?.id === "bloodmoon" ? 17 : 34));
          } else if (l.kind === "ward") {
            if (m.ward >= WARD) continue;
            m.ward = Math.min(WARD, m.ward + 25);
          } else if (l.kind === "swift") {
            if (m.swift > 3) continue;
            m.swift = 6;
          } else {
            if (m.level >= 5) continue;
            m.level++;
          }
          l.used = true;
          this.effect(m.x, m.z, m.type, "loot", 1.5);
          if (m.human)
            this.event(
              l.kind === "heal"
                ? "Vitality restored"
                : l.kind === "ward"
                  ? "Moonward raised"
                  : l.kind === "swift"
                    ? "Swift step • 6s"
                    : "Spell power • Rank " + m.level,
              m,
            );
        }
    }
    this.shots = this.shots.filter((s) => {
      let start = [s.x, 0, s.z],
        step = s.speed * dt;
      s.x += s.ax * step;
      s.z += s.az * step;
      if (this.wind) {
        s.x += this.wind.x * dt;
        s.z += this.wind.z * dt;
      }
      s.left -= step;
      let end = [s.x, 0, s.z],
        hit = (p, r) =>
          segSeg(start, end, [p.x, -1, p.z], [p.x, 1, p.z]).d2 < r * r;
      let wall = this.walls.find((w) => w.hp > 0 && hit(w, 1.12)),
        m = this.mages.find((b) => b !== s.owner && b.hp && hit(b, 0.72));
      if (this.omen?.id === "mirror" && !s.turned && !(m && !wall)) {
        // One rebound, off a pillar's face or the rim.
        let nx = 0,
          nz = 0;
        if (wall) {
          [nx, nz] = unit(start[0] - wall.x, start[2] - wall.z);
          s.x = wall.x + nx * 1.2;
          s.z = wall.z + nz * 1.2;
        } else if (rad(s) >= 31.9) {
          [nx, nz] = unit(-s.x, -s.z);
          s.x = -nx * 31.8;
          s.z = -nz * 31.8;
        }
        const into = s.ax * nx + s.az * nz;
        if (nx || nz) {
          if (into < 0) {
            s.ax -= 2 * into * nx;
            s.az -= 2 * into * nz;
          }
          s.turned = true;
          s.veiled = false;
          s.left = Math.max(s.left, 9);
          this.effect(s.x, s.z, s.type, "impact", 0.7, s);
          return true;
        }
      }
      if (wall) {
        wall.hp -= s.damage;
        if (wall.hp <= 0) this.effect(wall.x, wall.z, s.type, "break");
      } else if (m) {
        this.hurt(m, s.damage, s.owner, s.type);
        imprint(this, s.owner, m, s.element);
      } else if (s.left > 0 && rad(s) < 32) return true;
      this.effect(s.x, s.z, s.type, "impact", 1, s);
      this.effect(s.x, s.z, s.type, "ground", 1.5, s);
      this.surface.impact({
        eventId: "spell" + this.seq++,
        position: [s.x, 0, s.z],
        radius: 1.6,
        intensity: 1,
        element: spells[s.type].element,
      });
      return false;
    });
  }
}
