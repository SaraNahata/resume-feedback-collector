const express = require('express');
const router = express.Router();
const Feedback = require('../models/Feedback');
const Resume = require('../models/Resume');

// POST /api/feedback/:publicId — submit feedback
router.post('/:publicId', async (req, res) => {
  try {
    const resume = await Resume.findOne({ publicId: req.params.publicId });
    if (!resume) return res.status(404).json({ error: 'Resume not found' });

    const feedback = new Feedback({
      resumeId: resume._id,
      rating: req.body.rating,
      comment: req.body.comment
    });
    await feedback.save();
    res.json({ message: 'Feedback submitted!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/feedback/:publicId — get all feedback
router.get('/:publicId', async (req, res) => {
  try {
    const resume = await Resume.findOne({ publicId: req.params.publicId });
    if (!resume) return res.status(404).json({ error: 'Resume not found' });

    const feedbacks = await Feedback.find({ resumeId: resume._id }).sort({ createdAt: -1 });
    const avg = feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length || 0;

    res.json({ feedbacks, averageRating: avg.toFixed(1) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;