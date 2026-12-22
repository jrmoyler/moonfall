// The Ability Matrix spell layer: every move plays the animation of its Ability
// Matrix record, drawn by the Matrix's own engine (matrix/, built by
// matrix-build.mjs) on a transparent page stacked over the arena.
//
// The simulation is unchanged: a move still fires Moonfall's pattern, which
// owns damage, hits and statuses. When the layer draws a move, Moonfall hides
// that move's own shots, fields and cast circle (they are tagged `veiled`), so
// what you see is the Matrix animation and nothing else.
//
// The layer needs the page to be served (http or https): the offline single
// file keeps Moonfall's own move effects.
const families = {
  shipped: "ability",
  convergence: "mechanic",
  counter: "mechanic",
  stance: "mechanic",
  weave: "mechanic",
  worldshape: "mechanic",
  foundry: "lab",
  catalyst: "lab",
  metamorphosis: "lab",
};

export function createMatrixLayer({ before, src = "matrix/layer.html" } = {}) {
  let frame = null,
    api = null,
    failed = !/^https?:$/.test(location.protocol) ||
      new URLSearchParams(location.search).get("matrix") === "0",
    warmed = new Set();
  function open() {
    if (frame || failed) return;
    frame = document.createElement("iframe");
    frame.id = "matrix";
    frame.title = "Ability Matrix spell layer";
    frame.setAttribute("aria-hidden", "true");
    frame.tabIndex = -1;
    frame.allowTransparency = true;
    Object.assign(frame.style, {
      position: "fixed",
      inset: "0",
      width: "100%",
      height: "100%",
      border: "0",
      background: "transparent",
      pointerEvents: "none",
      colorScheme: "normal",
      visibility: "hidden",
    });
    frame.src = src;
    before.parentNode.insertBefore(frame, before);
    addEventListener("message", (e) => {
      if (e.source !== frame.contentWindow || !e.data?.moonfall) return;
      if (e.data.moonfall === "matrix-ready") api = frame.contentWindow.moonfall;
      if (e.data.moonfall === "matrix-error") {
        failed = true;
        console.warn("Ability Matrix layer unavailable:", e.data.message);
        frame.remove();
      }
    });
  }
  const ready = () => !!api?.ready && !api.lost && !failed;
  let live = false;
  let seq = 0;
  // If the layer cannot play a cast after all, show Moonfall's own effects
  // for it: everything that cast veiled carries its token.
  // With no token, everything veiled shows again.
  const unveil = (match, token) => {
    const hit = (o) => o?.veiled && (token === undefined || o.veiled === token);
    for (const list of [match.shots, match.fields, match.fx])
      for (const o of list ?? []) if (hit(o)) o.veiled = false;
    for (const a of match.mages) if (hit(a.echo)) a.echo.veiled = false;
  };
  let view = null;
  // Whether a rival stands inside the camera's view (with a margin for casts
  // that start just off screen).
  const onScreen = (me, m) => {
    if (!me || !view) return false;
    const half = view.view / 2;
    return Math.abs(m.x - me.x) < half * view.aspect + 6 && Math.abs(m.z - me.z) < half * 1.6 + 6;
  };
  return {
    open,
    get ready() {
      return ready();
    },
    // Show the layer while a fight is on screen, and keep it in step.
    frame(match, lens, isLive) {
      if (!frame) return;
      // The layer went away mid-fight: show what it was drawing.
      if (live && !ready()) unveil(match);
      live = !!isLive && ready();
      frame.style.visibility = live ? "visible" : "hidden";
      if (!live) return;
      const me = match.me;
      const rivals = [];
      for (const a of match.mages)
        if (a !== me && a.hp > 0 && !a.absent) rivals.push({ id: a.i, x: a.x, z: a.z });
      rivals.sort(
        (a, b) =>
          Math.hypot(a.x - me.x, a.z - me.z) - Math.hypot(b.x - me.x, b.z - me.z),
      );
      view = lens;
      api.frame({
        cam: lens,
        caster: { x: me.x, z: me.z, yaw: me.yaw || 0 },
        rivals,
      });
    },
    // Load the engines a loadout needs before the first cast.
    warm(moves) {
      if (!ready()) return;
      const uids = moves.filter(Boolean).map((m) => m.id).filter((id) => !warmed.has(id));
      uids.forEach((id) => warmed.add(id));
      if (uids.length) api.warm(uids);
    },
    // Called by castMove (moves.js): a veil token when the layer draws this cast.
    draws(match, m, move, ax, az, d) {
      if (!ready() || !live) return false;
      const family = families[move.family] ?? "ability";
      const reach = Math.max(1.5, Math.min(d || move.range, move.range));
      const tx = m.x + ax * reach;
      const tz = m.z + az * reach;
      if (m === match.me) {
        // A move the layer has no ability for keeps Moonfall's own effects.
        if (!api.supports?.(move.id, family)) return false;
        const token = ++seq;
        Promise.resolve(api.cast(move.id, family, tx, tz)).then((fired) => {
          if (!fired) unveil(match, token);
        });
        return token;
      }
      // Rivals: casts (not mechanics or lab entries) from rivals on screen.
      if (family !== "ability" || !onScreen(match.me, m)) return false;
      return api.castRival?.(m.i, move.id, m.x, m.z, tx, tz) ? ++seq : false;
    },
    // Give the graphics memory back. Moves keep Moonfall's own effects after this.
    drop() {
      failed = true;
      frame?.remove();
    },
    clear() {
      if (ready()) frame.contentWindow.matrix?.clear?.();
    },
  };
}
