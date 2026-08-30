const jwt = require('jsonwebtoken');

// role is either 'requester' or 'admin' — mirrors the two separate
// login tables (requesterlogin_tb / adminlogin_tb) from the original app.
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

module.exports = generateToken;
