const mongoose = require('mongoose');

const admissionSchema = new mongoose.Schema({
  studentName: { type: String, required: true },
  gender: { type: String, required: true },
  classApplyingFor: { type: String, required: true },
  dateOfBirth: { type: Date, required: true },
  fatherName: { type: String, required: true },
  motherName: { type: String, required: true },
  email: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  address: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Admission', admissionSchema);
