"use strict";

// Preserved intentional bug for a repeatable reproduction after the fix is saved.
function calculateTreatHappinessBeforeFix(startingHappiness, treatBoost) {
  // BUG: the + operator concatenates these two input strings.
  const total = startingHappiness + treatBoost;
  return total;
}
