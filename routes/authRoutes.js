const express = require('express');
const bcrypt = require('bcryptjs');
const Requester = require('../models/Requester');
const generateToken = require('../utils/generateToken');
const protect = require('../middleware/auth');

const router = express.Router();

// @route  POST /api/auth/register
// @desc   Requester sign up — mirrors the rSignup block in UserRegistration.php
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existing = await Requester.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(400).json({ message: 'Email ID already registered' });
    }

    const hashed = await bcrypt.hash(password, 10);
    const requester = await Requester.create({ name, email: email.toLowerCase(), password: hashed });

    res.status(201).json({
      message: 'Account successfully created',
      token: generateToken(requester._id, 'requester'),
      user: { id: requester._id, name: requester.name, email: requester.email },
    });
  } catch (err) {
    res.status(500).json({ message: 'Unable to create account', error: err.message });
  }
});

// @route  POST /api/auth/login
// @desc   Requester login — mirrors the rLogin block in UserRegistration.php
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const requester = await Requester.findOne({ email: (email || '').toLowerCase() });

    if (!requester) {
      return res.status(400).json({ message: 'Email not registered' });
    }

    const match = await bcrypt.compare(password, requester.password);
    if (!match) {
      return res.status(400).json({ message: 'Invalid password' });
    }

    res.json({
      token: generateToken(requester._id, 'requester'),
      user: { id: requester._id, name: requester.name, email: requester.email },
    });
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
});

// @route  GET /api/auth/me
router.get('/me', protect('requester'), async (req, res) => {
  const requester = await Requester.findById(req.user.id).select('-password');
  if (!requester) return res.status(404).json({ message: 'Not found' });
  res.json(requester);
});

module.exports = router;
