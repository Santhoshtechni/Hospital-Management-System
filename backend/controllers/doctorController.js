// Add a new doctor (admin-only)
const Doctor = require('../models/Doctor');  // ← Add this line
exports.addDoctor = async (req, res) => {
  try {
    const { name, specialization, availableDays, availableHours } = req.body;
    const doctor = new Doctor({ name, specialization, availableDays, availableHours });
    await doctor.save();
    
    res.status(201).json({
      message: "Doctor added successfully",
      doctor: {
        _id: doctor._id, // Include the ID
        name,
        specialization,
        availableDays,
        availableHours
      }
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all doctors (accessible by patients/receptionists)
exports.getAllDoctors = async (req, res) => {
  res.json({
    message: "List of all doctors",
    doctors: [] // Mock empty array (replace with real data later)
  });
};