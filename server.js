const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// In-memory data store (resets when server restarts)
let items = [
  { id: 1, name: 'Sample item' }
];

// GET / - health check
app.get('/', (req, res) => {
  res.json({ status: 'ok' });
});

// GET /items - return all items
app.get('/items', (req, res) => {
  res.json({ items });
});

// POST /items - create a new item
app.post('/items', (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'Field "name" is required' });
  }

  const newItem = {
    id: items.length + 1,
    name
  };

  items.push(newItem);
  res.status(201).json(newItem);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
