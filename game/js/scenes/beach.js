// Level 3 scene: a beach with lighthouse, sailboat and sandcastle.
"use strict";

const BEACH_DIFFS = [
  { id: "sail", x: 330, y: 190, r: 42, label: "The sail lost its stripe" },
  { id: "lighthouse", x: 508, y: 168, r: 40, label: "The lighthouse lamp went dark" },
  { id: "umbrella", x: 128, y: 356, r: 44, label: "The umbrella changed colour" },
  { id: "crab", x: 452, y: 496, r: 38, label: "The crab lost a claw" },
  { id: "starfish", x: 250, y: 512, r: 34, label: "A starfish vanished" },
  { id: "flag", x: 356, y: 428, r: 34, label: "The sandcastle flag changed colour" },
  { id: "gull", x: 176, y: 96, r: 34, label: "A seagull vanished" },
  { id: "ball", x: 520, y: 428, r: 36, label: "The beach ball lost a panel colour" },
  { id: "shell", x: 84, y: 508, r: 32, label: "A shell changed colour" },
];

function drawBeach(g, changed) {
  g.fillStyle = vGradient(g, 0, 300, [[0, "#7ec8f0"], [1, "#d8f3fb"]]);
  g.fillRect(0, 0, PANEL_W, 300);
  circle(g, 74, 70, 34, "#ffd94d");
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(g, 74 + Math.cos(a) * 42, 70 + Math.sin(a) * 42,
      74 + Math.cos(a) * 54, 70 + Math.sin(a) * 54, 5, "#ffb52e");
  }
  cloud(g, 250, 62, 0.85, "rgba(255,255,255,.95)");
  cloud(g, 452, 44, 0.65, "rgba(255,255,255,.9)");
  if (!changed.has("gull")) drawBeachGull(g, 176, 96, 1);
  drawBeachGull(g, 222, 126, 0.75);
  drawBeachGull(g, 398, 88, 0.85);
  // Sea with wave bands.
  g.fillStyle = vGradient(g, 248, 420, [[0, "#2e9bc6"], [1, "#57c4dd"]]);
  g.fillRect(0, 248, PANEL_W, 172);
  g.strokeStyle = "rgba(255,255,255,.75)"; g.lineWidth = 4; g.lineCap = "round";
  const rnd = seeded(5);
  for (let i = 0; i < 26; i++) {
    const x = 20 + rnd() * 540, y = 266 + rnd() * 128, w = 26 + rnd() * 40;
    g.beginPath(); g.arc(x, y, w / 2, Math.PI * 0.12, Math.PI * 0.62); g.stroke();
  }
  drawBeachBoat(g, changed);
  drawBeachLighthouse(g, changed);
  // Sand with a foamy edge.
  g.fillStyle = "#f7dc9f";
  g.beginPath();
  g.moveTo(0, 408);
  g.bezierCurveTo(160, 386, 330, 430, 600, 398);
  g.lineTo(600, 560); g.lineTo(0, 560); g.closePath(); g.fill();
  g.strokeStyle = "rgba(255,255,255,.95)"; g.lineWidth = 9;
  g.beginPath();
  g.moveTo(0, 408);
  g.bezierCurveTo(160, 386, 330, 430, 600, 398);
  g.stroke();
  const rnd2 = seeded(21);
  for (let i = 0; i < 90; i++) {
    circle(g, rnd2() * 600, 424 + rnd2() * 128, 2, "rgba(201,160,90,.55)");
  }
  drawBeachUmbrella(g, changed);
  drawBeachCastle(g, changed);
  drawBeachCritters(g, changed);
}

