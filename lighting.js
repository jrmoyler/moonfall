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
