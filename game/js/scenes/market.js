// Level 5 scene: a busy morning market, the hardest hunt.
"use strict";

const MARKET_DIFFS = [
  { id: "signprice", x: 150, y: 210, r: 36, label: "A price sign changed" },
  { id: "orange", x: 118, y: 330, r: 34, label: "An orange turned into an apple" },
  { id: "bottle", x: 238, y: 300, r: 32, label: "A bottle vanished from the shelf" },
  { id: "hat", x: 330, y: 250, r: 36, label: "The shopkeeper's hat changed colour" },
  { id: "fish", x: 452, y: 330, r: 36, label: "A fish flipped direction" },
  { id: "lantern", x: 520, y: 120, r: 36, label: "A lantern went out" },
  { id: "parrot", x: 548, y: 238, r: 36, label: "The parrot lost its crest" },
  { id: "bread", x: 196, y: 452, r: 36, label: "A loaf of bread vanished" },
  { id: "flowerpot", x: 420, y: 470, r: 36, label: "The flower pot changed colour" },
  { id: "scale", x: 300, y: 380, r: 34, label: "The scale needle moved" },
  { id: "buntingflag", x: 268, y: 84, r: 34, label: "A bunting flag changed colour" },
];

function drawMarket(g, changed) {
  g.fillStyle = vGradient(g, 0, 300, [[0, "#ffe3b3"], [1, "#fff3df"]]);
  g.fillRect(0, 0, PANEL_W, 300);
  // Distant rooftops.
  g.fillStyle = "#e8b98a";
  g.fillRect(0, 168, 120, 132); g.fillRect(452, 150, 148, 150);
  poly(g, [[-8, 172], [60, 118], [128, 172]], "#c96a4e");
  poly(g, [[444, 154], [526, 98], [608, 154]], "#c96a4e");
  g.fillStyle = "#a96f38";
  g.fillRect(0, 430, PANEL_W, 130);
  g.strokeStyle = "rgba(120,72,30,.4)"; g.lineWidth = 3;
  for (let x = -40; x < 640; x += 64) {
    g.beginPath(); g.moveTo(x, 430); g.lineTo(x - 30, 560); g.stroke();
  }
  line(g, 0, 430, 600, 430, 5, "#8a5a2b");
  drawMarketBunting(g, changed);
  drawMarketStall(g, changed, 36, "#e2493b", "fruit");
  drawMarketStall(g, changed, 316, "#4da3c4", "fish");
  drawMarketKeeper(g, changed);
  drawMarketForeground(g, changed);
}

function drawMarketBunting(g, changed) {
  const cols = ["#e2493b", "#ffb52e", "#7fbf4d", "#4da3c4", "#e97fb1", "#b678d9"];
  for (const [y0, sag] of [[36, 44], [86, 34]]) {
    g.strokeStyle = "#8a5a2b"; g.lineWidth = 2.5;
    g.beginPath(); g.moveTo(-6, y0); g.quadraticCurveTo(300, y0 + sag * 2, 606, y0 - 6); g.stroke();
    for (let i = 0; i < 13; i++) {
      const t = i / 12, x = -6 + t * 612;
      const y = y0 + Math.sin(t * Math.PI) * sag - t * 6;
      let col = cols[i % 6];
      if (changed.has("buntingflag") && y0 === 36 && i === 6) col = "#4da3c4";
      poly(g, [[x - 14, y], [x + 14, y - 2], [x, y + 28]], col);
    }
  }
  // Paper lanterns on a second string; one going out is a difference.
  const lanterns = [[92, 128, "#e2493b"], [210, 146, "#ffb52e"], [330, 150, "#e97fb1"], [452, 140, "#7fbf4d"], [520, 120, "#ffb52e"]];
  g.strokeStyle = "#8a5a2b"; g.lineWidth = 2;
  g.beginPath(); g.moveTo(30, 104); g.quadraticCurveTo(300, 168, 580, 96); g.stroke();
  lanterns.forEach(([x, y, col], i) => {
    const out = changed.has("lantern") && i === 4;
    line(g, x, y - 26, x, y - 14, 2.5, "#8a5a2b");
    ellipse(g, x, y, 19, 15, out ? "#9a8a7a" : col);
    g.strokeStyle = "rgba(0,0,0,.18)"; g.lineWidth = 2;
    for (const dx of [-10, 0, 10]) {
      g.beginPath(); g.ellipse(x + dx * 0.4, y, Math.abs(dx) * 0.55 + 4, 15, 0, 0, Math.PI * 2); g.stroke();
    }
    if (!out) circle(g, x, y, 24, "rgba(255,217,122,.20)");
    line(g, x, y + 15, x, y + 26, 3, out ? "#9a8a7a" : "#ffd94d");
  });
}

