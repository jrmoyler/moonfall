import { createBiomeSurfaceLayer } from "./surface/index.mjs";
import { segSeg, clamp } from "./combat.js";
import map from "./baked.json" with { type: "json" };
import catalog from "./catalog.json" with { type: "json" };
export const { spells, roster } = catalog;
export const colors = ["#65eaff", "#ff923e", "#be97ff"];
export const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z),
  rad = (a) => Math.hypot(a.x, a.z);
const unit = (x, z) => {
  let d = Math.hypot(x, z) || 1;
  return [x / d, z / d];
};
export class Match {
  constructor(school, random = Math.random) {
    this.rng = random;
    this.time = 0;
    this.radius = 32;
    this.fx = [];
    this.shots = [];
    this.loot = [];
    this.events = [];
    this.seq = 0;
    this.alive = 16;
    this.surface = createBiomeSurfaceLayer("amazon", {
      materialAt: () => "soil",
      cellSize: 1.5,
      maxCells: 1600,
    });
    this.walls = map.pillars.map(([x, z]) => ({ x, z, hp: 60 }));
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
    for (let i = 0; i < 8; i++) {
      let a = (i * Math.PI) / 4 + 0.39;
      this.loot.push({
        x: 15 * Math.sin(a),
        z: 15 * Math.cos(a),
        kind: i % 2 ? "heal" : "power",
      });
    }
  }
  event(text) {
    this.events.unshift({ text, t: this.time });
    this.events.length = Math.min(4, this.events.length);
  }
  effect(x, z, type, kind = "impact", size = 1) {
    this.fx.push({
      x,
      z,
      type,
      kind,
      size,
      age: 0,
      life: kind === "break" ? 1.8 : kind === "ground" ? 3 : 0.56,
    });
  }
  hurt(m, n, k, element = -1) {
    if (m.hp <= 0 || (m.guard > 0 && k)) return;
    m.hp = Math.max(0, m.hp - n);
    if (n > 4)
      this.fx.push({
        x: m.x,
        z: m.z,
        kind: "number",
        age: 0,
        life: 0.66,
        value: Math.round(n),
        player: !m.i,
        type: m.type,
      });
    if (n >= 5) m.hit = 0.2;
    if (m.hp === 0) {
      this.alive--;
      if (k && k !== m) {
        k.kills++;
        if (!k.i) this.event("Vanquished " + m.name);
      }
      this.effect(m.x, m.z, m.type, "death", 2.6);
      this.loot.push({
        x: m.x,
        z: m.z,
        kind: this.rng() < 0.52 ? "heal" : "power",
      });
      if (!m.i) {
        this.place = this.alive + 1;
        this.cause = k ? k.name : "The eclipse";
      }
      return;
    }
    if (element === 0) m.slow = 1.25;
    if (element === 1) {
      m.burn = 1.3;
      m.source = k;
    }
    if (element === 2) {
      let near = this.nearest(m, 5, k);
      if (near) {
        this.hurt(near, 9, k);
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
  nearest(m, max = 1e3, skip) {
    let best;
    for (let a of this.mages)
      if (a.hp > 0 && a !== m && a !== skip && dist(m, a) < max) {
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
  tick(dt, input = {}) {
    if (this.place) return;
    this.time += dt;
    let t = this.time;
    this.radius = clamp(32 - (t - 9) * 0.36, 0, 32);
    this.surface.update(dt, { temperature: 12 });
    this.fx = this.fx.filter((e) => (e.age += dt) < e.life);
    for (let m of this.mages) {
      if (!m.hp) continue;
      for (let k of ["cd", "blink", "nova", "guard", "slow", "hit", "cast"])
        m[k] = Math.max(0, m[k] - dt);
      if (m.burn > 0) {
        m.burn -= dt;
        this.hurt(m, dt * 4, m.source);
      }
      if (rad(m) > this.radius || !this.radius)
        this.hurt(m, (t > 100 ? 32 : 11) * dt, null);
      if (!m.hp) continue;
      const a = this.nearest(m),
        d = a ? dist(m, a) : 100,
        spell = spells[m.type];
      let { x = 0, z = 0, ax = 0, az = 0, fire, blink, nova } = input;
      if (m.i) {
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
      m.moving = !!(x || z);
      if (m.moving) [x, z] = unit(x, z);
      let surface = this.surface.sample(m.x, m.z);
      this.move(
        m,
        x,
        z,
        dt *
          (m.i ? 3.55 : 5.9) *
          (m.slow ? 0.56 : 1) *
          (1 - 0.35 * surface.ice),
      );
      if (blink && !m.blink) {
        if (!m.i) {
          this.echo = { x: m.x, z: m.z, until: t + 2.1 };
          this.event("Echo awakened • 2s");
        }
        m.blink = m.i ? 8 : 3.3;
        m.guard = 0.39;
        for (let i = 0; i < 6; i++) {
          this.effect(m.x, m.z, m.type, "blink", 0.7);
          this.move(m, m.moving ? x : ax, m.moving ? z : az, 0.86);
        }
      }
      if (nova && !m.nova) {
        m.nova = m.i ? 11 : 7;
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
            this.hurt(b, m.i ? 16 : execute ? 52 : 34, m, m.type);
            if (execute && !m.i) this.event("Resonance  +18");
          }
        this.shots = this.shots.filter((s) => s.owner === m || dist(m, s) > 5);
      }
      if (this.echo && this.echo.until < t) this.echo = null;
      if (fire && !m.cd) {
        m.cd = spell.cooldown * (m.i ? 1.95 + this.rng() : 1);
        m.cast = 0.21;
        this.shots.push({
          x: m.x,
          z: m.z,
          ax,
          az,
          type: m.type,
          owner: m,
          left: spell.range,
          speed: m.i ? 13 : 20,
          damage: (m.i ? 14 : 18) * (1 + 0.14 * (m.level - 1)),
        });
        if (!m.i && this.echo && a) {
          const e = this.echo,
            [u, v] = unit(a.x - e.x, a.z - e.z);
          this.shots.push({
            x: e.x,
            z: e.z,
            ax: u,
            az: v,
            type: m.type,
            owner: m,
            left: spell.range,
            speed: 18,
            damage: 8,
          });
        }
      }
      for (let l of this.loot)
        if (!l.used && dist(l, m) < 1.35) {
          if (l.kind === "heal") {
            if (m.hp >= m.max) continue;
            m.hp = Math.min(m.max, m.hp + 34);
          } else {
            if (m.level >= 5) continue;
            m.level++;
          }
          l.used = true;
          this.effect(m.x, m.z, m.type, "loot", 1.5);
          if (!m.i)
            this.event(
              l.kind === "heal"
                ? "Vitality restored"
                : "Spell power • Rank " + m.level,
            );
        }
    }
    this.shots = this.shots.filter((s) => {
      let start = [s.x, 0, s.z],
        step = s.speed * dt;
      s.x += s.ax * step;
      s.z += s.az * step;
      s.left -= step;
      let end = [s.x, 0, s.z],
        hit = (p, r) =>
          segSeg(start, end, [p.x, -1, p.z], [p.x, 1, p.z]).d2 < r * r;
      let wall = this.walls.find((w) => w.hp > 0 && hit(w, 1.12)),
        m = this.mages.find((b) => b !== s.owner && b.hp && hit(b, 0.72));
      if (wall) {
        wall.hp -= s.damage;
        if (wall.hp <= 0) this.effect(wall.x, wall.z, s.type, "break");
      } else if (m) this.hurt(m, s.damage, s.owner, s.type);
      else if (s.left > 0 && rad(s) < 32) return true;
      this.effect(s.x, s.z, s.type);
      this.effect(s.x, s.z, s.type, "ground", 1.5);
      this.surface.impact({
        eventId: "spell" + this.seq++,
        position: [s.x, 0, s.z],
        radius: 1.6,
        intensity: 1,
        element: spells[s.type].element,
      });
      return false;
    });
    if (this.alive === 1 && this.me.hp) this.place = 1;
  }
}
