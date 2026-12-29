import { maxDiagonalSteps, monsterTypes } from "../config/constants.js";
import {isInsideBoard, isOnPlayerEdge} from "./board.js";

// Check if the Player can place a new monster on their edge.
export function canPlaceNewMonster({
  monsterType,
  edge,
  row,
  col,
  placedThisTurn,
  alivePieces
}) {
  if(!monsterTypes.includes(monsterType)) {
    return {valid: false, reason: "Invalid monster type!"};
  }
  if(placedThisTurn) {
    return {valid: false, reason: "You already placed a monster this turn!"};
  }
  if(!isOnPlayerEdge(edge, row, col)) {
    return {valid: false, reason: "Monster must be placed on your edge of the board!"};
  }

  // Check if any alive monster is already on this square.
  for(let i = 0; i < alivePieces.length; i++) {
    const otherPiece = alivePieces[i];
    const sameRow = otherPiece.row_pos === row;
    const sameCol = otherPiece.col_pos === col;

    if(otherPiece.is_alive && sameRow && sameCol) {
      return {valid: false, reason: "This square is already occupied!"};
    }
  }
  return {valid: true};
}

// Check if the monster move is allowed.
export function isValidMonsterMove({piece, toRow, toCol, alivePieces}) {
  if(!piece || !piece.is_alive) {
    return {valid: false, reason: "Monster not found or already removed!"};
  }
  if(!piece.can_move) {
    return {
      valid: false,reason: "This monster cannot move until the next round!"};
  }
  if(!isInsideBoard(toRow, toCol)) {
    return {valid: false, reason: "Target square is outside the board!"};
  }
  if(piece.row_pos === toRow && piece.col_pos === toCol) {
    return {valid: false, reason: "You must move to a different square!"};
  }

  // Check if the move direction and distance are valid.
  const rowDiff = toRow - piece.row_pos;
  const colDiff = toCol - piece.col_pos;
  const absRow = Math.abs(rowDiff);
  const absCol = Math.abs(colDiff);

  const isStraight = (rowDiff === 0 && absCol > 0) || (colDiff === 0 && absRow > 0);
  const isDiagonal = absRow === absCol && absRow > 0 && absRow <= maxDiagonalSteps;

  if(!isStraight && !isDiagonal){
    return {valid: false, reason: "Monsters can only move horizontally, vertically, or up to 2 squares diagonally"};
  }

  // Check if the player already has their own monster on the target square.
  for(let i = 0; i < alivePieces.length; i++) {
    const otherPiece = alivePieces[i];
    const sameSquare = otherPiece.row_pos === toRow && otherPiece.col_pos === toCol;

    if(otherPiece.is_alive && sameSquare && otherPiece.user_id === piece.user_id) {
      return {valid: false, reason: "You already have a monster on that square!"};
    }
  }

  // Find the direction (+1, -1, or 0) for each step along the path.
  let stepRow = 0;
  if(rowDiff > 0) stepRow = 1;
  if(rowDiff < 0) stepRow = -1;

  let stepCol = 0;
  if(colDiff > 0) stepCol = 1;
  if(colDiff < 0) stepCol = -1;

  const totalSteps = Math.max(absRow, absCol);

  // Check squares between start and target (excluding the final square).
  for(let step = 1; step < totalSteps; step++) {
    const checkRow = piece.row_pos + stepRow * step;
    const checkCol = piece.col_pos + stepCol * step;

    for(let j = 0; j < alivePieces.length; j++) {
      const otherPiece = alivePieces[j];
      const onThisSquare = otherPiece.row_pos === checkRow && otherPiece.col_pos === checkCol;

      if(otherPiece.is_alive && onThisSquare) {
        // Players can move over their own monsters, but not enemy monsters.
        if(otherPiece.user_id !== piece.user_id) {
          return {valid: false, reason: "Cannot move over another player's monster!"};
        }
      }
    }
  }
  return {valid: true};
}