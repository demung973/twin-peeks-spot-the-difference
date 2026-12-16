// Level 2 scene: a sunny garden with a cottage, pond and picnic.
"use strict";

const GARDEN_DIFFS = [
  { id: "sunface", x: 516, y: 76, r: 42, label: "The sun lost its smile" },
  { id: "chimney", x: 150, y: 150, r: 36, label: "The chimney smoke vanished" },
  { id: "windowflower", x: 196, y: 262, r: 34, label: "The window flowers changed colour" },
  { id: "apple", x: 452, y: 196, r: 36, label: "An apple fell from the tree" },
  { id: "duck", x: 420, y: 452, r: 40, label: "A duckling vanished from the pond" },
  { id: "butterfly", x: 306, y: 300, r: 34, label: "The butterfly changed colour" },
  { id: "kite", x: 330, y: 108, r: 38, label: "The kite lost a stripe" },
  { id: "mushroom", x: 84, y: 470, r: 34, label: "A mushroom spot disappeared" },
];

function drawGarden(g, changed) {
  g.fillStyle = vGradient(g, 0, 340, [[0, "#8fd3f4"], [1, "#dff5e3"]]);
  g.fillRect(0, 0, PANEL_W, 340);
  drawGardenSun(g, changed);
  cloud(g, 110, 66, 0.9, "rgba(255,255,255,.95)");
  cloud(g, 330, 48, 0.7, "rgba(255,255,255,.9)");
  bird(g, 238, 96, 1, "#3d5a73");
  bird(g, 272, 120, 0.75, "#3d5a73");
  drawGardenKite(g, changed);
  // Rolling hills.
  ellipse(g, 90, 372, 300, 92, "#8fce62");
  ellipse(g, 520, 386, 300, 100, "#74bd4e");
  g.fillStyle = "#67b544";
  g.fillRect(0, 404, PANEL_W, 156);
  ellipse(g, 300, 404, 340, 44, "#67b544");
  drawGardenCottage(g, changed);
  drawGardenTree(g, changed);
  drawGardenPond(g, changed);
  drawGardenPicnic(g, changed);
  drawGardenFlowers(g, changed);
}

function drawGardenSun(g, changed) {
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(g, 516 + Math.cos(a) * 46, 76 + Math.sin(a) * 46,
      516 + Math.cos(a) * 60, 76 + Math.sin(a) * 60, 6, "#ffb52e");
  }
  circle(g, 516, 76, 42, "#ffd94d");
  circle(g, 502, 70, 4.5, "#8a5a2b");
  circle(g, 530, 70, 4.5, "#8a5a2b");
  circle(g, 494, 86, 7, "rgba(242,140,90,.65)");
  circle(g, 538, 86, 7, "rgba(242,140,90,.65)");
  g.strokeStyle = "#8a5a2b"; g.lineWidth = 3.5; g.lineCap = "round";
  g.beginPath();
  if (changed.has("sunface")) g.arc(516, 96, 12, Math.PI * 1.15, Math.PI * 1.85);
  else g.arc(516, 82, 13, Math.PI * 0.15, Math.PI * 0.85);
  g.stroke();
}

function drawGardenKite(g, changed) {
  const stripes = changed.has("kite")
    ? ["#e2493b", "#e2493b", "#4da3c4"]
    : ["#e2493b", "#ffd94d", "#4da3c4"];
  g.save();
  g.translate(330, 108); g.rotate(0.28);
  poly(g, [[0, -44], [30, 0], [0, 0]], stripes[0]);
  poly(g, [[0, -44], [-30, 0], [0, 0]], stripes[1]);
  poly(g, [[0, 52], [30, 0], [0, 0]], stripes[2]);
  poly(g, [[0, 52], [-30, 0], [0, 0]], stripes[0]);
  g.restore();
  g.strokeStyle = "rgba(74,47,29,.55)"; g.lineWidth = 2;
  g.beginPath(); g.moveTo(322, 156);
  g.bezierCurveTo(300, 210, 268, 250, 238, 330); g.stroke();
  for (let i = 0; i < 4; i++) {
    const x = 314 - i * 20, y = 182 + i * 38;
    poly(g, [[x, y], [x - 13, y - 7], [x - 13, y + 7]], i % 2 ? "#e97fb1" : "#ffb52e");
    poly(g, [[x, y], [x + 13, y - 7], [x + 13, y + 7]], i % 2 ? "#ffb52e" : "#e97fb1");
  }
}

