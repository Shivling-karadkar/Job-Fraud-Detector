const mongoose = require('mongoose');

const ListingSchema = new mongoose.Schema({
  title: String,
  company: String,
  location: String,
  description: String,
  sourceUrl: String,
  reporter: String,
  createdAt: { type: Date, default: Date.now },
  detectionScore: { type: Number, default: 0 },
  flaggedReasons: [String],
  status: { type: String, enum: ["pending", "safe", "fraud", "review"], default: "pending" },
  upvotes: { type: Number, default: 0 },
  downvotes: { type: Number, default: 0 },
});

module.exports = mongoose.model('Listing', ListingSchema);
