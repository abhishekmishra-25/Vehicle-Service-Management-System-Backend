const express = require('express');
const Rating = require('../models/Rating');

const router = express.Router();

// @route  POST /api/ratings   (public — submit_rating.php)
router.post('/', async (req, res) => {
  try {
    const { serviceName, rating, review, userName, userEmail } = req.body;
    if (!serviceName || !rating || !userName || !userEmail) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    const doc = await Rating.create({ serviceName, rating, review, userName, userEmail });
    res.status(201).json(doc);
  } catch (err) {
    res.status(500).json({ message: 'Unable to submit rating', error: err.message });
  }
});

// @route  GET /api/ratings/average?service_name=Oil Change  (ratings.php ajax equivalent)
router.get('/average', async (req, res) => {
  const serviceName = req.query.service_name;
  if (!serviceName) return res.status(400).json({ message: 'service_name is required' });

  const stats = await Rating.aggregate([
    { $match: { serviceName } },
    { $group: { _id: '$serviceName', avgRating: { $avg: '$rating' }, totalRatings: { $sum: 1 } } },
  ]);

  if (!stats.length) return res.json({ avg_rating: null, total_ratings: 0 });
  res.json({ avg_rating: stats[0].avgRating, total_ratings: stats[0].totalRatings });
});

// @route  GET /api/ratings   (list all — used by admin panel)
router.get('/', async (req, res) => {
  const ratings = await Rating.find().sort({ createdAt: -1 });
  res.json(ratings);
});

module.exports = router;
