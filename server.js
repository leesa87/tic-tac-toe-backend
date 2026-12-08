
const express = require('express');
const connectDB = require('./db');
const gameRoutes = require('./routes/game');

const app = express();
app.use(express.json());

// Connect to MongoDB
connectDB();

// Use Game Routes
app.use('/api', gameRoutes);

app.get('/', (req, res) => {
  res.send('Tic-Tac-Toe Backend with MongoDB is running!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
