require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const adminAuthRoutes = require('./routes/adminAuthRoutes');
const serviceRequestRoutes = require('./routes/serviceRequestRoutes');
const contactRoutes = require('./routes/contactRoutes');
const ratingRoutes = require('./routes/ratingRoutes');
const mechanicRoutes = require('./routes/mechanicRoutes');
const assignWorkRoutes = require('./routes/assignWorkRoutes');
const assetRoutes = require('./routes/assetRoutes');
const customerRoutes = require('./routes/customerRoutes');

connectDB();

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || '*' }));
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api/auth', authRoutes);
app.use('/api/admin/auth', adminAuthRoutes);
app.use('/api/requests', serviceRequestRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/ratings', ratingRoutes);
app.use('/api/mechanics', mechanicRoutes);
app.use('/api/assign', assignWorkRoutes);
app.use('/api/assets', assetRoutes);
app.use('/api/customers', customerRoutes);

// 404 handler
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

// Generic error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`VSMS server running on port ${PORT}`));
