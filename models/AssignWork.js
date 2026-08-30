const mongoose = require('mongoose');

// Equivalent to assignwork_tb — links a service request to a mechanic
const assignWorkSchema = new mongoose.Schema(
  {
    serviceRequest: { type: mongoose.Schema.Types.ObjectId, ref: 'ServiceRequest', required: true },
    mechanic: { type: mongoose.Schema.Types.ObjectId, ref: 'Mechanic', required: true },
    assignDate: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model('AssignWork', assignWorkSchema);
