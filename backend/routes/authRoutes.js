// backend/routes/authRoutes.js
const express = require('express');
const { register, login } = require('../controllers/authController');
const { protect } = require('../middleware/auth'); // Import the middleware

const router = express.Router();

// POST /api/auth/register
router.post('/register', register);

// POST /api/auth/login
router.post('/login', login);

// GET /api/auth/me (PROTECTED ROUTE - requires valid JWT token)
router.get('/me', protect, (req, res) => {
  res.json({
    success: true,
    user: req.user // User data from the token (added by the protect middleware)
  });
});

module.exports = router;