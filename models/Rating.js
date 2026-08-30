const mongoose = require('mongoose');

// New table not present in the original SQL dump, but wired up by
// submit_rating.php / ratings.php (average rating per service).
const ratingSchema = new mongoose.Schema(
  {
    serviceName: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    review: { type: String, default: '' },
    userName: { type: String, required: true },
    userEmail: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Rating', ratingSchema);
