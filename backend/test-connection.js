// Simple script to test database connection
require('dotenv').config();
const mysql = require('mysql2/promise');

async function testConnection() {
    console.log('🔍 Testing MySQL connection...\n');
    
    const config = {
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'pizza_app',
        port: process.env.DB_PORT || 3306
    };
    
    console.log('Configuration:');
    console.log('  Host:', config.host);
    console.log('  User:', config.user);
    console.log('  Database:', config.database);
    console.log('  Port:', config.port);
    console.log('');
    
    try {
        // Test connection
        const connection = await mysql.createConnection(config);
        console.log('✅ Connected to MySQL successfully!\n');
        
        // Test tables exist
        const [tables] = await connection.query('SHOW TABLES');
        console.log('📋 Tables in database:');
        tables.forEach(table => {
            console.log('  -', Object.values(table)[0]);
        });
        console.log('');
        
        // Test pizzas count
        const [pizzaCount] = await connection.query('SELECT COUNT(*) as count FROM pizzas');
        console.log('🍕 Pizzas in database:', pizzaCount[0].count);
        
        // Test customers count
        const [customerCount] = await connection.query('SELECT COUNT(*) as count FROM customers');
        console.log('👥 Customers in database:', customerCount[0].count);
        
        // Test orders count
        const [orderCount] = await connection.query('SELECT COUNT(*) as count FROM orders');
        console.log('📦 Orders in database:', orderCount[0].count);
        
        console.log('\n✅ All tests passed! Database is ready to use.\n');
        
        await connection.end();
        process.exit(0);
    } catch (error) {
        console.error('❌ Connection failed!');
        console.error('Error:', error.message);
        console.error('\nPossible solutions:');
        console.error('  1. Make sure MySQL is running in XAMPP');
        console.error('  2. Check that database "pizza_app" exists');
        console.error('  3. Verify .env file settings');
        console.error('  4. Run the database.sql script in phpMyAdmin\n');
        process.exit(1);
    }
}

testConnection();


