import * as T from "three";

// A small linear HDR probe. A cool open sky, two long clerestory windows and
// reflected amber stone give polished edges something to reflect at any angle.
export function observatoryLight(scene, renderer) {
  const width = 256,
    height = 128;
  const data = new Float32Array(width * height * 4);
  for (let j = 0; j < height; j++) {
    const alt = Math.PI * ((j + 0.5) / height - 0.5);
    const sky = Math.max(0, Math.sin(alt));
    for (let i = 0; i < width; i++) {
      const az = Math.PI * ((2 * (i + 0.5)) / width - 1);
      const warm =
        7 *
        Math.exp(-(((az + 2.22) / 0.48) ** 2 + ((alt - 0.51) / 0.145) ** 2));
      const cool =
        5 * Math.exp(-(((az - 0.42) / 0.18) ** 2 + ((alt - 0.64) / 0.52) ** 2));
      data.set(
        [
          0.07 + sky * 0.22 + warm + cool * 0.38,
          0.075 + sky * 0.36 + warm * 0.61 + cool * 0.76,
          0.12 + sky * 0.69 + warm * 0.21 + cool,
          1,
        ],
        4 * (j * width + i),
      );
    }
  }
  const map = new T.DataTexture(data, width, height, T.RGBAFormat, T.FloatType);
  map.mapping = T.EquirectangularReflectionMapping;
  map.needsUpdate = true;
  const generator = new T.PMREMGenerator(renderer);
  scene.environment = generator.fromEquirectangular(map).texture;
  scene.environmentIntensity = 0.62;
  generator.dispose();
  map.dispose();
}

// Key, fill and separation for each arena. The rim lamp stands behind the
// mages, opposite the lens, and its hue opposes the floor so edges detach.
// Sunlit to shaded ground is about 3:1 by moonlight, 2:1 on snow and 5:1 in
// the crater, counting the hemisphere and the environment probe as fill.
export const looks = [
  {
    sun: [0.8, 0.89, 1.0],
    power: 3.7,
    from: [-19, 23, -13],
    sky: 0x9dbcff,
    earth: 0x4b4566,
    fill: 0.74,
    env: 0.5,
    rim: [1.0, 0.72, 0.42],
    rimPower: 2.5,
    rimFrom: [13, 5.5, -15],
    fog: "#1d3450",
    cloud: [0.4, 0.47, 0.62],
    glow: [0.62, 0.86, 1.15],
    skirt: "#66728a",
    grade: { cold: [0.93, 0.99, 1.1], warm: [1.05, 1.01, 0.93], sat: 1.06, vignette: 0.36, heat: 0 },
  },
  {
    sun: [1.0, 0.86, 0.72],
    power: 3.5,
    from: [23, 17, -11],
    sky: 0xb6d8ff,
    earth: 0x7f95bb,
    fill: 0.92,
    env: 0.5,
    rim: [0.5, 0.9, 1.0],
    rimPower: 2.3,
    rimFrom: [-13, 5.5, -15],
    fog: "#5d8aa6",
    cloud: [0.5, 0.6, 0.76],
    glow: [0.012, 0.085, 0.11],
    skirt: "#8aa0b4",
    grade: { cold: [0.92, 1.0, 1.1], warm: [1.05, 1.0, 0.95], sat: 1.0, vignette: 0.26, heat: 0 },
  },
  {
    sun: [1.0, 0.85, 0.76],
    power: 4.4,
    from: [-13, 21, -12],
    sky: 0x7c86a6,
    earth: 0xff6a30,
    fill: 0.8,
    env: 0.42,
    rim: [1.0, 0.45, 0.16],
    rimPower: 3.1,
    rimFrom: [11, 4.5, -15],
    fog: "#5a2322",
    cloud: [0.46, 0.42, 0.46],
    glow: [1.0, 0.17, 0.025],
    skirt: "#4a4040",
    grade: { cold: [0.98, 0.97, 1.05], warm: [1.06, 1.0, 0.92], sat: 1.04, vignette: 0.42, heat: 1 },
  },
];
