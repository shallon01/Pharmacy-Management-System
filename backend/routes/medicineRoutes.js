
const express = require('express');
const router = express.Router();
const db = require('../database');

// CREATE: Add a medicine
router.post('/', (req, res) => {
    const {
        medicine_name,
        category,
        quantity,
        price,
        expiry_date
    } = req.body;

    if (!medicine_name || quantity === undefined || price === undefined) {
        return res.status(400).json({
            status: 'error',
            message: 'Medicine name, quantity and price are required'
        });
    }

    const sql = `
        INSERT INTO medicines
        (medicine_name, category, quantity, price, expiry_date)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [medicine_name, category || null, quantity, price, expiry_date || null],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    status: 'error',
                    message: err.message
                });
            }

            res.status(201).json({
                status: 'success',
                message: 'Medicine added successfully',
                medicineId: result.insertId
            });
        }
    );
});

// READ: Get all medicines
router.get('/', (req, res) => {
    db.query('SELECT * FROM medicines ORDER BY id DESC', (err, results) => {
        if (err) {
            return res.status(500).json({
                status: 'error',
                message: err.message
            });
        }

        res.json({
            status: 'success',
            total: results.length,
            medicines: results
        });
    });
});

// UPDATE: Update a medicine
router.put('/:id', (req, res) => {
    const { medicine_name, category, quantity, price, expiry_date } = req.body;
    const { id } = req.params;

    const sql = `
        UPDATE medicines
        SET medicine_name = ?, category = ?, quantity = ?,
            price = ?, expiry_date = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [medicine_name, category || null, quantity, price, expiry_date || null, id],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    status: 'error',
                    message: err.message
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    status: 'error',
                    message: 'Medicine not found'
                });
            }

            res.json({
                status: 'success',
                message: 'Medicine updated successfully'
            });
        }
    );
});

// DELETE: Delete a medicine
router.delete('/:id', (req, res) => {
    const { id } = req.params;

    db.query('DELETE FROM medicines WHERE id = ?', [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                status: 'error',
                message: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                status: 'error',
                message: 'Medicine not found'
            });
        }

        res.json({
            status: 'success',
            message: 'Medicine deleted successfully'
        });
    });
});

module.exports = router;
