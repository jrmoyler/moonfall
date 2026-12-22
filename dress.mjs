// node dress.mjs   Packs forge.py, forge-armor.py and forge-sheet.py output
// (frames/forge) into assets/cowl0-2.glb and assets/raiment.glb.
// raiment.glb carries the only copy of the Moonloom sheet. Every other GLB
// names the same material and world.js binds the shared instance to it.
import fs from "node:fs";
import sharp from "sharp";
import { Document } from "@gltf-transform/core";
import { EXTTextureWebP } from "@gltf-transform/extensions";
import { io, lift, reduce, cleanFaces, addPiece, finish } from "./loom.mjs";
const from = "frames/forge/";
export function loomMaterial(doc) {
  return doc
    .createMaterial("Moonloom")
    .setExtras({ sheet: "raiment" })
    .setDoubleSided(true);
}
// The reader replaces the exporter's name, so take it from the raw header.
const tool = (path) => {
  const b = fs.readFileSync(path);
  return JSON.parse(b.toString("utf8", 20, 20 + b.readUInt32LE(12))).asset.generator;
};
for (const file of ["cowl0", "cowl1", "cowl2", "raiment"]) {
  const source = await io.read(from + file + ".glb"),
    doc = new Document();
  doc.getRoot().getAsset().generator =
    tool(from + file + ".glb") + " / Moonfall dress.mjs";
  doc.createBuffer();
  const scene = doc.createScene(file),
    material = loomMaterial(doc);
  if (file === "raiment") {
    doc.createExtension(EXTTextureWebP).setRequired(true);
    const texture = async (name, quality, size = 1024) =>
      doc
        .createTexture(name)
        .setMimeType("image/webp")
        .setImage(
          await sharp(from + name + ".png")
            .resize(size, size)
            .webp({ quality, effort: 6, smartSubsample: true })
            .toBuffer(),
        );
    const orm = await texture("orm", 82);
    material
      .setBaseColorTexture(await texture("base", 84))
      .setNormalTexture(await texture("normal", 86))
      .setMetallicRoughnessTexture(orm)
      .setOcclusionTexture(orm)
      .setEmissiveTexture(await texture("glow", 80, 256))
      .setEmissiveFactor([0.55, 0.55, 0.55]);
  }
  for (const node of source.getRoot().listNodes()) {
    if (!node.getMesh()) continue;
    const geo = lift(node.getMesh().listPrimitives()[0]);
    geo.faces = cleanFaces(geo.faces, geo.position);
    const total = geo.faces.length / 3,
      scale = file === "raiment" ? 1 : 2,
      mesh = doc.createMesh(node.getName());
    const lods = [
      geo.faces,
      reduce(geo.faces, geo, total * 0.5),
      reduce(geo.faces, geo, total * 0.25),
    ];
    delete geo.tangent;
    console.log(
      node.getName(),
      ...addPiece(doc, mesh, material, geo, lods, scale),
    );
    scene.addChild(
      doc.createNode(node.getName()).setMesh(mesh).setScale([scale, scale, scale]),
    );
  }
  finish(doc);
  await io.write("assets/" + file + ".glb", doc);
  console.log(file, fs.statSync("assets/" + file + ".glb").size >> 10, "KB");
}