function drawGardenCottage(g, changed) {
  groundShadow(g, 168, 404, 128);
  fillRR(g, 76, 238, 184, 158, 8, "#fff3df");
  // Roof and chimney.
  poly(g, [[58, 246], [168, 156], [278, 246]], "#c94f4f");
  poly(g, [[58, 246], [168, 156], [196, 246]], "#b23e3e");
  fillRR(g, 222, 158, 30, 52, 4, "#a8643c");
  fillRR(g, 216, 150, 42, 12, 4, "#8a4f2c");
  if (!changed.has("chimney")) {
    circle(g, 237, 132, 11, "rgba(255,255,255,.9)");
    circle(g, 250, 112, 14, "rgba(255,255,255,.85)");
    circle(g, 268, 90, 17, "rgba(255,255,255,.75)");
  }
  // Door with heart window and step.
  fillRR(g, 140, 300, 56, 96, 24, "#8a5a2b");
  text(g, "♥", 168, 332, 26, "#ffd9a0");
  circle(g, 186, 352, 5, "#ffd94d");
  fillRR(g, 130, 394, 76, 12, 5, "#c9b8a3");
  // Windows with flower boxes.
  for (const wx of [96, 208]) {
    fillRR(g, wx, 262, 52, 52, 6, "#8a5a2b");
    g.fillStyle = "#bfe6f7"; g.fillRect(wx + 6, 268, 40, 40);
    line(g, wx + 26, 268, wx + 26, 308, 5, "#8a5a2b");
    line(g, wx + 6, 288, wx + 46, 288, 5, "#8a5a2b");
    fillRR(g, wx - 4, 312, 60, 14, 5, "#a96f38");
    const petal = changed.has("windowflower") && wx === 208 ? "#4da3c4" : "#e2493b";
    flower(g, wx + 8, 308, 8, petal, "#ffd94d");
    flower(g, wx + 26, 304, 9, petal, "#fff");
    flower(g, wx + 44, 308, 8, petal, "#ffd94d");
  }
  // Path of stepping stones.
  for (let i = 0; i < 4; i++) {
    ellipse(g, 168 + (i % 2 ? 16 : -12), 424 + i * 32, 30 - i * 2, 11, "#d8c6ac");
  }
  // Picket fence.
  for (let x = 8; x < 66; x += 18) {
    poly(g, [[x, 372], [x + 6, 358], [x + 12, 372], [x + 12, 408], [x, 408]], "#fffdf6");
  }
  fillRR(g, 4, 380, 66, 7, 3, "#e8dcc4");
}

function drawGardenTree(g, changed) {
  groundShadow(g, 472, 412, 96);
  poly(g, [[458, 412], [466, 300], [482, 300], [492, 412]], "#8a5a2b");
  line(g, 472, 330, 428, 288, 13, "#8a5a2b");
  line(g, 476, 318, 518, 276, 12, "#8a5a2b");
  canopy(g, 472, 216, 96, "#4e9440", "#6cb854");
  // Swing hanging from a branch.
  line(g, 428, 292, 414, 368, 3.5, "#a96f38");
  line(g, 446, 300, 452, 368, 3.5, "#a96f38");
  fillRR(g, 406, 366, 56, 10, 4, "#c98d54");
  // Apples; one is a difference.
  const apples = [[420, 196], [452, 158], [498, 176], [530, 222], [452, 196], [492, 238], [428, 244]];
  apples.forEach(([x, y], i) => {
    if (changed.has("apple") && i === 4) return;
    circle(g, x, y, 10, "#e2493b");
    ellipse(g, x + 5, y - 10, 7, 4, "#5da244", -0.5);
    circle(g, x - 3, y - 3, 3, "rgba(255,255,255,.7)");
  });
  // Birdhouse.
  fillRR(g, 372, 330, 40, 44, 5, "#ffb52e");
  poly(g, [[366, 332], [392, 308], [418, 332]], "#c94f4f");
  circle(g, 392, 350, 9, "#6b3d14");
  line(g, 392, 362, 392, 374, 5, "#8a5a2b");
}

function drawGardenPond(g, changed) {
  ellipse(g, 440, 478, 148, 62, "#7ec8e8");
  ellipse(g, 440, 470, 132, 52, "#9adcf5");
  g.strokeStyle = "rgba(255,255,255,.8)"; g.lineWidth = 3;
  for (const [x, y, w] of [[356, 486, 44], [486, 502, 54], [420, 524, 38]]) {
    g.beginPath(); g.arc(x, y, w / 2, Math.PI * 0.15, Math.PI * 0.7); g.stroke();
  }
  // Lily pads and a lotus.
  ellipse(g, 356, 456, 26, 11, "#5da244");
  ellipse(g, 522, 452, 30, 12, "#4e9440");
  flower(g, 522, 442, 11, "#e97fb1", "#ffd94d");
  // Mother duck and ducklings; one duckling is a difference.
  const duck = (x, y, s, body) => {
    ellipse(g, x, y, 26 * s, 17 * s, body);
    circle(g, x + 20 * s, y - 14 * s, 12 * s, body);
    poly(g, [[x + 30 * s, y - 14 * s], [x + 44 * s, y - 10 * s], [x + 30 * s, y - 6 * s]], "#ffb52e");
    circle(g, x + 23 * s, y - 17 * s, 2.6 * s, "#333");
    ellipse(g, x - 4 * s, y - 3 * s, 14 * s, 8 * s, "rgba(0,0,0,.10)", -0.3);
    poly(g, [[x - 24 * s, y - 4 * s], [x - 38 * s, y - 14 * s], [x - 20 * s, y + 6 * s]], body);
  };
  duck(404, 478, 1, "#fffdf6");
  duck(462, 494, 0.55, "#ffd94d");
  if (!changed.has("duck")) duck(420, 452, 0.55, "#ffd94d");
  duck(498, 472, 0.5, "#ffd94d");
  // Reeds and cattails.
  for (const x of [306, 322, 566, 582]) {
    line(g, x, 500, x - 4, 438, 5, "#4e9440");
    fillRR(g, x - 9, 420, 10, 30, 5, "#8a5a2b");
  }
}

