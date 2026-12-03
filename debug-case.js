"use strict";

// Project 3 debugging case, adapted to Kiwi's treat happiness.
// Guide: https://developer.chrome.com/docs/devtools/javascript/
function calculateTreatHappiness(startingHappiness, treatBoost) {
  // Input .value properties arrive as strings. Convert before doing arithmetic.
  const total = Number(startingHappiness) + Number(treatBoost);
  return total;
}
