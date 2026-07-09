const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const parkingRoutes = require('./routes/parkingRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// Security and utility middleware
app.use(helmet());
// app.use(cors());
app.use(cors({
    origin: "https://parking-lot-system-park-flow-git-main-suhas-pulapas-projects.vercel.app/"
}));
app.use(morgan('dev'));
app.use(express.json());

// API Routes
app.use('/api', parkingRoutes);

// Root path handler for health checks
app.get('/', (req, res) => {
  res.json({ message: 'Parking Lot Management System API is running.' });
});

// Centralized error handler
app.use(errorHandler);

module.exports = app;
