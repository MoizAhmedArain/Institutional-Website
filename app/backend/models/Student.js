const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  className: { type: String, required: true },
  rollNumber: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
