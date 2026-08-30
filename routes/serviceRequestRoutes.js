const express = require('express');
const ServiceRequest = require('../models/ServiceRequest');
const protect = require('../middleware/auth');

const router = express.Router();

// @route  POST /api/requests   (requester books a service — SubmitRequest.php)
router.post('/', protect('requester'), async (req, res) => {
  try {
    const {
      vehicleType, ownerName, ownerContact, ownerEmail,
      address, city, vehicleNo, requestType, service,
    } = req.body;

    if (!vehicleType || !ownerName || !ownerContact || !ownerEmail || !address || !city || !vehicleNo || !requestType || !service) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const request = await ServiceRequest.create({
      requester: req.user.id,
      vehicleType, ownerName, ownerContact, ownerEmail,
      address, city, vehicleNo, requestType, service,
    });

    res.status(201).json({ message: 'Service request submitted successfully', request });
  } catch (err) {
    res.status(500).json({ message: 'Unable to submit request', error: err.message });
  }
});

// @route  GET /api/requests/mine   (requester's own booking history)
router.get('/mine', protect('requester'), async (req, res) => {
  const requests = await ServiceRequest.find({ requester: req.user.id }).sort({ requestDate: -1 });
  res.json(requests);
});

// @route  GET /api/requests   (admin — all requests)
router.get('/', protect('admin'), async (req, res) => {
  const requests = await ServiceRequest.find().populate('requester', 'name email').sort({ requestDate: -1 });
  res.json(requests);
});

// @route  PATCH /api/requests/:id/status   (admin updates status)
router.patch('/:id/status', protect('admin'), async (req, res) => {
  try {
    const { status } = req.body;
    const request = await ServiceRequest.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!request) return res.status(404).json({ message: 'Request not found' });
    res.json(request);
  } catch (err) {
    res.status(500).json({ message: 'Unable to update status', error: err.message });
  }
});

module.exports = router;