function drawBeachGull(g, x, y, s) {
  ellipse(g, x, y, 17 * s, 9 * s, "#fffdf6");
  circle(g, x + 16 * s, y - 6 * s, 8 * s, "#fffdf6");
  poly(g, [[x + 23 * s, y - 6 * s], [x + 34 * s, y - 3 * s], [x + 23 * s, y]], "#ffb52e");
  circle(g, x + 18 * s, y - 8 * s, 2 * s, "#333");
  g.strokeStyle = "#d8e4ea"; g.lineWidth = 5 * s; g.lineCap = "round";
  g.beginPath(); g.moveTo(x - 4 * s, y - 4 * s);
  g.quadraticCurveTo(x - 22 * s, y - 20 * s, x - 36 * s, y - 12 * s); g.stroke();
  poly(g, [[x - 16 * s, y], [x - 30 * s, y - 5 * s], [x - 28 * s, y + 5 * s]], "#d8e4ea");
}

function drawBeachBoat(g, changed) {
  // Sailboat with striped sail; the stripe is a difference.
  line(g, 330, 128, 330, 262, 6, "#8a5a2b");
  poly(g, [[330, 128], [356, 140], [330, 150]], "#e2493b");
  // Main sail.
  poly(g, [[338, 140], [338, 252], [402, 252]], "#fffdf6");
  if (!changed.has("sail")) {
    g.save();
    g.beginPath();
    g.moveTo(338, 140); g.lineTo(338, 252); g.lineTo(402, 252); g.closePath();
    g.clip();
    g.fillStyle = "#4da3c4";
    g.fillRect(330, 186, 90, 22);
    g.restore();
  }
  poly(g, [[322, 152], [322, 252], [272, 252]], "#ffe9c9");
  // Hull and wake.
  poly(g, [[258, 258], [416, 258], [392, 292], [284, 292]], "#c94f4f");
  fillRR(g, 258, 252, 158, 10, 4, "#8a5a2b");
  circle(g, 312, 274, 8, "#fff3df");
  circle(g, 342, 274, 8, "#fff3df");
  circle(g, 372, 274, 8, "#fff3df");
  g.strokeStyle = "rgba(255,255,255,.85)"; g.lineWidth = 4;
  g.beginPath(); g.arc(300, 302, 42, Math.PI * 0.1, Math.PI * 0.6); g.stroke();
  g.beginPath(); g.arc(380, 306, 52, Math.PI * 0.25, Math.PI * 0.8); g.stroke();
  // A tiny sailor.
  circle(g, 300, 238, 10, "#f2c49b");
  fillRR(g, 290, 246, 20, 14, 5, "#4da3c4");
  poly(g, [[288, 232], [312, 232], [300, 220]], "#ffd94d");
}

function drawBeachLighthouse(g, changed) {
  // Rocky point and striped lighthouse; the lamp is a difference.
  poly(g, [[440, 420], [478, 356], [548, 348], [600, 398], [600, 430], [440, 430]], "#8d99a6");
  poly(g, [[478, 356], [548, 348], [570, 392], [500, 400]], "#a7b4c0");
  const tower = [[492, 356], [500, 196], [540, 196], [548, 356]];
  g.save();
  poly(g, tower, "#fffdf6");
  g.beginPath();
  g.moveTo(492, 356); g.lineTo(500, 196); g.lineTo(540, 196); g.lineTo(548, 356);
  g.closePath(); g.clip();
  g.fillStyle = "#e2493b";
  g.fillRect(488, 224, 64, 34);
  g.fillRect(488, 292, 64, 34);
  g.restore();
  fillRR(g, 512, 318, 18, 38, 8, "#6b3d14");
  fillRR(g, 511, 262, 18, 24, 4, "#2c3e63");
  // Gallery and lamp room.
  fillRR(g, 492, 186, 56, 12, 4, "#4a4a52");
  fillRR(g, 502, 150, 36, 38, 4, changed.has("lighthouse") ? "#5a6a7a" : "#ffe98a");
  if (!changed.has("lighthouse")) {
    circle(g, 520, 168, 11, "#fff6c9");
    g.fillStyle = "rgba(255,233,138,.30)";
    poly(g, [[502, 158], [392, 118], [392, 196], [502, 182]], "rgba(255,233,138,.30)");
  }
  poly(g, [[496, 152], [520, 122], [544, 152]], "#c94f4f");
  circle(g, 520, 118, 5, "#8a5a2b");
}

