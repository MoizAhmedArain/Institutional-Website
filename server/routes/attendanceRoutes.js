const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const Attendance = require('../models/Attendance');

// Get all students (optionally filter by class)
router.get('/students', async (req, res) => {
  try {
    const { className } = req.query;
    const filter = className ? { className } : {};
    const students = await Student.find(filter);
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add student
router.post('/students', async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json(student);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete student
router.delete('/students/:id', async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: 'Student deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Mark attendance
router.post('/', async (req, res) => {
  try {
    const { date, records } = req.body; // records: [{ studentId, status }]
    
    for (let record of records) {
      await Attendance.findOneAndUpdate(
        { student: record.studentId, date: new Date(date) },
        { status: record.status },
        { upsert: true, new: true }
      );
    }
    
    res.json({ message: 'Attendance saved successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get attendance report (monthly)
router.get('/report', async (req, res) => {
  try {
    const { month, year, className } = req.query;
    
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);

    const students = await Student.find(className ? { className } : {});
    const studentIds = students.map(s => s._id);

    const attendanceRecords = await Attendance.find({
      student: { $in: studentIds },
      date: { $gte: startDate, $lte: endDate }
    }).populate('student');

    res.json(attendanceRecords);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
