// backend/models/Doctor.js
const mongoose = require('mongoose');
const User = require('./User');

const doctorSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  specialization: { type: String, required: true },
  availableDays: { type: [String], default: [] }, // e.g., ["Monday", "Wednesday"]
  availableHours: { type: String }, // e.g., "9:00 AM - 5:00 PM"
});

module.exports = mongoose.model('Doctor', doctorSchema);