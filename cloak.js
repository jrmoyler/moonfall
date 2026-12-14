import * as T from "three";

// Width at the ribs, flare, pleat count, proportion of full train.
const patterns = [
  [0.43, 0.76, 6, 1], // cut ice
  [0.39, 0.8, 5, 0.97], // forked pennon
  [0.43, 0.61, 4, 0.92], // diagonal storm sash
  [0.4, 0.88, 4, 1], // shell
  [0.49, 0.65, 3, 0.81], // heavy tabard
  [0.44, 0.79, 5, 1], // leaf
  [0.46, 0.9, 6, 0.94], // sunburst
  [0.37, 0.71, 3, 1], // crescent
];

const { sin, cos, abs, PI } = Math;
function cut(house, x) {
  const a = abs(x);
  switch (house) {
    case 0:
      return 0.27 * a + 0.17 * abs(sin(3 * PI * x));
    case 1:
      return 0.33 * Math.max(0, 1 - 1.5 * a) + 0.42 * Math.max(0, a - 0.65);
    case 2:
      return 0.25 * (x + 1) + 0.14 * abs(2 * a - 1);
    case 3:
      return 0.16 * x * x + 0.065 * (1 - cos(4 * PI * x));
    case 4:
      return 0.21 * Math.max(0, 4 * a - 3);
    case 5:
      return 0.42 * x * x + 0.1 * abs(sin(2 * PI * x));
    case 6:
      return 0.12 * a + 0.115 * abs(sin(5 * PI * x));
    case 7:
      return 0.41 * Math.sqrt(Math.max(0, 1 - x * x));
  }
}

export function cutMantle(house, variant = 0, local = false) {
  const [ribs, flare, pleats, reach] = patterns[house];
  const cols = local ? 40 : 20,
    rows = local ? 20 : 12;
  const fabric = new T.PlaneGeometry(1, 1, cols, rows);
  const pos = fabric.attributes.position.setUsage(T.DynamicDrawUsage);
  fabric.attributes.normal.setUsage(T.DynamicDrawUsage);
  // Precompute the pattern. Only the independent bias, flutter and inertia
  // terms need to change when a wizard turns.
  const panels = [];
  const lean = variant ? ((variant % 4) - 1.5) * 0.075 : 0;
  const fall = reach - Math.floor(variant / 4) * 0.036;
  const spread = flare + lean * 0.64;
  for (let j = 0; j <= rows; j++) {
    const v = j / rows,
      q = v * v,
      bias = q;
    const width =
      0.37 + (ribs - 0.37) * Math.min(1, v * 5) + (spread - ribs) * v;
    for (let i = 0; i <= cols; i++) {
      const x = (i * 2) / cols - 1,
        a = abs(x);
      const fold =
        PI * pleats * x + 0.48 * sin(v * 4 + variant * 0.83) + lean * v;
      const ridge = cos(fold) * (0.045 + 0.047 * v) + 0.012 * cos(2 * fold);
      const hem = cut(house, x) * 0.59 + 0.35 * (abs(lean) + x * lean);
      const scallop =
        house === 5
          ? 0.042 * sin(PI * v * 6) * v
          : house === 3
            ? 0.06 * sin(PI * v)
            : 0;
      panels.push({
        x: x * (width + scallop) + (house === 2 ? 0.2 * q : 0),
        y: -v * fall + bias * hem,
        z: -0.37 + 0.155 * a * a - 0.57 * (v - bias * hem) + ridge,
        tuck: bias * hem,
        flutter: sin(x * 3.2 + variant) * 0.042 * q,
      });
    }
  }
  function drape(length, t, index, drag, speed) {
    let k = 0;
    for (let j = 0; j <= rows; j++) {
      const v = j / rows,
        trail = v * v,
        phase = (5 + 0.3 * index) * t - 6 * v + index,
        wave = sin(phase),
        cross = cos(phase),
        dx = trail * (drag + wave * 0.095),
        dy = trail * (0.07 * wave + 0.29 * speed),
        dz = v * (wave * 0.1 - 0.77 * speed);
      for (let i = 0; i <= cols; i++) {
        const p = panels[k];
        pos.setXYZ(
          k++,
          p.x + dx,
          p.y * length + dy + p.flutter * cross,
          p.z + dz + p.flutter * wave + p.tuck * speed * 0.77,
        );
      }
    }
    pos.needsUpdate = true;
    fabric.computeVertexNormals();
  }
  return { fabric, drape };
}
