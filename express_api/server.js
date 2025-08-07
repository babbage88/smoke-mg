// server.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 8080;

app.get('/api/message', (req, res) => {
  res.json({ message: 'Hello from Express!' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

