const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  resumeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Resume' },
  rating: { type: Number, min: 1, max: 5 },
  comment: String,
  createdAt: { type: Date, default: Date.now },
  name: String
});

module.exports = mongoose.model('Feedback', feedbackSchema);