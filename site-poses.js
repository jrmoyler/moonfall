import * as T from "three";

// Rows follow the supplied illustrations, left to right. One hex digit per
// panel describes the intensity of the moving assembly or discharge (0–15).
// Keep focus height and material separate from the track: a rising wall and
// a descending supply pod can both reach their brightest point on impact.
const tracks = {
  B01_09: ["0122348bf9632100", "spring", 0xc2ff62, 0.29],
  B02_01: ["000157bff9521000", "dust", 0xd1ae85, 0.24],
  B02_02: ["01259bcffc852100", "fire", 0xff7814, 0.26],
  B02_03: ["01248eaff9621100", "ice", 0x8beeff, 0.32],
  B02_04: ["001236bffd412100", "arc", 0x95deff, 1.36],
  B02_05: ["001478cfed752100", "spray", 0xb0fe38, 0.26],
  B02_06: ["001469aefb621110", "sink", 0xb556ff, 0.36],
  B02_07: ["001347adfed51000", "ward", 0x64deff, 0.29],
  B02_08: ["001358bfff731000", "shot", 0xff8a21, 0.81],
  B02_09: ["0012379efa421000", "blast", 0xff8e22, 0.8],
  B03_07: ["0135689cfb653100", "storm", 0x917aff, 0.55],
  B03_08: ["7854359bf6432567", "shell", 0xffdb85, 0.24],
  B03_09: ["01458aefeb742100", "sink", 0xd576ff, 0.33],
  B07_01: ["00222345fa643210", "crystal", 0xd69aff, 0.86],
  B07_02: ["00411344be963210", "stone", 0xb6a08f, 0.87],
  B07_03: ["0047348ef9311000", "blast", 0x69eaff, 0.82],
  B07_04: ["0034248ffa321100", "coins", 0xffc24d, 0.78],
  B07_05: ["00421335ab753100", "twig", 0x86c63e, 0.65],
  B07_06: ["00333558fd642100", "stone", 0xffad46, 0.88],
  B07_07: ["00521759fa654210", "crystal", 0x75f8ff, 1.22],
  B07_08: ["00322434ad743210", "stone", 0x92847d, 1.04],
  B07_09: ["00311347ce754210", "twig", 0xcc8353, 0.84],
  B11_01: ["014d4cffb8621100", "lift", 0x74eaff, 0.29],
  B11_02: ["024457df99544332", "portal", 0xcf71ff, 0.85],
  B11_03: ["0259ccffb7542100", "rush", 0xffb338, 0.36],
  B11_04: ["014b8aceec632100", "lift", 0x6affc2, 0.24],
  B11_05: ["035678b997aba987", "lift", 0x5aeaff, 0.29],
  B11_06: ["035a975ae9942111", "tether", 0x5defff, 0.99],
  B11_07: ["1479f74b63211110", "blink", 0xcb7eff, 0.98],
  B11_08: ["025a6897b8542321", "shell", 0x8ef6d1, 0.3],
  B11_09: ["00249fc835322140", "spray", 0xd88cff, 0.86],
  B15_01: ["035677a9f79d7410", "shell", 0x7edfff, 0.25],
  B15_02: ["13468afcd9753100", "flame", 0xff6729, 0.28],
  B15_03: ["13467ad8867f9321", "ice", 0x95efff, 0.29],
  B15_04: ["124467e9975f6310", "storm", 0x87deff, 0.87],
  B15_05: ["134568dde79f5210", "mirror", 0xdc73ff, 0.84],
  B15_06: ["125689fa878ec310", "ward", 0xffdb83, 0.24],
  B15_07: ["124466dca7754210", "thorn", 0x8ee641, 0.24],
  B15_08: ["123567bdc86f5310", "mirror", 0xffcd63, 0.85],
  B15_09: ["124455d6786cb410", "stone", 0xab907e, 0.83],
  B16_01: ["124567afcf545861", "shot", 0x58eaff, 1.4],
  B16_02: ["12345679df467421", "shot", 0xff6926, 1.33],
  B16_03: ["1345568add755960", "ice", 0x75dfff, 1.22],
  B16_04: ["0234559eff755620", "arc", 0x6acfff, 1.38],
  B16_05: ["123457b9ef555630", "shot", 0xe163ff, 1.22],
  B16_06: ["135556affd856820", "beam", 0xffd468, 1.18],
  B16_07: ["0234557ae9534430", "thorn", 0x9ced23, 1.14],
  B16_08: ["12356589fe766630", "cogs", 0xffba35, 1.15],
  B16_09: ["12344579fd753420", "stone", 0xff8526, 1.16],
  B17_01: ["135647fa87d76545", "orbit", 0x7adfff, 0.97],
  B17_02: ["012447f786bf7510", "beam", 0xffcd5d, 0.42],
  B17_03: ["01734579cb843210", "orbit", 0x43f9de, 0.81],
  B17_04: ["0247856fe8643210", "spring", 0x98ffef, 0.26],
  B17_05: ["25f5324568ada521", "drop", 0xffb148, 0.28],
  B17_06: ["0135698acfb86521", "sink", 0x57ffe7, 0.49],
  B17_07: ["0267438aeff87521", "coins", 0xffc243, 0.94],
  B17_08: ["0135797afdcb9987", "cogs", 0xffbd51, 0.71],
  B17_09: ["0124568bbccf8421", "shell", 0x71dbff, 0.31],
  B18_01: ["032837fcf9af9510", "sparks", 0xff9b4c, 0.69],
  B18_02: ["012335798fa84210", "spray", 0xe47dff, 0.98],
  B18_03: ["05369fb678ba5520", "sink", 0x78ecff, 0.75],
  B18_04: ["0314366cf77e2110", "carve", 0xffca53, 0.72],
  B18_05: ["0335858f7a694310", "orbit", 0xa880ff, 0.99],
  B18_06: ["0245358f96574210", "pages", 0xffde95, 1.1],
  B18_07: ["0304669ef7653210", "fire", 0xff9919, 0.33],
  B18_08: ["02468d9bf9964210", "portal", 0xcd86ff, 0.73],
  B18_09: ["03235479856d2100", "sparks", 0x63dbff, 0.8],
};

