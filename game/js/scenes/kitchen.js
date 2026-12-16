// Level 1 scene: a cozy kitchen. drawKitchen(g, changed) paints the panel;
// `changed` is a Set of difference ids that differ from the original.
"use strict";

const KITCHEN_DIFFS = [
  { id: "clock", x: 478, y: 92, r: 40, label: "The clock shows a different time" },
  { id: "bird", x: 128, y: 118, r: 34, label: "A bird vanished from the window" },
  { id: "jar", x: 300, y: 150, r: 34, label: "A jam jar changed colour" },
  { id: "kettle", x: 210, y: 318, r: 40, label: "The kettle lost its steam" },
  { id: "picture", x: 392, y: 196, r: 40, label: "The picture's sun became a moon" },
  { id: "mug", x: 452, y: 452, r: 36, label: "The mug changed colour" },
  { id: "catbow", x: 120, y: 468, r: 38, label: "The cat lost its bow" },
];

function drawKitchen(g, changed) {
  // Wall and floor.
  g.fillStyle = vGradient(g, 0, 400, [[0, "#fdeed3"], [1, "#f9dcb4"]]);
  g.fillRect(0, 0, PANEL_W, 400);
  g.fillStyle = "#c98d54";
  g.fillRect(0, 400, PANEL_W, 160);
  g.strokeStyle = "rgba(120,72,30,.35)";
  g.lineWidth = 2;
  for (let x = -80; x < 680; x += 74) {
    g.beginPath(); g.moveTo(x, 400); g.lineTo(x - 46, 560); g.stroke();
  }
  line(g, 0, 400, 600, 400, 5, "#a96f38");

  // Bunting across the top.
  const buntColors = ["#e2493b", "#ffb52e", "#7fbf4d", "#4da3c4", "#e97fb1"];
  g.strokeStyle = "#a96f38"; g.lineWidth = 2.5;
  g.beginPath(); g.moveTo(-6, 26); g.quadraticCurveTo(300, 74, 606, 22); g.stroke();
  for (let i = 0; i < 11; i++) {
    const t = i / 10, x = -6 + t * 612;
    const y = 26 + Math.sin(t * Math.PI) * 30 - t * 4;
    poly(g, [[x - 15, y], [x + 15, y - 2], [x, y + 30]], buntColors[i % 5]);
  }

  drawKitchenWindow(g, changed);
  drawKitchenClock(g, changed);
  drawKitchenShelves(g, changed);
  drawKitchenPicture(g, changed);
  drawKitchenCounter(g, changed);
  drawKitchenTable(g, changed);
  drawKitchenCat(g, changed);
}

function drawKitchenWindow(g, changed) {
  fillRR(g, 52, 66, 168, 196, 10, "#8a5a2b");
  g.fillStyle = vGradient(g, 76, 252, [[0, "#bfe6f7"], [1, "#e8f7e2"]]);
  g.fillRect(62, 76, 148, 176);
  circle(g, 178, 108, 20, "#ffd94d");
  cloud(g, 104, 104, 0.55, "rgba(255,255,255,.95)");
  ellipse(g, 84, 252, 90, 34, "#8fce62");
  ellipse(g, 196, 256, 80, 30, "#74bd4e");
  if (!changed.has("bird")) bird(g, 128, 118, 1.15, "#3d5a73");
  bird(g, 164, 140, 0.8, "#3d5a73");
  // Window cross bars and sill plant.
  line(g, 136, 76, 136, 252, 7, "#8a5a2b");
  line(g, 62, 164, 210, 164, 7, "#8a5a2b");
  fillRR(g, 44, 256, 184, 14, 5, "#a96f38");
  poly(g, [[88, 258], [116, 258], [110, 232], [94, 232]], "#d96f4e");
  flower(g, 102, 220, 11, "#e97fb1", "#ffd94d");
  ellipse(g, 88, 230, 10, 5, "#5da244", -0.6);
  ellipse(g, 116, 230, 10, 5, "#5da244", 0.6);
  // Curtains with dots.
  for (const side of [0, 1]) {
    const x = side ? 196 : 52;
    g.fillStyle = "#e2493b";
    g.beginPath();
    g.moveTo(x, 60); g.lineTo(x + (side ? 30 : -4), 60);
    g.quadraticCurveTo(x + (side ? 6 : 26), 160, x + (side ? 26 : 2), 268);
    g.lineTo(x + (side ? 2 : 24), 268);
    g.quadraticCurveTo(x + (side ? 16 : 8), 160, x, 60);
    g.fill();
    const rnd = seeded(side ? 7 : 3);
    for (let i = 0; i < 9; i++) {
      circle(g, x + 6 + rnd() * 16, 84 + rnd() * 168, 3.4, "#ffd9d2");
    }
  }
}

