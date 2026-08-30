const express = require('express');
const Asset = require('../models/Asset');
const protect = require('../middleware/auth');

const router = express.Router();
router.use(protect('admin'));

router.get('/', async (req, res) => {
  res.json(await Asset.find().sort({ createdAt: -1 }));
});

router.post('/', async (req, res) => {
  try {
    const asset = await Asset.create(req.body);
    res.status(201).json(asset);
  } catch (err) {
    res.status(500).json({ message: 'Unable to add asset', error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  const asset = await Asset.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!asset) return res.status(404).json({ message: 'Not found' });
  res.json(asset);
});

router.delete('/:id', async (req, res) => {
  await Asset.findByIdAndDelete(req.params.id);
  res.json({ message: 'Asset removed' });
});

module.exports = router;