function drawGardenPicnic(g, changed) {
  // Checkered blanket with a basket, cake and lemonade.
  g.save();
  g.translate(196, 492); g.rotate(-0.04);
  fillRR(g, -96, -40, 192, 84, 10, "#fffdf6");
  g.save();
  rr(g, -96, -40, 192, 84, 10); g.clip();
  g.fillStyle = "rgba(226,73,59,.55)";
  for (let x = -96; x < 96; x += 32) g.fillRect(x, -40, 16, 84);
  for (let y = -40; y < 44; y += 28) g.fillRect(-96, y, 192, 14);
  g.restore();
  // Basket.
  fillRR(g, -78, -26, 58, 42, 7, "#c98d54");
  fillRR(g, -82, -34, 66, 14, 6, "#a96f38");
  g.strokeStyle = "#8a5a2b"; g.lineWidth = 6;
  g.beginPath(); g.arc(-49, -32, 24, Math.PI, Math.PI * 2); g.stroke();
  // Cake with cherries.
  fillRR(g, 6, -8, 62, 26, 6, "#f4b8cd");
  fillRR(g, 6, -20, 62, 15, 6, "#fff3df");
  circle(g, 20, -24, 7, "#e2493b");
  circle(g, 38, -26, 7, "#e2493b");
  circle(g, 56, -24, 7, "#e2493b");
  // Lemonade jug and glasses.
  poly(g, [[78, -30], [96, -30], [92, 14], [80, 14]], "rgba(247,209,84,.9)");
  circle(g, 87, -34, 8, "#f7d154");
  fillRR(g, -6, 16, 16, 22, 3, "rgba(247,209,84,.9)");
  fillRR(g, 76, 20, 16, 22, 3, "rgba(247,209,84,.9)");
  g.restore();
  // Butterfly (colour is a difference).
  const wing = changed.has("butterfly") ? "#4da3c4" : "#b678d9";
  ellipse(g, 292, 288, 17, 12, wing, -0.6);
  ellipse(g, 320, 288, 17, 12, wing, 0.6);
  ellipse(g, 294, 308, 13, 9, wing, 0.6);
  ellipse(g, 318, 308, 13, 9, wing, -0.6);
  ellipse(g, 306, 300, 5, 17, "#4a2f1d");
  line(g, 306, 284, 294, 270, 2.5, "#4a2f1d");
  line(g, 306, 284, 318, 270, 2.5, "#4a2f1d");
  circle(g, 292, 286, 4, "#fff");
  circle(g, 320, 286, 4, "#fff");
}

function drawGardenFlowers(g, changed) {
  const rnd = seeded(42);
  const petalColors = ["#e97fb1", "#ffb52e", "#fffdf6", "#b678d9", "#e2493b"];
  for (let i = 0; i < 46; i++) {
    const x = 16 + rnd() * 568;
    const y = 420 + rnd() * 128;
    if (x > 300 && y > 420) continue; // keep the pond clear
    line(g, x, y + 10, x, y, 3, "#4e9440");
    flower(g, x, y - 4, 6.5, petalColors[i % 5], "#ffd94d");
  }
  // Grass tufts.
  g.strokeStyle = "#4e9440"; g.lineWidth = 3; g.lineCap = "round";
  const rnd2 = seeded(9);
  for (let i = 0; i < 60; i++) {
    const x = 10 + rnd2() * 580, y = 416 + rnd2() * 136;
    if (x > 300 && y > 424) continue;
    g.beginPath();
    g.moveTo(x, y); g.lineTo(x - 5, y - 13);
    g.moveTo(x + 4, y); g.lineTo(x + 5, y - 15);
    g.moveTo(x + 8, y); g.lineTo(x + 14, y - 11);
    g.stroke();
  }
  // Mushrooms; one spot is a difference.
  const mushroom = (x, y, s, spots) => {
    fillRR(g, x - 8 * s, y - 18 * s, 16 * s, 20 * s, 6 * s, "#fff3df");
    g.fillStyle = "#e2493b";
    g.beginPath(); g.arc(x, y - 16 * s, 24 * s, Math.PI, 0); g.closePath(); g.fill();
    for (const [dx, dy, r] of spots) circle(g, x + dx * s, y + dy * s, r * s, "#fffdf6");
  };
  const spots = [[-12, -26, 5], [2, -34, 6], [13, -24, 4.5]];
  mushroom(84, 492, 1, changed.has("mushroom") ? spots.slice(0, 2) : spots);
  mushroom(128, 506, 0.65, spots);
  mushroom(48, 512, 0.55, spots);
}