function drawKitchenClock(g, changed) {
  circle(g, 478, 92, 40, "#fffdf6");
  ring(g, 478, 92, 40, 7, "#8a5a2b");
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(g, 478 + Math.sin(a) * 31, 92 - Math.cos(a) * 31, i % 3 ? 2 : 3.4, "#8a5a2b");
  }
  const hourA = changed.has("clock") ? 2.6 : 5.2;
  const minA = changed.has("clock") ? 0.4 : 1.05;
  line(g, 478, 92, 478 + Math.sin(hourA) * 19, 92 - Math.cos(hourA) * 19, 6, "#4a2f1d");
  line(g, 478, 92, 478 + Math.sin(minA) * 28, 92 - Math.cos(minA) * 28, 4, "#4a2f1d");
  circle(g, 478, 92, 4.5, "#e2493b");
}

function drawKitchenShelves(g, changed) {
  // Two shelves with jars, plates and a teapot.
  for (const shelfY of [168, 238]) {
    fillRR(g, 252, shelfY, 150, 10, 4, "#a96f38");
    poly(g, [[264, shelfY + 10], [278, shelfY + 10], [264, shelfY + 28]], "#8a5a2b");
    poly(g, [[388, shelfY + 10], [402, shelfY + 10], [402, shelfY + 28]], "#8a5a2b");
  }
  const jar = (x, y, body, lid) => {
    fillRR(g, x - 15, y - 38, 30, 38, 7, body);
    fillRR(g, x - 16, y - 46, 32, 10, 4, lid);
    fillRR(g, x - 9, y - 28, 18, 15, 3, "rgba(255,255,255,.75)");
  };
  jar(278, 168, "#f2a541", "#c96a2e");
  jar(300, 168, changed.has("jar") ? "#7fbf4d" : "#c94f6d", "#8a5a2b");
  jar(322, 168, "#f7d154", "#c96a2e");
  // Stacked plates.
  for (let i = 0; i < 4; i++) ellipse(g, 366, 162 - i * 8, 27, 7, i % 2 ? "#bfe6f7" : "#fffdf6");
  // Lower shelf: teapot, cups, cookbook.
  ellipse(g, 282, 220, 24, 18, "#4da3c4");
  poly(g, [[258, 214], [240, 204], [256, 228]], "#4da3c4");
  g.strokeStyle = "#35708f"; g.lineWidth = 5;
  g.beginPath(); g.arc(308, 218, 11, -1.1, 1.2); g.stroke();
  circle(g, 282, 200, 6, "#35708f");
  fillRR(g, 330, 214, 22, 24, 4, "#e97fb1");
  fillRR(g, 356, 214, 22, 24, 4, "#7fbf4d");
  g.save();
  g.translate(392, 216); g.rotate(-0.1);
  fillRR(g, -7, -24, 15, 48, 3, "#e2493b");
  fillRR(g, -7, -24, 5, 48, 2, "#b23327");
  g.restore();
}

function drawKitchenPicture(g, changed) {
  fillRR(g, 348, 152, 88, 88, 6, "#8a5a2b");
  g.fillStyle = changed.has("picture") ? "#2c3e63" : "#bfe6f7";
  g.fillRect(356, 160, 72, 72);
  if (changed.has("picture")) {
    circle(g, 404, 184, 13, "#f7e8b0");
    circle(g, 410, 180, 11, "#2c3e63");
    const rnd = seeded(11);
    for (let i = 0; i < 14; i++) circle(g, 360 + rnd() * 64, 164 + rnd() * 40, 1.8, "#fff");
  } else {
    circle(g, 404, 184, 13, "#ffd94d");
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      line(g, 404 + Math.cos(a) * 17, 184 + Math.sin(a) * 17,
        404 + Math.cos(a) * 23, 184 + Math.sin(a) * 23, 3, "#ffb52e");
    }
  }
  ellipse(g, 376, 232, 34, 16, "#74bd4e");
  ellipse(g, 416, 234, 30, 14, "#5da244");
  flower(g, 378, 218, 7, "#e97fb1", "#fff");
  flower(g, 406, 222, 6, "#fff", "#ffd94d");
}

