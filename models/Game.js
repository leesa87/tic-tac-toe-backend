const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema({
  gameId: { type: String, required: true, unique: true },
  board: { type: Array, required: true },
  currentTurn: { type: String, required: true },
  status: { type: String, required: true },
  winner: { type: String, default: null }
});

module.exports = mongoose.model('Game', gameSchema);
  