function drawMarketStall(g, changed, ox, awningCol, kind) {
  // Wooden stall: posts, striped awning, counter with goods.
  fillRR(g, ox, 236, 12, 210, 4, "#8a5a2b");
  fillRR(g, ox + 236, 236, 12, 210, 4, "#8a5a2b");
  for (let i = 0; i < 6; i++) {
    const x = ox - 14 + i * 46;
    poly(g, [[x, 196], [x + 46, 196], [x + 54, 240], [x - 8, 240]],
      i % 2 ? "#fff3df" : awningCol);
    circle(g, x + 23, 240, 15, i % 2 ? "#fff3df" : awningCol);
  }
  fillRR(g, ox - 8, 368, 264, 18, 6, "#a96f38");
  fillRR(g, ox, 386, 248, 60, 6, "#c98d54");
  g.strokeStyle = "rgba(120,72,30,.45)"; g.lineWidth = 3;
  for (let x = ox + 36; x < ox + 248; x += 42) {
    g.beginPath(); g.moveTo(x, 388); g.lineTo(x, 444); g.stroke();
  }
  if (kind === "fruit") drawMarketFruit(g, changed, ox);
  else drawMarketFish(g, changed, ox);
}

function drawMarketFruit(g, changed, ox) {
  // Price sign; the number is a difference.
  g.save();
  g.translate(ox + 114, 210); g.rotate(-0.05);
  fillRR(g, -52, -26, 104, 52, 8, "#fff8d6");
  g.strokeStyle = "#c96a2e"; g.lineWidth = 3;
  rr(g, -52, -26, 104, 52, 8); g.stroke();
  text(g, "FRESH!", 0, -12, 17, "#c94f4f");
  text(g, changed.has("signprice") ? "3 for $2" : "3 for $1", 0, 12, 19, "#6b3d14");
  g.restore();
  // Crates of fruit pyramids.
  const crate = (x, y, fruitCol, leafCol) => {
    poly(g, [[x - 52, y], [x + 52, y], [x + 42, y + 40], [x - 42, y + 40]], "#a96f38");
    g.strokeStyle = "#8a5a2b"; g.lineWidth = 3;
    g.beginPath(); g.moveTo(x - 48, y + 14); g.lineTo(x + 48, y + 14); g.stroke();
    g.beginPath(); g.moveTo(x - 45, y + 28); g.lineTo(x + 45, y + 28); g.stroke();
    const rows = [[-36, -12], [-12, -12], [12, -12], [36, -12], [-24, -32], [0, -32], [24, -32], [-12, -50], [12, -50], [0, -66]];
    rows.forEach(([dx, dy], i) => {
      let col = fruitCol;
      if (changed.has("orange") && fruitCol === "#f28c28" && i === 6) col = "#c94f4f";
      circle(g, x + dx, y + dy, 14, col);
      ellipse(g, x + dx + 5, y + dy - 13, 7, 4, leafCol, -0.5);
      circle(g, x + dx - 4, y + dy - 4, 3.5, "rgba(255,255,255,.65)");
    });
  };
  crate(ox + 82, 368, "#f28c28", "#5da244");
  crate(ox + 196, 368, "#c94f4f", "#4e9440");
  // Shelf of bottles behind; one vanishing is a difference.
  fillRR(g, ox + 150, 312, 104, 8, 4, "#8a5a2b");
  const bottleCols = ["#7fbf4d", "#4da3c4", "#e97fb1", "#ffb52e"];
  bottleCols.forEach((col, i) => {
    if (changed.has("bottle") && i === 2) return;
    const x = ox + 166 + i * 26;
    fillRR(g, x - 9, 278, 18, 34, 6, col);
    fillRR(g, x - 4, 266, 8, 14, 3, col);
    fillRR(g, x - 5, 262, 10, 6, 2, "#8a5a2b");
    fillRR(g, x - 6, 290, 12, 13, 3, "rgba(255,255,255,.8)");
  });
  // Hanging scale; the needle is a difference.
  line(g, ox + 264, 240, ox + 264, 300, 4, "#6b3d14");
  circle(g, ox + 264, 322, 23, "#fff3df");
  ring(g, ox + 264, 322, 23, 5, "#c96a2e");
  const needleA = changed.has("scale") ? 2.2 : -0.7;
  line(g, ox + 264, 322, ox + 264 + Math.sin(needleA) * 16, 322 - Math.cos(needleA) * 16, 3.5, "#e2493b");
  circle(g, ox + 264, 322, 3.5, "#6b3d14");
  line(g, ox + 264, 345, ox + 240, 372, 2.5, "#6b3d14");
  line(g, ox + 264, 345, ox + 288, 372, 2.5, "#6b3d14");
  ellipse(g, ox + 264, 376, 32, 9, "#c9b8a3");
  circle(g, ox + 252, 366, 11, "#f28c28");
  circle(g, ox + 274, 364, 11, "#f28c28");
}

