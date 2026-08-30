const mongoose = require('mongoose');

// Equivalent to submitrequest_tb — a customer's service booking
const serviceRequestSchema = new mongoose.Schema(
  {
    requester: { type: mongoose.Schema.Types.ObjectId, ref: 'Requester' },
    vehicleType: { type: String, required: true },
    ownerName: { type: String, required: true },
    ownerContact: { type: String, required: true },
    ownerEmail: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    vehicleNo: { type: String, required: true },
    requestType: { type: String, required: true }, // e.g. "Repair" / "Maintenance"
    service: {
      type: String,
      required: true,
      enum: [
        'Oil Change',
        'AC Service',
        'Car Wash',
        'Wheel Care',
        'Battery Replacement',
        'Denting Painting',
      ],
    },
    status: {
      type: String,
      enum: ['Pending', 'Assigned', 'In Progress', 'Completed', 'Cancelled'],
      default: 'Pending',
    },
  },
  { timestamps: { createdAt: 'requestDate', updatedAt: true } }
);

module.exports = mongoose.model('ServiceRequest', serviceRequestSchema);
