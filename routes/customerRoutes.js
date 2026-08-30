const express = require('express');
const Customer = require('../models/Customer');
const protect = require('../middleware/auth');

const router = express.Router();
router.use(protect('admin'));

router.get('/', async (req, res) => {
  res.json(await Customer.find().sort({ createdAt: -1 }));
});

router.post('/', async (req, res) => {
  try {
    const customer = await Customer.create(req.body);
    res.status(201).json(customer);
  } catch (err) {
    res.status(500).json({ message: 'Unable to add customer record', error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  await Customer.findByIdAndDelete(req.params.id);
  res.json({ message: 'Record removed' });
});

module.exports = router;
