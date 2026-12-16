// The five Twin Peeks levels: scene painter, differences, time and hints.
// Difficulty rises by count and by how quietly each difference hides.
"use strict";

const LEVELS = [
  {
    name: "Cozy Kitchen",
    tagline: "Warm bread, a sleepy cat, and seven things out of place.",
    draw: drawKitchen,
    diffs: KITCHEN_DIFFS,
    seconds: 150,
    hints: 3,
  },
  {
    name: "Sunny Garden",
    tagline: "A cottage, a pond, and eight differences in the sunshine.",
    draw: drawGarden,
    diffs: GARDEN_DIFFS,
    seconds: 165,
    hints: 3,
  },
  {
    name: "Seaside Day",
    tagline: "Sails, shells and nine differences by the water.",
    draw: drawBeach,
    diffs: BEACH_DIFFS,
    seconds: 180,
    hints: 3,
  },
  {
    name: "Moonlit Street",
    tagline: "Café lights, a rooftop cat, and ten differences after dark.",
    draw: drawNightCity,
    diffs: NIGHT_CITY_DIFFS,
    seconds: 195,
    hints: 2,
  },
  {
    name: "Morning Market",
    tagline: "The busiest stalls in town hide eleven differences.",
    draw: drawMarket,
    diffs: MARKET_DIFFS,
    seconds: 210,
    hints: 2,
  },
];

const NO_CHANGES = new Set();

function levelChanges(level) {
  return new Set(level.diffs.map((d) => d.id));
}
