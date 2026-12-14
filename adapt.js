// Browser ports, modified for Moonfall. Full notices in NOTICE.
// MotionBricks math_utils.py, Copyright (c) 2026 NVIDIA CORPORATION & AFFILIATES. Apache-2.0
export function spring(value, velocity, target, half, dt) {
  const rate = (2 * Math.LN2) / (half + 0.00001),
    diff = value - target,
    k = velocity + diff * rate,
    fade = Math.exp(-rate * dt);
  const p = target + fade * (diff + k * dt),
    v = fade * (velocity - k * rate * dt);
  return Math.abs(p - target) < 0.0001 && Math.abs(v) < 0.0001
    ? [target, 0]
    : [p, v];
}
// ozz BlendingJob rest-pose threshold and normalization, scalar pose channel.
export function pose(rest, action, weight, threshold = 0.8) {
  const gap = Math.max(0, threshold - weight);
  return (rest * gap + action * weight) / (weight + gap);
}
// Effekseer Easing.h cubic out.
export const out = (t) => 1 - (1 - t) ** 3;
// The Forge ParticlePacking.h.fsl UnpackParticleSize, unpacked scalar version.
// Copyright (c) 2017-2025 The Forge Interactive Inc. Apache-2.0
export const particle = (age, seed) =>
  (0.6 + seed * 0.8) *
  (0.25 + 0.75 * Math.min(1, age / 0.12)) *
  (0.05 + 0.95 * Math.min(1, (1 - age) / 0.6));
// Zylann godot_voxel util/math/sdf.h. Smooth union of two distance fields.
export function union(a, b, s) {
  const h = Math.min(1, Math.max(0, 0.5 + (0.5 * (b - a)) / s));
  return b + (a - b) * h - s * h * (1 - h);
}
// Terrain3D macro_variation.glsl, rotated second lookup in texture space.
export function variation(x, y, values) {
  function read(u, v) {
    return (
      0.5 + 0.5 * values[(Math.floor(u) & 255) + 256 * (Math.floor(v) & 255)]
    );
  }
  let n = read(x + 128, y + 128),
    k = read(-y * 1.9, x * 1.9);
  return (0.69 + 0.31 * n) * (0.81 + 0.19 * k);
}
