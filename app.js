// app.js - minimal server (DB not connected yet)
require('dotenv').config();
const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

// simple home
app.get('/', (req, res) => {
  res.send('Hello bhaiii! Server environment ready 🔥 (DB not connected yet)');
});

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
