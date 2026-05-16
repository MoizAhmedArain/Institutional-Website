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
    const { name, className } = req.body;
    
    // Find highest roll number for this class
    const studentsInClass = await Student.find({ className });
    let maxRoll = 0;
    studentsInClass.forEach(s => {
      const rollNum = parseInt(s.rollNumber, 10);
      if (!isNaN(rollNum) && rollNum > maxRoll) {
        maxRoll = rollNum;
      }
    });
    
    const newRollNumber = (maxRoll + 1).toString();
    
    const student = new Student({
      name,
      className,
      rollNumber: newRollNumber
    });
    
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

// Get attendance for specific date
router.get('/by-date', async (req, res) => {
  try {
    const { date, className } = req.query;
    
    const students = await Student.find(className ? { className } : {});
    const studentIds = students.map(s => s._id);

    const attendanceRecords = await Attendance.find({
      student: { $in: studentIds },
      date: new Date(date)
    });

    res.json(attendanceRecords);
  } catch (error) {
    res.status(500).json({ message: error.message });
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
