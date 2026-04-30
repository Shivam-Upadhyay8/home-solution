const app = require('./app');
const db = require('./config/db');

const PORT = process.env.PORT || 3000;

// Connect to MySQL and start server
(async () => {
  try {
    await db.authenticate();
    console.log('Database connected.');
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Unable to connect to the database:', err);
    process.exit(1);
  }
})();
