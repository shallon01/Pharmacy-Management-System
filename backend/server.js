const medicineRoutes = require('./routes/medicineRoutes');
const db = require('./database');
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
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

// Server port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Pharmacy API running on port ${PORT}`);
});
