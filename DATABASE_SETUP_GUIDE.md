# Pizza Ordering System - Database Setup & Connection Guide

## 📋 Table of Contents
1. [Database Setup](#database-setup)
2. [Backend Setup](#backend-setup)
3. [Frontend Connection](#frontend-connection)
4. [Testing the Connection](#testing-the-connection)
5. [Troubleshooting](#troubleshooting)

---

## 🗄️ Database Setup

### Step 1: Start XAMPP
1. Open **XAMPP Control Panel**
2. Click **Start** for Apache and MySQL
3. Wait until both show "Running" in green

### Step 2: Create Database
1. Open browser and go to: http://localhost/phpmyadmin
2. Click **"New"** in the left sidebar
3. Database name: `pizza_app`
4. Collation: `utf8mb4_unicode_ci`
5. Click **"Create"**

### Step 3: Run SQL Script
1. Select `pizza_app` database from the left sidebar
2. Click **"SQL"** tab at the top
3. Copy and paste this SQL code:

```sql
USE pizza_app;

CREATE TABLE pizzas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    ingredients TEXT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    emoji VARCHAR(10),
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE customers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    address TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE orders (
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
) ENGINE=InnoDB;

CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    pizza_id INT NOT NULL,
    pizza_name VARCHAR(100) NOT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (pizza_id) REFERENCES pizzas(id)
) ENGINE=InnoDB;

-- Insert all 25 pizzas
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
```

4. Click **"Go"** button
5. You should see success messages for each table created

---

## 🖥️ Backend Setup

### Step 1: Install Backend Dependencies
Open PowerShell or Command Prompt in your project folder:

```powershell
cd C:\xampp\htdocs\my-app\backend
npm install
```

### Step 2: Configure Environment Variables
The `.env` file is already created with default XAMPP settings:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=pizza_app
DB_PORT=3306
PORT=5000
FRONTEND_URL=http://localhost:3000
```

**Note:** If your MySQL has a password, update `DB_PASSWORD` in the `.env` file.

### Step 3: Start Backend Server
```powershell
cd C:\xampp\htdocs\my-app\backend
npm start
```

You should see:
```
✅ Connected to MySQL database successfully!
🚀 Server is running on http://localhost:5000
📊 Frontend URL: http://localhost:3000
```

### Step 4: Test Backend API
Open browser and visit:
- http://localhost:5000 (should show: "🍕 Pizza Ordering API is running!")
- http://localhost:5000/api/pizzas (should show all 25 pizzas in JSON format)

---

## ⚛️ Frontend Connection

### Option 1: Update Cart Component to Use Backend (Recommended)

The current Cart component only logs orders to console. Here's how to connect it to the backend:

1. **Import the API service** at the top of `src/components/Cart.jsx`:

```javascript
import api from '../services/api';
```

2. **Update the `handlePlaceOrder` function** around line 23:

Replace:
```javascript
const handlePlaceOrder = () => {
    if (!customerInfo.name || !customerInfo.email || !customerInfo.phone || !customerInfo.address) {
        alert('Please fill in all customer information fields.');
        return;
    }

    // Here you would typically send the order to a backend
    console.log('Order placed:', {
        items: cartItems,
        customer: customerInfo,
        total: getTotalPrice()
    });

    setOrderPlaced(true);
    clearCart();
};
```

With:
```javascript
const handlePlaceOrder = async () => {
    if (!customerInfo.name || !customerInfo.email || !customerInfo.phone || !customerInfo.address) {
        alert('Please fill in all customer information fields.');
        return;
    }

    try {
        // Calculate totals
        const subtotal = getTotalPrice();
        const tax = subtotal * 0.08;
        const delivery_fee = 2.99;
        const total = subtotal + tax + delivery_fee;

        // Send order to backend
        const response = await api.orders.create({
            customer: customerInfo,
            items: cartItems,
            subtotal: subtotal,
            tax: tax,
            delivery_fee: delivery_fee,
            total_amount: total
        });

        console.log('Order created successfully:', response);
        alert(`Order #${response.data.order_id} placed successfully!`);
        
        setOrderPlaced(true);
        clearCart();
    } catch (error) {
        console.error('Failed to place order:', error);
        alert('Failed to place order. Please try again.');
    }
};
```

### Option 2: Update Menu Component to Load Pizzas from Backend (Optional)

You can also load pizzas dynamically from the database instead of hardcoding them:

In `src/components/Menu.jsx`, add at the top:

```javascript
import { useEffect } from 'react';
import api from '../services/api';
```

Then update the component to fetch pizzas:

```javascript
const Menu = () => {
    const [selectedPizza, setSelectedPizza] = useState(null);
    const [pizzas, setPizzas] = useState([]);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchPizzas = async () => {
            try {
                const response = await api.pizzas.getAll();
                // Transform database format to match current component format
                const transformedPizzas = response.data.map(pizza => ({
                    name: pizza.name,
                    ingredients: pizza.ingredients,
                    price: `$${pizza.price}`,
                    emoji: pizza.emoji || '🍕'
                }));
                setPizzas(transformedPizzas);
                setLoading(false);
            } catch (error) {
                console.error('Failed to fetch pizzas:', error);
                // Fallback to hardcoded pizzas if API fails
                setPizzas([
                    {name: "Margherita", ingredients: "Tomato, Mozzarella, Basil", price: "$8", emoji: "🧀"},
                    // ... rest of hardcoded pizzas
                ]);
                setLoading(false);
            }
        };

        fetchPizzas();
    }, []);

    if (loading) {
        return <div>Loading pizzas...</div>;
    }

    // ... rest of the component remains the same
};
```

---

## 🧪 Testing the Connection

### Test 1: Check Backend is Running
```powershell
# In backend folder
npm start
```
Visit: http://localhost:5000/api/pizzas

### Test 2: Start React Frontend
```powershell
# In project root (my-app)
npm start
```
Visit: http://localhost:3000

### Test 3: Place a Test Order
1. Go to Menu page
2. Add pizzas to cart
3. Go to Cart page
4. Fill in customer information
5. Click "Place Order"
6. Check backend console - should see order creation logs
7. Check phpMyAdmin - should see new records in `customers`, `orders`, and `order_items` tables

### Test 4: Verify Database Records
In phpMyAdmin:
```sql
-- Check if order was created
SELECT * FROM orders ORDER BY id DESC LIMIT 1;

-- Check order items
SELECT * FROM order_items WHERE order_id = 1;

-- Check customer
SELECT * FROM customers ORDER BY id DESC LIMIT 1;
```

---

## 🔧 Troubleshooting

### Problem: "MySQL server has gone away"
**Solution:**
1. Restart MySQL in XAMPP
2. Check if MySQL is actually running (green in XAMPP)
3. Try running smaller SQL queries instead of the entire script at once

### Problem: Backend won't start - "Error connecting to MySQL"
**Solution:**
1. Make sure MySQL is running in XAMPP
2. Check `.env` file settings match your MySQL configuration
3. Default XAMPP: username=`root`, password=empty, port=`3306`

### Problem: "Database doesn't exist"
**Solution:**
1. Create database manually in phpMyAdmin: `CREATE DATABASE pizza_app;`
2. Select it: `USE pizza_app;`
3. Then run the table creation scripts

### Problem: CORS errors in browser console
**Solution:**
1. Make sure backend is running on port 5000
2. Check `FRONTEND_URL` in backend `.env` file
3. Make sure `cors` package is installed in backend

### Problem: Frontend can't connect to API
**Solution:**
1. Check both frontend and backend are running
2. Backend should be on http://localhost:5000
3. Frontend should be on http://localhost:3000
4. Check browser console for specific error messages

### Problem: "Cannot POST /api/orders"
**Solution:**
1. Make sure you've updated the Cart component with the API integration code
2. Check that `src/services/api.js` exists
3. Restart both frontend and backend servers

---

## 📂 Project Structure

```
my-app/
├── backend/
│   ├── routes/
│   │   ├── pizzas.js
│   │   ├── customers.js
│   │   └── orders.js
│   ├── .env
│   ├── db.js
│   ├── server.js
│   └── package.json
├── src/
│   ├── components/
│   │   ├── Cart.jsx
│   │   ├── Menu.jsx
│   │   └── ...
│   └── services/
│       ├── api.js
│       └── README.md
└── package.json
```

---

## 🚀 Quick Start Commands

### Terminal 1 - Backend
```powershell
cd C:\xampp\htdocs\my-app\backend
npm start
```

### Terminal 2 - Frontend
```powershell
cd C:\xampp\htdocs\my-app
npm start
```

---

## 📞 Support

If you encounter issues:
1. Check that XAMPP MySQL is running
2. Check that backend server is running (port 5000)
3. Check that frontend is running (port 3000)
4. Check browser console for errors
5. Check backend terminal for error messages

---

**✅ Once everything is running, your pizza ordering system is fully connected to the database!**


