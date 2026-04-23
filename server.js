const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({ 
    status: 'ok', 
    version: '1.2.9-regression-test',
    timestamp: new Date().toISOString(),
    message: 'DX regression test — VAR-284 gateway routing check'
  });
});

app.get('/health', (req, res) => {
  res.json({ healthy: true });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
