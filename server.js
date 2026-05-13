const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Hello World route
app.get('/hello', (req, res) => {
  res.json({ message: 'Hello from Agentis!' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;
