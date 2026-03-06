const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Jenkins CI/CD Demo App</title>
        <style>
          body { font-family: Arial, sans-serif; text-align: center; padding: 60px; background: #0d1117; color: #fff; }
          h1   { color: #58a6ff; font-size: 2.5rem; }
          p    { color: #8b949e; font-size: 1.1rem; }
          .badge { background: #238636; padding: 8px 20px; border-radius: 20px; display: inline-block; margin: 10px; }
        </style>
      </head>
      <body>
        <h1>🚀 Jenkins CI/CD Pipeline</h1>
        <p>Deployed successfully via Jenkins → Docker → EC2</p>
        <div class="badge">Build #${process.env.BUILD_NUMBER || 'local'}</div>
        <div class="badge">✅ Running</div>
        <p style="margin-top:40px; color:#555;">By Navin Kumar M</p>
      </body>
    </html>
  `);
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    build: process.env.BUILD_NUMBER || 'local'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

module.exports = app;
