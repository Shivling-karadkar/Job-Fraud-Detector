const mongoose = require('mongoose');

const VoteSchema = new mongoose.Schema({
  listingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Listing' },
  userId: String,
  vote: { type: String, enum: ['up', 'down'] },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Vote', VoteSchema);
