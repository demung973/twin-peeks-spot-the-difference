// Level 4 scene: a moonlit city street with a café and a tram stop.
"use strict";

const NIGHT_CITY_DIFFS = [
  { id: "moon", x: 500, y: 78, r: 42, label: "The moon changed phase" },
  { id: "star", x: 150, y: 70, r: 32, label: "A bright star vanished" },
  { id: "window", x: 118, y: 208, r: 34, label: "A lit window went dark" },
  { id: "sign", x: 300, y: 316, r: 40, label: "The café sign changed a letter" },
  { id: "clocktower", x: 428, y: 150, r: 38, label: "The tower clock changed time" },
  { id: "cat", x: 210, y: 478, r: 36, label: "The cat on the wall vanished" },
  { id: "lamp", x: 356, y: 420, r: 36, label: "A street lamp went out" },
  { id: "bike", x: 496, y: 492, r: 40, label: "The bicycle lost its basket" },
  { id: "balloon", x: 84, y: 330, r: 36, label: "A balloon changed colour" },
  { id: "awning", x: 300, y: 392, r: 40, label: "The café awning lost a stripe" },
];

function drawNightCity(g, changed) {
  g.fillStyle = vGradient(g, 0, 420, [[0, "#1d2447"], [0.7, "#33406e"], [1, "#4a5588"]]);
  g.fillRect(0, 0, PANEL_W, 430);
  drawNightSky(g, changed);
  drawNightBuildings(g, changed);
  // Street and pavement.
  g.fillStyle = "#3c4157"; g.fillRect(0, 430, PANEL_W, 130);
  g.fillStyle = "#565d78"; g.fillRect(0, 430, PANEL_W, 34);
  g.strokeStyle = "rgba(255,255,255,.35)"; g.lineWidth = 3;
  for (let x = 0; x <= 600; x += 75) { g.beginPath(); g.moveTo(x, 430); g.lineTo(x - 18, 464); g.stroke(); }
  g.fillStyle = "#f7d154";
  for (let x = 14; x < 600; x += 84) fillRR(g, x, 512, 46, 8, 4, "#f7d154");
  drawNightCafe(g, changed);
  drawNightLamp(g, 356, changed.has("lamp"));
  drawNightLamp(g, 84, false);
  drawNightCat(g, changed);
  drawNightBike(g, changed);
  drawNightBalloons(g, changed);
}

function drawNightSky(g, changed) {
  const rnd = seeded(31);
  for (let i = 0; i < 90; i++) {
    const x = rnd() * 600, y = rnd() * 210;
    circle(g, x, y, rnd() * 1.8 + 0.6, "rgba(255,255,255," + (0.35 + rnd() * 0.6) + ")");
  }
  // One bright four-point star is a difference.
  if (!changed.has("star")) {
    g.fillStyle = "#fff6c9";
    poly(g, [[150, 44], [157, 63], [176, 70], [157, 77], [150, 96], [143, 77], [124, 70], [143, 63]], "#fff6c9");
    circle(g, 150, 70, 4, "#fff");
  }
  poly(g, [[262, 96], [267, 108], [279, 113], [267, 118], [262, 130], [257, 118], [245, 113], [257, 108]], "#ffe9a8");
  // Moon; its phase is a difference.
  circle(g, 500, 78, 40, "rgba(247,232,176,.22)");
  circle(g, 500, 78, 32, "#f7e8b0");
  if (changed.has("moon")) circle(g, 518, 70, 27, "#232b52");
  circle(g, 488, 66, 6, "rgba(201,180,120,.55)");
  circle(g, 510, 92, 8, "rgba(201,180,120,.45)");
  circle(g, 484, 92, 4, "rgba(201,180,120,.5)");
  cloud(g, 392, 96, 0.7, "rgba(70,80,120,.85)");
  cloud(g, 96, 140, 0.6, "rgba(70,80,120,.8)");
}

