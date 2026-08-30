const mongoose = require('mongoose');

// Equivalent to mechanics_tb
const mechanicSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    city: { type: String, required: true },
    mobile: { type: String, required: true },
    email: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Mechanic', mechanicSchema);
