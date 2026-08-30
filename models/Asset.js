const mongoose = require('mongoose');

// Equivalent to assets_tb — parts/inventory used by the workshop
const assetSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    dateOfPurchase: { type: Date, required: true },
    available: { type: Number, required: true, default: 0 },
    total: { type: Number, required: true, default: 0 },
    originalCost: { type: Number, required: true },
    sellingCost: { type: Number, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Asset', assetSchema);
