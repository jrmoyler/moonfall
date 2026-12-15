// B14, rows read left to right. Each key selects two shoulder-space IK
// goals, torso twist, forward lean and compression of the planted stance.
// Staff angles are degrees off vertical, positive toward the staff side.
const poses = {
  // Staff wrist       Open palm       yaw   lean  dip
  I: [0.44, -0.48, 0.36, 0.5, -0.45, 0.44, 0.0, 0.01, 0.0], // breathe
  D: [0.41, -0.5, 0.38, 0.37, -0.78, 0.26, 0.05, 0.04, 0.02], // lower palm
  H: [0.38, -0.46, 0.35, 0.42, 0.43, 0.52, -0.15, -0.12, 0.0], // call upward
  A: [0.64, -0.34, 0.31, 0.31, -0.19, 0.7, 0.24, -0.05, 0.04], // draw in
  C: [-0.25, -0.23, 0.55, -0.35, -0.19, 0.55, 0.05, 0.11, 0.09], // clasp
  B: [0.32, -0.57, 0.49, 0.04, -0.68, 0.53, 0.11, 0.28, 0.19], // touch ground
  T: [0.23, -0.09, 0.68, -0.12, 0.01, 0.69, 0.33, -0.09, 0.05], // coil
  L: [0.46, 0.29, 0.37, 0.63, 0.11, 0.53, -0.13, -0.12, 0.0], // lift
  P: [0.76, -0.15, 0.07, 0.43, 0.02, 0.79, -0.37, 0.06, 0.03], // part arms
  F: [0.86, -0.24, -0.18, 0.24, 0.04, 0.91, -0.56, 0.13, 0.06], // fling
  X: [0.68, -0.2, -0.36, 0.09, -0.07, 0.95, -0.73, 0.26, 0.13], // full extension
  S: [-0.11, -0.24, 0.63, -0.28, -0.15, 0.83, -0.14, 0.07, 0.06], // level shaft
  J: [-0.21, -0.11, 0.86, -0.32, 0.01, 0.86, 0.29, 0.21, 0.1], // two-hand thrust
  R: [0.53, -0.46, 0.26, 0.42, -0.16, 0.44, -0.13, -0.11, 0.08], // recoil
  W: [0.29, -0.55, 0.43, 0.48, -0.53, 0.35, -0.14, 0.21, 0.11], // sweep down
  O: [0.53, -0.58, 0.31, 0.28, -0.41, 0.56, 0.11, 0.05, 0.03], // reset
};
// Pose, staff roll, palm power. A zero releases the palm effect.
const sheets = [
  [
    "IIAA LPFX XWWB IOII",
    [6, 7, 22, 41, 8, 77, 84, 95, 93, -122, -129, -142, 7, 18, 10, 6],
    [
      1, 0.8, 1.32, 2.1, 1.75, 1.3, 2.4, 1.8, 0.25, 0.17, 0, 0, 0.76, 0.56,
      0.32, 1,
    ],
  ],
  [
    "IDAT SSJJ JSWO IIID",
    [5, 7, 13, -16, -59, -77, -86, -88, -92, -80, -47, -28, 5, 5, 7, 5],
    [
      0.9, 0, 1, 1.5, 1.36, 0.75, 0.95, 1.34, 0.35, 0.24, 0.1, 0, 0.67, 0.92, 0,
      0,
    ],
  ],
  [
    "IDHL CPFX JRRD IOOI",
    [12, 10, 54, 12, -47, 108, 114, 101, -83, 113, 116, 68, 12, 115, 118, 12],
    [
      0.8, 0.28, 1.35, 1.9, 2.4, 1.15, 1.3, 2.25, 1.24, 0.33, 0, 0, 0, 0.65,
      0.32, 0.46,
    ],
  ],
  [
    "IICT CPFX XOWD IIWI",
    [9, 11, -51, 20, -76, -89, 85, 96, 101, 25, -139, -145, 11, 9, -80, 9],
    [
      0.83, 0.94, 1.36, 1.93, 2.54, 1.2, 1.48, 2.42, 1.2, 0.88, 0.61, 0, 0.74,
      0.83, 0.61, 0.83,
    ],
  ],
  [
    "IDBT HPFX XSWD IBDI",
    [3, 3, 125, -31, 15, -139, 97, 87, 114, -57, -146, 143, 6, -139, 133, 3],
    [
      0.83, 0, 0.4, 1.2, 1.35, 1.27, 0.96, 1.79, 0.48, 0, 0, 0, 0, 0.26, 0.75,
      0,
    ],
  ],
  [
    "IIAT CSFX PROW IOOI",
    [9, 8, 127, 52, 0, -123, 83, 91, -136, 118, -46, -67, 9, 124, 124, 9],
    [
      1, 1.12, 1.22, 1.55, 3.7, 1.4, 1.56, 2.42, 1.48, 0.48, 0, 0, 1, 1, 0.96,
      1,
    ],
  ],
  [
    "IIHB CPFL XPRW DOOI",
    [4, 4, -31, 31, -46, 107, 116, -28, 109, 111, -138, -144, 4, 121, 123, 4],
    [
      0.87, 1, 0.76, 1.12, 2.43, 1.24, 1.55, 2.2, 1.67, 0.82, 0.28, 0, 0.3, 1,
      0.91, 0,
    ],
  ],
  [
    "IDHT LPFX FPRW IIID",
    [8, 9, 117, 34, 10, 100, 85, 97, 67, 44, -137, -145, 7, 15, 12, 8],
    [
      0.67, 0, 1.13, 1.59, 1.4, 1.15, 1.22, 2.28, 1.68, 0.4, 0, 0, 0.75, 0.64,
      0.39, 0.94,
    ],
  ],
  [
    "IDHL TPXX XPOW IIOD",
    [19, 21, 119, 53, 18, 104, 105, 115, 117, 119, 125, 125, 15, 129, 125, 16],
    [0, 0, 0.58, 1.3, 1.82, 1.7, 1.95, 2.37, 2.01, 0.83, 0.16, 0, 0, 0, 0, 0],
  ],
];
const tracks = sheets.map(([seq, roll, power]) =>
  Array.from(seq.replaceAll(" ", ""), (key, i) => [
    ...poses[key],
    (roll[i] * Math.PI) / 180,
    power[i],
  ]),
);
export function samplePose(index, frame, out) {
  const f = Math.max(0, Math.min(15, frame)),
    i = Math.floor(f),
    u = f - i;
  const keys = tracks[index],
    a = keys[i],
    b = keys[Math.min(15, i + 1)];
  // Smooth reversals while keeping the authored release exactly on its key.
  const blend = u * u * (3 - 2 * u);
  for (let j = 0; j < a.length; j++) {
    let delta = b[j] - a[j];
    // Avoid the long rotation through the torso as the shaft turns over.
    if (j === 9 && Math.abs(delta) > Math.PI)
      delta -= Math.sign(delta) * 2 * Math.PI;
    out[j] = a[j] + delta * blend;
  }
  return out;
}
