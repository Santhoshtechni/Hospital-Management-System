const express = require('express');
const { protect, restrictTo } = require('../middleware/auth');
const { addDoctor, getAllDoctors } = require('../controllers/doctorController');

const router = express.Router();

// Admin can add doctors
router.post('/', protect, restrictTo('admin'), addDoctor);

// Patients/receptionists can view doctors
router.get('/', protect, getAllDoctors);

module.exports = router;