function drawMarketFish(g, changed, ox) {
  // Ice bed with fish; one flipping is a difference.
  fillRR(g, ox + 8, 322, 232, 48, 10, "#dff2fa");
  const rnd = seeded(13);
  for (let i = 0; i < 24; i++) {
    circle(g, ox + 18 + rnd() * 212, 330 + rnd() * 34, 3 + rnd() * 4, "rgba(255,255,255,.9)");
  }
  const fish = (x, y, s, flip, col) => {
    g.save(); g.translate(x, y); g.scale(flip * s, s);
    ellipse(g, 0, 0, 34, 14, col);
    poly(g, [[-30, 0], [-52, -15], [-52, 15]], col);
    ellipse(g, 2, -12, 14, 7, col, -0.4);
    circle(g, 20, -4, 4, "#fff");
    circle(g, 21, -4, 2.2, "#333");
    g.strokeStyle = "rgba(0,0,0,.22)"; g.lineWidth = 3;
    g.beginPath(); g.arc(10, 0, 12, -1, 1); g.stroke();
    g.restore();
  };
  fish(ox + 66, 340, 0.95, 1, "#7fb6c9");
  fish(ox + 136, 330, 1, changed.has("fish") ? -1 : 1, "#e8a2b8");
  fish(ox + 196, 344, 0.9, 1, "#5e93a8");
  fish(ox + 96, 360, 0.8, -1, "#a8c8d8");
  // Prawns in a bowl and lemons.
  ellipse(g, ox + 206, 300, 40, 14, "#c94f6d");
  for (let i = 0; i < 5; i++) {
    g.strokeStyle = "#f28c7a"; g.lineWidth = 7; g.lineCap = "round";
    g.beginPath();
    g.arc(ox + 182 + i * 13, 292 - (i % 2) * 6, 9, Math.PI * 0.9, Math.PI * 2.05);
    g.stroke();
  }
  circle(g, ox + 40, 302, 13, "#f7d154");
  circle(g, ox + 64, 306, 12, "#f7d154");
  ellipse(g, ox + 52, 288, 8, 4, "#5da244", -0.4);
  // Sign board.
  g.save();
  g.translate(ox + 124, 212); g.rotate(0.04);
  fillRR(g, -58, -24, 116, 48, 8, "#dff2fa");
  g.strokeStyle = "#35708f"; g.lineWidth = 3;
  rr(g, -58, -24, 116, 48, 8); g.stroke();
  text(g, "FRESH FISH", 0, -8, 17, "#35708f");
  text(g, "caught today!", 0, 13, 14, "#6b3d14");
  g.restore();
  // Parrot on a perch; its crest is a difference.
  line(g, ox + 232, 286, ox + 232, 368, 6, "#8a5a2b");
  line(g, ox + 210, 292, ox + 254, 292, 6, "#8a5a2b");
  ellipse(g, ox + 232, 256, 17, 26, "#3fae6a", 0.15);
  circle(g, ox + 240, 226, 14, "#3fae6a");
  poly(g, [[ox + 252, 222], [ox + 268, 230], [ox + 252, 238]], "#f28c28");
  circle(g, ox + 244, 224, 3.2, "#333");
  ellipse(g, ox + 224, 258, 10, 19, "#2e8a52", 0.3);
  poly(g, [[ox + 224, 278], [ox + 210, 322], [ox + 232, 320], [ox + 236, 280]], "#4da3c4");
  if (!changed.has("parrot")) {
    g.strokeStyle = "#e2493b"; g.lineWidth = 5; g.lineCap = "round";
    for (const dx of [-6, 0, 6]) {
      g.beginPath(); g.moveTo(ox + 238 + dx, 214);
      g.quadraticCurveTo(ox + 234 + dx * 2, 196, ox + 226 + dx * 2, 190);
      g.stroke();
    }
  }
}

