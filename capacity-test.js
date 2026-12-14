import { host } from "./server.js";
import { WebSocket } from "ws";
import assert from "node:assert/strict";
import { once } from "node:events";
const { server, sockets, rooms } = host();
server.listen(0, "127.0.0.1");
await once(server, "listening");
const timer = setTimeout(() => {
  console.error("Capacity timeout");
  process.exit(1);
}, 150000);
const players = [];
async function join(code, index) {
  const ws = new WebSocket(
    "ws://127.0.0.1:" + server.address().port + "/arena",
  );
  let reports = 0;
  let lobby, finish;
  const ready = new Promise((r) => (lobby = r));
  const result = new Promise((r) => (finish = r));
  ws.on("message", (bytes) => {
    const m = JSON.parse(bytes);
    if (m.type === "lobby") lobby(m.code);
    if (m.type === "error") lobby("full");
    if (m.type === "state") {
      reports++;
      ws.send(
        JSON.stringify({
          type: "input",
          fire: true,
          blink: reports % 101 === 1,
          nova: reports % 151 === 80,
          swap: reports % 23 === 5 ? 1 : 0,
          crown: reports % 3 === 0,
          x: Math.sin(index * 2.1 + reports / 40),
          z: Math.cos(index * 2.1 + reports / 40),
        }),
      );
    }
    if (m.type === "result") finish(m.place);
  });
  await once(ws, "open");
  ws.send(JSON.stringify({ type: "join", code, arena: 2, school: index % 3 }));
  players.push({ ws, result });
  return ready;
}
try {
  const code = await join("", 0);
  await Promise.all(Array.from({ length: 15 }, (_, i) => join(code, i + 1)));
  assert.equal(await join(code, 16), "full");
  players[0].ws.send(JSON.stringify({ type: "start" }));
  const ranks = await Promise.all(players.slice(0, 16).map((p) => p.result));
  assert.deepEqual(
    ranks.sort((a, b) => a - b),
    Array.from({ length: 16 }, (_, i) => i + 1),
  );
  assert.equal(rooms.size, 0);
  console.log(
    "16 local WebSocket clients completed Caldera with scripted inputs. All 16 placements unique. Client 17 rejected and room released.",
  );
} finally {
  clearTimeout(timer);
  for (let s of sockets.clients) s.terminate();
  server.close();
}
