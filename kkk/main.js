const express = require('express');
const { sequelize } = require('./src/models');

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('Server is running! 🚀');
});

// Connect to database then start server
sequelize.authenticate()
  .then(() => {
    console.log('✅ Database connected!');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('❌ Database connection failed:', err);
  });
