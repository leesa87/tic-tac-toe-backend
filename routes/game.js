 
const express = require('express');
const router = express.Router();
const Game = require('../models/Game');

// 1. Create a new game (POST /api/games)
router.post('/games', async (req, res) => {
  try {
    const gameId = Math.random().toString(36).substring(2, 9);
    const newGame = new Game({
      gameId,
      board: Array(9).fill(null),
      currentTurn: 'X',
      status: 'WAITING',
      winner: null
    });

    await newGame.save();
    res.status(201).json(newGame);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Get game state by ID (GET /api/games/:gameId)
router.get('/games/:gameId', async (req, res) => {
  try {
    const game = await Game.findOne({ gameId: req.params.gameId });
    if (!game) return res.status(404).json({ error: 'Game not found' });
    res.json(game);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. Join an existing game (PUT /api/games/:gameId/join)
router.put('/games/:gameId/join', async (req, res) => {
  try {
    const game = await Game.findOne({ gameId: req.params.gameId });
    if (!game) return res.status(404).json({ error: 'Game not found' });

    if (game.status !== 'WAITING') {
      return res.status(400).json({ error: 'Game is not waiting for a second player' });
    }

    game.status = 'IN_PROGRESS';
    await game.save();
    res.json(game);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Make a move (PUT /api/games/:gameId/move)
router.put('/games/:gameId/move', async (req, res) => {
  const { index, player } = req.body; // index: 0-8, player: 'X' or 'O'

  try {
    const game = await Game.findOne({ gameId: req.params.gameId });
    if (!game) return res.status(404).json({ error: 'Game not found' });

    // Validate game status, turn, and position
    if (game.status === 'WAITING') return res.status(400).json({ error: 'Waiting for second player to join' });
    if (game.status === 'FINISHED') return res.status(400).json({ error: 'Game is already finished' });
    if (game.board[index] !== null) return res.status(400).json({ error: 'Spot already taken' });
    if (game.currentTurn !== player) return res.status(400).json({ error: "Not this player's turn" });

    // Update board
    game.board[index] = player;

    // Win condition check
    const winningCombos = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
      [0, 4, 8], [2, 4, 6] // Diagonals
    ];

    let hasWon = false;
    for (let combo of winningCombos) {
      const [a, b, c] = combo;
      if (game.board[a] && game.board[a] === game.board[b] && game.board[a] === game.board[c]) {
        hasWon = true;
        break;
      }
    }

    if (hasWon) {
      game.status = 'FINISHED';
      game.winner = player;
    } else if (!game.board.includes(null)) {
      game.status = 'FINISHED';
      game.winner = 'DRAW';
    } else {
      game.currentTurn = player === 'X' ? 'O' : 'X';
    }

    await game.save();
    res.json(game);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;                                                       
