const express = require('express');
const router = express.Router();
const Game = require('../models/Game');

// 1. Create a new game (POST /api/games)
router.post('/games', async (req, res) => {
  try {
    const gameId = Math.random().toString(36).substring(2, 9); // Generate a short random ID
    const newGame = new Game({
      gameId,
      board: Array(9).fill(null), // Empty 3x3 board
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

module.exports = router;
                                                        
