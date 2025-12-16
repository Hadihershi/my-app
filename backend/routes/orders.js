const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all orders
router.get('/', async (req, res) => {
    try {
        const [orders] = await db.query(`
            SELECT o.*, c.name as customer_name, c.email as customer_email, c.phone as customer_phone
            FROM orders o
            JOIN customers c ON o.customer_id = c.id
            ORDER BY o.created_at DESC
        `);
        res.json({
            success: true,
            count: orders.length,
            data: orders
        });
    } catch (error) {
        console.error('Error fetching orders:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch orders'
        });
    }
});

// GET single order by ID with items
router.get('/:id', async (req, res) => {
    try {
        // Get order details
        const [order] = await db.query(`
            SELECT o.*, c.name as customer_name, c.email as customer_email, 
                   c.phone as customer_phone, c.address as customer_address
            FROM orders o
            JOIN customers c ON o.customer_id = c.id
            WHERE o.id = ?
        `, [req.params.id]);
        
        if (order.length === 0) {
            return res.status(404).json({
                success: false,
                error: 'Order not found'
            });
        }
        
        // Get order items
        const [items] = await db.query(`
            SELECT oi.*, p.emoji, p.ingredients
            FROM order_items oi
            JOIN pizzas p ON oi.pizza_id = p.id
            WHERE oi.order_id = ?
        `, [req.params.id]);
        
        res.json({
            success: true,
            data: {
                ...order[0],
                items: items
            }
        });
    } catch (error) {
        console.error('Error fetching order:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch order'
        });
    }
});

// CREATE new order
router.post('/', async (req, res) => {
    const connection = await db.getConnection();
    
    try {
        await connection.beginTransaction();
        
        const { customer, items, subtotal, tax, delivery_fee, total_amount } = req.body;
        
        // Validate required fields
        if (!customer || !items || items.length === 0 || !total_amount) {
            await connection.rollback();
            return res.status(400).json({
                success: false,
                error: 'Missing required fields'
            });
        }
        
        // Check if customer exists
        let [existingCustomer] = await connection.query(
            'SELECT id FROM customers WHERE email = ?',
            [customer.email]
        );
        
        let customerId;
        
        if (existingCustomer.length > 0) {
            customerId = existingCustomer[0].id;
        } else {
            // Create new customer
            const [customerResult] = await connection.query(
                'INSERT INTO customers (name, email, phone, address) VALUES (?, ?, ?, ?)',
                [customer.name, customer.email, customer.phone, customer.address]
            );
            customerId = customerResult.insertId;
        }
        
        // Create order
        const [orderResult] = await connection.query(
            `INSERT INTO orders (customer_id, subtotal, tax, delivery_fee, total_amount, delivery_address, status)
             VALUES (?, ?, ?, ?, ?, ?, 'pending')`,
            [customerId, subtotal, tax, delivery_fee, total_amount, customer.address]
        );
        
        const orderId = orderResult.insertId;
        
        // Insert order items
        for (const item of items) {
            // Get pizza ID and price from database
            const [pizza] = await connection.query(
                'SELECT id, price FROM pizzas WHERE name = ?',
                [item.name]
            );
            
            if (pizza.length === 0) {
                await connection.rollback();
                return res.status(400).json({
                    success: false,
                    error: `Pizza "${item.name}" not found`
                });
            }
            
            const pizzaId = pizza[0].id;
            const unitPrice = parseFloat(item.price.replace('$', ''));
            const itemSubtotal = unitPrice * item.quantity;
            
            await connection.query(
                `INSERT INTO order_items (order_id, pizza_id, pizza_name, quantity, unit_price, subtotal)
                 VALUES (?, ?, ?, ?, ?, ?)`,
                [orderId, pizzaId, item.name, item.quantity, unitPrice, itemSubtotal]
            );
        }
        
        await connection.commit();
        
        res.status(201).json({
            success: true,
            data: {
                order_id: orderId,
                customer_id: customerId,
                total_amount: total_amount
            },
            message: 'Order placed successfully'
        });
    } catch (error) {
        await connection.rollback();
        console.error('Error creating order:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to create order',
            message: error.message
        });
    } finally {
        connection.release();
    }
});

// UPDATE order status
router.patch('/:id/status', async (req, res) => {
    try {
        const { status } = req.body;
        
        if (!status) {
            return res.status(400).json({
                success: false,
                error: 'Status is required'
            });
        }
        
        const [result] = await db.query(
            'UPDATE orders SET status = ? WHERE id = ?',
            [status, req.params.id]
        );
        
        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                error: 'Order not found'
            });
        }
        
        res.json({
            success: true,
            message: 'Order status updated successfully'
        });
    } catch (error) {
        console.error('Error updating order status:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to update order status'
        });
    }
});

// GET orders by customer email
router.get('/customer/:email', async (req, res) => {
    try {
        const [orders] = await db.query(`
            SELECT o.*, c.name as customer_name, c.email as customer_email
            FROM orders o
            JOIN customers c ON o.customer_id = c.id
            WHERE c.email = ?
            ORDER BY o.created_at DESC
        `, [req.params.email]);
        
        res.json({
            success: true,
            count: orders.length,
            data: orders
        });
    } catch (error) {
        console.error('Error fetching customer orders:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch customer orders'
        });
    }
});

module.exports = router;


