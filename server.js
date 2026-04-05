require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'babycloud123';

app.use((req, res, next) => {
  const authHeader = req.headers.authorization;
  if (authHeader === ADMIN_PASSWORD) {
    next();
  } else {
    res.status(401).json({ error: 'Unauthorized' });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server running. Use Supabase MCP for database operations.' });
});

app.listen(PORT, () => {
  console.log(`Baby Cloud server running on port ${PORT}`);
  console.log('Note: Use Supabase MCP for database operations');
});
