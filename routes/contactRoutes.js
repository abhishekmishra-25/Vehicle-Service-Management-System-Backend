const express = require('express');
const ContactMessage = require('../models/ContactMessage');
const protect = require('../middleware/auth');

const router = express.Router();

// @route  POST /api/contact   (public — submitContact.php)
router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    await ContactMessage.create({ name, email, subject, message });
    res.status(201).json({ message: 'Message sent successfully!' });
  } catch (err) {
    res.status(500).json({ message: 'Error sending message', error: err.message });
  }
});

// @route  GET /api/contact   (admin — list messages)
router.get('/', protect('admin'), async (req, res) => {
  const messages = await ContactMessage.find().sort({ createdAt: -1 });
  res.json(messages);
});

// @route  PATCH /api/contact/:id/read   (admin — mark as read)
router.patch('/:id/read', protect('admin'), async (req, res) => {
  const msg = await ContactMessage.findByIdAndUpdate(req.params.id, { status: 'read' }, { new: true });
  if (!msg) return res.status(404).json({ message: 'Not found' });
  res.json(msg);
});

module.exports = router;
