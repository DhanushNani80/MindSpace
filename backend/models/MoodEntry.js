const mongoose = require('mongoose');

const moodEntrySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  mood: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  energy: {
    type: Number,
    min: 1,
    max: 5
  },
  stress: {
    type: Number,
    min: 1,
    max: 5
  },
  anxiety: {
    type: Number,
    min: 1,
    max: 5
  },
  sleep: {
    type: Number,
    min: 1,
    max: 5
  },
  activities: [{
    type: String,
    enum: ['exercise', 'meditation', 'socializing', 'studying', 'work', 'hobbies', 'rest', 'therapy', 'other']
  }],
  notes: {
    type: String,
    maxlength: [500, 'Notes cannot exceed 500 characters']
  },
  triggers: [{
    type: String,
    trim: true
  }],
  gratitude: [{
    type: String,
    maxlength: [200, 'Gratitude entry cannot exceed 200 characters']
  }]
}, {
  timestamps: true
});

// Indexes
moodEntrySchema.index({ user: 1, date: -1 });
moodEntrySchema.index({ user: 1, createdAt: -1 });

// Ensure one entry per user per day
moodEntrySchema.index({ user: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('MoodEntry', moodEntrySchema);
