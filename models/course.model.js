const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  badge: {
    type: String,
    required: true,
    trim: true
  },
  code: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    uppercase: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  duration: {
    type: String,
    default: '',
    trim: true
  },
  detail: {
    type: String,
    default: '',
    trim: true
  }
}, {
  timestamps: true,
  collection: 'Courses'
});

module.exports = mongoose.model('Course', courseSchema);
