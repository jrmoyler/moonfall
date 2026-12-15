// Procedural sound for Moonfall. No samples beyond the UI click: every cast,
// hit and ambience is synthesised so the single-file build stays small.
// One master bus with a gentle compressor and a generated stone-hall reverb
// keeps dozens of overlapping voices glued together instead of clipping.
export function createAudio() {
  let ctx = null,
    master,
    dry,
    send,
    noiseBuf,
    enabled = true,
    amb = null,
    pad = null,
    lastTick = 0;
  const rand = (a, b) => a + Math.random() * (b - a);

  function wake() {
    try {
      if (!ctx) {
        ctx = new AudioContext();
        master = ctx.createGain();
        master.gain.value = enabled ? 0.9 : 0;
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -16;
        comp.knee.value = 12;
        comp.ratio.value = 4;
        comp.attack.value = 0.004;
        comp.release.value = 0.2;
        master.connect(comp).connect(ctx.destination);
        dry = ctx.createGain();
        dry.connect(master);
        // A 2.4 s decaying stereo noise impulse: a vaulted observatory.
        const len = Math.floor(ctx.sampleRate * 2.4),
          ir = ctx.createBuffer(2, len, ctx.sampleRate);
        for (let c = 0; c < 2; c++) {
          const d = ir.getChannelData(c);
          for (let i = 0; i < len; i++)
            d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3.2;
        }
        const verb = ctx.createConvolver();
        verb.buffer = ir;
        send = ctx.createGain();
        send.gain.value = 0.34;
        send.connect(verb).connect(master);
        noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
        const n = noiseBuf.getChannelData(0);
        for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1;
      }
      if (ctx.state !== "running") ctx.resume();
    } catch {}
    return ctx;
  }
  const live = () => enabled && ctx && ctx.state === "running";
  function out(node, wet = 0.25) {
    node.connect(dry);
    if (wet) {
      const g = ctx.createGain();
      g.gain.value = wet;
      node.connect(g).connect(send);
    }
  }
  // A pitched voice with an exponential sweep and percussive envelope.
  function tone(f, end, d = 0.22, v = 0.07, wave = "sine", wet = 0.2, at = 0) {
    if (!live()) return;
    const t = ctx.currentTime + at,
      o = ctx.createOscillator(),
      g = ctx.createGain();
    o.type = wave;
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, end), t + d);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + Math.min(0.012, d * 0.2));
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g);
    out(g, wet);
    o.start(t);
    o.stop(t + d + 0.02);
  }
  // Filtered noise: whooshes, crackle, impacts and wind.
  function hiss(d, v, f, f2 = f, q = 1, type = "bandpass", wet = 0.2, at = 0) {
    if (!live()) return;
    const t = ctx.currentTime + at,
      s = ctx.createBufferSource(),
      flt = ctx.createBiquadFilter(),
      g = ctx.createGain();
    s.buffer = noiseBuf;
    s.playbackRate.value = rand(0.9, 1.1);
    flt.type = type;
    flt.Q.value = q;
    flt.frequency.setValueAtTime(f, t);
    flt.frequency.exponentialRampToValueAtTime(Math.max(30, f2), t + d);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + Math.min(0.02, d * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    s.connect(flt).connect(g);
    out(g, wet);
    s.start(t, rand(0, 1.5));
    s.stop(t + d + 0.02);
  }
  // Inharmonic struck metal: bells, gongs and the eclipse.
  function bell(f, d, v, wet = 0.6, at = 0) {
    [1, 2.76, 5.4, 8.93].forEach((r, i) =>
      tone(f * r, f * r * 0.998, d / (1 + i * 0.7), v / (1 + i * 1.6), "sine", wet, at),
    );
  }

  const api = {
    wake,
    tone,
    get ready() {
      return live();
    },
    set enabled(on) {
      enabled = on;
      if (master) master.gain.setTargetAtTime(on ? 0.9 : 0, ctx.currentTime, 0.05);
    },
    // Each school has its own voice so a player can hear what they threw.
    cast(type) {
      if (type === 0) {
        tone(rand(1650, 1800), 2600, 0.16, 0.035, "sine", 0.3);
        hiss(0.18, 0.04, 7000, 9000, 2, "bandpass", 0.3);
        tone(900, 300, 0.12, 0.025, "triangle", 0.1);
      } else if (type === 1) {
        hiss(0.26, 0.07, 380, 1700, 0.9, "bandpass", 0.15);
        tone(rand(170, 190), 85, 0.2, 0.05, "triangle", 0.1);
      } else {
        for (let i = 0; i < 3; i++)
          hiss(0.035, 0.05, 3200, 5200, 1.5, "highpass", 0.15, i * rand(0.02, 0.045));
        tone(rand(620, 680), 90, 0.18, 0.03, "sawtooth", 0.1);
      }
    },
    // A light, satisfying confirmation when your spell connects.
    hit(type, heavy) {
      if (!live()) return;
      const now = ctx.currentTime;
      if (now - lastTick < 0.05) return;
      lastTick = now;
      const f = [2400, 1500, 1900][type] ?? 1800;
      tone(f * rand(0.96, 1.04), f * 0.7, 0.07, heavy ? 0.05 : 0.03, "triangle", 0.05);
      hiss(0.06, heavy ? 0.06 : 0.035, 2600, 900, 1.2, "bandpass", 0.05);
    },
    hurt(big) {
      tone(140, 40, 0.3, big ? 0.16 : 0.11, "sine", 0.1);
      hiss(0.16, big ? 0.08 : 0.05, 900, 140, 0.8, "lowpass", 0.1);
    },
    kill() {
      tone(62, 30, 0.6, 0.2, "sine", 0.2);
      hiss(0.4, 0.06, 1800, 200, 0.7, "lowpass", 0.3);
      bell(659.25, 1.4, 0.05, 0.6, 0.03);
      bell(987.77, 1.2, 0.035, 0.6, 0.11);
    },
    combo() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
        tone(f, f * 1.01, 0.32, 0.04, "triangle", 0.4, i * 0.045),
      );
    },
    nova() {
      hiss(0.6, 0.09, 200, 4200, 1.1, "bandpass", 0.35);
      tone(90, 820, 0.6, 0.09, "sine", 0.3);
      tone(45, 30, 0.5, 0.12, "sine", 0.1);
    },
    blink() {
      tone(380, 1500, 0.2, 0.05, "sine", 0.3);
      hiss(0.16, 0.05, 1500, 6000, 3, "bandpass", 0.3);
      tone(1500, 380, 0.25, 0.025, "sine", 0.5, 0.08);
    },
    crownReady() {
      [659.25, 830.61, 987.77, 1318.5].forEach((f, i) =>
        tone(f, f, 0.9, 0.028, "sine", 0.7, i * 0.06),
      );
    },
    crown(type) {
      tone(70, 32, 1.1, 0.22, "sine", 0.3);
      hiss(1.0, 0.09, [6000, 900, 3000][type] ?? 2000, 200, 0.7, "lowpass", 0.5);
      bell([523.25, 392, 466.16][type] ?? 440, 2.4, 0.06, 0.8, 0.02);
    },
    pickup(heal) {
      const f = heal ? 523.25 : 783.99;
      tone(f, f * 2, 0.22, 0.04, "triangle", 0.4);
      tone(f * 1.5, f * 3, 0.26, 0.025, "sine", 0.5, 0.06);
    },
    eclipse() {
      bell(98, 5.5, 0.16, 0.9);
      hiss(3.5, 0.05, 160, 60, 0.6, "lowpass", 0.8);
      tone(49, 45, 4, 0.12, "sine", 0.6);
    },
    duel() {
      tone(55, 40, 0.7, 0.25, "sine", 0.3);
      tone(55, 40, 0.7, 0.2, "sine", 0.3, 0.42);
      bell(146.83, 3, 0.09, 0.9, 0.84);
      tone(293.66, 277.18, 2.6, 0.03, "sawtooth", 0.8, 0.84);
    },
    heartbeat(rate = 1) {
      tone(64, 38, 0.18, 0.13 * rate, "sine", 0.05);
      tone(58, 36, 0.2, 0.1 * rate, "sine", 0.05, 0.19);
    },
    victory() {
      [261.63, 329.63, 392, 523.25, 659.25, 783.99].forEach((f, i) => {
        tone(f, f, 2.8 - i * 0.2, 0.05, "triangle", 0.7, i * 0.09);
        tone(f * 2.001, f * 2, 2 - i * 0.2, 0.012, "sine", 0.9, i * 0.09);
      });
      bell(1046.5, 3, 0.04, 0.9, 0.55);
    },
    defeat() {
      [392, 311.13, 261.63, 196].forEach((f, i) =>
        tone(f, f * 0.985, 1.8, 0.05, "triangle", 0.7, i * 0.18),
      );
      tone(55, 32, 2.2, 0.15, "sine", 0.5);
    },
    ui(kind) {
      if (kind === "hover") tone(2400, 2200, 0.035, 0.008, "sine", 0.1);
      else if (kind === "confirm") {
        tone(392, 784, 0.22, 0.04, "triangle", 0.4);
        tone(587.33, 1174.7, 0.3, 0.03, "sine", 0.5, 0.05);
      } else if (kind === "back") tone(520, 300, 0.14, 0.03, "triangle", 0.2);
      else tone(1200, 900, 0.05, 0.02, "triangle", 0.15);
    },
    // A slow, quiet bed under each arena: wind over the observatory, frost
    // chimes in the gardens, a breathing caldera. Silent while paused.
    ambience(arena) {
      if (!live()) return;
      if (amb?.arena === arena) return;
      api.stopAmbience();
      const t = ctx.currentTime,
        s = ctx.createBufferSource(),
        flt = ctx.createBiquadFilter(),
        lfo = ctx.createOscillator(),
        depth = ctx.createGain(),
        g = ctx.createGain();
      s.buffer = noiseBuf;
      s.loop = true;
      flt.type = arena === 2 ? "lowpass" : "bandpass";
      flt.Q.value = arena === 1 ? 2.5 : 0.8;
      flt.frequency.value = [520, 1700, 210][arena];
      lfo.frequency.value = [0.07, 0.11, 0.05][arena];
      depth.gain.value = [260, 700, 90][arena];
      lfo.connect(depth).connect(flt.frequency);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime([0.05, 0.03, 0.08][arena], t + 3);
      s.connect(flt).connect(g);
      out(g, 0.4);
      s.start();
      lfo.start();
      const notes = [
        [293.66, 440, 587.33, 659.25],
        [880, 1174.7, 1318.5, 1760, 1975.5],
        [110, 146.83, 164.81],
      ][arena];
      const timer = setInterval(() => {
        if (!live() || Math.random() < 0.35) return;
        if (arena === 2) {
          for (let i = 0; i < 4; i++)
            hiss(0.03, 0.02, 2500, 1200, 2, "bandpass", 0.2, rand(0, 0.8));
          if (Math.random() < 0.3) tone(48, 34, 2.5, 0.05, "sine", 0.6);
        } else bell(notes[(Math.random() * notes.length) | 0], 2.6, arena ? 0.012 : 0.016, 0.95);
      }, 2600);
      amb = { arena, g, nodes: [s, lfo], timer };
    },
    stopAmbience() {
      if (!amb) return;
      const { g, nodes, timer } = amb;
      clearInterval(timer);
      try {
        g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.4);
        nodes.forEach((n) => n.stop(ctx.currentTime + 2));
      } catch {}
      amb = null;
    },
    // The title pad: a held A-minor add-nine chord, slowly breathing.
    titlePad(on) {
      if (!on) {
        if (pad) {
          const p = pad;
          pad = null;
          try {
            p.g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.6);
            p.nodes.forEach((n) => n.stop(ctx.currentTime + 4));
          } catch {}
        }
        return;
      }
      if (pad || !live()) return;
      const t = ctx.currentTime,
        g = ctx.createGain(),
        flt = ctx.createBiquadFilter(),
        lfo = ctx.createOscillator(),
        depth = ctx.createGain(),
        nodes = [lfo];
      flt.type = "lowpass";
      flt.frequency.value = 900;
      flt.Q.value = 0.4;
      lfo.frequency.value = 0.06;
      depth.gain.value = 420;
      lfo.connect(depth).connect(flt.frequency);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.022, t + 4);
      for (const f of [110, 164.81, 220, 246.94, 329.63])
        for (const det of [-6, 6]) {
          const o = ctx.createOscillator();
          o.type = "sawtooth";
          o.frequency.value = f;
          o.detune.value = det;
          o.connect(flt);
          o.start();
          nodes.push(o);
        }
      flt.connect(g);
      out(g, 0.8);
      lfo.start();
      pad = { g, nodes };
    },
  };
  return api;
}
