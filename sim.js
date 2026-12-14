import {allied,elimination} from "./squads.js";
import {heroById} from "./painted-roster.js";
import {beastAttack,tickAttacks} from "./beast-attacks.js";
import {advance,empower,novaArt,strike,impactArt} from "./field-kit.js";
import {tickExpedition,launchGlider} from "./expedition.js";
import { activate } from "./mastery.js";
import { inscribe, imprint } from "./inscription.js";
import { createBiomeSurfaceLayer } from "./surface/index.mjs";
import { segSeg, clamp } from "./combat.js";
import { equip, stat } from "./mods.js";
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
// Mutator sheet. Base values keep every authored mode unchanged.
export const RULES = Object.freeze({
  enemyDmg: 1,
  enemyHp: 1,
  enemySpeed: 1,
  enemyCast: 1,
  shrink: 1,
  zoneDmg: 1,
  haste: 1,
  meteors: 0, // seconds between meteor volleys in any arena (0: Caldera only)
  meteorCount: 4,
  storms: 0, // seconds between lightning strikes
  noHeal: false,
  glass: false,
  vampire: 0,
  wallHp: 1,
  aiCharge: 0,
  ember: 1,
});
const unitOf = unit;
export const STREAKS = [
  "",
  "",
  "Double eclipse",
  "Triple eclipse",
  "Moonfall",
  "Godslayer",
];
export class Match {
  constructor(school, random = Math.random, arena = 0, players = null) {
    this.rng = random;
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
    this.rules = RULES;
    this.time = 0;
    this.radius = 32;
    this.fx = [];
    this.fxSeq = 0;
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
      invokeCd: 0,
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
      });
      if (m.human) {
        m.type = m.baseType = players?.get(m.i) ?? school;
        m.max = m.hp = 110;
        m.cd = m.nova = 0;
        if (players) m.name = "Magus " + (m.i + 1);
      }
    }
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
        kind: i % 2 ? "heal" : "power",
      });
    }
  }
  // Forty Nights, talents and relics configure a solo match before its first tick.
  setup({ rules, mods, objective } = {}) {
    const R = (this.rules = { ...RULES, ...rules });
    for (const m of this.mages) {
      if (!m.human) {
        m.max = m.hp = Math.round(m.max * R.enemyHp * (R.glass ? 0.6 : 1));
        m.charge = Math.min(100, m.charge + R.aiCharge);
      } else if (R.glass) m.max = m.hp = Math.round(m.max * 0.6);
    }
    for (const w of this.walls) w.hp *= R.wallHp;
    if (R.noHeal) for (const l of this.loot) l.kind = "power";
    if (mods) equip(this.me, mods);
    if (objective) this.objective = { ...objective };
    this.stormAt = R.storms || 0;
    if (R.meteors) this.nextRain = Math.min(this.nextRain, R.meteors);
    return this;
  }
  progress() {
    const o = this.objective;
    if (!o) return 0;
    const m = this.me;
    switch (o.kind) {
      case "top":
        return this.alive <= o.target ? 1 : (16 - this.alive) / (16 - o.target);
      case "warden": {
        const w = this.mages.filter((a) => a.warden);
        return w.length ? w.filter((a) => !a.hp).length / w.length : 1;
      }
      case "kills":
        return m.kills / o.target;
      case "combos":
        return m.combo / o.target;
      case "seals":
        return (m.seals || 0) / o.target;
      case "survive":
        return this.time / o.target;
      case "damage":
        return m.damage / o.target;
    }
    return 0;
  }
  // Warden techniques. Each reuses shots, hazards and fields so the renderer
  // and HUD already know how to show it.
  unleash(m, a) {
    const power = (m.power || 1) * 16,
      volley = (count, speed, offset = 0, damage = power) => {
        for (let i = 0; i < count; i++) {
          const angle = offset + (i * Math.PI * 2) / count;
          this.shots.push({
            id: ++this.projectile,
            x: m.x,
            z: m.z,
            ax: Math.sin(angle),
            az: Math.cos(angle),
            type: m.type,
            owner: m,
            left: 16,
            speed,
            damage,
          });
        }
      };
    const aim = a ? Math.atan2(a.x - m.x, a.z - m.z) : 0;
    if (m.form?.startsWith("B03")) {
      const yaw=m.human?m.yaw:aim;
      beastAttack(this,m,Math.sin(yaw),Math.cos(yaw),power*1.6,true);
      m.strongUntil=this.time+m.actionDuration;
      m.cd = Math.max(m.cd,m.actionDuration);
      return;
    }
    switch (m.pattern) {
      case "spiral":
        m.burst = {
          left: 18,
          every: 0.06,
          next: this.time,
          angle: aim,
          step: 0.62,
          speed: 9,
          spin: 3,
        };
        break;
      case "stream":
        m.burst = {
          left: 9,
          every: 0.09,
          next: this.time,
          track: true,
          speed: 15,
          spin: 1,
        };
        break;
      case "fan":
        for (let i = -3; i <= 3; i++) {
          const angle = aim + i * 0.16;
          this.shots.push({
            id: ++this.projectile,
            x: m.x,
            z: m.z,
            ax: Math.sin(angle),
            az: Math.cos(angle),
            type: m.type,
            owner: m,
            left: 18,
            speed: 14,
            damage: power * 0.85,
          });
        }
        break;
      case "cross":
        for (const speed of [8, 11, 14])
          volley(8, speed, speed * 0.04, power * 0.75);
        break;
      case "meteors":
        if (a) {
          this.hazards.push({ x: a.x, z: a.z, left: 1.5, owner: m.i });
          for (let i = 0; i < 6; i++) {
            const angle = (i * Math.PI) / 3 + this.time;
            this.hazards.push({
              x: a.x + Math.sin(angle) * 3.4,
              z: a.z + Math.cos(angle) * 3.4,
              left: 1.9,
              owner: m.i,
            });
          }
        }
        break;
      case "ring":
        for (let i = 0; i < 10; i++) {
          const angle = (i * Math.PI) / 5;
          this.hazards.push({
            x: m.x + Math.sin(angle) * 5.5,
            z: m.z + Math.cos(angle) * 5.5,
            left: 1.3,
            owner: m.i,
          });
        }
        break;
      case "field":
        if (a) {
          this.fields.push({
            x: a.x,
            z: a.z,
            type: m.type,
            radius: 3.8,
            age: 0,
            left: 2.6,
            pulse: 0.4,
            owner: m.i,
          });
          this.impact(a.x, a.z, m.type, 3.8);
        }
        break;
      case "blink":
        if (a) {
          for (let i = 0; i < 4; i++) this.effect(m.x, m.z, m.type, "blink", 1);
          const [u, v] = unitOf(m.x - a.x, m.z - a.z);
          m.x = a.x + u * 3.2;
          m.z = a.z + v * 3.2;
          this.move(m, 0, 0, 0);
          this.effect(m.x, m.z, m.type, "nova", 5);
          for (const b of this.mages)
            if (b !== m && !allied(b,m) && b.hp && dist(m, b) < 4.6) {
              const [p, q] = unitOf(b.x - m.x, b.z - m.z);
              this.move(b, p, q, 2.4);
              this.hurt(b, power * 1.3, m, -1);
            }
        }
        break;
      default:
        volley(8 + 4 * m.warden + (m.extra || 0), 10);
    }
  }
  event(text, recipient = this.me) {
    recipient.events.unshift({ text, t: this.time });
    recipient.events.length = Math.min(4, recipient.events.length);
  }
  effect(x, z, type, kind = "impact", size = 1, rune) {
    this.fx.push({
      id: ++this.fxSeq,
      x,
      z,
      type,
      kind,
      ...(rune?.element
        ? { element: rune.element, tint: rune.tint, engraving: rune.engraving, sigil: rune.sigil }
        : {}),
      size,
      age: 0,
      life: kind === "break" ? 1.8 : kind === "ground" ? 3 : 0.56,
    });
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
    m.crowns = (m.crowns || 0) + 1;
    this.fields.push({
      x,
      z,
      type,
      radius,
      age: 0,
      left: 3 * stat(m, "crownTime"),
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
      s.progress += dt * stat(a, "sealSpeed");
      if (s.progress >= 1.25) {
        s.progress = 0;
        s.owner = -1;
        s.cooldown = 15;
        a.charge = 100;
        a.seals = (a.seals || 0) + 1;
        a.hp = Math.min(a.max, a.hp + 16);
        this.effect(s.x, s.z, a.type, "loot", 2);
        this.event("Seal claimed • Crown ready", a);
      }
    }
    const R = this.rules;
    if ((this.arena === 2 || R.meteors) && this.time >= this.nextRain) {
      this.nextRain += R.meteors || 5;
      for (let a of this.mages
        .filter((m) => m.hp)
        .sort((a, b) => b.hp - a.hp)
        .slice(0, R.meteorCount))
        this.hazards.push({ x: a.x, z: a.z, left: 1.75 });
    }
    if (R.storms && this.time >= this.stormAt) {
      this.stormAt += R.storms;
      const living = this.mages.filter((m) => m.hp);
      const a = living[Math.floor(this.rng() * living.length)];
      if (a)
        this.hazards.push({
          x: a.x + (this.rng() - 0.5) * 3,
          z: a.z + (this.rng() - 0.5) * 3,
          left: 1.1,
          storm: true,
        });
    }
    this.hazards = this.hazards.filter((h) => {
      h.left -= dt;
      if (h.left > 0) return true;
      this.effect(h.x, h.z, h.storm ? 2 : 1, "nova", 3);
      this.impact(h.x, h.z, h.storm ? 2 : 1, 3);
      for (let a of this.mages)
        if (a.hp && dist(h, a) < 3 && a.i !== h.owner)
          this.hurt(a, h.storm ? 18 : 25, this.mages[h.owner]?.human ? this.mages[h.owner] : null, -1, false, true);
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
          if (a.hp && a !== owner && !allied(a,owner) && dist(a, f) < f.radius) {
            this.hurt(
              a,
              [9, 13, 10][f.type] * (f.power ?? 1) * stat(owner, "crownDmg"),
              owner,
              f.type,
              true,
            );
            imprint(this, owner, a, f.element);
            if (!a.guard && f.type === 0) a.slow = 1.8;
          }
        if (f.type === 0)
          this.shots = this.shots.filter(
            (s) => s.owner === owner || allied(s.owner,owner) || dist(s, f) > f.radius,
          );
      }
      return f.left > 0;
    });
  }
  hurt(m, n, k, element = -1, field = false, meteor = false) {
    if (allied(m,k) || this.ended || m.hp <= 0 || (m.guard > 0 && (k || meteor))) return;
    if (k && !k.human) n *= this.rules.enemyDmg;
    const M = k && k !== m ? k.mods : null;
    if (M && !field && element >= 0) {
      if (M.execute && m.hp < m.max * M.execute) n *= 1.5;
      if (M.berserk && k.hp < k.max * 0.35) n *= 1 + M.berserk;
      if (M.crit && this.rng() < M.crit) {
        n *= M.critMul;
        this.fx.push({
          id: ++this.fxSeq,
          x: m.x,
          z: m.z,
          kind: "number",
          crit: true,
          age: 0,
          life: 0.5,
          value: "!",
          victim: m.i,
          type: k.type,
        });
      }
    }
    if (m.mods?.armor) n *= 1 - m.mods.armor;
    if (element >= 0 && k && !field) {
      // Each mage owns one sequence. Other players cannot spend it or
      // refresh its timer. Field ticks and secondary damage never advance it.
      if (k.human && k !== m && element <= 2) {
        const prev = k.weave;
        const mask =
          (prev?.target === m.i && prev.until > this.time ? prev.mask : 0) |
          (1 << element);
        if (mask === 7) {
          k.weave = null;
          k.convergences = (k.convergences || 0) + 1;
          k.blink = Math.max(0, k.blink - 1.5);
          n += 18;
          this.effect(m.x, m.z, element, "convergence", 4);
          this.event("Convergence • Blink −1.5s", k);
          for (const rival of this.mages)
            if (rival !== m && rival !== k && rival.hp && dist(m, rival) < 4)
              this.hurt(rival, 12, k);
        } else if (
          prev?.target !== m.i ||
          prev.until <= this.time ||
          prev.mask !== mask
        ) {
          k.weave = { target: m.i, mask, until: this.time + 3 };
        }
      }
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
              this.hurt(other, 12, k);
        }
        m.marked = 0;
        n += M?.combo || 0;
        k.combo++;
        // A linked familiar responds to channel combos. Respect its current
        // contact frame, so rapid combos cannot erase an attack in progress.
        if(k===this.me && this.bond?.reasons.length>=2 && this.pet){
          const f=this.pet;
          f.ready=Math.max(this.time+.18,(f.actionAt??0)+(f.actionDuration??0),f.ready-.35*this.bond.level);
          f.assistUntil=this.time+2.8;
        }
        (k.reactions ??= [0, 0, 0, 0])[pair]++;
        if (k.siphon && k.hp) k.hp = Math.min(k.max, k.hp + 12);
        if (k.star) k.charge = Math.min(100, k.charge + 35);
        this.event(label, k);
        this.effect(m.x, m.z, element, "reaction", 3);
      } else {
        m.mark = element;
        m.marked = 3;
      }
      if (element === 2 && this.pools.some((p) => dist(p, m) < 3.5)) n += 7;
    }
    if (k && k !== m) {
      k.damage += Math.min(n, m.hp);
      if (!field && n > 4)
        k.charge = Math.min(
          100,
          k.charge + Math.min(n, m.hp) * 0.74 * stat(k, "crownGain"),
        );
      if (M?.lifesteal && k.hp)
        k.hp = Math.min(k.max, k.hp + Math.min(n, m.hp) * M.lifesteal);
      if (m.mods?.thorns && !m.thorned && !k.thorned && n > 4) {
        m.thorned = true;
        this.hurt(k, m.mods.thorns, m);
        m.thorned = false;
      }
    }
    const before = m.hp;
    m.hp = Math.max(0, m.hp - n);
    // Second wind. Once per match a human dropping through 22% vitality gets
    // a short guard and sheds slow and burn, so a bad trade can be recovered.
    if (
      m.human &&
      !m.secondWind &&
      m.hp > 0 &&
      m.hp < m.max * 0.22 &&
      before >= m.max * 0.22
    ) {
      m.secondWind = true;
      m.guard = Math.max(m.guard, 1.1);
      m.slow = m.burn = 0;
      this.effect(m.x, m.z, m.type, "wind", 2.4);
      this.event("Second wind • guard 1s", m);
    }
    if (n > 4)
      this.fx.push({
        id: ++this.fxSeq,
        x: m.x,
        z: m.z,
        kind: "number",
        age: 0,
        life: 0.66,
        value: Math.round(n),
        victim: m.i,
        type: m.type,
      });
    if (n >= 5) m.hit = 0.2;
    if (m.hp === 0) {
      this.alive--;
      if (k && k !== m) {
        k.kills++;
        if (k.human) {
          // Kill streaks within five seconds of each other feed the Crown.
          k.streak =
            this.time - (k.lastKillAt ?? -99) < 5 ? (k.streak || 1) + 1 : 1;
          k.lastKillAt = this.time;
          k.bestStreak = Math.max(k.bestStreak || 0, k.streak);
          if (k.streak >= 2) {
            k.charge = Math.min(100, k.charge + 10 * k.streak);
            this.effect(k.x, k.z, k.type, "streak", Math.min(5, k.streak));
            this.event(STREAKS[Math.min(5, k.streak)], k);
          }
        }
        if (k.siphon && k.hp) k.hp = Math.min(k.max, k.hp + 20);
        k.charge = Math.min(100, k.charge + 22);
        if (k.mods) {
          k.frenzyStacks = (k.frenzyStacks || 0) + 1;
          if (k.mods.killHeal && k.hp)
            k.hp = Math.min(k.max, k.hp + k.mods.killHeal);
          if (k.mods.killShield) k.guard = Math.max(k.guard, k.mods.killShield);
        }
        if (this.rules.vampire && k.hp)
          k.hp = Math.min(k.max, k.hp + this.rules.vampire);
        if (m.warden && k.human) this.event(m.name + " falls", k);
        if (k.human) this.event("Vanquished " + m.name, k);
      }
      this.effect(m.x, m.z, m.type, "death", 2.6);
      this.loot.push({
        x: m.x,
        z: m.z,
        kind: this.rng() < 0.52 ? "heal" : "power",
      });
      if (!this.size) m.place = this.alive + 1;
      m.cause = k ? k.name : meteor ? "Meteor fall" : "The eclipse";
      if(this.size){elimination(this,m);return;}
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
    if (element === 0) m.slow = 1.25;
    if (element === 1) {
      m.burn = 1.3;
      m.source = k;
    }
    if (element === 2) {
      let from = m,
        seen = [m, k];
      for (let hop = 0; hop <= stat(k, "extraChain"); hop++) {
        let near = null,
          best = 5;
        for (const a of this.mages)
          if (a.hp > 0 && !seen.includes(a) && !allied(a,k) && dist(from, a) < best) {
            near = a;
            best = dist(from, a);
          }
        if (!near) break;
        seen.push(near);
        this.hurt(near, 9, k);
        this.fx.push({
          id: ++this.fxSeq,
          x: from.x,
          z: from.z,
          x2: near.x,
          z2: near.z,
          kind: "chain",
          age: 0,
          life: 0.26,
          type: 2,
        });
        from = near;
      }
    }
  }
  // A human shot that meets a rival's shot in flight destroys both. Lets a
  // player shoot down Warden barrages instead of only dodging them.
  clash() {
    let any = false;
    for (const s of this.shots) {
      if (s.dead || s.launchAt>this.time || !s.owner?.human) continue;
      for (const o of this.shots)
        if (
          o !== s &&
          !o.dead && !(o.launchAt>this.time) &&
          o.owner !== s.owner && !allied(o.owner,s.owner) &&
          Math.abs(o.x - s.x) < 0.62 &&
          Math.abs(o.z - s.z) < 0.62 &&
          dist(o, s) < 0.62
        ) {
          o.dead = any = true;
          if (!s.empowered) s.dead = true;
          s.owner.clashes = (s.owner.clashes || 0) + 1;
          s.owner.charge = Math.min(100, s.owner.charge + 3);
          this.effect((s.x + o.x) / 2, (s.z + o.z) / 2, s.type, "clash", 1.2);
          if (s.dead) break;
        }
    }
    if (any) this.shots = this.shots.filter((s) => !s.dead);
  }
  nearest(m, max = 1e3, skip) {
    let best;
    for (let a of this.mages)
      if (a.hp > 0 && a !== m && !allied(a,m) && a !== skip && dist(m, a) < max) {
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
    for (const site of this.sites || []) {
      if (!site.solid || site.hp <= 0 || dist(site,m)>=1.48) continue;
      const [u,v]=unit(m.x-site.x,m.z-site.z);
      m.x=site.x+(u||(!v?1:0))*1.49;
      m.z=site.z+v*1.49;
    }
    let r = rad(m);
    if (r > 31.7) {
      m.x *= 31.7 / r;
      m.z *= 31.7 / r;
    }
  }
  tick(dt, input = {}) {
    if (this.ended || this.place) return;
    this.time += dt;
    if(this.spellBursts)this.spellBursts=this.spellBursts.filter(b=>b.start+b.duration>this.time);
    tickAttacks(this,dt);
    let t = this.time;
    const R = this.rules;
    this.radius = clamp(32 - (t - 9) * 0.36 * R.shrink, 0, 32);
    this.surface.update(dt, { temperature: this.arena === 1 ? -5 : 12 });
    this.advanceArena(dt);
    if(this.pet)tickExpedition(this,dt);
    this.fx = this.fx.filter((e) => (e.age += dt) < e.life);
    for (let m of this.mages) {
      if (!m.hp) continue;
      for (let k of [
        "cd",
        "invokeCd",
        "blink",
        "nova",
        "guard",
        "slow",
        "hit",
        "cast",
        "marked",
        "swapping",
        "stun",
      ])
        m[k] = Math.max(0, m[k] - dt);
      if (m.burn > 0) {
        m.burn -= dt;
        this.hurt(m, dt * 4 * stat(m.source, "burnDmg"), m.source);
      }
      if (m.hp && (rad(m) > this.radius || !this.radius))
        this.hurt(
          m,
          (t > 100 ? 32 : 11) * dt * R.zoneDmg * (1 - stat(m, "zoneResist")),
          null,
        );
      if (m.mods?.regen && m.hp && m.hp < m.max)
        m.hp = Math.min(m.max, m.hp + m.mods.regen * dt);
      if (!m.hp) continue;
      if (m.stun > 0 || this.ended) continue;
      const command = this.network ? input.get(m.i) || {} : input;
      const a = this.nearest(m),
        d = a ? dist(m, a) : 100;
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
      if (!m.human) {
        swap =
          !!a &&
          a.marked > 0 &&
          a.mark === m.type &&
          m.i % 3 === 0 &&
          m.cd < 0.1;
        crown = d < 9;
      }
      if (swap && !m.swapping) {
        m.type = (m.type + (swap === -1 ? 2 : 1)) % 3;
        activate(m);
        if(this.lessons && m===this.me)m.didSwap=true;
        m.swapping = m.human ? 0.22 : 2;
        this.effect(m.x, m.z, m.type, "loot", 1);
      }
      const spell = spells[m.type];
      if (!m.human) {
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
        let hazard =
          this.hazards.find((h) => dist(m, h) < 3.4) ||
          this.fields.find((f) => f.owner !== m.i && !allied(m,this.mages[f.owner]) && dist(m, f) < f.radius);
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
      }
      if (!ax && !az) az = -1;
      [ax, az] = unit(ax, az);
      m.yaw = Math.atan2(ax, az);
      if (crown && m.charge >= 100) {
        let reach = Math.min(9, d);
        this.castCrown(m, m.x + ax * reach, m.z + az * reach);
        m.gesture = { at: t, shape: "crown", type: m.type };
      }
      m.moving = !!(x || z);
      if (m.moving) [x, z] = unit(x, z);
      let surface = this.surface.sample(m.x, m.z);
      this.move(
        m,
        x,
        z,
        dt *
          (m.human ? 5.9 * stat(m, "speed") : 3.55 * R.enemySpeed) *
          (m.pace || 1) *
          (m.glideUntil > t ? 1.4 : 1) *
          R.haste *
          (this.pools.some((p) => dist(p, m) < 3.5) ? 1.38 : 1) *
          (m.slow ? 0.56 : 1) *
          (1 - 0.35 * surface.ice),
      );
      if (blink && !m.blink) {
        m.gesture = { at: t, shape: "blink", type: m.type };
        // Perfect blink. Slipping an enemy shot at the last instant refunds
        // most of the cooldown and feeds the Crown.
        const perfect =
          m.human &&
          this.shots.some(
            (s) =>
              s.owner !== m && !allied(s.owner,m) &&
              dist(s, m) < 2.1 &&
              (s.x - m.x) * s.ax + (s.z - m.z) * s.az < 0,
          );
        if (m.human) {
          m.echo = { x: m.x, z: m.z, until: t + 2.1 };
          this.event(
            m.nova < 2.1 ? "Nova to detonate echo • 2s" : "Echo awakened • 2s",
            m,
          );
          if (!m.i) this.echo = m.echo;
        }
        m.blink = (m.haste ? 2 : m.human ? 3.3 : 8) * stat(m, "blinkCd");
        m.guard = 0.39;
        if (perfect) {
          m.blink *= 0.4;
          m.guard = 0.6;
          m.charge = Math.min(100, m.charge + 20);
          m.perfects = (m.perfects || 0) + 1;
          this.effect(m.x, m.z, m.type, "perfect", 2.2);
          this.event("Perfect blink • cooldown refunded", m);
        }
        for (let i = 0; i < 6; i++) {
          this.effect(m.x, m.z, m.type, "blink", 0.7);
          this.move(m, m.moving ? x : ax, m.moving ? z : az, 0.86);
        }
        if(m.gliderId)launchGlider(this,m);
      }
      if (nova && !m.nova) {
        m.gesture = { at: t, shape: "nova", type: m.type };
        if(m.human && m.form && m.patterns) {
          m.pattern=m.patterns[(m.patternIndex??=0)%m.patterns.length];
          m.patternIndex++;
          this.unleash(m,a);
        }
        m.nova = (m.human ? 7 : 11) * stat(m, "novaCd");
        m.guard = 1.25;
        const reach = 5 * stat(m, "novaRadius");
        this.effect(m.x, m.z, m.type, "nova", reach);
        if(this.lessons && m===this.me){m.didNova=true;novaArt(this,reach)}
        // Snapshot before knockback. The main disc wins in the overlap.
        if (m.human && m.echo?.until > t) {
          const echo = m.echo;
          m.echo = null;
          if (!m.i) this.echo = null;
          m.echoNovas = (m.echoNovas || 0) + 1;
          this.effect(echo.x, echo.z, m.type, "echoNova", 3.5);
          this.event("Echo nova", m);
          for (const b of this.mages)
            if (b !== m && !allied(b,m) && b.hp && dist(m, b) >= reach && dist(echo, b) < 3.5)
              this.hurt(b, 22 * stat(m, "novaDmg"), m, m.type);
        }
        for (let b of this.mages)
          if (b !== m && !allied(b,m) && b.hp && dist(m, b) < reach) {
            let [u, v] = unit(b.x - m.x, b.z - m.z);
            this.move(b, u, v, 2);
            let execute =
              b.burn > 0 ||
              b.slow > 0 ||
              this.surface.sample(b.x, b.z).charge > 0.05;
            this.hurt(
              b,
              (!m.human ? 16 : execute ? 52 : 34) * stat(m, "novaDmg"),
              m,
              m.type,
            );
            if (execute && m.human) this.event("Resonance  +18", m);
          }
        this.shots = this.shots.filter((s) => {
          const distance = dist(m, s);
          if (s.owner === m || allied(s.owner,m) || distance > reach) return true;
          // Only a close, incoming shot can be returned. Outer shots dissipate.
          if (
            !m.human ||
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
          m.returns = (m.returns || 0) + 1;
          this.event("Nova return", m);
          return true;
        });
      }
      if (m.echo && m.echo.until < t) {
        m.echo = null;
        if (!m.i) this.echo = null;
      }
      if (m.burst && t >= m.burst.next) {
        const b = m.burst;
        b.next = t + b.every;
        for (let s = 0; s < (b.spin || 1); s++) {
          const angle = b.track
            ? Math.atan2(a ? a.x - m.x : 0, a ? a.z - m.z : 1)
            : b.angle + (s * Math.PI * 2) / b.spin;
          this.shots.push({
            id: ++this.projectile,
            x: m.x,
            z: m.z,
            ax: Math.sin(angle),
            az: Math.cos(angle),
            type: m.type,
            owner: m,
            left: 17,
            speed: b.speed,
            damage: (m.power || 1) * 11,
          });
        }
        if (!b.track) b.angle += b.step;
        if (--b.left <= 0) m.burst = null;
      }
      if (m.warden && t >= m.volleyAt && d < (m.reach || 15)) {
        if (!m.windup) {
          m.windup = t + (m.tell || 0.95);
          m.pattern = m.patterns
            ? m.patterns[
                (m.patternIndex = (m.patternIndex ?? -1) + 1) %
                  m.patterns.length
              ]
            : "radial";
          this.effect(m.x, m.z, m.type, "warning", 2);
        }
        if (t >= m.windup) {
          this.unleash(m, a);
          m.windup = 0;
          m.volleyAt = t + (m.cadence ?? 7 - m.warden);
        }
      } else if (m.windup) m.windup = 0;
      // One authority for paid and automatic casts. A simultaneous primary
      // still fires but cannot trigger or advance a second inscription.
      const invoke =
        m.human && command.invoke && m.rune && !m.invokeCd && m.charge >= 25;
      if (invoke) {
        m.charge -= 25;
        m.invokeCd = 2;
        m.cast = 0.21;
        m.remaining = 1;
        inscribe(this, m, ax, az, d);
        if (m.countdowns) m.countdowns[m.type] = m.remaining;
      }
      if (fire && !m.cd && !m.windup && !(m.strongUntil > t)) {
        m.cd =
          spell.cooldown *
          (!m.human ? (1.95 + this.rng()) * R.enemyCast : stat(m, "cdr"));
        m.cast = 0.21;
        if (!m.gesture || t - m.gesture.at > 0.33 || m.gesture.shape === "bolt")
          m.gesture = { at: t, shape: "bolt", type: m.type };
        this.shots.push({
          id: ++this.projectile,
          x: m.x,
          z: m.z,
          ax,
          az,
          type: m.type,
          owner: m,
          left: spell.range * stat(m, "range"),
          speed: !m.human ? 13 : 20 * stat(m, "shotSpeed"),
          damage:
            (!m.human ? 14 : 18) *
            (1 + 0.14 * (m.level - 1)) *
            stat(m, "dmg") *
            (1 + stat(m, "frenzy") * (m.frenzyStacks || 0)),
          ...(m.mods?.pierce ? { pierce: m.mods.pierce } : {}),
        });
        // Every fourth human cast is empowered: heavier, faster and piercing.
        if (m.human && (m.casts = (m.casts || 0) + 1) % 4 === 0) {
          const shot = this.shots.at(-1);
          shot.damage *= 1.5;
          shot.speed *= 1.15;
          shot.pierce = (shot.pierce || 0) + 1;
          shot.empowered = true;
          this.effect(m.x + ax, m.z + az, m.type, "empower", 1.4);
        }
        const primary=this.shots.at(-1);
        if (m.form) {
          this.shots.pop();
          beastAttack(this,m,ax,az,primary.damage);
        } else {
          primary.flightArt = (m===this.me && this.kit?.[9]) || m.heroId;
          if(m.heroId) {
            // The projectile leaves the casting hand at the extension key.
            const key=heroById.get(m.heroId).releaseFrame;
            primary.launchAt=t+key*.29/15;
          }
          if (m.split) {
            const shot = primary;
            for (const angle of [-0.19, 0.19])
              this.shots.push({
                ...shot,
                id: ++this.projectile,
                ax: ax * Math.cos(angle) - az * Math.sin(angle),
                az: az * Math.cos(angle) + ax * Math.sin(angle),
                damage: shot.damage * 0.48,
              });
          }
          if(primary.empowered && m===this.me)empower(this,primary);
        }
        if (m.rune && !invoke) {
          inscribe(this, m, ax, az, d);
          if (m.countdowns) m.countdowns[m.type] = m.remaining;
        }
        if (m.human && m.echo && a) {
          const e = m.echo,
            [u, v] = unit(a.x - e.x, a.z - e.z);
          this.shots.push({
            id: ++this.projectile,
            x: e.x,
            z: e.z,
            ...(e.element
              ? { element: e.element, tint: e.tint, engraving: e.engraving, sigil: e.sigil }
              : {}),
            ax: u,
            az: v,
            type: m.type,
            owner: m,
            left: spell.range,
            speed: 18,
            damage: (m.haste ? 16 : 8) * stat(m, "echoDmg"),
          });
        }
      }
      for (let l of this.loot)
        if (!l.used && dist(l, m) < 1.35 * stat(m, "magnet")) {
          if (l.kind === "heal") {
            if (m.hp >= m.max) continue;
            m.hp = Math.min(m.max, m.hp + 34 * stat(m, "heal"));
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
                : "Spell power • Rank " + m.level,
              m,
            );
        }
    }
    this.shots = this.shots.filter((s) => {
      if (s.launchAt>t) {
        if(!s.owner.hp)return false;
        s.x=s.owner.x;
        s.z=s.owner.z;
        return true;
      }
      let start = [s.x, 0, s.z],
        step = s.speed * dt;
      s.x += s.ax * step;
      s.z += s.az * step;
      s.left -= step;
      let end = [s.x, 0, s.z],
        hit = (p, r) =>
          segSeg(start, end, [p.x, -1, p.z], [p.x, 1, p.z]).d2 < r * r;
      let wall = this.walls.find((w) => w.hp > 0 && hit(w, 1.12)) ||
        this.sites?.find(w=>w.solid && w.hp>0 && hit(w,1.05)),
        m = this.mages.find(
          (b) => b !== s.owner && !allied(b,s.owner) && b.hp && hit(b, b.form && b.patterns ? 1.18 : 0.72) && !s.hits?.includes(b),
        );
      if (wall) {
        wall.hp -= s.damage;
        if (wall.hp <= 0) this.effect(wall.x, wall.z, s.type, "break");
      } else if (m) {
        if (m.mods?.dodge && this.rng() < m.mods.dodge) {
          (s.hits ??= []).push(m);
          this.effect(m.x, m.z, m.type, "blink", 0.8);
          return true;
        }
        this.hurt(m, s.damage, s.owner, s.type);
        impactArt(this,s);
        strike(this,s,m);
        imprint(this, s.owner, m, s.element);
        if (s.pierce > 0) {
          s.pierce--;
          (s.hits ??= []).push(m);
          this.effect(s.x, s.z, s.type, "impact", 1, s);
          return true;
        }
      } else if (s.left > 0 && rad(s) < 32) return true;
      this.effect(s.x, s.z, s.type, "impact", 1, s);
      if(!m || wall)impactArt(this,s);
      this.effect(s.x, s.z, s.type, "ground", 1.5, s);
      this.surface.impact({
        eventId: "spell" + this.seq++,
        position: [s.x, 0, s.z],
        radius: 1.6,
        intensity: 1,
        element: s.element || spells[s.type].element,
      });
      return false;
    });
    this.clash();
    advance(this);
    const me = this.me;
    if (this.objective && !this.network && me.hp > 0 && !this.place) {
      if (this.progress() >= 1) {
        this.cleared = true;
        this.place = this.alive;
        this.ended = true;
        this.event("Objective complete", me);
      }
    }
    if (this.objective && this.place === 1 && me.hp > 0) this.cleared = true;
  }
}
