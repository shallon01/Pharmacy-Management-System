
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./database');
const medicineRoutes = require('./routes/medicineRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Medicine routes
app.use('/api/medicines', medicineRoutes);

// Home route
app.get('/', (req, res) => {
    res.send('Pharmacy Management System API is running!');
});

// Health check route
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'Pharmacy Management System is healthy',
        timestamp: new Date()
    });
});

// Database connection test
app.get('/db-test', (req, res) => {
    db.query('SELECT 1 AS result', (err, results) => {
        if (err) {
            return res.status(500).json({
                status: 'error',
                message: err.message
            });
        }

        res.json({
            status: 'success',
            message: 'MySQL database connection is working!',
            data: results
        });
    });
});

module.exports = app;