const { sin, cos, PI } = Math,
  tau = PI * 2;
const ramp = (a, b, x) => T.MathUtils.smoothstep(x, a, b);
const pieces = new Set([
  "stone",
  "twig",
  "crystal",
  "coins",
  "blast",
  "dust",
  "drop",
]);

// A single instanced batch holds the local fragments, petals, or discharge.
// Paths are evaluated from the frame alone, so scrubbing never integrates
// stale velocity from the preceding frame.
function discharge(root, kind, tint, height, variation) {
  const solid = pieces.has(kind),
    count = 24;
  const geometry =
    kind === "coins" || kind === "cogs"
      ? new T.CylinderGeometry(1, 1, 0.22, 8)
      : kind === "pages" || kind === "ward"
        ? new T.BoxGeometry(1, 1, 0.12)
        : solid && kind !== "crystal"
          ? new T.DodecahedronGeometry(1)
          : new T.OctahedronGeometry(1);
  const material = solid
    ? new T.MeshStandardMaterial({
        roughness: 0.62,
        metalness: kind === "coins" ? 0.77 : 0.13,
        flatShading: true,
      })
    : new T.MeshBasicMaterial({
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        toneMapped: false,
      });
  const swarm = new T.InstancedMesh(geometry, material, count);
  swarm.name = kind;
  // Box3.expandByObject also visits invisible children. An inactive batch
  // contributes no bounds and a scrubbed pose must discard its old box.
  const empty = new T.Box3();
  swarm.instanceMatrix.setUsage(T.DynamicDrawUsage);
  geometry.addEventListener("dispose", () => swarm.dispose());
  swarm.frustumCulled = false;
  root.add(swarm);
  const node = new T.Object3D(),
    base = new T.Color(tint);
  for (let i = 0; i < count; i++) {
    const col = base.clone();
    if (i % 5 === 0) col.lerp(new T.Color(0xfff8de), 0.6);
    swarm.setColorAt(i, col.multiplyScalar(0.63 + 0.36 * cos(i * 17)));
  }
  return function pose(f, energy, collapse) {
    swarm.visible = energy > 0.007 || (solid && collapse > 0.01);
    swarm.boundingBox = swarm.visible ? null : empty;
    if (!swarm.visible) return;
    if (!solid) material.opacity = 0.26 + 0.7 * energy;
    const p = f / 16;
    for (let i = 0; i < count; i++) {
      const q = i / count,
        k = 0.5 + 0.5 * sin(variation * 4 + i * 73),
        u = (k + p) % 1;
      const a = tau * q + variation * 0.9;
      let r = 0.25 + k * 0.4,
        x,
        y = height,
        z,
        w = 0.036,
        h = 0.088,
        d = 0.036,
        rx = 0,
        ry = a,
        rz = 0;
      switch (kind) {
        case "arc":
        case "storm": {
          const limb = i >> 3,
            seg = i % 8,
            theta = (limb * tau) / 3 + 0.21 * sin(f + limb);
          const x0 = seg * 0.135,
            x1 = x0 + 0.135;
          const rise = (j) =>
            0.12 * sin(j * 4.7 + f * 2 + limb) * sin((j * PI) / 8) -
            j * height * 0.09;
          const y0 = rise(seg),
            y1 = rise(seg + 1);
          x = (x0 + x1) * 0.5 * sin(theta);
          z = (x0 + x1) * 0.5 * cos(theta);
          y += (y0 + y1) * 0.5;
          ry = theta;
          rx = Math.atan2(0.135, y1 - y0);
          h = Math.hypot(0.135, y1 - y0) * 0.61;
          w = d = 0.031;
          break;
        }
        case "spring":
        case "lift":
        case "beam": {
          const t = (q + p * 2) % 1,
            theta = t * 9 + f * 0.38 + (i % 2) * PI;
          r = kind === "beam" ? 0.13 : 0.22 + 0.37 * t;
          x = sin(theta) * r;
          z = cos(theta) * r;
          y += t * 1.8;
          rx = kind === "beam" ? 0 : 0.38;
          h = kind === "beam" ? 0.54 : 0.14;
          break;
        }
        case "sink":
        case "portal":
        case "blink":
        case "orbit":
        case "cogs": {
          const theta = a + p * tau * 1.5;
          r = kind === "sink" ? 1.1 * (1 - u) : 0.52 + 0.17 * sin(f * 0.6 + i);
          x = sin(theta) * r;
          z = cos(theta) * r;
          if (kind === "portal" || kind === "cogs") {
            y += z;
            z = 0.15 * sin(theta * 3);
            rz = -theta - PI / 2;
            rx = kind === "cogs" ? PI / 2 : 0;
          } else {
            y += kind === "sink" ? u * 0.36 : 0.36 * sin(theta * 2);
            rx = PI / 2;
            ry = theta + PI / 2;
          }
          h = 0.14;
          if (kind === "cogs") w = d = 0.057;
          break;
        }
        case "shot":
        case "tether":
        case "rush": {
          x =
            (i % 2 ? 1 : -1) * (kind === "rush" ? 0.45 : 0.17) + 0.09 * sin(a);
          y += 0.13 * cos(a);
          z = u * 1.74 + (kind === "shot" ? 0.4 : 0);
          rx = PI / 2;
          h = 0.12 + 0.22 * k;
          break;
        }
        case "ice":
        case "flame":
        case "fire":
        case "thorn": {
          x = 1.6 * (q - 0.5);
          z = 0.22 * sin(a * 8);
          w = d = 0.053 + 0.043 * k;
          h = (0.23 + 0.39 * k) * (0.78 + 0.2 * sin(i + f));
          y += h;
          rz = -x * 0.56;
          rx = 0.39 * sin(i + (kind === "flame" ? f : 0));
          break;
        }
        case "ward":
        case "mirror":
        case "shell": {
          const lat = (((i % 3) + 0.5) * PI) / 6;
          x = sin(a) * (kind === "shell" ? cos(lat) : 0.84);
          z = kind === "shell" ? cos(a) * cos(lat) : 0.09 * cos(a);
          y +=
            kind === "shell"
              ? sin(lat)
              : kind === "mirror"
                ? cos(a) * 0.56
                : 0.18 + (i % 3) * 0.34;
          ry = kind === "shell" ? a : 0;
          rx = kind === "shell" ? -lat : 0;
          rz = PI / 4 + f * 0.07;
          w = 0.137;
          h = 0.196;
          d = 0.1;
          break;
        }
        case "pages":
        case "carve": {
          const theta = a + p * tau;
          x = sin(theta) * 0.55;
          z = cos(theta) * 0.55;
          ry = theta;
          y += kind === "pages" ? 0.5 * u : 0.08;
          rx = kind === "pages" ? u * 4 : PI / 2;
          w = 0.12;
          h = 0.17;
          d = 0.04;
          break;
        }
        case "spray":
        case "sparks": {
          r = u * (0.43 + 0.57 * k);
          x = sin(a) * r;
          z = cos(a) * r;
          y += 4 * u * (1 - u) * (0.52 + k * 0.7);
          rx = Math.atan2(0.25, 1 - 2 * u);
          w = d = kind === "sparks" ? 0.018 : 0.052;
          h = 0.11;
          break;
        }
        default: {
          const t = collapse || ramp(1, 15, f);
          // Splinters skid and roll after the structure hits the floor.
          const settle = collapse * ramp(12, 15, f);
          r = 0.19 + (0.49 + k * 0.51) * t + settle * (0.07 + k * 0.13);
          x = sin(a) * r;
          z = cos(a) * r;
          y += (0.28 - height) * t + 4 * t * (1 - t) * (0.25 + k * 0.84);
          y += 0.14 * sin(PI * settle) * k;
          rx = t * 9 + i + settle * (0.8 + k);
          rz = t * 7 + settle * (1.2 - k);
          w = d = 0.055 + 0.069 * k;
          h = kind === "twig" || kind === "crystal" ? 0.24 : w;
        }
      }
      const scale = solid ? Math.max(energy, collapse) : 0.35 + 0.65 * energy;
      node.position.set(x, y, z);
      node.rotation.set(rx, ry, rz, "YXZ");
      node.scale.set(w * scale, h * scale, d * scale);
      node.updateMatrix();
      swarm.setMatrixAt(i, node.matrix);
    }
    swarm.instanceMatrix.needsUpdate = true;
  };
}

