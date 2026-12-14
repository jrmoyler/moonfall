import { Quaternion, Vector3, MathUtils } from "three";

// Targets in shoulder-relative units of arm length. Positive x opens each
// arm away from the breastbone. Pose timing follows the simulation clock.
function reach(v, shape, l, p, type) {
  const arc = Math.sin(p * Math.PI),
    s = l ? 1 : -1;
  switch (shape) {
    case "blink":
      return v.set(0.38, -0.38, -0.68);
    case "nova":
      return v.set(0.91, 0.62 - p * 1.1, 0.24);
    case "crown":
      return v.set(0.56 - 0.55 * p, 0.89, 0.22);
    case "ring":
      return v.set(0.92, 0.21, 0.52 - 0.74 * p);
    case "orbit":
      return v.set(
        0.79,
        s * 0.54 * Math.cos(5 * p),
        0.48 + s * 0.37 * Math.sin(5 * p),
      );
    case "rain":
      return v.set(0.25, 0.95 - 0.65 * p + (l ? 0.1 : -0.1), 0.24 + 0.46 * p);
    case "fault":
      return v.set(0.17, 0.72 - 1.53 * arc, 0.69);
    case "worldshape":
      return v.set(0.8 - 0.67 * p, -0.44, 0.6);
    case "zone":
      return v.set(0.19, -0.63 * arc, 0.86);
    case "scribe":
      return l
        ? v.set(0.49 * Math.cos(6 * p), -0.7, 0.51 + 0.33 * Math.sin(6 * p))
        : v.set(0.67, 0.23, 0.4);
    case "self":
      return v.set(-0.31, 0.12 + s * 0.19, 0.52 - 0.27 * p);
    case "counter":
      return v.set(-0.32 + 0.63 * arc, 0.29 * s, 0.81);
    case "stance":
      return v.set(-0.51, s * 0.18, 0.48);
    case "gate":
      return v.set(-0.21 + 0.98 * arc, 0.46, 0.61);
    case "summon":
      return v.set(0.39, -0.46 + 0.99 * arc, 0.67);
    case "drain":
      return v.set(-0.13, 0.11, 0.99 - 0.68 * p);
    case "fan":
      return v.set(-0.12 + 0.94 * p, 0.06, 0.85);
    case "convergence":
      return v.set(0.72 - 0.98 * arc, 0.39 - 0.55 * p, 0.8);
    case "weave":
      return v.set(-0.27 + 0.41 * arc, s * 0.38 * Math.cos(6 * p), 0.8);
    case "rush":
      return v.set(0.08, 0.07, 0.71 + s * 0.31 * Math.sin(10 * p));
    case "needle":
      return l ? v.set(-0.1, 0.16, 0.98) : v.set(-0.25, 0.22, 0.42);
    case "line":
      return v.set(-0.19, -0.07, 0.97);
    default:
      return (type % 2 === 0) === l
        ? v.set(-0.09, 0.15 - 0.28 * p, 1)
        : v.set(0.57, 0.27 - 0.63 * p, 0.31);
  }
}

function arm(rig, left) {
  const side = left ? "L" : "R",
    get = (n) => rig.getObjectByName(n + side);
  const upper = get("upperarm"),
    lower = get("forearm"),
    hand = get("hand");
  const a = lower.position.length(),
    b = hand.position.length(),
    span = a + b;
  const goal = new Vector3(),
    elbow = new Vector3(),
    pole = new Vector3(),
    axis = new Vector3();
  const inv = new Quaternion(),
    swing = new Quaternion(),
    q = new Quaternion();
  function aim(bone, offset, target, w) {
    axis.copy(offset).normalize().applyQuaternion(bone.quaternion);
    swing.setFromUnitVectors(axis, target.normalize());
    q.copy(bone.quaternion).premultiply(swing);
    bone.quaternion.slerp(q, w);
  }
  return (g, p, w) => {
    reach(goal, g.shape, left, p, g.type);
    const distance = MathUtils.clamp(
      goal.length() * span,
      Math.abs(a - b) + 0.002,
      span * 0.985,
    );
    goal.normalize();
    // Solve the triangle with an outward elbow pole, then convert both
    // directions into joint-local space. Preserve the GLB's axial twist.
    const along = (distance * distance + a * a - b * b) / (2 * distance);
    pole.set(left ? 0.65 : -0.65, -1, -0.32);
    pole.addScaledVector(goal, -pole.dot(goal)).normalize();
    elbow
      .copy(goal)
      .multiplyScalar(along)
      .addScaledVector(pole, Math.sqrt(Math.max(0, a * a - along * along)));
    goal.multiplyScalar(distance).sub(elbow);
    inv.identity();
    for (let n = upper.parent; n !== rig; n = n.parent)
      inv.premultiply(n.quaternion);
    inv.invert();
    aim(upper, lower.position, elbow.applyQuaternion(inv), w);
    goal
      .applyQuaternion(inv)
      .applyQuaternion(inv.copy(upper.quaternion).invert());
    aim(lower, hand.position, goal, w);
    hand.rotateY((left ? 1 : -1) * w * (0.56 - p));
    hand.rotateX(w * 0.23);
  };
}

export function castLayer(rig) {
  const left = arm(rig, true),
    right = arm(rig, false);
  const chest = rig.getObjectByName("spine2"),
    neck = rig.getObjectByName("neck");
  const joints = [
    chest,
    neck,
    ...["L", "R"].flatMap((side) =>
      ["upperarm", "forearm", "hand"].map((n) => rig.getObjectByName(n + side)),
    ),
  ];
  const original = joints.map((n) => n.quaternion.clone());
  let applied = false;
  return {
    // AnimationMixer skips unchanged tracks, so undo procedural offsets
    // before every sample, even when simulation time is frozen.
    reset() {
      if (applied)
        for (let i = 0; i < joints.length; i++)
          joints[i].quaternion.copy(original[i]);
      applied = false;
    },
    apply(a, t, lean) {
      if (!a.hp) return;
      const g = a.gesture;
      const p = g
        ? (t - g.at) /
          (g.shape === "bolt" ? 0.255 : g.shape === "blink" ? 0.27 : 0.48)
        : 1;
      const w =
        p > 0 && p < 1
          ? MathUtils.smoothstep(p, 0, 0.24) *
            (1 - MathUtils.smoothstep(p, 0.59, 1))
          : 0;
      if (!w && !lean) return;
      for (let i = 0; i < joints.length; i++)
        original[i].copy(joints[i].quaternion);
      applied = true;
      chest.rotateZ(lean);
      neck.rotateZ(-lean * 0.7);
      if (!w) return;
      const wind = w * (g.type % 2 ? 1 : -1) * (0.27 - 0.46 * p);
      chest.rotateY(wind);
      neck.rotateY(-wind * 0.8);
      chest.rotateX(
        w *
          (g.shape === "fault"
            ? 0.42
            : g.shape === "blink"
              ? 0.46
              : g.shape === "rain"
                ? -0.22
                : 0.11),
      );
      left(g, p, w);
      right(g, p, w);
    },
  };
}
