
const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema({

  enquiryType: {
    type: String,
    required: true,
    trim: true
  },

  fullName: {
    type: String,
    required: true,
    trim: true
  },

  mobileNumber: {
    type: String,
    required: true,
    trim: true
  }

}, {
  timestamps: true
});

module.exports = mongoose.model('Enquiry', enquirySchema);
