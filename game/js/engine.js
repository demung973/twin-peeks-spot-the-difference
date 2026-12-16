// Twin Peeks engine: game state, panel rendering, markers, timer and input.
"use strict";

const Engine = (() => {
  const els = {};
  const state = {
    levelIndex: 0,
    found: new Set(),
    mistakes: 0,
    maxMistakes: 3,
    hintsLeft: 3,
    score: 0,
    combo: 0,
    secondsLeft: 0,
    playing: false,
    over: false,
    hintId: null,
    hintUntil: 0,
    wrongMarks: [],
    particles: [],
    hover: null,
    foundAt: new Map(),
    lastTickSecond: -1,
    demo: null,
  };

  function level() { return LEVELS[state.levelIndex]; }
  function remaining() { return level().diffs.length - state.found.size; }

  function cacheElements() {
    for (const id of [
      "panel-left", "panel-right", "level-name", "level-dots", "counter-found",
      "counter-left", "timer", "timer-fill", "score", "hearts", "hint-button",
      "hint-count", "sound-button", "message", "progress-fill", "overlay",
      "overlay-title", "overlay-text", "overlay-stars", "overlay-button",
    ]) els[id] = document.getElementById(id);
    els.leftCtx = els["panel-left"].getContext("2d");
    els.rightCtx = els["panel-right"].getContext("2d");
  }

  function startLevel(index, keepScore) {
    state.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
    state.found = new Set();
    state.foundAt = new Map();
    state.mistakes = 0;
    state.combo = 0;
    state.hintsLeft = level().hints;
    state.secondsLeft = level().seconds;
    state.playing = true;
    state.over = false;
    state.hintId = null;
    state.wrongMarks = [];
    state.particles = [];
    state.lastTickSecond = -1;
    if (!keepScore) state.score = 0;
    els.overlay.hidden = true;
    setMessage(level().tagline + " Find all " + level().diffs.length + " differences!");
    updateHud();
  }

  function setMessage(text) { els.message.textContent = text; }

  function formatTime(seconds) {
    const s = Math.max(0, Math.ceil(seconds));
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }

  function updateHud() {
    const lv = level();
    els["level-name"].textContent = "Level " + (state.levelIndex + 1) + " · " + lv.name;
    els["level-dots"].innerHTML = LEVELS.map((_, i) =>
      "<i class=\"" + (i < state.levelIndex ? "done" : i === state.levelIndex ? "now" : "") + "\"></i>"
    ).join("");
    els["counter-found"].textContent = state.found.size + " of " + lv.diffs.length + " found";
    els["counter-left"].textContent = remaining() + " left";
    els.timer.textContent = formatTime(state.secondsLeft);
    els.timer.classList.toggle("urgent", state.secondsLeft <= 20 && state.playing);
    const pct = Math.max(0, Math.min(100, (state.secondsLeft / lv.seconds) * 100));
    els["timer-fill"].style.width = pct + "%";
    els["timer-fill"].classList.toggle("low", pct <= 18);
    els.score.textContent = String(state.score);
    els.hearts.innerHTML = [0, 1, 2].map((i) =>
      "<span class=\"" + (i < state.maxMistakes - state.mistakes ? "" : "lost") + "\">♥</span>"
    ).join("");
    els["hint-count"].textContent = String(state.hintsLeft);
    els["hint-button"].disabled = state.hintsLeft <= 0 || !state.playing;
    els["progress-fill"].style.width =
      (lv.diffs.length ? (state.found.size / lv.diffs.length) * 100 : 0) + "%";
  }

  function popCounter() {
    const el = els["counter-left"];
    el.classList.remove("pop");
    void el.offsetWidth;
    el.classList.add("pop");
  }

  // ---------- rendering ----------
  function drawPanel(g, changed, now) {
    g.clearRect(0, 0, PANEL_W, PANEL_H);
    level().draw(g, changed);
    drawMarkers(g, now);
    drawHoverRing(g);
    drawWrongMarks(g, now);
    drawHintRing(g, now);
    drawParticles(g);
  }

  function drawMarkers(g, now) {
    for (const diff of level().diffs) {
      if (!state.found.has(diff.id)) continue;
      const age = state.demo ? 1 : Math.min(1, (now - (state.foundAt.get(diff.id) || 0)) / 320);
      const pop = 1 + Math.sin(age * Math.PI) * 0.35;
      const r = (diff.r * 0.82 + 6) * pop;
      g.save();
      g.shadowColor = "rgba(0,0,0,.35)";
      g.shadowBlur = 6;
      ring(g, diff.x, diff.y, r, 7, "#ffcf3f");
      g.restore();
      ring(g, diff.x, diff.y, r, 3.5, "#e2493b");
      // Check badge at the top-right of the ring.
      const bx = diff.x + r * 0.72, by = diff.y - r * 0.72;
      circle(g, bx, by, 13, "#7fbf4d");
      ring(g, bx, by, 13, 3, "#fffdf6");
      g.strokeStyle = "#fff";
      g.lineWidth = 4;
      g.lineCap = "round";
      g.lineJoin = "round";
      g.beginPath();
      g.moveTo(bx - 6, by);
      g.lineTo(bx - 2, by + 5);
      g.lineTo(bx + 7, by - 5);
      g.stroke();
    }
  }

  // A magnifier ring follows the mouse on both panels at once, so the eye
  // can compare the same spot in the original and the changed picture.
  function drawHoverRing(g) {
    if (!state.hover || state.demo || !state.playing) return;
    const { x, y } = state.hover;
    g.save();
    g.globalAlpha = 0.9;
    ring(g, x, y, 30, 3.5, "rgba(255,255,255,.95)");
    ring(g, x, y, 30, 1.8, "rgba(74,47,29,.75)");
    line(g, x - 30, y, x - 18, y, 2.5, "rgba(74,47,29,.75)");
    line(g, x + 18, y, x + 30, y, 2.5, "rgba(74,47,29,.75)");
    line(g, x, y - 30, x, y - 18, 2.5, "rgba(74,47,29,.75)");
    line(g, x, y + 18, x, y + 30, 2.5, "rgba(74,47,29,.75)");
    g.restore();
  }

  function drawWrongMarks(g, now) {
    state.wrongMarks = state.wrongMarks.filter((m) => now - m.at < 900);
    for (const mark of state.wrongMarks) {
      const fade = 1 - (now - mark.at) / 900;
      g.save();
      g.globalAlpha = Math.max(0, fade);
      g.strokeStyle = "#d63b2f";
      g.lineWidth = 8;
      g.lineCap = "round";
      const s = 17;
      g.beginPath();
      g.moveTo(mark.x - s, mark.y - s); g.lineTo(mark.x + s, mark.y + s);
      g.moveTo(mark.x + s, mark.y - s); g.lineTo(mark.x - s, mark.y + s);
      g.stroke();
      g.restore();
    }
  }

  function drawHintRing(g, now) {
    if (!state.hintId) return;
    if (!state.demo && now > state.hintUntil) { state.hintId = null; return; }
    const diff = level().diffs.find((d) => d.id === state.hintId);
    if (!diff) return;
    const pulse = state.demo ? 0.5 : (Math.sin(now / 160) + 1) / 2;
    const r = diff.r + 26 + pulse * 16;
    g.save();
    g.setLineDash([12, 9]);
    g.lineDashOffset = state.demo ? 0 : -now / 28;
    ring(g, diff.x, diff.y, r, 6, "#4da3c4");
    ring(g, diff.x, diff.y, r, 2.5, "#fffdf6");
    g.restore();
    // Magnifier badge so the hint reads at a glance.
    const bx = diff.x + r * 0.74, by = diff.y - r * 0.74;
    circle(g, bx, by, 17, "#4da3c4");
    ring(g, bx, by, 17, 3.5, "#fffdf6");
    text(g, "?", bx, by + 1, 24, "#ffffff");
  }

  function spawnParticles(x, y) {
    const colors = ["#ffcf3f", "#e2493b", "#7fbf4d", "#4da3c4", "#e97fb1"];
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * Math.PI * 2;
      const speed = 1.2 + Math.random() * 3.4;
      state.particles.push({
        x, y,
        vx: Math.cos(a) * speed,
        vy: Math.sin(a) * speed - 1.6,
        r: 3 + Math.random() * 4.5,
        color: colors[i % colors.length],
        born: performance.now(),
      });
    }
  }

  function drawParticles(g) {
    const now = performance.now();
    state.particles = state.particles.filter((p) => now - p.born < 850);
    for (const p of state.particles) {
      const t = (now - p.born) / 1000;
      const x = p.x + p.vx * t * 60;
      const y = p.y + p.vy * t * 60 + 190 * t * t;
      g.save();
      g.globalAlpha = Math.max(0, 1 - t / 0.85);
      circle(g, x, y, p.r, p.color);
      g.restore();
    }
  }

  function render(now) {
    drawPanel(els.leftCtx, NO_CHANGES, now);
    drawPanel(els.rightCtx, levelChanges(level()), now);
  }

  // ---------- gameplay ----------
  function handleClick(event) {
    if (!state.playing || state.over) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * PANEL_W;
    const y = ((event.clientY - rect.top) / rect.height) * PANEL_H;
    const hit = level().diffs.find((d) =>
      !state.found.has(d.id) &&
      Math.hypot(d.x - x, d.y - y) <= d.r + 8);
    if (hit) markFound(hit);
    else markWrong(x, y);
  }

  function markFound(diff) {
    state.found.add(diff.id);
    state.foundAt.set(diff.id, performance.now());
    if (state.hintId === diff.id) state.hintId = null;
    state.combo += 1;
    const points = 100 + (state.combo - 1) * 25;
    state.score += points;
    spawnParticles(diff.x, diff.y);
    SoundFX.found(state.combo);
    popCounter();
    if (remaining() === 0) {
      winLevel();
    } else {
      setMessage("Found it! " + diff.label + ". +" + points + " points — " +
        remaining() + " to go.");
    }
    updateHud();
  }

  function markWrong(x, y) {
    state.mistakes += 1;
    state.combo = 0;
    state.secondsLeft = Math.max(0, state.secondsLeft - 10);
    state.wrongMarks.push({ x, y, at: performance.now() });
    SoundFX.wrong();
    if (state.mistakes >= state.maxMistakes) {
      loseLevel("Out of hearts! The differences win this round.");
    } else {
      setMessage("Not there — minus 10 seconds. " +
        (state.maxMistakes - state.mistakes) + " hearts left.");
    }
    updateHud();
  }

  function useHint() {
    if (!state.playing || state.over || state.hintsLeft <= 0) return;
    const unfound = level().diffs.filter((d) => !state.found.has(d.id));
    if (!unfound.length) return;
    const pick = unfound[Math.floor(Math.random() * unfound.length)];
    state.hintId = pick.id;
    state.hintUntil = performance.now() + 2600;
    state.hintsLeft -= 1;
    state.score = Math.max(0, state.score - 50);
    SoundFX.hint();
    setMessage("Hint: look inside the blue ring. (-50 points)");
    updateHud();
  }

  function starsForWin() {
    if (state.mistakes === 0 && state.secondsLeft > level().seconds * 0.35) return 3;
    if (state.mistakes <= 1) return 2;
    return 1;
  }

  function winLevel() {
    state.playing = false;
    state.over = true;
    const timeBonus = Math.ceil(state.secondsLeft) * 5;
    state.score += timeBonus;
    SoundFX.win();
    const last = state.levelIndex === LEVELS.length - 1;
    const stars = starsForWin();
    els["overlay-title"].textContent = last ? "You win Twin Peeks!" : "Level clear!";
    els["overlay-text"].textContent =
      "All " + level().diffs.length + " differences found in " + level().name +
      " with " + formatTime(state.secondsLeft) + " to spare. Time bonus +" +
      timeBonus + " · Score " + state.score;
    els["overlay-stars"].innerHTML = [1, 2, 3].map((i) =>
      "<span class=\"" + (i <= stars ? "" : "dim") + "\">★</span>").join("");
    els["overlay-button"].textContent = last ? "Play again" : "Next level";
    els.overlay.hidden = false;
    setMessage("Every difference found. Beautiful spotting!");
    updateHud();
  }

  function loseLevel(reason) {
    state.playing = false;
    state.over = true;
    SoundFX.lose();
    els["overlay-title"].textContent = "Time's up!";
    els["overlay-text"].textContent = reason + " You found " + state.found.size +
      " of " + level().diffs.length + " in " + level().name + ". Score " + state.score;
    els["overlay-stars"].innerHTML = [1, 2, 3].map(() =>
      "<span class=\"dim\">★</span>").join("");
    els["overlay-button"].textContent = "Try again";
    els.overlay.hidden = false;
    updateHud();
  }

  function overlayAction() {
    if (state.found.size === level().diffs.length &&
        state.levelIndex < LEVELS.length - 1) {
      startLevel(state.levelIndex + 1, true);
    } else if (state.found.size === level().diffs.length) {
      startLevel(0, false);
    } else {
      startLevel(state.levelIndex, true);
    }
  }

  // ---------- demo states for screenshots ----------
  function applyDemo(name) {
    state.demo = name;
    const presets = {
      cover: { level: 0, found: 3, score: 375, seconds: 104, hints: 3 },
      hint: { level: 1, found: 3, score: 720, seconds: 121, hints: 2, hint: true },
      hard: { level: 4, found: 4, score: 1480, seconds: 96, hints: 1 },
      win: { level: 2, found: 99, score: 1960, seconds: 74, hints: 2, win: true },
    };
    const preset = presets[name] || presets.cover;
    startLevel(preset.level, false);
    state.score = preset.score;
    state.secondsLeft = preset.seconds;
    state.hintsLeft = preset.hints;
    const diffs = level().diffs;
    const count = Math.min(preset.found, diffs.length);
    for (let i = 0; i < count; i++) state.found.add(diffs[i].id);
    if (preset.hint) {
      const next = diffs[count];
      if (next) state.hintId = next.id;
      setMessage("Hint: look inside the blue ring. (-50 points)");
    } else if (!preset.win) {
      const last = diffs[count - 1];
      setMessage("Found it! " + last.label + ". " + remaining() + " to go.");
    }
    if (preset.win) {
      state.playing = false;
      state.over = true;
      els["overlay-title"].textContent = "Level clear!";
      els["overlay-text"].textContent =
        "All " + diffs.length + " differences found in " + level().name +
        " with " + formatTime(state.secondsLeft) + " to spare. Score " + state.score;
      els["overlay-stars"].innerHTML = "★★★";
      els["overlay-button"].textContent = "Next level";
      els.overlay.hidden = false;
      setMessage("Every difference found. Beautiful spotting!");
    }
    updateHud();
    render(performance.now());
  }

  // ---------- main loop ----------
  let lastFrame = 0;
  function frame(now) {
    const dt = Math.min(0.1, (now - lastFrame) / 1000 || 0);
    lastFrame = now;
    if (state.playing && !state.over && !state.demo) {
      state.secondsLeft -= dt;
      const whole = Math.ceil(state.secondsLeft);
      if (whole !== state.lastTickSecond) {
        state.lastTickSecond = whole;
        if (whole <= 10 && whole > 0) SoundFX.tick();
        updateHud();
      }
      if (state.secondsLeft <= 0) {
        state.secondsLeft = 0;
        loseLevel("The clock ran out.");
      }
    }
    render(now);
    requestAnimationFrame(frame);
  }

  function bindInput() {
    els["panel-left"].addEventListener("click", handleClick);
    els["panel-right"].addEventListener("click", handleClick);
    for (const panel of [els["panel-left"], els["panel-right"]]) {
      panel.addEventListener("mousemove", (event) => {
        const rect = panel.getBoundingClientRect();
        state.hover = {
          x: ((event.clientX - rect.left) / rect.width) * PANEL_W,
          y: ((event.clientY - rect.top) / rect.height) * PANEL_H,
        };
      });
      panel.addEventListener("mouseleave", () => { state.hover = null; });
    }
    els["hint-button"].addEventListener("click", useHint);
    els["overlay-button"].addEventListener("click", overlayAction);
    els["sound-button"].addEventListener("click", () => {
      const on = !SoundFX.isEnabled();
      SoundFX.setEnabled(on);
      els["sound-button"].textContent = on ? "Sound on" : "Sound off";
      els["sound-button"].setAttribute("aria-pressed", String(on));
    });
    document.addEventListener("keydown", (event) => {
      const key = event.key.toLowerCase();
      if (key === "h") useHint();
      else if (key === "r") startLevel(state.levelIndex, true);
      else if (key === "n" && state.over) overlayAction();
      else if (key >= "1" && key <= "5") startLevel(Number(key) - 1, true);
    });
  }

  return {
    boot() {
      cacheElements();
      bindInput();
      const shot = new URLSearchParams(location.search).get("shot");
      if (shot) applyDemo(shot);
      else startLevel(0, false);
      requestAnimationFrame(frame);
    },
    // Exposed for local testing in the console.
    _state: state,
    _startLevel: startLevel,
  };
})();
