// Calculate turn order for the round: the player with the fewest monsters goes first.
// Ties are decided randomly.
export function calculateTurnOrder (players, alivePieces) {
  const activePlayers = players.filter((player) => !player.is_eliminated);

  // Count alive monsters for each active player.
  const playerCounts = activePlayers.map((player) => {
    let count = 0;

    for(const piece of alivePieces) {
      if(piece.is_alive && piece.user_id === player.user_id){
        count++;
      }
    }
    return {
      userID: player.user_id,
      monsterCount: count,
      // Random number to break ties.
      randomTieBreaker: Math.random(),
    };
  });

  // Sort by monster count (ascending), then by randomTieBreaker if tied.
  playerCounts.sort((a, b) => {
    if(a.monsterCount !== b.monsterCount) {
      return a.monsterCount - b.monsterCount;
    }
    return a.randomTieBreaker - b.randomTieBreaker;
  });

  // Return only the list of user IDs in order.
  return playerCounts.map((item) => item.userID);
}