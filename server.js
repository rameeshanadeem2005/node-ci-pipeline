const express = require('express');
const app = express();
const math = require('./math');

app.get('/', (req, res) => {
  res.send('Hello, CI/CD World!');
});

app.get('/add/:a/:b', (req, res) => {
  const result = math.add(Number(req.params.a), Number(req.params.b));
  res.json({ result });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports = app; 
