const mongoose = require('mongoose');

const guestSessionSchema = new mongoose.Schema({
  sessionId: {
    type: String,
    required: true,
    unique: true
  },
  requestCount: {
    type: Number,
    default: 0
  },
  ipAddress: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 86400 // Session expires after 24 hours
  }
});

module.exports = mongoose.model('GuestSession', guestSessionSchema);
