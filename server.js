const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
let items = [
  { id: 1, name: 'Sample item' }
];


app.get('/', (req, res) => {
  res.json({ status: 'ok' });
});


app.get('/items', (req, res) => {
  res.json({ items });
});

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