function drawKitchenCounter(g, changed) {
  // Counter run with cabinets, stove, kettle and hanging pans.
  fillRR(g, 40, 330, 420, 18, 6, "#8a5a2b");
  fillRR(g, 48, 348, 404, 96, 6, "#f2c184");
  for (let i = 0; i < 4; i++) {
    const x = 60 + i * 100;
    fillRR(g, x, 360, 84, 72, 6, "#eab676");
    circle(g, x + 72, 396, 5, "#8a5a2b");
  }
  // Stove top with two burners and a pot.
  fillRR(g, 150, 316, 150, 16, 6, "#4a4a52");
  ellipse(g, 186, 322, 26, 6, "#2e2e35");
  ellipse(g, 262, 322, 26, 6, "#2e2e35");
  fillRR(g, 238, 282, 50, 36, 6, "#9fb6c4");
  fillRR(g, 234, 274, 58, 10, 5, "#7d97a8");
  circle(g, 263, 270, 6, "#4a4a52");
  // Kettle on the left burner; steam curls are a difference.
  ellipse(g, 186, 300, 30, 24, "#e2493b");
  poly(g, [[160, 292], [138, 278], [156, 310]], "#c93a2e");
  g.strokeStyle = "#8a2a20"; g.lineWidth = 6;
  g.beginPath(); g.arc(186, 284, 20, Math.PI * 1.05, Math.PI * 1.95); g.stroke();
  circle(g, 186, 272, 6, "#4a2f1d");
  if (!changed.has("kettle")) {
    g.strokeStyle = "rgba(120,150,170,.75)"; g.lineWidth = 5; g.lineCap = "round";
    for (const dx of [-8, 6]) {
      g.beginPath();
      g.moveTo(146 + dx, 268);
      g.bezierCurveTo(138 + dx, 248, 156 + dx, 238, 146 + dx, 216);
      g.stroke();
    }
  }
  // Sink with faucet and bubbles, right of stove.
  fillRR(g, 330, 318, 104, 14, 6, "#b9cdd8");
  g.strokeStyle = "#7d97a8"; g.lineWidth = 7;
  g.beginPath(); g.moveTo(382, 318); g.lineTo(382, 288);
  g.quadraticCurveTo(382, 272, 400, 274); g.stroke();
  circle(g, 356, 314, 7, "rgba(255,255,255,.9)");
  circle(g, 374, 310, 9, "rgba(255,255,255,.9)");
  circle(g, 396, 314, 6, "rgba(255,255,255,.9)");
  // Hanging pans on a rail.
  line(g, 452, 262, 566, 262, 5, "#8a5a2b");
  for (const [x, r, col] of [[478, 24, "#5a5a66"], [526, 19, "#c96a2e"]]) {
    line(g, x, 262, x, 282, 4, "#4a4a52");
    circle(g, x, 282 + r, r, col);
    circle(g, x, 282 + r, r * 0.68, "rgba(255,255,255,.22)");
  }
  // Fridge at the right edge with magnets and a note.
  fillRR(g, 472, 330, 104, 196, 12, "#dfe9ee");
  line(g, 472, 402, 576, 402, 4, "#b9cdd8");
  fillRR(g, 486, 352, 8, 34, 4, "#9fb6c4");
  fillRR(g, 486, 420, 8, 44, 4, "#9fb6c4");
  fillRR(g, 516, 346, 44, 54, 3, "#fff8d6");
  text(g, "MILK", 538, 362, 13, "#8a5a2b");
  text(g, "EGGS", 538, 380, 13, "#8a5a2b");
  circle(g, 522, 350, 6, "#e2493b");
  circle(g, 554, 430, 7, "#7fbf4d");
  circle(g, 530, 452, 7, "#ffb52e");
  circle(g, 556, 478, 7, "#4da3c4");
}

