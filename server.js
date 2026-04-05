require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  if (req.path.endsWith('.js') || req.path.endsWith('.css') || req.path.endsWith('.json') || req.path.endsWith('.jpg') || req.path.endsWith('.png') || req.path.endsWith('.ico')) {
    return next();
  }
  
  const authHeader = req.headers.authorization;
  if (authHeader === ADMIN_PASSWORD || req.path === '/' || req.path === '/index.html') {
    next();
  } else {
    res.status(401).json({ error: 'Unauthorized' });
  }
});

app.use(express.static('public'));

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'babycloud123';

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server running. Use Supabase MCP for database operations.' });
});

app.listen(PORT, () => {
  console.log(`Baby Cloud server running on port ${PORT}`);
  console.log('Note: Use Supabase MCP for database operations');
});
