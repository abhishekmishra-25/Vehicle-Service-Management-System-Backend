const mongoose = require('mongoose');

// Equivalent to requesterlogin_tb (r_name, r_email, r_password)
const requesterSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Requester', requesterSchema);