function drawBeachUmbrella(g, changed) {
  // Striped beach umbrella over a towel; colours are a difference.
  groundShadow(g, 140, 478, 104);
  line(g, 132, 356, 152, 478, 7, "#8a5a2b");
  const cols = changed.has("umbrella")
    ? ["#4da3c4", "#fffdf6", "#4da3c4", "#fffdf6", "#4da3c4", "#fffdf6"]
    : ["#e2493b", "#fffdf6", "#e2493b", "#fffdf6", "#e2493b", "#fffdf6"];
  stripedFan(g, 128, 362, 108, cols, Math.PI, Math.PI * 2);
  g.strokeStyle = "rgba(0,0,0,.12)"; g.lineWidth = 3;
  g.beginPath(); g.arc(128, 362, 108, Math.PI, Math.PI * 2); g.stroke();
  for (let i = 0; i <= 6; i++) {
    const a = Math.PI + (i / 6) * Math.PI;
    circle(g, 128 + Math.cos(a) * 108, 362 + Math.sin(a) * 108, 7, cols[i % 6]);
  }
  line(g, 128, 362, 128, 238, 5, "#8a5a2b");
  circle(g, 128, 234, 7, "#ffb52e");
  // Towel with stripes, book and drink.
  g.save();
  g.translate(142, 492); g.rotate(-0.06);
  fillRR(g, -86, -26, 172, 54, 8, "#4da3c4");
  g.fillStyle = "#fffdf6";
  for (let x = -86; x < 86; x += 34) g.fillRect(x, -26, 15, 54);
  g.restore();
  g.save();
  g.translate(104, 486); g.rotate(0.3);
  fillRR(g, -24, -16, 48, 32, 4, "#c94f6d");
  fillRR(g, -3, -16, 6, 32, 2, "#fff3df");
  g.restore();
  fillRR(g, 196, 462, 20, 30, 4, "#ffb52e");
  line(g, 206, 462, 218, 440, 4, "#e2493b");
  circle(g, 198, 458, 8, "#f7d154");
  // Bucket and spade.
  poly(g, [[44, 452], [84, 452], [78, 492], [50, 492]], "#7fbf4d");
  fillRR(g, 42, 446, 44, 10, 4, "#5da244");
  line(g, 96, 492, 112, 458, 6, "#ffb52e");
  poly(g, [[112, 458], [126, 442], [132, 458], [118, 468]], "#e2493b");
}

function drawBeachCastle(g, changed) {
  groundShadow(g, 356, 512, 104);
  const sand = "#eec987", dark = "#dda95e";
  fillRR(g, 292, 446, 128, 62, 8, sand);
  fillRR(g, 284, 402, 44, 106, 8, sand);
  fillRR(g, 384, 402, 44, 106, 8, sand);
  fillRR(g, 332, 388, 52, 120, 8, sand);
  for (const [x, y, w] of [[284, 402, 44], [384, 402, 44], [332, 388, 52]]) {
    for (let i = 0; i < 3; i++) fillRR(g, x + 3 + i * (w / 3), y - 14, w / 3 - 7, 16, 3, sand);
  }
  // Door, windows, shell decorations.
  fillRR(g, 342, 462, 32, 46, 15, "#8a5a2b");
  fillRR(g, 298, 428, 16, 22, 7, "#8a5a2b");
  fillRR(g, 398, 428, 16, 22, 7, "#8a5a2b");
  fillRR(g, 350, 414, 16, 22, 7, "#8a5a2b");
  circle(g, 316, 478, 7, "#e97fb1");
  circle(g, 398, 482, 7, "#4da3c4");
  circle(g, 358, 452, 6, "#fffdf6");
  g.strokeStyle = dark; g.lineWidth = 3;
  for (const x of [300, 340, 380, 412]) {
    g.beginPath(); g.moveTo(x, 500); g.lineTo(x + 18, 500); g.stroke();
  }
  // Flag on the middle tower (colour is a difference).
  line(g, 358, 388, 358, 344, 4, "#8a5a2b");
  poly(g, [[358, 344], [392, 354], [358, 366]],
    changed.has("flag") ? "#4da3c4" : "#e2493b");
  // Moat with water.
  g.strokeStyle = "#57c4dd"; g.lineWidth = 9;
  g.beginPath(); g.ellipse(356, 514, 104, 20, 0, Math.PI * 0.08, Math.PI * 0.92); g.stroke();
}