function drawNightBuildings(g, changed) {
  // Back row silhouettes.
  const back = [[0, 190, 84], [86, 150, 70], [360, 170, 76], [520, 200, 80]];
  for (const [x, y, w] of back) {
    g.fillStyle = "#2a3157";
    g.fillRect(x, y, w, 430 - y);
    const rnd = seeded(x + 3);
    for (let wy = y + 18; wy < 408; wy += 34) {
      for (let wx = x + 12; wx < x + w - 14; wx += 26) {
        g.fillStyle = rnd() > 0.45 ? "rgba(255,217,122,.9)" : "rgba(90,100,140,.7)";
        g.fillRect(wx, wy, 14, 18);
      }
    }
  }
  // Left apartment block; one lit window is a difference.
  g.fillStyle = "#4a3a5e"; g.fillRect(24, 168, 150, 262);
  poly(g, [[16, 172], [99, 116], [182, 172]], "#382c4a");
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 3; col++) {
      const x = 44 + col * 44, y = 192 + row * 56;
      const isDiff = row === 0 && col === 1;
      const lit = isDiff ? !changed.has("window") : (row + col) % 3 !== 1;
      fillRR(g, x, y, 30, 38, 4, lit ? "#ffd97a" : "#2c3554");
      line(g, x + 15, y, x + 15, y + 38, 3, "#382c4a");
      if (lit && (row + col) % 2 === 0) {
        poly(g, [[x, y], [x + 13, y], [x + 6, y + 38], [x, y + 38]], "rgba(201,79,109,.8)");
        poly(g, [[x + 30, y], [x + 17, y], [x + 24, y + 38], [x + 30, y + 38]], "rgba(201,79,109,.8)");
      }
    }
  }
  fillRR(g, 82, 386, 36, 44, 14, "#2c2438");
  circle(g, 110, 410, 3.5, "#ffd94d");
  // Clock tower; the time is a difference.
  g.fillStyle = "#5e4a3a"; g.fillRect(396, 196, 64, 234);
  poly(g, [[388, 200], [428, 128], [468, 200]], "#7a3b3b");
  line(g, 428, 128, 428, 104, 4, "#ffd94d");
  circle(g, 428, 100, 5, "#ffd94d");
  circle(g, 428, 150, 30, "#fff3df");
  ring(g, 428, 150, 30, 5, "#382c4a");
  const hourA = changed.has("clocktower") ? 0.6 : 3.4;
  const minA = changed.has("clocktower") ? 3.1 : 0.2;
  line(g, 428, 150, 428 + Math.sin(hourA) * 15, 150 - Math.cos(hourA) * 15, 5, "#382c4a");
  line(g, 428, 150, 428 + Math.sin(minA) * 22, 150 - Math.cos(minA) * 22, 3.5, "#382c4a");
  circle(g, 428, 150, 3.5, "#e2493b");
  fillRR(g, 414, 216, 28, 40, 12, "#ffd97a");
  fillRR(g, 414, 292, 28, 40, 12, "#2c3554");
  fillRR(g, 412, 384, 32, 46, 14, "#2c2438");
  // Right block with a rooftop water tank and antenna.
  g.fillStyle = "#3e4a6e"; g.fillRect(478, 232, 122, 198);
  fillRR(g, 512, 186, 52, 48, 8, "#6e5638");
  poly(g, [[506, 190], [538, 162], [570, 190]], "#57432c");
  line(g, 492, 232, 492, 176, 4, "#22283f");
  line(g, 476, 192, 508, 192, 3, "#22283f");
  line(g, 480, 206, 504, 206, 3, "#22283f");
  circle(g, 492, 172, 4, "#e2493b");
  const rnd = seeded(77);
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      g.fillStyle = rnd() > 0.4 ? "#ffd97a" : "#2c3554";
      g.fillRect(494 + col * 38, 256 + row * 54, 24, 32);
    }
  }
}

