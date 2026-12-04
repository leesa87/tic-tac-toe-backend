// All 8 possible winning combinations on a 3x3 board
const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
  [0, 4, 8], [2, 4, 6]             // Diagonals
];

// Create a brand-new game object
function createNewGame(gameId, playerX) {
  return {
    id: gameId,
    board: Array(9).fill(null), // 9 empty spaces
    players: { X: playerX, O: null },
    currentTurn: 'X',
    status: 'WAITING', // WAITING -> IN_PROGRESS -> FINISHED
    winner: null
  };
}

// Check if someone won or if the board is full (draw)
function checkWinner(board) {
  for (const [a, b, c] of WINNING_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a]; // Returns 'X' or 'O'
    }
  }
  if (!board.includes(null)) {
    return 'DRAW';
  }
  return null; // Game is still going
}

module.exports = { createNewGame, checkWinner };
