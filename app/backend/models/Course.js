const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  className: { type: String, required: true, unique: true }, // e.g., "Class 1", "Class 2"
  subjects: [
    {
      name: { type: String, required: true },
      books: [{ type: String }],
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);