function drawNightCafe(g, changed) {
  // Café front: sign (a letter is a difference), striped awning, glowing windows.
  g.fillStyle = "#6e4a34"; g.fillRect(196, 296, 184, 134);
  fillRR(g, 206, 296, 164, 40, 8, "#382c4a");
  text(g, changed.has("sign") ? "CAFÉ LUNA" : "CAFÉ LUNE", 288, 317, 27, "#ffd97a");
  circle(g, 222, 316, 4, "#ffb52e");
  circle(g, 354, 316, 4, "#ffb52e");
  // Awning stripes; one stripe colour is a difference.
  const stripeCols = ["#c94f6d", "#fff3df", "#c94f6d", "#fff3df", "#c94f6d", "#fff3df", "#c94f6d"];
  if (changed.has("awning")) stripeCols[3] = "#c94f6d";
  for (let i = 0; i < 7; i++) {
    const x = 200 + i * 26;
    poly(g, [[x, 344], [x + 26, 344], [x + 32, 378], [x - 6, 378]], stripeCols[i]);
    circle(g, x + 13, 378, 13, stripeCols[i]);
  }
  // Windows with silhouettes inside.
  fillRR(g, 212, 388, 64, 42, 6, "#ffd97a");
  fillRR(g, 300, 388, 64, 42, 6, "#ffd97a");
  circle(g, 238, 410, 11, "#6e4a34");
  fillRR(g, 224, 418, 28, 14, 6, "#6e4a34");
  ellipse(g, 262, 424, 12, 6, "#6e4a34");
  circle(g, 336, 408, 11, "#6e4a34");
  fillRR(g, 322, 416, 28, 14, 6, "#6e4a34");
  // Door and menu board.
  fillRR(g, 282, 384, 14, 46, 5, "#382c4a");
  g.save();
  g.translate(392, 414); g.rotate(0.05);
  fillRR(g, -17, -26, 34, 52, 4, "#2c3554");
  text(g, "MENU", 0, -14, 11, "#fff3df");
  line(g, -11, -2, 11, -2, 3, "rgba(255,255,255,.7)");
  line(g, -11, 8, 7, 8, 3, "rgba(255,255,255,.7)");
  line(g, -11, 18, 11, 18, 3, "rgba(255,255,255,.7)");
  g.restore();
  // String lights over the pavement.
  g.strokeStyle = "rgba(255,217,122,.6)"; g.lineWidth = 2;
  g.beginPath(); g.moveTo(176, 330); g.quadraticCurveTo(288, 366, 400, 328); g.stroke();
  const bulbCols = ["#ffd94d", "#e97fb1", "#7ec8e8", "#a8d94e"];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const x = 176 + t * 224;
    const y = 330 + Math.sin(t * Math.PI) * 22 - t * 2;
    circle(g, x, y + 7, 5, bulbCols[i % 4]);
    circle(g, x, y + 7, 9, "rgba(255,233,138,.25)");
  }
  // Outdoor table with cups.
  ellipse(g, 240, 452, 34, 9, "#fff3df");
  line(g, 240, 452, 240, 478, 5, "#8d99a6");
  fillRR(g, 222, 440, 13, 11, 3, "#e2493b");
  fillRR(g, 248, 440, 13, 11, 3, "#4da3c4");
}

function drawNightLamp(g, x, out) {
  line(g, x, 478, x, 402, 7, "#22283f");
  poly(g, [[x - 16, 402], [x + 16, 402], [x + 9, 378], [x - 9, 378]], "#22283f");
  if (!out) {
    circle(g, x, 394, 26, "rgba(255,217,122,.28)");
    circle(g, x, 394, 12, "#ffe98a");
    g.fillStyle = "rgba(255,217,122,.10)";
    poly(g, [[x - 12, 404], [x + 12, 404], [x + 52, 486], [x - 52, 486]], "rgba(255,217,122,.10)");
  } else {
    circle(g, x, 394, 11, "#4a5578");
  }
  fillRR(g, x - 13, 474, 26, 8, 4, "#22283f");
}

