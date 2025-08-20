const express = require('express');
const { protect, restrictTo } = require('../middleware/auth');
const { adminDashboard } = require('../controllers/adminController');

const router = express.Router();

// Only admins can access this
router.get('/dashboard', protect, restrictTo('admin'), adminDashboard);

module.exports = router;