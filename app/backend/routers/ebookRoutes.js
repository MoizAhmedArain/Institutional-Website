const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const EBook = require('../models/EBook');

// Configure Multer for local storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// Get all eBooks
router.get('/', async (req, res) => {
  try {
    const ebooks = await EBook.find();
    res.json(ebooks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Upload new eBook
router.post('/', upload.single('pdf'), async (req, res) => {
  try {
    const { title, className } = req.body;
    const pdfUrl = req.file ? `/uploads/${req.file.filename}` : null;
    
    if (!pdfUrl) {
      return res.status(400).json({ message: 'PDF file is required' });
    }

    const ebook = new EBook({ title, className, pdfUrl });
    await ebook.save();
    res.status(201).json(ebook);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete eBook
router.delete('/:id', async (req, res) => {
  try {
    const ebook = await EBook.findById(req.params.id);
    if (!ebook) return res.status(404).json({ message: 'Not found' });
    
    // Ideally, also delete the file from the uploads directory here using fs.unlink
    
    await EBook.findByIdAndDelete(req.params.id);
    res.json({ message: 'EBook deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
