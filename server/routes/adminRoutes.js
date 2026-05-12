const express = require('express');
const router = express.Router();

// Simple admin login (hardcoded for now as per requirements)
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && password === 'admin123') {
    res.json({ token: 'Bearer super-secret-admin-token' });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

module.exports = router;
