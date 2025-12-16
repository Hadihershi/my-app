const http = require('http');
const url = require('url');
const querystring = require('querystring');
require('dotenv').config();
const db = require('./db');

const PORT = process.env.PORT || 5000;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';

// Helper function to parse request body
function parseBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            try {
                resolve(body ? JSON.parse(body) : {});
            } catch (e) {
                resolve({});
            }
        });
        req.on('error', reject);
    });
}

// Helper function to send JSON response
function sendJSON(res, statusCode, data) {
    res.writeHead(statusCode, {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': FRONTEND_URL,
        'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Credentials': 'true'
    });
    res.end(JSON.stringify(data));
}

// Route handlers
const routes = {
    // Get all pizzas
    'GET:/api/pizzas': async (req, res) => {
        try {
            const [pizzas] = await db.query(
                'SELECT * FROM pizzas WHERE is_available = TRUE ORDER BY name'
            );
            sendJSON(res, 200, {
                success: true,
                count: pizzas.length,
                data: pizzas
            });
        } catch (error) {
            console.error('Error fetching pizzas:', error);
            sendJSON(res, 500, {
                success: false,
                error: 'Failed to fetch pizzas'
            });
        }
    },

    // Get pizza by ID
    'GET:/api/pizzas/:id': async (req, res, params) => {
        try {
            const [pizza] = await db.query(
                'SELECT * FROM pizzas WHERE id = ?',
                [params.id]
            );
            
            if (pizza.length === 0) {
                return sendJSON(res, 404, {
                    success: false,
                    error: 'Pizza not found'
                });
            }
            
            sendJSON(res, 200, {
                success: true,
                data: pizza[0]
            });
        } catch (error) {
            console.error('Error fetching pizza:', error);
            sendJSON(res, 500, {
                success: false,
                error: 'Failed to fetch pizza'
            });
        }
    },

    // Get all customers
    'GET:/api/customers': async (req, res) => {
        try {
            const [customers] = await db.query(
                'SELECT * FROM customers ORDER BY created_at DESC'
            );
            sendJSON(res, 200, {
                success: true,
                count: customers.length,
                data: customers
            });
        } catch (error) {
            console.error('Error fetching customers:', error);
            sendJSON(res, 500, {
                success: false,
                error: 'Failed to fetch customers'
            });
        }
    },

    // Create new customer
    'POST:/api/customers': async (req, res) => {
        try {
            const body = await parseBody(req);
            const { name, email, phone, address } = body;
            
            if (!name || !email || !phone || !address) {
                return sendJSON(res, 400, {
                    success: false,
                    error: 'All fields are required'
                });
            }
            
            // Check if customer exists
            const [existing] = await db.query(
                'SELECT id FROM customers WHERE email = ?',
                [email]
            );
            
            if (existing.length > 0) {
                return sendJSON(res, 200, {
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
            
            sendJSON(res, 201, {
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
            sendJSON(res, 500, {
                success: false,
                error: 'Failed to create customer'
            });
        }
    },

    // Get all orders
    'GET:/api/orders': async (req, res) => {
        try {
            const [orders] = await db.query(`
                SELECT o.*, c.name as customer_name, c.email as customer_email, c.phone as customer_phone
                FROM orders o
                JOIN customers c ON o.customer_id = c.id
                ORDER BY o.created_at DESC
            `);
            sendJSON(res, 200, {
                success: true,
                count: orders.length,
                data: orders
            });
        } catch (error) {
            console.error('Error fetching orders:', error);
            sendJSON(res, 500, {
                success: false,
                error: 'Failed to fetch orders'
            });
        }
    },

    // Get order by ID
    'GET:/api/orders/:id': async (req, res, params) => {
        try {
            const [order] = await db.query(`
                SELECT o.*, c.name as customer_name, c.email as customer_email, 
                       c.phone as customer_phone, c.address as customer_address
                FROM orders o
                JOIN customers c ON o.customer_id = c.id
                WHERE o.id = ?
            `, [params.id]);
            
            if (order.length === 0) {
                return sendJSON(res, 404, {
                    success: false,
                    error: 'Order not found'
                });
            }
            
            const [items] = await db.query(`
                SELECT oi.*, p.emoji, p.ingredients
                FROM order_items oi
                JOIN pizzas p ON oi.pizza_id = p.id
                WHERE oi.order_id = ?
            `, [params.id]);
            
            sendJSON(res, 200, {
                success: true,
                data: {
                    ...order[0],
                    items: items
                }
            });
        } catch (error) {
            console.error('Error fetching order:', error);
            sendJSON(res, 500, {
                success: false,
                error: 'Failed to fetch order'
            });
        }
    },

    // Create new order
    'POST:/api/orders': async (req, res) => {
        const connection = await db.getConnection();
        
        try {
            await connection.beginTransaction();
            
            const body = await parseBody(req);
            const { customer, items, subtotal, tax, delivery_fee, total_amount } = body;
            
            if (!customer || !items || items.length === 0 || !total_amount) {
                await connection.rollback();
                return sendJSON(res, 400, {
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
                const [pizza] = await connection.query(
                    'SELECT id, price FROM pizzas WHERE name = ?',
                    [item.name]
                );
                
                if (pizza.length === 0) {
                    await connection.rollback();
                    return sendJSON(res, 400, {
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
            
            sendJSON(res, 201, {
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
            sendJSON(res, 500, {
                success: false,
                error: 'Failed to create order',
                message: error.message
            });
        } finally {
            connection.release();
        }
    }
};

// Create HTTP server
const server = http.createServer(async (req, res) => {
    // Handle CORS preflight
    if (req.method === 'OPTIONS') {
        res.writeHead(204, {
            'Access-Control-Allow-Origin': FRONTEND_URL,
            'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Allow-Credentials': 'true'
        });
        res.end();
        return;
    }

    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    const method = req.method;

    // Root route
    if (pathname === '/' && method === 'GET') {
        return sendJSON(res, 200, { 
            message: '🍕 Pizza Ordering API is running (Pure Node.js)!' 
        });
    }

    // Health check
    if (pathname === '/api/health' && method === 'GET') {
        return sendJSON(res, 200, { 
            status: 'OK', 
            message: 'Server is healthy' 
        });
    }

    // Match routes with parameters
    let matched = false;
    for (const [routeKey, handler] of Object.entries(routes)) {
        const [routeMethod, routePath] = routeKey.split(':');
        
        if (method !== routeMethod) continue;

        // Convert route path to regex (handle :id parameters)
        const paramNames = [];
        const regexPath = routePath.replace(/:([^\/]+)/g, (match, paramName) => {
            paramNames.push(paramName);
            return '([^/]+)';
        });
        
        const regex = new RegExp(`^${regexPath}$`);
        const match = pathname.match(regex);
        
        if (match) {
            matched = true;
            const params = {};
            paramNames.forEach((name, index) => {
                params[name] = match[index + 1];
            });
            
            await handler(req, res, params);
            break;
        }
    }

    // Route not found
    if (!matched) {
        sendJSON(res, 404, {
            success: false,
            error: 'Route not found'
        });
    }
});

// Start server
server.listen(PORT, () => {
    console.log(`🚀 Pure Node.js Server is running on http://localhost:${PORT}`);
    console.log(`📊 Frontend URL: ${FRONTEND_URL}`);
    console.log(`⚡ No Express - Pure Node.js HTTP Server`);
});

module.exports = server;

