const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all customers
router.get('/', async (req, res) => {
    try {
        const [customers] = await db.query(
            'SELECT * FROM customers ORDER BY created_at DESC'
        );
        res.json({
            success: true,
            count: customers.length,
            data: customers
        });
    } catch (error) {
        console.error('Error fetching customers:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch customers'
        });
    }
});

// GET customer by ID
router.get('/:id', async (req, res) => {
    try {
        const [customer] = await db.query(
            'SELECT * FROM customers WHERE id = ?',
            [req.params.id]
        );
        
        if (customer.length === 0) {
            return res.status(404).json({
                success: false,
                error: 'Customer not found'
            });
        }
        
        res.json({
            success: true,
            data: customer[0]
        });
    } catch (error) {
        console.error('Error fetching customer:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch customer'
        });
    }
});

// GET customer by email
router.get('/email/:email', async (req, res) => {
    try {
        const [customer] = await db.query(
            'SELECT * FROM customers WHERE email = ?',
            [req.params.email]
        );
        
        if (customer.length === 0) {
            return res.status(404).json({
                success: false,
                error: 'Customer not found'
            });
        }
        
        res.json({
            success: true,
            data: customer[0]
        });
    } catch (error) {
        console.error('Error fetching customer:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch customer'
        });
    }
});

// CREATE new customer
router.post('/', async (req, res) => {
    try {
        const { name, email, phone, address } = req.body;
        
        // Validate required fields
        if (!name || !email || !phone || !address) {
            return res.status(400).json({
                success: false,
                error: 'All fields are required'
            });
        }
        
        // Check if customer already exists
        const [existing] = await db.query(
            'SELECT id FROM customers WHERE email = ?',
            [email]
        );
        
        if (existing.length > 0) {
            return res.json({
                success: true,
                data: existing[0],
                message: 'Customer already exists'
            });
        }
        
        // Insert new customer
        const [result] = await db.query(
            'INSERT INTO customers (name, email, phone, address) VALUES (?, ?, ?, ?)',
            [name, email, phone, address]
        );
        
        res.status(201).json({
            success: true,
            data: {
                id: result.insertId,
                name,
                email,
                phone,
                address
            },
            message: 'Customer created successfully'
        });
    } catch (error) {
        console.error('Error creating customer:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to create customer'
        });
    }
});

module.exports = router;


