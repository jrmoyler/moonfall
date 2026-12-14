import { RootcauseWasm } from "../repos/rootcause/pkg/rootcause.mjs";
import fs from "node:fs";
let wasm = await RootcauseWasm.init();
wasm.eval(
  'units("m"); seed(42); target("threejs"); fern = understory("fern", height=1.2)',
);
fs.writeFileSync("assets/fern.glb", wasm.exportBytes("fern", "glb"));
