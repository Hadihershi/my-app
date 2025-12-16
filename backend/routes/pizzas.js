const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all pizzas
router.get('/', async (req, res) => {
    try {
        const [pizzas] = await db.query(
            'SELECT * FROM pizzas WHERE is_available = TRUE ORDER BY name'
        );
        res.json({
            success: true,
            count: pizzas.length,
            data: pizzas
        });
    } catch (error) {
        console.error('Error fetching pizzas:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch pizzas'
        });
    }
});

// GET single pizza by ID
router.get('/:id', async (req, res) => {
    try {
        const [pizza] = await db.query(
            'SELECT * FROM pizzas WHERE id = ?',
            [req.params.id]
        );
        
        if (pizza.length === 0) {
            return res.status(404).json({
                success: false,
                error: 'Pizza not found'
            });
        }
        
        res.json({
            success: true,
            data: pizza[0]
        });
    } catch (error) {
        console.error('Error fetching pizza:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch pizza'
        });
    }
});

// GET pizza by name
router.get('/name/:name', async (req, res) => {
    try {
        const [pizza] = await db.query(
            'SELECT * FROM pizzas WHERE name = ?',
            [req.params.name]
        );
        
        if (pizza.length === 0) {
            return res.status(404).json({
                success: false,
                error: 'Pizza not found'
            });
        }
        
        res.json({
            success: true,
            data: pizza[0]
        });
    } catch (error) {
        console.error('Error fetching pizza:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch pizza'
        });
    }
});

module.exports = router;


