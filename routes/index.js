const express = require('express');
const router = express.Router();

// Example: Home route
router.get('/', (req, res) => {
  res.json({ message: 'Welcome to Home Solution API!' });
});

// Import and use other route modules here
// router.use('/users', require('./userRoutes'));

module.exports = router;
