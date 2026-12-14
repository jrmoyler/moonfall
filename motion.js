import entries from "./grimoire.json" with { type: "json" };
import { motionScores } from "./rune-motion.js";
const scores = motionScores(entries);
export const gestures = [null, ...entries.map((entry) => scores.get(entry.uid))];

// Offset the shape's IK target in shoulder space. Keep the original contact
// direction and let the existing elbow solver enforce the actual arm span.
export function articulate(goal, score, p, side) {
  const [path, gesture, strokes, cadence] = score;
  const arc = Math.sin(Math.PI * p);
  const phase =
    Math.PI *
    (p * (1 + Math.floor(cadence / 3) * 0.35) +
      side * ((cadence % 3) - 1) * 0.19);
  const width = 0.085 + strokes * 0.029;
  const axis = (path * Math.PI) / 6;
  const sweep = width * Math.sin(phase);
  goal.x += sweep * Math.cos(axis);
  goal.y += sweep * Math.sin(axis);
  switch (gesture) {
    case 0:
      goal.z += 0.27 * Math.tanh(8 * (p - 0.36));
      break;
    case 1:
      goal.x += 0.21 * Math.cos(phase * 2);
      goal.y += 0.23 * side * Math.sin(phase * 2);
      break;
    case 2:
      goal.x += 0.28 * Math.cos(phase);
      goal.z -= 0.16 * arc;
      break;
    case 3:
      goal.y += 0.31 * arc;
      goal.z += 0.17 * p;
      break;
    case 4:
      goal.z += 0.22 * side * Math.sin(phase * 2);
      goal.y += 0.1 * side;
      break;
    case 5:
      goal.x -= 0.22 * arc;
      goal.y += 0.29 * side * Math.cos(phase);
      break;
  }
}
import { Quaternion, Vector3, MathUtils } from "three";

// Targets in shoulder-relative units of arm length. Positive x opens each
// arm away from the breastbone. Pose timing follows the simulation clock.
function reach(v, shape, l, p, type) {
  const arc = Math.sin(p * Math.PI),
    s = l ? 1 : -1;
  switch (shape) {
    case "blink":
      return v.set(0.24, -0.69, -0.34);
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

function arm(rig, left, joints) {
  const side = left ? "L" : "R",
    get = (n) => rig.getObjectByName(n + side);
  const upper = get("upperarm"),
    lower = get("forearm"),
    hand = get("hand"),
    clavicle = get("shoulder"),
    twist = get("forearm_twist"),
    fingers = ["fingers01", "fingers02", "fingers03"].map(get),
    thumb = get("thumb01"),
    sign = left ? 1 : -1;
  joints.push(clavicle, upper, lower, hand, twist, ...fingers, thumb);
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
    return q;
  }
  return (g, p, w) => {
    reach(goal, g.shape, left, p, g.type);
    const score = gestures[g.sigil];
    if (score) articulate(goal, score, p, sign);
    const distance = MathUtils.clamp(
      goal.length() * span,
      Math.max(Math.abs(a - b) + 0.002, span * 0.3),
      span * 0.985,
    );
    goal.normalize();
    // Raise the collarbone for overhead casts and bring the shoulder
    // forward before extending the elbow. Both clavicles' local +Y axes
    // point out from the sternum, so only elevation is mirrored.
    const lift = MathUtils.smoothstep(goal.y, -0.48, 0.94);
    clavicle.rotateZ(sign * w * (0.38 * lift - 0.05));
    clavicle.rotateX(w * goal.z * (0.08 + (0.16 * distance) / span));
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
    // Solve against the full parent pose, then blend each local rotation.
    // Solving the child against a half-blended parent overbends the elbow.
    const solved = aim(upper, lower.position, elbow.applyQuaternion(inv), w);
    goal.applyQuaternion(inv).applyQuaternion(inv.copy(solved).invert());
    aim(lower, hand.position, goal, w);
    // Distribute pronation along the weighted forearm. Finger chains
    // are grouped on these skins, with +Z facing into each palm.
    const roll = sign * w * (0.56 - p);
    twist.rotateY(roll * 0.52);
    hand.rotateY(roll);
    const gather = g.shape === "drain" || g.shape === "self",
      curl =
        w *
        (gather ? 0.65 * p : 0.52 - 0.79 * MathUtils.smoothstep(p, 0.12, 0.47));
    fingers[0].rotateX(0.62 * curl);
    fingers[1].rotateX(curl);
    fingers[2].rotateX(0.53 * curl);
    thumb.rotateX(0.42 * curl);
    hand.rotateX(w * 0.23);
  };
}

export function castLayer(rig) {
  const spine = rig.getObjectByName("spine"),
    middle = rig.getObjectByName("spine1"),
    chest = rig.getObjectByName("spine2"),
    neck = rig.getObjectByName("neck");
  const joints = [spine, middle, chest, neck];
  const left = arm(rig, true, joints),
    right = arm(rig, false, joints);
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
          ? MathUtils.smoothstep(p, 0, 0.29) *
            (1 - MathUtils.smoothstep(p, 0.59, 1))
          : 0;
      if (!w && !lean) return;
      for (let i = 0; i < joints.length; i++)
        original[i].copy(joints[i].quaternion);
      applied = true;
      spine.rotateZ(lean * 0.22);
      middle.rotateZ(lean * 0.35);
      chest.rotateZ(lean * 0.43);
      neck.rotateZ(-lean * 0.7);
      if (!w) return;
      const wind = w * (g.type % 2 ? 1 : -1) * (0.27 - 0.46 * p);
      spine.rotateY(wind * 0.18);
      middle.rotateY(wind * 0.32);
      chest.rotateY(wind * 0.5);
      neck.rotateY(-wind * 0.8);
      const bend =
        w *
        (g.shape === "fault"
          ? 0.42
          : g.shape === "blink"
            ? 0.46
            : g.shape === "rain"
              ? -0.22
              : 0.11);
      spine.rotateX(bend * 0.21);
      middle.rotateX(bend * 0.34);
      chest.rotateX(bend * 0.45);
      neck.rotateX(-bend * 0.48);
      left(g, p, w);
      right(g, p, w);
    },
  };
}
