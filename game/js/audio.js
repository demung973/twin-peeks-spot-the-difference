// Tiny WebAudio sound effects, synthesized locally: no audio files needed.
"use strict";

const SoundFX = (() => {
  let ctx = null;
  let enabled = true;

  function ensureContext() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function tone(freq, start, dur, type, gain) {
    const ac = ensureContext();
    if (!ac || !enabled) return;
    const osc = ac.createOscillator();
    const amp = ac.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, ac.currentTime + start);
    amp.gain.setValueAtTime(0.0001, ac.currentTime + start);
    amp.gain.exponentialRampToValueAtTime(gain || 0.16, ac.currentTime + start + 0.015);
    amp.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + start + dur);
    osc.connect(amp).connect(ac.destination);
    osc.start(ac.currentTime + start);
    osc.stop(ac.currentTime + start + dur + 0.05);
  }

  return {
    setEnabled(value) { enabled = value; },
    isEnabled() { return enabled; },
    found(combo) {
      const base = 660 + Math.min(combo, 8) * 45;
      tone(base, 0, 0.16, "triangle", 0.2);
      tone(base * 1.5, 0.07, 0.22, "triangle", 0.18);
      tone(base * 2, 0.14, 0.3, "sine", 0.12);
    },
    wrong() {
      tone(196, 0, 0.22, "square", 0.07);
      tone(147, 0.09, 0.3, "square", 0.07);
    },
    hint() {
      tone(1175, 0, 0.14, "sine", 0.14);
      tone(1568, 0.1, 0.2, "sine", 0.12);
    },
    tick() { tone(1047, 0, 0.07, "sine", 0.08); },
    win() {
      [523, 659, 784, 1047, 784, 1047].forEach((f, i) =>
        tone(f, i * 0.13, 0.34, "triangle", 0.18));
    },
    lose() {
      [392, 349, 311, 262].forEach((f, i) =>
        tone(f, i * 0.18, 0.36, "triangle", 0.16));
    },
  };
})();
