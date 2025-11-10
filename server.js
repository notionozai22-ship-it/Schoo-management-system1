const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send(`
    <html>
      <body style="font-family: Arial; text-align: center; padding: 50px;">
        <h1>🎓 SCHOOL SYSTEM WORKING!</h1>
        <p>Your database is ready to connect</p>
        <p>✅ Backend is running</p>
      </body>
    </html>
  `);
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
