import { maxRemovedMonsters } from "../config/constants.js";

// Check if the attacker monster beats the defender monster.
function checkCombatWinner(attackerType, defenderType) {
  if(attackerType === "Vampire" && defenderType === "Werewolf") {
    return true;
  }
  if(attackerType === "Werewolf" && defenderType == "Ghost") {
    return true;
  }
  if(attackerType === "Ghost" && defenderType === "Vampire") {
    return true;
  }
  return false;
}

// Solve combat when a monster finishes on a square with enemies.
export function resolveCombat(movingPiece, piecesAtTarget) {
  const enemyPieces = [];
}