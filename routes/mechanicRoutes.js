const express = require('express');
const Mechanic = require('../models/Mechanic');
const protect = require('../middleware/auth');

const router = express.Router();
router.use(protect('admin'));

router.get('/', async (req, res) => {
  res.json(await Mechanic.find().sort({ createdAt: -1 }));
});

router.post('/', async (req, res) => {
  try {
    const { name, city, mobile, email } = req.body;
    if (!name || !city || !mobile || !email) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    const mechanic = await Mechanic.create({ name, city, mobile, email });
    res.status(201).json(mechanic);
  } catch (err) {
    res.status(500).json({ message: 'Unable to add mechanic', error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  await Mechanic.findByIdAndDelete(req.params.id);
  res.json({ message: 'Mechanic removed' });
});

module.exports = router;
