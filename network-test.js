import { host, command } from "./server.js";
import { WebSocket } from "ws";
import assert from "node:assert/strict";
import { once } from "node:events";
const { server, rooms, sockets } = host();
server.listen(0, "127.0.0.1");
await once(server, "listening");
const timeout = setTimeout(() => {
  console.error("Test timed out");
  process.exit(1);
}, 24000);
function join(code = "", school = 0, size=0) {
  const socket = new WebSocket(
    "ws://127.0.0.1:" + server.address().port + "/arena",
  );
  const inbox = [];
  socket.sendJSON = (o) => socket.send(JSON.stringify(o));
  socket.on("open", () =>
    socket.sendJSON({
      type: "join", size,
      school,
      schoolId: 4,
      rig: 14,
      heroId: school === 1 ? "B14_09" : "invalid",
      arena: 2,
      code,
      runes: ["invalid", { rank: 5 }, "codex/absence"],
    }),
  );
  socket.on("message", (bytes) => inbox.push(JSON.parse(bytes)));
  socket.next = async (type) => {
    while (true) {
      const idx = inbox.findIndex((m) => m.type === type);
      if (idx >= 0) return inbox.splice(idx, 1)[0];
      await once(socket, "message");
    }
  };
  return socket;
}
try {
  assert.equal(command({ x: 10 }).x, 1);
  assert.equal(command({ az: Infinity }).az, 0);
  for(const size of [1,3]){
    const captain=join("",0,size);
    const info=await captain.next("lobby");
    assert.equal(info.size,size);
    const party=[captain];
    for(let i=1;i<size*2;i++){
      const guest=join(info.code);
      assert.equal((await guest.next("lobby")).id,i);
      party.push(guest);
    }
    assert.equal((await join(info.code).next("error")).reason,"Room unavailable");
    captain.sendJSON({type:"start"});
    await captain.next("starting");
    const active=rooms.get(info.code);
    active.begin=performance.now()-60;
    const frame=await captain.next("state");
    assert.equal(frame.size,size);
    assert.equal(frame.mages.length,size*2);
    const g=active.match;
    for(const m of g.mages.filter(a=>a.side===1)){
      g.hurt(m,5000,g.me);
      if(!g.ended)assert.equal(m.place,0);
    }
    for(const [i,client] of party.entries())assert.equal((await client.next("result")).place,1+i%2);
  }
  console.log("Private 1v1 and 3v3 seats, capacity, state and all results passed");
  const a = join(),
    lobby = await a.next("lobby"),
    b = join(lobby.code, 1);
  assert(lobby.host);
  assert.equal((await b.next("lobby")).id, 8);
  assert.equal((await a.next("lobby")).count, 2);
  b.sendJSON({ type: "start" });
  await new Promise((r) => setTimeout(r, 100));
  let room = rooms.get(lobby.code);
  assert(!room.match);
  a.sendJSON({ type: "start" });
  await b.next("starting");
  const late = join(lobby.code);
  assert.equal((await late.next("error")).reason, "Room unavailable");
  const x = await a.next("state"),
    y = await b.next("state");
  assert.deepEqual(x, y);
  assert.equal(x.mages[0].schoolId, 0);
  assert.equal(x.mages[0].rig, 1);
  assert.equal(x.mages[8].schoolId, 4);
  assert.equal(x.mages[8].rig, 14);
  assert.equal(x.mages[8].heroId, "B14_09");
  assert.equal(x.mages[0].heroId, "B14_02");
  assert.equal(x.mages[0].rune, null);
  assert.equal(x.mages[8].rune, null);
  room.match.mages[8].charge = 25;
  assert.equal(x.mages.filter((m) => m.human).length, 2);
  b.sendJSON({
    type: "input",
    fire: true,
    invoke: true,
    swap: 1,
    z: 1,
    hp: 9999,
    damage: 9999,
  });
  let state;
  do {
    state = await a.next("state");
  } while (state.mages[8].type !== 2);
  assert.equal(state.mages[8].gesture.shape, state.mages[8].rune.shape);
  assert.equal(state.mages[8].rune.rank, 1);
  assert.equal(state.mages[8].rune.uid, "codex/absence");
  assert(
    state.shots.some((s) => s.owner === 8 && s.element === "void" && s.tint),
  );
  assert(state.mages[8].hp <= 110);
  assert(state.mages[8].z > -25);
  assert(state.shots.some((s) => s.owner === 8));
  room.match.mages
    .filter((m) => m.i !== 8)
    .forEach((m) => room.match.hurt(m, 999, room.match.mages[8]));
  assert.equal((await a.next("result")).place, 16);
  assert.equal((await b.next("result")).place, 1);
  assert.equal(rooms.size, 0);
  const c = join(),
    d = join((await c.next("lobby")).code);
  await d.next("lobby");
  c.close();
  assert((await d.next("lobby")).host);
  d.close();
  console.log(
    "WebSocket rooms verified: host control, shared state, input bounds, cast, school change, placements, cleanup, host migration",
  );
} finally {
  clearTimeout(timeout);
  for (let s of sockets.clients) s.terminate();
  server.close();
}
