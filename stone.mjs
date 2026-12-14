import { buildFamily } from "./src/families/index.ts";
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";
import fs from "node:fs";
globalThis.FileReader = class {
  async readAsArrayBuffer(b) {
    this.result = await b.arrayBuffer();
    this.onloadend();
  }
};
const { root } = buildFamily("boulder", {
  seed: 226,
  height: 1.4,
  width: 2.35,
  depth: 1.55,
  angularity: 0.84,
  lean: 0.18,
  mossCoverage: 0.64,
  "color.stone": "#294361",
  "color.moss": "#258988",
});
fs.writeFileSync(
  "game/assets/moss.glb",
  new Uint8Array(await new GLTFExporter().parseAsync(root, { binary: true })),
);