function drawBeachCritters(g, changed) {
  // Crab; a missing claw is a difference.
  groundShadow(g, 452, 522, 54);
  ellipse(g, 452, 500, 34, 24, "#e2493b");
  ellipse(g, 452, 506, 24, 15, "#f0806e");
  line(g, 440, 482, 436, 466, 4, "#c93a2e");
  line(g, 464, 482, 468, 466, 4, "#c93a2e");
  circle(g, 436, 462, 7, "#fffdf6");
  circle(g, 468, 462, 7, "#fffdf6");
  circle(g, 436, 462, 3.4, "#333");
  circle(g, 468, 462, 3.4, "#333");
  g.strokeStyle = "#c93a2e"; g.lineWidth = 3.5; g.lineCap = "round";
  g.beginPath(); g.arc(452, 498, 10, Math.PI * 0.15, Math.PI * 0.85); g.stroke();
  const claw = (x, y, flip) => {
    g.strokeStyle = "#e2493b"; g.lineWidth = 9;
    g.beginPath(); g.moveTo(452 + flip * 28, 492);
    g.quadraticCurveTo(x, y + 16, x, y); g.stroke();
    circle(g, x, y - 6, 15, "#e2493b");
    poly(g, [[x, y - 6], [x + flip * 20, y - 20], [x + flip * 8, y + 2]], "#f7dc9f");
  };
  claw(402, 478, -1);
  if (!changed.has("crab")) claw(502, 478, 1);
  g.strokeStyle = "#c93a2e"; g.lineWidth = 6;
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
    g.beginPath();
    g.moveTo(452 + s * 30, 504 + i * 7);
    g.lineTo(452 + s * (52 + i * 4), 514 + i * 6);
    g.stroke();
  }
  // Starfish and shells; one starfish and a shell colour are differences.
  const star = (x, y, r, color) => {
    g.fillStyle = color;
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const rad = i % 2 ? r * 0.48 : r;
      const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
      if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
    }
    g.closePath(); g.fill();
    circle(g, x, y, r * 0.16, "rgba(255,255,255,.75)");
  };
  if (!changed.has("starfish")) star(250, 512, 26, "#f28c4b");
  star(548, 522, 20, "#e97fb1");
  const shell = (x, y, color) => {
    g.fillStyle = color;
    g.beginPath(); g.arc(x, y, 17, Math.PI, 0); g.closePath(); g.fill();
    g.strokeStyle = "rgba(138,90,43,.5)"; g.lineWidth = 2.5;
    for (let i = -2; i <= 2; i++) {
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + i * 7, y - 15); g.stroke();
    }
  };
  shell(84, 516, changed.has("shell") ? "#b678d9" : "#f4b8cd");
  shell(216, 540, "#ffe9c9");
  shell(486, 546, "#f4b8cd");
  // Beach ball; one panel colour is a difference.
  groundShadow(g, 520, 462, 40);
  circle(g, 520, 428, 34, "#fffdf6");
  g.save();
  g.beginPath(); g.arc(520, 428, 34, 0, Math.PI * 2); g.clip();
  const panels = changed.has("ball")
    ? ["#e2493b", "#ffd94d", "#ffd94d"]
    : ["#e2493b", "#ffd94d", "#4da3c4"];
  ellipse(g, 494, 428, 17, 38, panels[0]);
  ellipse(g, 520, 428, 15, 38, panels[1]);
  ellipse(g, 546, 428, 17, 38, panels[2]);
  g.restore();
  ring(g, 520, 428, 34, 3, "rgba(74,47,29,.25)");
  circle(g, 520, 398, 7, "#fffdf6");
}