export function sitePoses(root, assembly, id) {
  const [keys, kind, tint, height] = tracks[id];
  const levels = Array.from(keys, (k) => parseInt(k, 16) / 15);
  const bank = +id.slice(1, 3),
    index = +id.slice(-2);
  const show = discharge(root, kind, tint, height, index),
    drive = root.userData.tick;
  function pose(f, t, live) {
    const lo = Math.floor(f);
    const energy = T.MathUtils.lerp(
      levels[lo],
      levels[Math.min(15, lo + 1)],
      f - lo,
    );
    let rise = 1,
      collapse = 0,
      lift = 0,
      tilt = 0;
    if (bank === 7 || id === "B02_09") {
      collapse = ramp(index === 4 ? 9 : 7, 13, f);
      if (live && bank === 7 && ![3, 4].includes(index))
        collapse *= 1 - ramp(12, 15, f);
      rise = 1 - collapse;
      tilt = sin(3 * f) * energy * 0.086;
      // Wooden supports flex under load before the first blow lands.
      if (kind === "twig") tilt -= 0.055 * sin(PI * ramp(0, 2.5, f));
    } else if (bank === 15 || bank === 16) {
      rise =
        ramp(0, bank === 15 ? 4 : 3, f) *
        (1 - ramp(bank === 15 ? 10 : 13, 15, f));
      if (live) rise = 0.68 + 0.32 * rise;
    } else if (id === "B17_05") {
      assembly.userData.openPod(f);
      lift = 0.47 * (1 - ramp(0, 2, f));
      tilt = (1 - ramp(0, 3, f)) * 0.25;
      rise = 1 - 0.16 * ramp(1, 2, f) * (1 - ramp(2, 4, f));
    } else if (id === "B11_09") {
      rise = 1 - 0.29 * ramp(1, 3, f) + 0.24 * ramp(3, 5, f);
      rise *= 1 - ramp(5, 6, f) * (1 - ramp(8, 10, f));
      lift = 0.43 * ramp(3, 5, f) * (1 - ramp(5, 6, f));
      if (f >= 10) rise = 1 + 0.11 * sin(((f - 10) * PI) / 5);
    } else if (id === "B02_07" || id === "B02_08")
      rise = 0.33 + 0.67 * ramp(1, 5, f) * (1 - ramp(11, 14, f));
    else if (id === "B03_08")
      rise = 1 - 0.53 * ramp(1, 6, f) + 0.53 * ramp(11, 15, f);
    else if (id === "B11_08") rise = 1 - 0.57 * energy;
    else if (bank === 18) tilt = 0.025 * energy * sin(f * 3);
    assembly.scale.y = Math.max(0.012, rise);
    assembly.position.y = 0.212 * (1 - assembly.scale.y) + lift;
    assembly.rotation.z = tilt;
    drive(t, 0, energy);
    show(f, energy, collapse);
  }
  root.userData.frame = (f) => {
    f = T.MathUtils.clamp(f, 0, 15);
    pose(f, f / 16, false);
  };
  root.userData.tick = (
    t,
    moving = 0,
    attack = 0,
    age = attack > 0 ? (1 - attack) / 2 : Infinity,
  ) => {
    if (age >= 0 && age < 1) pose(Math.min(15, age * 16), t, true);
    else {
      pose(0, t, true);
      if (id === "B17_05") {
        assembly.position.y = 0;
        assembly.rotation.z = 0;
      }
    }
  };
}
