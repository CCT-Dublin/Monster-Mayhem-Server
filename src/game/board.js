import { boardSize } from "../config/constants";

// Check if the coordinates are inside the 10x10 board
export function isInsideBoard(row, col) {
  if (!Number.isInteger(row) || !Number.isInteger(col)) {
    return false;
  }
  return row >= 0 && row < boardSize && col >= 0 && col < boardSize;
}

// Check if the position belongs to the player's edge.
export function isOnPlayerEdge(edge, row, col) {
  if (!isInsideBoard(row, col)) {
    return false;
  }

  if (edge === "Top") return row === 0;
  if (edge === "Bottom") return row === boardSize - 1;
  if (edge === "Left") return col === 0;
  if (edge === "Right") return col === boardSize - 1;

  return false;
}

// Get the list of edges based on number of players (2 to 4).
export function getEdgesForNumberOfPlayers(numberOfPlayers) {
  const allEdges = ["Top", "Bottom", "Left", "Right"];

  if (numberOfPlayers < 2 || numberOfPlayers > 4) {
    throw new Error ("The number of players must be between 2 and 4!")
  }
  return allEdges.slice(0, numberOfPlayers);
}