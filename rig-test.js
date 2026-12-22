import fs from "node:fs";
import assert from "node:assert/strict";

const parse = (name) => {
  const blob = fs.readFileSync("assets/" + name + ".glb");
  assert.equal(blob.toString("ascii", 0, 4), "glTF");
  assert.equal(blob.readUInt32LE(8), blob.length);
  return JSON.parse(blob.toString("utf8", 20, 20 + blob.readUInt32LE(12)));
};
for (let i = 1; i <= 18; i++) {
  const name =
    i <= 15
      ? "mage" + String(i).padStart(2, "0")
      : ["drake-oath-01", "spider", "wraith-oath-09"][i - 16];
  const asset = parse(name);
  assert(
    asset.nodes.some((n) => n.skin !== undefined && n.mesh !== undefined),
    name,
  );
  assert(asset.images.length > 0, name);
  const clips =
    i <= 15
      ? "idle_combat cast_projectile cast_aoe strafe_l strafe_r backpedal"
      : "idle walk attack roar";
  for (const clip of (clips + " run hit death").split(" ")) {
    assert(
      asset.animations.some((a) => a.name === clip && a.channels.length),
      name + " " + clip,
    );
  }
}
for (let i = 0; i < 3; i++) {
  const hat = parse("cowl" + i);
  assert.match(hat.asset.generator, /Blender/);
  // One shared trim-sheet material, with a mesh per level of detail.
  assert.deepEqual(hat.materials.map((m) => m.name), ["Moonloom"]);
  assert.deepEqual(hat.meshes[0].primitives.map((p) => p.extras.lod), [0, 1, 2]);
}
console.log(
  "15 sorcerer rigs, three Warden rigs, 156 animation clips and three Blender hats verified",
);
