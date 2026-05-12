const express = require('express');
const router = express.Router();
const Admission = require('../models/Admission');

router.post('/', async (req, res) => {
  try {
    const admission = new Admission(req.body);
    await admission.save();
    res.status(201).json({ message: 'Admission submitted successfully', data: admission });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
