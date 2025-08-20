const express = require('express');
const { protect } = require('../middleware/auth');
const { 
  bookAppointment,
  getDoctorAppointments 
} = require('../controllers/appointmentController');

const router = express.Router();

// POST /api/appointments (Protected)
router.post('/', protect, bookAppointment);

// GET /api/appointments/doctor/:doctorId (Protected)
router.get('/doctor/:doctorId', protect, getDoctorAppointments);

module.exports = router;