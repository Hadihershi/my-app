-- ============================================
-- PIZZA ORDERING SYSTEM - COMPLETE DATABASE
-- ============================================
-- Run this script in phpMyAdmin to set up the complete database

-- Create and use database
CREATE DATABASE IF NOT EXISTS pizza_app CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE pizza_app;

-- ============================================
-- TABLE 1: PIZZAS
-- ============================================
CREATE TABLE IF NOT EXISTS pizzas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    ingredients TEXT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    emoji VARCHAR(10),
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABLE 2: CUSTOMERS
-- ============================================
CREATE TABLE IF NOT EXISTS customers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    address TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABLE 3: ORDERS
-- ============================================
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    subtotal DECIMAL(10, 2) NOT NULL,
    tax DECIMAL(10, 2) NOT NULL,
    delivery_fee DECIMAL(10, 2) NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    status VARCHAR(50) DEFAULT 'pending',
    delivery_address TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABLE 4: ORDER_ITEMS
-- ============================================
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    pizza_id INT NOT NULL,
    pizza_name VARCHAR(100) NOT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (pizza_id) REFERENCES pizzas(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- INSERT PIZZA DATA
-- ============================================
INSERT INTO pizzas (name, ingredients, price, emoji) VALUES
('Margherita', 'Tomato, Mozzarella, Basil', 8.00, '🧀'),
('Pepperoni', 'Tomato, Mozzarella, Pepperoni', 10.00, '🍕'),
('Hawaiian', 'Ham, Pineapple, Mozzarella', 9.00, '🍍'),
('Veggie', 'Bell Peppers, Olives, Onions, Mushrooms', 9.00, '🥬'),
('BBQ Chicken', 'BBQ Sauce, Chicken, Red Onions', 11.00, '🍗'),
('Four Cheese', 'Mozzarella, Parmesan, Gorgonzola, Ricotta', 12.00, '🧀'),
('Meat Lovers', 'Pepperoni, Sausage, Ham, Bacon', 13.00, '🥓'),
('Spinach & Feta', 'Spinach, Feta Cheese, Olives', 10.00, '🥗'),
('Buffalo Chicken', 'Buffalo Sauce, Chicken, Blue Cheese', 11.00, '🌶️'),
('Mediterranean', 'Olives, Feta, Sun-dried Tomatoes', 12.00, '🫒'),
('Supreme', 'Pepperoni, Sausage, Peppers, Onions, Olives', 14.00, '👑'),
('Pesto Chicken', 'Pesto Sauce, Chicken, Sun-dried Tomatoes', 12.00, '🌿'),
('Classic Cheese', 'Tomato, Extra Mozzarella', 7.00, '🧀'),
('Mushroom Delight', 'Mushrooms, Garlic, Herbs', 9.00, '🍄'),
('Taco Pizza', 'Ground Beef, Lettuce, Tomato, Cheddar', 13.00, '🌮'),
('White Pizza', 'Ricotta, Mozzarella, Garlic, Spinach', 10.00, '⚪'),
('Buffalo Veggie', 'Buffalo Sauce, Peppers, Onions, Mushrooms', 11.00, '🌶️'),
('Chicken Alfredo', 'Alfredo Sauce, Chicken, Spinach', 12.00, '🍗'),
('Truffle Mushroom', 'Truffle Oil, Mushrooms, Garlic', 16.00, '🍄'),
('Caprese Pizza', 'Fresh Mozzarella, Basil, Balsamic', 11.00, '🍅'),
('Philly Cheesesteak', 'Steak, Bell Peppers, Onions', 14.00, '🥩'),
('Greek Pizza', 'Feta, Olives, Spinach, Red Onions', 12.00, '🇬🇷'),
('BBQ Pulled Pork', 'BBQ Sauce, Pulled Pork, Red Onions', 14.00, '🐷'),
('Spicy Italian', 'Spicy Sausage, Pepperoni, Red Pepper', 13.00, '🌶️'),
('Chicken Bacon Ranch', 'Ranch Sauce, Chicken, Bacon', 13.00, '🥓');

-- ============================================
-- VERIFICATION QUERIES
-- ============================================
-- Run these to verify everything was created correctly

-- Check pizzas table
SELECT COUNT(*) as pizza_count FROM pizzas;

-- View all pizzas
SELECT * FROM pizzas;

-- Check all tables exist
SHOW TABLES;

-- ============================================
-- END OF SCRIPT
-- ============================================


