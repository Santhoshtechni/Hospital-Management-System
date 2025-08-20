const Appointment = require('../models/Appointment');

exports.bookAppointment = async (req, res) => {
  try {
    const { patientId, doctorId, date, time } = req.body;
    
    const appointment = new Appointment({
      patient: patientId,
      doctor: doctorId,
      date,
      time,
      status: 'pending' // Default status
    });

    await appointment.save();
    res.status(201).json({ 
      success: true,
      appointment 
    });

  } catch (err) {
    res.status(400).json({ 
      success: false,
      error: err.message 
    });
  }
};

exports.getDoctorAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ 
      doctor: req.params.doctorId 
    });

    res.json({ 
      success: true,
      appointments 
    });

  } catch (err) {
    res.status(500).json({ 
      success: false,
      error: err.message 
    });
  }
};