function drawNightCat(g, changed) {
  // Low wall with a sitting cat silhouette; the cat is a difference.
  fillRR(g, 150, 486, 118, 40, 5, "#6e5638");
  g.strokeStyle = "rgba(0,0,0,.25)"; g.lineWidth = 2.5;
  for (const y of [499, 512]) { g.beginPath(); g.moveTo(150, y); g.lineTo(268, y); g.stroke(); }
  for (let x = 172; x < 268; x += 30) { g.beginPath(); g.moveTo(x, 486); g.lineTo(x, 526); g.stroke(); }
  if (changed.has("cat")) return;
  const ink = "#1c2138";
  ellipse(g, 210, 466, 24, 22, ink);
  circle(g, 210, 438, 17, ink);
  poly(g, [[197, 430], [194, 412], [208, 424]], ink);
  poly(g, [[223, 430], [226, 412], [212, 424]], ink);
  g.strokeStyle = ink; g.lineWidth = 8; g.lineCap = "round";
  g.beginPath(); g.moveTo(230, 478); g.quadraticCurveTo(256, 480, 250, 452); g.stroke();
  circle(g, 204, 438, 2.6, "#ffd94d");
  circle(g, 216, 438, 2.6, "#ffd94d");
}

function drawNightBike(g, changed) {
  // Bicycle leaning by the right block; its basket is a difference.
  const ink = "#d8e4ea";
  ring(g, 462, 506, 26, 5, ink);
  ring(g, 534, 506, 26, 5, ink);
  circle(g, 462, 506, 4, ink);
  circle(g, 534, 506, 4, ink);
  line(g, 462, 506, 496, 506, 5, "#e2493b");
  line(g, 496, 506, 484, 466, 5, "#e2493b");
  line(g, 484, 466, 526, 470, 5, "#e2493b");
  line(g, 526, 470, 534, 506, 5, "#e2493b");
  line(g, 496, 506, 526, 470, 4, "#e2493b");
  line(g, 462, 506, 484, 466, 4, "#e2493b");
  line(g, 474, 462, 494, 462, 7, "#382c4a");
  line(g, 526, 470, 520, 454, 5, ink);
  line(g, 508, 452, 532, 452, 5, ink);
  if (!changed.has("bike")) {
    poly(g, [[530, 458], [566, 458], [560, 488], [536, 488]], "#c98d54");
    g.strokeStyle = "#8a5a2b"; g.lineWidth = 2.5;
    for (const y of [468, 478]) { g.beginPath(); g.moveTo(532, y); g.lineTo(564, y); g.stroke(); }
    flower(g, 544, 452, 9, "#e97fb1", "#ffd94d");
    flower(g, 558, 454, 8, "#fff", "#ffd94d");
  }
}

function drawNightBalloons(g, changed) {
  // A bunch of balloons tied to a crate; one colour is a difference.
  fillRR(g, 52, 486, 62, 42, 5, "#6e5638");
  g.strokeStyle = "rgba(0,0,0,.3)"; g.lineWidth = 3;
  g.beginPath(); g.moveTo(52, 500); g.lineTo(114, 500); g.stroke();
  g.beginPath(); g.moveTo(52, 514); g.lineTo(114, 514); g.stroke();
  const balloons = [
    [62, 352, "#e2493b"], [96, 330, "#4da3c4"], [84, 378, "#ffd94d"],
    [118, 362, "#7fbf4d"], [52, 396, "#e97fb1"],
  ];
  balloons.forEach(([x, y, col], i) => {
    const color = changed.has("balloon") && i === 0 ? "#b678d9" : col;
    g.strokeStyle = "rgba(255,255,255,.55)"; g.lineWidth = 2;
    g.beginPath(); g.moveTo(84, 488);
    g.quadraticCurveTo(x + 6, (y + 488) / 2, x, y + 34); g.stroke();
    ellipse(g, x, y, 24, 30, color);
    ellipse(g, x - 8, y - 12, 7, 11, "rgba(255,255,255,.45)", -0.4);
    poly(g, [[x - 5, y + 29], [x + 5, y + 29], [x, y + 38]], color);
  });
}
