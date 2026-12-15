import {heroById,firstHero} from "./painted-roster.js";
import { schools, schoolForRig } from "./schools.js";
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { randomBytes } from "node:crypto";
import { WebSocketServer } from "ws";
import { install, catalog } from "./mastery.js";
import { Match } from "./sim.js";
import { pathToFileURL } from "node:url";

import {teams} from "./squads.js";
const seats = [0, 8, 4, 12, 2, 10, 6, 14, 1, 9, 5, 13, 3, 11, 7, 15];
const validSchool = (n) => Number.isInteger(n) && n >= 0 && n <= 2;
function send(ws, object) {
  if (ws.readyState === 1 && ws.bufferedAmount < 250000)
    ws.send(JSON.stringify(object));
}
export function command(packet) {
  const c = {};
  for (const k of ["x", "z", "ax", "az"])
    c[k] = Number.isFinite(packet[k])
      ? Math.max(-1, Math.min(1, packet[k]))
      : 0;
  for (const k of ["fire", "blink", "nova", "invoke", "crown"])
    c[k] = packet[k] === true;
  c.swap = packet.swap === 1 || packet.swap === -1 ? packet.swap : 0;
  return c;
}
function snapshot(m) {
  let {
    time,
    radius,
    arena,
    alive,
    walls,
    loot,
    fx,
    seals,
    fields,
    hazards,
    pools,
  } = m;
  const mages = m.mages.map(
    ({ source, route, events, runes, countdowns, runeUses, ...a }) => a,
  );
  const shots = m.shots.map(
    ({
      id,
      x,
      z,
      ax,
      az,
      type,
      owner,
      empowered,
      flightArt,
      launchAt,
      tint,
      sigil,
      engraving,
      element,
    }) => ({
      tint,
      sigil,
      engraving,
      element,
      id,
      empowered,
      flightArt,
      launchAt,
      x,
      z,
      ax,
      az,
      type,
      owner: owner.i,
    }),
  );
  return JSON.stringify(
    {
      type: "state", size:m.size,
      time,
      radius,
      arena,
      alive,
      walls,
      loot,
      fx,
      seals,
      fields,
      hazards,
      pools,
      mages,
      shots,
      spellBursts:m.spellBursts,
    },
    (_, v) => (typeof v === "number" ? Math.round(v * 1000) / 1000 : v),
  );
}
export function host() {
  const rooms = new Map();
  const html = readFileSync(new URL("./index.html", import.meta.url));
  const server = createServer((req, res) => {
    const path = req.url.split("?")[0];
    if (/^\/models-[0-9]+\.js$/.test(path) || /^\/plates\/[A-Za-z0-9_-]+\.webp$/.test(path)) {
      try {
        const data = readFileSync(new URL("." + path, import.meta.url));
        res.writeHead(200, {
          "Content-Type": path.endsWith(".webp") ? "image/webp" : "text/javascript",
          "Cache-Control": "no-cache",
        });
        return res.end(data);
      } catch {
        return res.writeHead(404).end();
      }
    }
    if (req.url === "/health") {
      res.writeHead(200, { "Content-Type": "application/json" });
      return res.end('{"moonfall":2}');
    }
    if (
      !["/", "/index.html", "/Moonfall.html"].includes(req.url.split("?")[0])
    ) {
      res.writeHead(404);
      return res.end();
    }
    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-cache",
    });
    res.end(html);
  });
  const sockets = new WebSocketServer({
    server,
    path: "/arena",
    maxPayload: 1024,
    perMessageDeflate: false,
    verifyClient: ({ origin, req }) =>
      !origin ||
      origin === "http://" + req.headers.host ||
      origin === "https://" + req.headers.host,
  });
  const lobby = (r) => {
    for (const [ws, p] of r.users)
      send(ws, {
        type: "lobby",
        id: p.id,
        host: r.users.keys().next().value === ws,
        code: r.code,
        arena: r.arena,
        count: r.users.size, size:r.size,
      });
  };
  function stop(r) {
    rooms.delete(r.code);
    for (const ws of r.users.keys()) ws.close(1000, "Round over");
    r.users.clear();
  }
  sockets.on("connection", (ws) => {
    if (sockets.clients.size > 128) {
      ws.close(1013);
      return;
    }
    let room,
      player,
      rate = 0,
      second = 0;
    const reject = (reason) => {
      send(ws, { type: "error", reason });
      ws.close();
    };
    const idle = setTimeout(() => {
      if (!room) ws.close();
    }, 10000);
    idle.unref();
    ws.on("error", () => ws.terminate());
    ws.on("message", (raw) => {
      let now = performance.now();
      if (now - second >= 1000) {
        rate = 0;
        second = now;
      }
      if (++rate > 100) return reject("Input rate exceeded");
      let msg;
      try {
        msg = JSON.parse(raw);
      } catch {
        return reject("Invalid input");
      }
      if (!msg || typeof msg !== "object") return reject("Invalid message");
      if (!room) {
        if (
          msg.type !== "join" ||
          !validSchool(msg.school) ||
          !validSchool(msg.arena) ||
          typeof msg.code !== "string"
        )
          return reject("Invalid lobby");
        let code = msg.code.toUpperCase();
        if (!code) {
          if (rooms.size >= 24) return reject("Server full");
          do {
            code = randomBytes(3).toString("hex").toUpperCase();
          } while (rooms.has(code));
          rooms.set(code, {
            code,
            arena: msg.arena, size:[1,3].includes(msg.size)?msg.size:0,
            users: new Map(),
            inputs: new Map(),
            created: now,
          });
        }
        let r = rooms.get(code);
        if (!r || r.match || r.users.size >= (r.size*2||16))
          return reject("Room unavailable");
        room = r;
        const schoolId =
          Number.isInteger(msg.schoolId) &&
          schools[msg.schoolId]?.channel === msg.school
            ? msg.schoolId
            : msg.school;
        player = {
          heroId:heroById.has(msg.heroId)?msg.heroId:firstHero(schoolId).id,
          schoolId,
          rig:
            Number.isInteger(msg.rig) && schoolForRig(msg.rig) === schoolId
              ? msg.rig
              : schools[schoolId].rig,
          school: msg.school,
          runes: [0, 1, 2].map((i) =>
            Array.isArray(msg.runes) && catalog.has(msg.runes[i])
              ? msg.runes[i]
              : null,
          ),
          id: (r.size?[0,1,2,3,4,5].slice(0,r.size*2):seats).find((i) => ![...r.users.values()].some((p) => p.id === i)),
          last: now,
        };
        room.users.set(ws, player);
        lobby(room);
        return;
      }
      if (
        msg.type === "start" &&
        !room.match &&
        room.users.keys().next().value === ws
      ) {
        let slots = new Map(
          Array.from(room.users.values(), (p) => [p.id, p.school]),
        );
        room.match = new Match(0, Math.random, room.arena, slots);
        for (const p of room.users.values())
          install(
            Object.assign(room.match.mages[p.id], {
              schoolId: p.schoolId,
              rig: p.rig,
              heroId:p.heroId,name:heroById.get(p.heroId).name,
            }),
            p.runes,
          );
        if(room.size)teams(room.match,room.size);
        room.begin = now + 3000;
        room.frame = 0;
        for (let client of room.users.keys())
          send(client, { type: "starting" });
        return;
      }
      if (msg.type === "input" && room.match) {
        const c = command(msg),
          prev = room.inputs.get(player.id);
        // Preserve short presses received between two authoritative ticks.
        if (prev?.fresh)
          for (const k of ["swap", "blink", "crown", "nova", "invoke", "fire"])
            c[k] ||= prev[k];
        c.fresh = true;
        room.inputs.set(player.id, c);
        player.last = now;
      }
    });
    ws.on("close", () => {
      clearTimeout(idle);
      if (!room || !room.users.delete(ws)) return;
      if (!room.users.size) return stop(room);
      if (!room.match) return lobby(room);
      const a = room.match.mages[player.id];
      if (a.hp) {
        a.human = false;
        a.echo = null;
      }
      room.inputs.delete(player.id);
    });
  });
  const loop = setInterval(() => {
    const now = performance.now();
    for (let r of rooms.values()) {
      const m = r.match;
      if (!m) {
        if (now - r.created > 600000) stop(r);
        continue;
      }
      if (now < r.begin) continue;
      for (const p of r.users.values())
        if (now - p.last > 450) r.inputs.delete(p.id);
      let due = Math.min(6, Math.floor((now - r.begin) * 0.06) - r.frame);
      if (due < 1) continue;
      let broadcast = false;
      while (due-- > 0 && !m.ended) {
        m.tick(1 / 60, r.inputs);
        for (let c of r.inputs.values()) {
          c.fresh = false;
          c.invoke = false;
          c.swap = 0;
        }
        r.frame++;
        if (r.frame % 3 === 0) broadcast = true;
      }
      if (m.ended || broadcast) {
        const state = snapshot(m);
        for (let [ws, p] of r.users) {
          if (ws.readyState !== 1) continue;
          if (ws.bufferedAmount < 160000) ws.send(state);
          let a = m.mages[p.id];
          if (a.events[0]?.t !== p.lastEvent) {
            send(ws, { type: "events", events: a.events });
            p.lastEvent = a.events[0]?.t;
          }
          if (a.place && !p.finished) {
            p.finished = true;
            ws.send(
              JSON.stringify({
                type: "result",
                place: a.place,
                cause: a.cause,
                kills: a.kills,
                damage: a.damage,
                combo: a.combo,
                level: a.level,
                time: m.time,
              }),
            );
          }
        }
        if (m.ended || Array.from(r.users.values()).every((p) => p.finished))
          stop(r);
      }
    }
  }, 1000 / 60);
  server.on("close", () => clearInterval(loop));
  return { server, rooms, sockets };
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const port = Number(process.env.PORT || 8080);
  host().server.listen(port, () =>
    console.log("Moonfall listening on port", port),
  );
}
