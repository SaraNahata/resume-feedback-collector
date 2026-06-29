const express = require('express');
const router = express.Router();
const multer = require('multer');
const { v4: uuidv4 } = require('uuid');
const Resume = require('../models/Resume');
const fs = require('fs');
const path = require('path');

const uploadDir = path.join(__dirname, '..', 'uploads');
console.log('Upload dir:', uploadDir);


if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

// POST /api/resume — upload resume
router.post('/', upload.single('resume'), async (req, res) => {
  try {
    console.log(req.file);
    const publicId = uuidv4();
    const resume = new Resume({
      filename: req.file.filename,
      publicId
    });
    await resume.save();
    res.json({ publicId, filename: req.file.filename });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/resume/:publicId — get resume info
router.get('/:publicId', async (req, res) => {
  try {
    const resume = await Resume.findOne({ publicId: req.params.publicId });
    if (!resume) return res.status(404).json({ error: 'Resume not found' });
    res.json(resume);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;