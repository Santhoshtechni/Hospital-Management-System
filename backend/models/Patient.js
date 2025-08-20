// backend/models/Patient.js
const mongoose = require('mongoose');
const User = require('./User');

const patientSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  age: { type: Number },
  gender: { type: String, enum: ['male', 'female', 'other'] },
  bloodGroup: { type: String },
  address: { type: String },
});

module.exports = mongoose.model('Patient', patientSchema);