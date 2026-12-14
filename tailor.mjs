// Rebuild with node tailor.mjs <folder of unmodified pack-mages.mjs outputs> assets
// Aetherion animation, upper body, head and skeleton retained. New geometry
// is authored in metre space then transformed through each joint's bind matrix.
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { MeshoptDecoder, MeshoptEncoder } from "meshoptimizer";
import * as T from "three";
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready]);
const io = new NodeIO()
  .registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({
    "meshopt.decoder": MeshoptDecoder,
    "meshopt.encoder": MeshoptEncoder,
  });
for (let k = 1; k <= 15; k++) {
  const name = "mage" + String(k).padStart(2, "0");
  const d = await io.read(process.argv[2] + "/" + name + ".glb");
  if (
    d
      .getRoot()
      .listMaterials()
      .some((m) => m.getName() === "Vesper brocade")
  )
    throw new Error("Use original pack-mages.mjs input, not a tailored GLB");
  const r = d.getRoot(),
    s = r.listSkins()[0],
    j = s.listJoints(),
    mesh = r.listMeshes()[0];
  const pos = (n) =>
    new T.Vector3().setFromMatrixPosition(
      new T.Matrix4().fromArray(
        j.find((a) => a.getName() == n).getWorldMatrix(),
      ),
    );
  const adj = new T.Matrix4()
    .fromArray(j[0].getWorldMatrix())
    .multiply(
      new T.Matrix4().fromArray(s.getInverseBindMatrices().getElement(0, [])),
    );
  const hip = pos("hips"),
    h = hip.y;
  const V = T.Vector3,
    C = T.Color,
    { sin, cos, abs, PI } = Math;
  const palette = [
    "194880",
    "407a83",
    "9c3824",
    "382b67",
    "347058",
    "723458",
    "07546c",
    "643030",
    "51596b",
    "20413e",
    "672661",
    "704523",
    "205fa0",
    "217672",
    "3d354a",
  ];
  const cloth = new C("#" + palette[k - 1]);
  const gold = new C(["#ce8d42", "#e2bf83", "#bebacc"][k % 3]);
  const night = new C("#231c32");
  const trim = new C(["#92ebff", "#ffbb64", "#dab0ff"][k % 3]);
  const index = (n) => {
    let i = j.findIndex((x) => x.getName() == n);
    if (i < 0) throw Error(n);
    return i;
  };
  // Cut the original skirt/pants below the girdle. Keep hands, cuffs and fingers.
  const inv = adj.clone().invert();
  for (const p of mesh.listPrimitives()) {
    // The old broad poncho and piping cover the entire new cuirass.
    if (
      k === 3 &&
      ["reconstructed-navy", "reconstructed-copper"].includes(
        p.getMaterial().getName(),
      )
    ) {
      mesh.removePrimitive(p);
      p.dispose();
      continue;
    }
    const a = p.getAttribute("POSITION"),
      id = p.getIndices();
    const keep = Array.from({ length: a.getCount() }, (_, i) => {
      const v = new V().fromArray(a.getElement(i, [])).applyMatrix4(adj);
      return v.y > h * 1.036 || (v.y > h * 0.75 && abs(v.x) > h * 0.315);
    });
    const ids = id.getArray(),
      out = [];
    for (let i = 0; i < ids.length; i += 3)
      if (keep[ids[i]] || keep[ids[i + 1]] || keep[ids[i + 2]])
        out.push(ids[i], ids[i + 1], ids[i + 2]);
    if (!out.length) {
      mesh.removePrimitive(p);
      p.dispose();
    } else id.setArray(new ids.constructor(out));
  }
  const groups = [0, 1, 2].map((i) => ({
    v: [],
    color: [],
    faces: [],
    joints: [],
    weights: [],
  }));
  const single = (b) => [
    [index(b), 0, 0, 0],
    [255, 0, 0, 0],
  ];
  function blend(a, b, t) {
    const f = Math.round(255 * T.MathUtils.clamp(t, 0, 1));
    return [
      [index(a), index(b), 0, 0],
      [255 - f, f, 0, 0],
    ];
  }
  const waist = single("hips");
  function grid(slot, rows, columns, fn) {
    const g = groups[slot],
      start = g.v.length / 3;
    for (let row = 0; row <= rows; row++)
      for (let col = 0; col <= columns; col++) {
        const [v, c, [joint, w]] = fn(row / rows, col / columns, row, col);
        g.v.push(...v.applyMatrix4(inv).toArray());
        g.color.push(
          ...c.toArray().map((y) => Math.round(Math.min(1, y) * 255)),
          255,
        );
        g.joints.push(...joint);
        g.weights.push(...w);
        if (row && col) {
          let i = start + row * (columns + 1) + col;
          g.faces.push(
            i - columns - 2,
            i - columns - 1,
            i,
            i - columns - 2,
            i,
            i - 1,
          );
        }
      }
  }
  function lathe(slot, rows, steps, fn) {
    grid(slot, rows, steps, (u, v, row, col) => {
      const a = v * 2 * PI;
      const [center, rx, rz, color, joints, rotation] = fn(u, a, row, col);
      const offset = new V(sin(a) * rx * h, 0, cos(a) * rz * h);
      if (rotation) offset.applyQuaternion(rotation);
      return [center.add(offset), color, joints];
    });
  }
  // Ascending profiles. Inverted cone chamfers catch the rim light.
  for (const side of ["L", "R"]) {
    const thigh = "thigh." + side,
      shin = "shin." + side,
      foot = "foot." + side;
    const knee = pos(shin),
      ankle = pos(foot),
      top = pos(thigh);
    const cut = [
      [0, 0.072],
      [0.11, 0.076],
      [0.24, 0.073],
      [0.34, 0.088],
      [0.54, 0.105],
      [0.75, 0.094],
      [0.84, 0.087],
      [0.98, 0.095],
      [1.04, 0.088],
    ];
    lathe(0, cut.length - 1, 20, (_, a, i) => {
      let [t, r] = cut[i];
      return [
        knee.clone().lerp(top, t),
        r * 0.81,
        r * 0.87,
        night,
        blend(shin, thigh, t * 6 + 0.4),
      ];
    });
    const boot = [
      [0, 0.073, 0.135, 0.073],
      [0.018, 0.075, 0.139, 0.073],
      [0.033, 0.076, 0.135, 0.073],
      [0.05, 0.073, 0.135, 0.073],
      [0.078, 0.068, 0.123, 0.063],
      [0.099, 0.065, 0.098, 0.044],
      [0.124, 0.06, 0.073, 0.014],
      [0.15, 0.064, 0.067, 0],
      [0.179, 0.062, 0.07, 0],
    ];
    lathe(0, boot.length - 1, 22, (_, a, i) => {
      const [y, x, z, shift] = boot[i];
      return [
        new V(ankle.x, h * y, ankle.z + shift * h),
        x * (1 + 0.09 * cos(a)),
        z,
        i === 2 ? gold : night,
        single(foot),
      ];
    });
    const bootplate = [
      [0.06, 0.064],
      [0.13, 0.078],
      [0.21, 0.072],
      [0.38, 0.079],
      [0.66, 0.097],
      [0.72, 0.091],
      [0.76, 0.1],
      [0.85, 0.098],
      [0.93, 0.082],
      [1, 0.083],
      [1.09, 0.091],
    ];
    lathe(1, bootplate.length - 1, 24, (_, a, i) => {
      const [t, r] = bootplate[i];
      const face = Math.max(0, cos(a)) ** 10;
      const c = [1, 6, 10].includes(i)
        ? gold
        : cloth.clone().multiplyScalar(0.24 + 0.48 * face);
      return [
        ankle.clone().lerp(knee, t),
        r * 0.92,
        r * (0.92 + 0.14 * face),
        c,
        blend(shin, thigh, (t - 0.86) * 2),
      ];
    });
    // Articulated gauntlets with graduated scales
    const fore = "forearm." + side,
      hand = "hand." + side;
    const q = new T.Quaternion().setFromUnitVectors(
      new V(0, 1, 0),
      pos(fore).sub(pos(hand)).normalize(),
    );
    for (let l = 0; l < 3; l++) {
      lathe(1, 4, 20, (u, a, i) => {
        const t = l * 0.22 + 0.06 + u * 0.24,
          r = 0.069 + 0.009 * l + 0.014 * u + 0.009 * cos(a * 5 + k) * u;
        return [
          pos(hand).lerp(pos(fore), t),
          r,
          r,
          i === 4 ? gold : i === 3 ? trim : cloth.clone().multiplyScalar(0.65),
          single(fore),
          q,
        ];
      });
    }
  }
  // Fluted doublet and articulated side panels. Inner limbs use shared hip
  // weights at the crotch, outer folds follow the near knee in full stride.
  const panels = [6, 8, 10, 12, 8][(k - 1) % 5],
    variant = Math.floor((k - 1) / 5);
  const baseY = [0.49, 0.37, 0.57][variant];
  function bell(u, a, layer = 0) {
    const edge = 0.45 + 0.55 * cos(a * panels);
    const y =
      1.067 -
      u * (1.067 - baseY - 0.12 * layer) +
      u * u * (0.052 * edge + 0.078 * cos(a) + 0.038 * sin(a * 3 + k));
    const r =
      0.209 -
      0.045 * Math.max(0, cos(a)) ** 12 +
      0.045 * sin(u * PI) +
      u * (0.078 + 0.014 * variant) +
      (0.006 + 0.017 * u) * cos(a * panels) +
      layer * 0.014;
    const v = new V(h * r * sin(a), h * y, h * (r * 0.92 * cos(a) - 0.022 * u));
    const bone = sin(a) > 0 ? "thigh.L" : "thigh.R";
    return [
      v,
      blend("hips", bone, Math.min(1, u * 1.4) * (0.34 + 0.57 * abs(sin(a)))),
    ];
  }
  for (let layer = 0; layer < 2; layer++) {
    grid(0, 13, panels * 8, (t, v, i) => {
      const a = v * 2 * PI,
        [p, w] = bell(1 - t, a, layer);
      return [
        p,
        cloth
          .clone()
          .multiplyScalar(
            (layer ? 0.89 : 0.5) + 0.19 * cos(a * panels) + 0.18 * t,
          ),
        w,
      ];
    });
    grid(1, 2, panels * 8, (t, v) => {
      const a = v * 2 * PI,
        [p, w] = bell(0.947 + 0.049 * t, a, layer);
      p.add(new V(sin(a), 0, cos(a)).multiplyScalar(h * 0.005));
      return [p, t === 0.5 ? gold : gold.clone().multiplyScalar(0.4), w];
    });
    for (let l = 0; l < panels; l++) {
      grid(1, 10, 2, (u, v) => {
        const a = ((l + 0.5 + (v - 0.5) * 0.095) * 2 * PI) / panels,
          [p, w] = bell(0.18 + 0.79 * u, a, layer);
        p.add(new V(sin(a), 0, cos(a)).multiplyScalar(h * 0.005));
        return [p, gold, w];
      });
    }
  }
  // Front stole, point-cut edge, inlaid hourglass
  grid(0, 22, 12, (u, v, i, c) => {
    let x = v * 2 - 1;
    let p = new V(
      0.082 * x * (1 + 0.4 * u),
      1.06 - u * (0.79 - 0.14 * abs(x)),
      0.238 + 0.107 * sin(u * PI * 0.76) + 0.016 * cos(x * PI * 2),
    ).multiplyScalar(h);
    return [p, c === 0 || c === 12 || i === 22 ? gold : night, waist];
  });
  for (const sign of [-1, 1]) {
    grid(2, 18, 1, (u, v) => {
      const motif = [
        abs(sin(PI * u * 2)),
        abs(1 - 2 * u),
        abs(cos(PI * u * 3)) * 0.8,
        Math.sqrt(Math.max(0, 1 - (u * 2 - 1) ** 2)),
        0.5 + 0.5 * sin(PI * u * 4),
      ][(k - 1) % 5];
      const x = sign * (0.013 * v + 0.048 * motif);
      return [
        new V(x, 0.92 - 0.47 * u, 0.368 - 0.053 * (1 - u) ** 2).multiplyScalar(
          h,
        ),
        trim,
        waist,
      ];
    });
  }
  lathe(1, 6, 56, (t, a, i) => {
    const r = 0.252 + 0.007 * sin(PI * t) + 0.019 * (1 - t);
    return [
      new V(0, h * (0.945 + t * 0.14 + 0.033 * abs(sin(a))), 0),
      r,
      r * 0.89,
      i === 0 || i === 6 ? gold : i === 3 ? cloth : night,
      waist,
    ];
  });
  for (let i = 0; i < 8; i++) {
    const a = (i * PI) / 4;
    for (const gem of [false, true]) {
      const center = new V(
        0.274 * sin(a),
        1.01 + 0.033 * abs(sin(a)),
        0.241 * cos(a),
      ).multiplyScalar(h);
      grid(gem ? 2 : 1, 2, 6, (u, v) => {
        const r = h * (gem ? 0.032 : 0.049) * (i === 0 ? 1.4 : 1);
        return [
          center
            .clone()
            .add(
              new V(
                (u - 0.5) * 0.03,
                cos(v * PI * 2) * sin(u * PI) * r,
                sin(v * PI * 2) * sin(u * PI) * r,
              ).applyAxisAngle(new V(0, 1, 0), a - PI / 2),
            ),
          gem ? trim : gold,
          waist,
        ];
      });
    }
  }
  for (const [i, g] of groups.entries()) {
    const geo = new T.BufferGeometry()
      .setAttribute("position", new T.Float32BufferAttribute(g.v, 3))
      .setIndex(g.faces);
    geo.computeVertexNormals();
    const mat = d
      .createMaterial(["Vesper brocade", "Chased alloy", "Enamel"][i])
      .setMetallicFactor([0.05, 0.69, 0.32][i])
      .setRoughnessFactor([0.7, 0.32, 0.29][i])
      .setDoubleSided(true);
    if (i === 2)
      mat.setEmissiveFactor(trim.clone().multiplyScalar(0.33).toArray());
    const p = d.createPrimitive().setMaterial(mat);
    const attr = (type, a, n = false) =>
      d
        .createAccessor()
        .setBuffer(r.listBuffers()[0])
        .setType(type)
        .setArray(a)
        .setNormalized(n);
    p.setAttribute("POSITION", attr("VEC3", new Float32Array(g.v)))
      .setAttribute("NORMAL", attr("VEC3", geo.attributes.normal.array))
      .setAttribute("COLOR_0", attr("VEC4", new Uint8Array(g.color), true))
      .setAttribute("JOINTS_0", attr("VEC4", new Uint8Array(g.joints)))
      .setAttribute("WEIGHTS_0", attr("VEC4", new Uint8Array(g.weights), true))
      .setIndices(attr("SCALAR", new Uint16Array(g.faces)));
    mesh.addPrimitive(p);
  }
  await io.write((process.argv[3] || "assets") + "/" + name + ".glb", d);
  console.log(
    name,
    groups.map((g) => g.faces.length / 3),
  );
}