function drawMarketKeeper(g, changed) {
  // Shopkeeper between the stalls; hat colour is a difference.
  groundShadow(g, 300, 512, 52);
  fillRR(g, 272, 352, 56, 96, 16, "#4da3c4");
  fillRR(g, 280, 368, 40, 80, 8, "#fff3df");
  line(g, 280, 392, 320, 392, 3, "#d8c6ac");
  line(g, 280, 416, 320, 416, 3, "#d8c6ac");
  // Arms: one waving, one holding a bag.
  g.strokeStyle = "#f2c49b"; g.lineWidth = 15; g.lineCap = "round";
  g.beginPath(); g.moveTo(276, 366); g.quadraticCurveTo(244, 348, 238, 316); g.stroke();
  g.beginPath(); g.moveTo(324, 366); g.quadraticCurveTo(350, 392, 352, 424); g.stroke();
  circle(g, 238, 312, 11, "#f2c49b");
  poly(g, [[336, 428], [370, 428], [364, 472], [342, 472]], "#e8dcc4");
  circle(g, 348, 424, 10, "#f28c28");
  circle(g, 360, 428, 9, "#c94f4f");
  // Legs and shoes.
  fillRR(g, 278, 444, 18, 52, 7, "#5e4a7a");
  fillRR(g, 304, 444, 18, 52, 7, "#5e4a7a");
  ellipse(g, 284, 502, 17, 8, "#382c4a");
  ellipse(g, 316, 502, 17, 8, "#382c4a");
  // Head with moustache and hat.
  circle(g, 300, 316, 30, "#f2c49b");
  circle(g, 289, 312, 3.6, "#333");
  circle(g, 311, 312, 3.6, "#333");
  ellipse(g, 278, 326, 7, 5, "rgba(242,140,90,.6)");
  ellipse(g, 322, 326, 7, 5, "rgba(242,140,90,.6)");
  g.strokeStyle = "#6b3d14"; g.lineWidth = 7; g.lineCap = "round";
  g.beginPath(); g.moveTo(300, 330); g.quadraticCurveTo(284, 324, 278, 334); g.stroke();
  g.beginPath(); g.moveTo(300, 330); g.quadraticCurveTo(316, 324, 322, 334); g.stroke();
  const hatCol = changed.has("hat") ? "#7fbf4d" : "#e2493b";
  ellipse(g, 300, 292, 42, 11, hatCol);
  fillRR(g, 276, 254, 48, 40, 12, hatCol);
  fillRR(g, 276, 282, 48, 10, 4, "rgba(0,0,0,.22)");
}

