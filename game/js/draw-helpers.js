// Shared canvas drawing helpers for every Twin Peeks scene.
// All scenes draw in a 600x560 logical space; the engine scales clicks back.
"use strict";

const PANEL_W = 600;
const PANEL_H = 560;

function rr(g, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  g.beginPath();
  g.moveTo(x + rad, y);
  g.arcTo(x + w, y, x + w, y + h, rad);
  g.arcTo(x + w, y + h, x, y + h, rad);
  g.arcTo(x, y + h, x, y, rad);
  g.arcTo(x, y, x + w, y, rad);
  g.closePath();
}

function fillRR(g, x, y, w, h, r, color) {
  g.fillStyle = color;
  rr(g, x, y, w, h, r);
  g.fill();
}

function circle(g, x, y, r, color) {
  g.fillStyle = color;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fill();
}

function ellipse(g, x, y, rx, ry, color, rot) {
  g.fillStyle = color;
  g.beginPath();
  g.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2);
  g.fill();
}

function ring(g, x, y, r, width, color) {
  g.strokeStyle = color;
  g.lineWidth = width;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.stroke();
}

function line(g, x1, y1, x2, y2, width, color) {
  g.strokeStyle = color;
  g.lineWidth = width;
  g.lineCap = "round";
  g.beginPath();
  g.moveTo(x1, y1);
  g.lineTo(x2, y2);
  g.stroke();
}

function poly(g, points, color) {
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) g.lineTo(points[i][0], points[i][1]);
  g.closePath();
  g.fill();
}

function text(g, str, x, y, size, color, align, weight) {
  g.fillStyle = color;
  g.font = (weight || 800) + " " + size + "px 'Trebuchet MS', Verdana, sans-serif";
  g.textAlign = align || "center";
  g.textBaseline = "middle";
  g.fillText(str, x, y);
}

function vGradient(g, y0, y1, stops) {
  const grad = g.createLinearGradient(0, y0, 0, y1);
  for (const [at, color] of stops) grad.addColorStop(at, color);
  return grad;
}

// Deterministic pseudo-random from a seed, so both panels scatter identically.
function seeded(seed) {
  let s = seed >>> 0;
  return function next() {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// A soft drop shadow blob under an object.
function groundShadow(g, x, y, rx) {
  ellipse(g, x, y, rx, rx * 0.22, "rgba(60,40,20,0.18)");
}

// A five-petal flower used by several scenes.
function flower(g, x, y, r, petal, center) {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(g, x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72, r * 0.62, petal);
  }
  circle(g, x, y, r * 0.45, center);
}

// A round leafy tree canopy made of overlapping blobs.
function canopy(g, x, y, r, dark, light) {
  circle(g, x - r * 0.55, y + r * 0.25, r * 0.62, dark);
  circle(g, x + r * 0.55, y + r * 0.25, r * 0.62, dark);
  circle(g, x, y - r * 0.3, r * 0.78, dark);
  circle(g, x - r * 0.3, y - r * 0.45, r * 0.42, light);
  circle(g, x + r * 0.35, y - r * 0.1, r * 0.36, light);
}

// A puffy cloud.
function cloud(g, x, y, s, color) {
  ellipse(g, x, y, 46 * s, 20 * s, color);
  circle(g, x - 26 * s, y - 6 * s, 20 * s, color);
  circle(g, x + 4 * s, y - 14 * s, 26 * s, color);
  circle(g, x + 30 * s, y - 5 * s, 18 * s, color);
}

// A little bird silhouette with flapping wings.
function bird(g, x, y, s, color) {
  g.strokeStyle = color;
  g.lineWidth = 3 * s;
  g.lineCap = "round";
  g.beginPath();
  g.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.95);
  g.stroke();
  g.beginPath();
  g.arc(x + 9 * s, y, 9 * s, Math.PI * 1.05, Math.PI * 1.85);
  g.stroke();
}

// A striped awning / umbrella wedge fan.
function stripedFan(g, x, y, r, colors, from, to) {
  const steps = colors.length;
  for (let i = 0; i < steps; i++) {
    const a0 = from + ((to - from) * i) / steps;
    const a1 = from + ((to - from) * (i + 1)) / steps;
    g.fillStyle = colors[i];
    g.beginPath();
    g.moveTo(x, y);
    g.arc(x, y, r, a0, a1);
    g.closePath();
    g.fill();
  }
}
