const Patient = require('../models/Patient');
const User = require('../models/User');

exports.registerPatient = async (req, res) => {
  try {
    const { name, email, password, age, gender, bloodGroup, address } = req.body;

    // Create user first
    const user = new User({ name, email, password, role: 'patient' });
    await user.save();

    // Link to patient profile
    const patient = new Patient({
      user: user._id,
      age,
      gender,
      bloodGroup,
      address
    });
    await patient.save();

    res.status(201).json({ patient });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};