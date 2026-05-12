const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./config/db');

dotenv.config();

const app = express();

// Connect Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Simple Auth Middleware (Mock Session based on headers for this requirement)
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization;
  if (token === 'Bearer super-secret-admin-token') {
    next();
  } else {
    res.status(401).json({ message: 'Unauthorized' });
  }
};

// Routes placeholder
app.use('/api/admin', require('./routes/adminRoutes'));
app.use('/api/admissions', require('./routes/admissionRoutes'));
app.use('/api/courses', require('./routes/courseRoutes'));
app.use('/api/attendance', require('./routes/attendanceRoutes'));
app.use('/api/ebooks', require('./routes/ebookRoutes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
