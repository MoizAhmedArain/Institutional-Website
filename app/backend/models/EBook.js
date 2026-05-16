const mongoose = require('mongoose');

const eBookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  className: { type: String, required: true },
  pdfUrl: { type: String, required: true },
  thumbnailUrl: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('EBook', eBookSchema);
