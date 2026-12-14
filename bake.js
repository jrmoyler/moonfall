import initJ from "jolt-physics";
import { init, NavMeshQuery } from "recast-navigation";
import { generateSoloNavMesh } from "recast-navigation/generators";
import fs from "node:fs";
const J = await initJ(),
  s = new J.JoltSettings(),
  f = new J.ObjectLayerPairFilterTable(1),
  bp = new J.BroadPhaseLayerInterfaceTable(1, 1);
f.EnableCollision(0, 0);
bp.MapObjectToBroadPhaseLayer(0, new J.BroadPhaseLayer(0));
s.mObjectLayerPairFilter = f;
s.mBroadPhaseLayerInterface = bp;
s.mObjectVsBroadPhaseLayerFilter = new J.ObjectVsBroadPhaseLayerFilterTable(
  bp,
  1,
  f,
  1,
);
const world = new J.JoltInterface(s),
  b = world.GetPhysicsSystem().GetBodyInterface();
function box(x, y, z, w, h, d, dynamic) {
  let body = b.CreateBody(
    new J.BodyCreationSettings(
      new J.BoxShape(new J.Vec3(w, h, d), 0.02, null),
      new J.RVec3(x, y, z),
      new J.Quat(0, 0, 0, 1),
      dynamic ? J.EMotionType_Dynamic : J.EMotionType_Static,
      0,
    ),
  );
  b.AddBody(body.GetID(), J.EActivation_Activate);
  return body;
}
box(0, -1, 0, 20, 1, 20, false);
const pieces = Array.from({ length: 16 }, (_, i) => {
  let x = (i % 2) - 0.5,
    z = ((i >> 1) % 2) - 0.5,
    p = box(x * 0.62, 0.33 + 0.62 * (i >> 2), z * 0.62, 0.3, 0.3, 0.3, true);
  p.SetLinearVelocity(
    new J.Vec3(x * (3 + i * 0.3), 2 + i * 0.15, z * (4 + i * 0.24)),
  );
  p.SetAngularVelocity(new J.Vec3(i, 3, -6));
  return p;
});
let frames = [];
for (let i = 0; i < 54; i++) {
  world.Step(1 / 30, 2);
  frames.push(
    pieces.map((p) => {
      let v = p.GetPosition(),
        q = p.GetRotation();
      return [
        v.GetX(),
        v.GetY(),
        v.GetZ(),
        q.GetX(),
        q.GetY(),
        q.GetZ(),
        q.GetW(),
      ].map((x) => +x.toFixed(3));
    }),
  );
}
await init();
const pillars = [],
  spawns = [],
  pos = [],
  idx = [];
for (let i = 0; i < 16; i++) {
  let a = (i * Math.PI) / 8;
  spawns.push([25 * Math.sin(a), 25 * Math.cos(a)]);
  let d = i % 2 ? 19 : 10;
  pillars.push([d * Math.sin(a + 0.15), d * Math.cos(a + 0.15)]);
}
for (let x = -32; x < 32; x++)
  for (let z = -32; z < 32; z++) {
    if (
      Math.hypot(x + 0.5, z + 0.5) > 32 ||
      pillars.some(([a, c]) => Math.hypot(x + 0.5 - a, z + 0.5 - c) < 1.6)
    )
      continue;
    let i = pos.length / 3;
    pos.push(x, 0, z, x, 0, z + 1, x + 1, 0, z + 1, x + 1, 0, z);
    idx.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
const { navMesh } = generateSoloNavMesh(
  new Float32Array(pos),
  new Uint32Array(idx),
  { cs: 0.25, ch: 0.2, walkableRadius: 2, walkableHeight: 6, walkableClimb: 2 },
);
let query = new NavMeshQuery(navMesh);
let routes = spawns.map(([x, z]) =>
  query
    .computePath({ x, y: 0, z }, { x: 0, y: 0, z: 0 })
    .path.map((p) => [p.x, p.z]),
);
console.log(
  routes.map((r) => r.length),
  frames[30][0],
);
fs.writeFileSync(
  "baked.json",
  JSON.stringify({ frames, pillars, spawns, routes }),
);
