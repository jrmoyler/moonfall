// Run with node pack-mages.mjs <Aetherion checkout>/game/public/assets/characters
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import {
  prune,
  resample,
  textureCompress,
  meshopt,
  simplify,
  weld,
} from "@gltf-transform/functions";
import { MeshoptEncoder, MeshoptSimplifier } from "meshoptimizer";
import sharp from "sharp";
await Promise.all([MeshoptEncoder.ready, MeshoptSimplifier.ready]);
const io = new NodeIO()
  .registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({ "meshopt.encoder": MeshoptEncoder });
const monsters = ["drake-oath-01", "spider", "wraith-oath-09"];
for (const id of [
  ...Array.from({ length: 15 }, (_, i) => String(i + 1).padStart(2, "0")),
  ...monsters,
]) {
  const beast = monsters.includes(id);
  const doc = await io.read(
    process.argv[2] +
      (beast
        ? "/../creatures/" + id + ".glb"
        : "/oath-" + id + "-sorcerer.glb"),
  );
  for (const a of doc.getRoot().listAnimations())
    if (
      !beast &&
      ![
        "idle_combat",
        "run",
        "cast_projectile",
        "cast_aoe",
        "hit",
        "death",
        "strafe_l",
        "strafe_r",
        "backpedal",
      ].includes(a.getName())
    )
      a.dispose();
  await doc.transform(
    prune(),
    resample(),
    weld(),
    simplify({ simplifier: MeshoptSimplifier, ratio: 0.5, error: 0.003 }),
    textureCompress({
      encoder: sharp,
      resize: [512, 512],
      targetFormat: "webp",
      quality: 85,
    }),
    meshopt({ encoder: MeshoptEncoder, level: "medium" }),
  );
  await io.write("assets/" + (beast ? id : "mage" + id) + ".glb", doc);
}