function drawMarketForeground(g, changed) {
  // Bread stall table left; a loaf vanishing is a difference.
  fillRR(g, 36, 478, 200, 14, 6, "#8a5a2b");
  fillRR(g, 48, 492, 14, 52, 5, "#6e4520");
  fillRR(g, 210, 492, 14, 52, 5, "#6e4520");
  const loaf = (x, y, s) => {
    ellipse(g, x, y, 34 * s, 17 * s, "#e0a458");
    g.strokeStyle = "#c98d54"; g.lineWidth = 3.5 * s; g.lineCap = "round";
    for (const dx of [-16, 0, 16]) {
      g.beginPath();
      g.moveTo(x + (dx - 6) * s, y - 9 * s);
      g.lineTo(x + (dx + 6) * s, y - 3 * s);
      g.stroke();
    }
  };
  loaf(84, 462, 1);
  if (!changed.has("bread")) loaf(160, 452, 1.05);
  loaf(206, 466, 0.85);
  // Croissants and pretzels.
  ellipse(g, 122, 480, 18, 10, "#eda95e", -0.3);
  ellipse(g, 150, 482, 18, 10, "#f4bc72", 0.3);
  g.strokeStyle = "#c98d54"; g.lineWidth = 8;
  g.beginPath(); g.arc(66, 508, 15, 0, Math.PI * 2); g.stroke();
  line(g, 56, 498, 76, 518, 7, "#c98d54");
  line(g, 76, 498, 56, 518, 7, "#c98d54");
  circle(g, 60, 500, 2.4, "#fff");
  circle(g, 72, 506, 2.4, "#fff");
  // Flower buckets right; pot colour is a difference.
  const bucket = (x, potCol, petal) => {
    poly(g, [[x - 30, 486], [x + 30, 486], [x + 22, 540], [x - 22, 540]], potCol);
    fillRR(g, x - 32, 478, 64, 12, 5, potCol);
    const spots = [[-18, 448], [0, 436], [18, 448], [-9, 462], [10, 460]];
    for (const [dx, dy] of spots) {
      line(g, x, 484, x + dx, dy + 8, 3.5, "#4e9440");
      flower(g, x + dx, dy, 11, petal, "#ffd94d");
    }
  };
  bucket(420, changed.has("flowerpot") ? "#4da3c4" : "#c94f6d", "#e97fb1");
  bucket(502, "#7fbf4d", "#ffb52e");
  bucket(566, "#b678d9", "#fffdf6");
  // A small dog watching the market.
  groundShadow(g, 300, 548, 46);
  ellipse(g, 300, 522, 34, 20, "#e8dcc4");
  circle(g, 332, 506, 17, "#e8dcc4");
  ellipse(g, 322, 494, 8, 14, "#c9a87a", 0.4);
  circle(g, 338, 503, 3, "#333");
  circle(g, 348, 512, 4.5, "#333");
  g.strokeStyle = "#e8dcc4"; g.lineWidth = 9; g.lineCap = "round";
  g.beginPath(); g.moveTo(268, 514); g.quadraticCurveTo(248, 500, 252, 482); g.stroke();
  fillRR(g, 278, 534, 11, 18, 5, "#e8dcc4");
  fillRR(g, 312, 534, 11, 18, 5, "#e8dcc4");
  fillRR(g, 318, 516, 22, 9, 4, "#e2493b");
}
