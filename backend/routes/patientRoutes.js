const express = require('express');
const { registerPatient } = require('../controllers/patientController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Receptionist/admin can register patients
router.post('/', protect, registerPatient);

module.exports = router;