function drawKitchenTable(g, changed) {
  // Rug, round table with breakfast things.
  ellipse(g, 330, 522, 238, 34, "#c94f6d");
  ellipse(g, 330, 522, 196, 26, "#e97fb1");
  ellipse(g, 330, 522, 140, 18, "#f4b8cd");
  groundShadow(g, 372, 512, 150);
  fillRR(g, 360, 452, 24, 58, 6, "#8a5a2b");
  ellipse(g, 372, 514, 62, 10, "#8a5a2b");
  ellipse(g, 372, 450, 168, 30, "#a96f38");
  ellipse(g, 372, 443, 168, 30, "#c98d54");
  // Tablecloth checks.
  g.save();
  g.beginPath(); g.ellipse(372, 443, 168, 30, 0, 0, Math.PI * 2); g.clip();
  g.fillStyle = "rgba(255,248,236,.85)";
  for (let x = 220; x < 540; x += 36) g.fillRect(x, 408, 17, 72);
  g.restore();
  // Croissant plate.
  ellipse(g, 306, 440, 44, 13, "#fffdf6");
  ellipse(g, 292, 434, 20, 11, "#e0a458", -0.3);
  ellipse(g, 314, 432, 22, 12, "#eda95e", 0.25);
  ellipse(g, 303, 428, 16, 10, "#f4bc72");
  // Fruit bowl.
  poly(g, [[376, 428], [436, 428], [420, 450], [392, 450]], "#4da3c4");
  circle(g, 392, 422, 13, "#e2493b");
  circle(g, 412, 418, 13, "#ffb52e");
  circle(g, 424, 426, 11, "#7fbf4d");
  ellipse(g, 414, 404, 8, 4, "#5da244", -0.5);
  // Mug (colour is a difference) with a heart.
  const mugColor = changed.has("mug") ? "#4da3c4" : "#e2493b";
  fillRR(g, 436, 424, 34, 36, 7, mugColor);
  g.strokeStyle = mugColor; g.lineWidth = 6;
  g.beginPath(); g.arc(476, 442, 11, -1.2, 1.2); g.stroke();
  text(g, "♥", 453, 443, 19, "#fff3df");
  // Small vase with tulips.
  poly(g, [[248, 446], [272, 446], [266, 416], [254, 416]], "#7fbf4d");
  line(g, 260, 416, 248, 392, 3.5, "#5da244");
  line(g, 260, 416, 262, 388, 3.5, "#5da244");
  line(g, 260, 416, 274, 394, 3.5, "#5da244");
  flower(g, 247, 388, 10, "#e2493b", "#ffd94d");
  flower(g, 263, 382, 10, "#ffb52e", "#e2493b");
  flower(g, 276, 390, 9, "#e97fb1", "#fff");
}

function drawKitchenCat(g, changed) {
  // Ginger cat sitting by the rug; its bow is a difference.
  groundShadow(g, 122, 516, 62);
  ellipse(g, 122, 478, 46, 40, "#f2a541");
  ellipse(g, 122, 492, 30, 26, "#fbd9a8");
  circle(g, 122, 428, 34, "#f2a541");
  poly(g, [[96, 408], [90, 376], [116, 396]], "#f2a541");
  poly(g, [[148, 408], [154, 376], [128, 396]], "#f2a541");
  poly(g, [[99, 402], [96, 386], [110, 396]], "#f4b8cd");
  poly(g, [[145, 402], [148, 386], [134, 396]], "#f4b8cd");
  // Stripes.
  g.strokeStyle = "#d97f26"; g.lineWidth = 5; g.lineCap = "round";
  for (const dx of [-16, 0, 16]) {
    g.beginPath(); g.moveTo(122 + dx, 400); g.lineTo(122 + dx, 412); g.stroke();
  }
  // Face: happy closed eyes, nose, whiskers.
  g.strokeStyle = "#4a2f1d"; g.lineWidth = 3.5;
  g.beginPath(); g.arc(108, 430, 7, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
  g.beginPath(); g.arc(136, 430, 7, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
  poly(g, [[117, 442], [127, 442], [122, 449]], "#e97fb1");
  g.lineWidth = 2;
  for (const s of [-1, 1]) {
    line(g, 122 + s * 14, 444, 122 + s * 38, 440, 2, "#b98a5a");
    line(g, 122 + s * 14, 449, 122 + s * 38, 452, 2, "#b98a5a");
  }
  // Tail curling around, paws.
  g.strokeStyle = "#f2a541"; g.lineWidth = 15;
  g.beginPath(); g.moveTo(162, 500); g.quadraticCurveTo(196, 506, 188, 472); g.stroke();
  g.strokeStyle = "#d97f26"; g.lineWidth = 15;
  g.beginPath(); g.moveTo(190, 484); g.quadraticCurveTo(192, 476, 188, 470); g.stroke();
  ellipse(g, 102, 514, 17, 9, "#fbd9a8");
  ellipse(g, 142, 514, 17, 9, "#fbd9a8");
  if (!changed.has("catbow")) {
    poly(g, [[122, 458], [100, 446], [100, 470]], "#c94f6d");
    poly(g, [[122, 458], [144, 446], [144, 470]], "#c94f6d");
    circle(g, 122, 458, 7, "#a83a56");
  }
}
