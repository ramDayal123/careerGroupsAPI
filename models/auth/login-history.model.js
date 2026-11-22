const mongoose = require('mongoose');

const loginHistorySchema = new mongoose.Schema({
  adminId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
    required: true
  },
  loginAt: {
    type: Date,
    required: true,
    default: Date.now
  }
});

module.exports = mongoose.model('LoginHistory', loginHistorySchema);
