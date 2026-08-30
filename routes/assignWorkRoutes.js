const express = require('express');
const AssignWork = require('../models/AssignWork');
const ServiceRequest = require('../models/ServiceRequest');
const protect = require('../middleware/auth');

const router = express.Router();
router.use(protect('admin'));

// @route  GET /api/assign
router.get('/', async (req, res) => {
  const assignments = await AssignWork.find()
    .populate('mechanic', 'name city mobile email')
    .populate('serviceRequest')
    .sort({ createdAt: -1 });
  res.json(assignments);
});

// @route  POST /api/assign   { serviceRequestId, mechanicId }
router.post('/', async (req, res) => {
  try {
    const { serviceRequestId, mechanicId } = req.body;
    if (!serviceRequestId || !mechanicId) {
      return res.status(400).json({ message: 'serviceRequestId and mechanicId are required' });
    }

    const assignment = await AssignWork.create({
      serviceRequest: serviceRequestId,
      mechanic: mechanicId,
    });

    await ServiceRequest.findByIdAndUpdate(serviceRequestId, { status: 'Assigned' });

    const populated = await assignment.populate([
      { path: 'mechanic', select: 'name city mobile email' },
      { path: 'serviceRequest' },
    ]);

    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: 'Unable to assign work', error: err.message });
  }
});

module.exports = router;
