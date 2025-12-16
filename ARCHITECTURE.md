# 🏗️ Pizza Ordering System - Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        USER'S BROWSER                           │
│                     http://localhost:3000                       │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ React Application
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                      REACT FRONTEND                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │    Home      │  │     Menu     │  │     Cart     │         │
│  │  Component   │  │  Component   │  │  Component   │         │
│  └──────────────┘  └──────────────┘  └──────────────┘         │
│                             │                                    │
│                             │ Uses                               │
│                             ▼                                    │
│                   ┌─────────────────┐                           │
│                   │  src/services/  │                           │
│                   │     api.js      │                           │
│                   └────────┬────────┘                           │
└────────────────────────────┼────────────────────────────────────┘
                             │
                             │ HTTP Requests (fetch)
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                    EXPRESS BACKEND API                          │
│                   http://localhost:5000                         │
│  ┌──────────────────────────────────────────────────────┐      │
│  │                    server.js                         │      │
│  │              (Main Express Server)                   │      │
│  └──────────────┬───────────────────┬───────────────────┘      │
│                 │                   │                           │
│        ┌────────▼────────┐  ┌──────▼──────┐  ┌──────────┐     │
│        │  /api/pizzas    │  │ /api/orders │  │/api/     │     │
│        │   Route Handler │  │Route Handler│  │customers │     │
│        └────────┬────────┘  └──────┬──────┘  └────┬─────┘     │
│                 │                   │               │           │
│                 └───────────────────┴───────────────┘           │
│                             │                                    │
│                             ▼                                    │
│                   ┌─────────────────┐                           │
│                   │      db.js      │                           │
│                   │ (MySQL Pool)    │                           │
│                   └────────┬────────┘                           │
└────────────────────────────┼────────────────────────────────────┘
                             │
                             │ MySQL2 Driver
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                      MYSQL DATABASE                             │
│                    (XAMPP - Port 3306)                          │
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │   pizzas     │  │  customers   │  │    orders    │         │
│  │  (25 items)  │  │   (dynamic)  │  │   (dynamic)  │         │
│  └──────────────┘  └──────────────┘  └──────┬───────┘         │
│                                              │                  │
│                                    ┌─────────▼─────────┐        │
│                                    │   order_items     │        │
│                                    │    (dynamic)      │        │
│                                    └───────────────────┘        │
└─────────────────────────────────────────────────────────────────┘
```

---

## Data Flow

### 1. Viewing Pizzas

```
User Opens Menu Page
       ↓
Menu Component Loads
       ↓
(Optional) Calls api.pizzas.getAll()
       ↓
Backend: GET /api/pizzas
       ↓
Database: SELECT * FROM pizzas
       ↓
Returns: JSON array of pizzas
       ↓
Display in React Component
```

### 2. Placing an Order

```
User Adds Pizzas to Cart
       ↓
User Fills Customer Info
       ↓
User Clicks "Place Order"
       ↓
Cart Component: api.orders.create()
       ↓
Backend: POST /api/orders
       ↓
Database Transaction:
  1. Check/Create Customer
  2. Create Order Record
  3. Create Order Items
  4. Commit Transaction
       ↓
Returns: Order ID & Success
       ↓
Display Confirmation
```

---

## Technology Stack

### Frontend
- **Framework:** React 18
- **Routing:** React Router DOM
- **Styling:** Tailwind CSS + Custom CSS
- **State Management:** React Context API
- **HTTP Client:** Fetch API

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database Driver:** mysql2
- **Middleware:** 
  - cors (Cross-Origin Resource Sharing)
  - body-parser (JSON parsing)
  - dotenv (Environment variables)

### Database
- **Database:** MySQL 8.0+
- **Server:** XAMPP (Apache + MySQL)
- **Charset:** utf8mb4_unicode_ci
- **Engine:** InnoDB (supports transactions)

---

## Database Schema

```
pizzas                    customers
┌──────────────┐         ┌──────────────┐
│ id (PK)      │         │ id (PK)      │
│ name         │         │ name         │
│ ingredients  │         │ email        │
│ price        │         │ phone        │
│ emoji        │         │ address      │
│ is_available │         │ created_at   │
│ created_at   │         └──────────────┘
└──────────────┘                │
       │                        │
       │                        │ FK
       │                        ▼
       │              ┌──────────────────┐
       │              │     orders       │
       │              ├──────────────────┤
       │              │ id (PK)          │
       │              │ customer_id (FK) │
       │              │ order_date       │
       │              │ subtotal         │
       │              │ tax              │
       │              │ delivery_fee     │
       │              │ total_amount     │
       │              │ status           │
       │              │ delivery_address │
       │              │ created_at       │
       │              └──────────────────┘
       │                        │
       │ FK                     │ FK
       │                        ▼
       └──────────────►┌──────────────────┐
                       │   order_items    │
                       ├──────────────────┤
                       │ id (PK)          │
                       │ order_id (FK)    │
                       │ pizza_id (FK)    │
                       │ pizza_name       │
                       │ quantity         │
                       │ unit_price       │
                       │ subtotal         │
                       │ created_at       │
                       └──────────────────┘
```

---

## API Endpoints

### Pizza Endpoints
```
GET    /api/pizzas              → Get all pizzas
GET    /api/pizzas/:id          → Get pizza by ID
GET    /api/pizzas/name/:name   → Get pizza by name
```

### Customer Endpoints
```
GET    /api/customers           → Get all customers
GET    /api/customers/:id       → Get customer by ID
GET    /api/customers/email/:e  → Get customer by email
POST   /api/customers           → Create new customer
```

### Order Endpoints
```
GET    /api/orders              → Get all orders
GET    /api/orders/:id          → Get order with items
GET    /api/orders/customer/:e  → Get customer's orders
POST   /api/orders              → Create new order
PATCH  /api/orders/:id/status   → Update order status
```

---

## Request/Response Examples

### Get All Pizzas
```http
GET http://localhost:5000/api/pizzas

Response:
{
  "success": true,
  "count": 25,
  "data": [
    {
      "id": 1,
      "name": "Margherita",
      "ingredients": "Tomato, Mozzarella, Basil",
      "price": "8.00",
      "emoji": "🧀",
      "is_available": true
    },
    ...
  ]
}
```

### Create Order
```http
POST http://localhost:5000/api/orders
Content-Type: application/json

{
  "customer": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "555-0123",
    "address": "123 Main St"
  },
  "items": [
    {
      "name": "Margherita",
      "price": "$8",
      "quantity": 2
    }
  ],
  "subtotal": 16.00,
  "tax": 1.28,
  "delivery_fee": 2.99,
  "total_amount": 20.27
}

Response:
{
  "success": true,
  "data": {
    "order_id": 1,
    "customer_id": 1,
    "total_amount": 20.27
  },
  "message": "Order placed successfully"
}
```

---

## File Structure

```
my-app/
│
├── backend/                    # Backend API Server
│   ├── routes/                # API route handlers
│   │   ├── pizzas.js         # Pizza CRUD operations
│   │   ├── customers.js      # Customer operations
│   │   └── orders.js         # Order operations
│   ├── .env                  # Environment config
│   ├── .gitignore           # Git ignore rules
│   ├── db.js                # MySQL connection pool
│   ├── server.js            # Express server setup
│   ├── test-connection.js   # DB test script
│   ├── package.json         # Backend dependencies
│   └── README.md            # Backend documentation
│
├── src/                      # React Frontend
│   ├── components/          # React components
│   │   ├── Cart.jsx        # Shopping cart
│   │   ├── Menu.jsx        # Pizza menu
│   │   ├── Home.jsx        # Homepage
│   │   └── ...
│   ├── services/           # API integration
│   │   ├── api.js         # API client
│   │   └── README.md      # API usage guide
│   ├── App.js             # Main app component
│   └── index.js           # React entry point
│
├── public/                 # Static files
│
├── database.sql            # Complete DB script
├── QUICK_START.md          # Quick setup guide
├── DATABASE_SETUP_GUIDE.md # Detailed setup
├── BACKEND_INTEGRATION_SUMMARY.md
├── DATABASE_CONNECTION_README.md
├── ARCHITECTURE.md         # This file
└── package.json           # Frontend dependencies
```

---

## Environment Configuration

### Backend (.env)
```
DB_HOST=localhost          # MySQL server host
DB_USER=root              # MySQL username
DB_PASSWORD=              # MySQL password (empty for XAMPP)
DB_NAME=pizza_app         # Database name
DB_PORT=3306              # MySQL port
PORT=5000                 # Backend server port
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env) - Optional
```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## Security Features

✅ **CORS Protection** - Only allows requests from frontend URL
✅ **SQL Injection Prevention** - Prepared statements with mysql2
✅ **Input Validation** - Required field checking
✅ **Error Handling** - Proper error messages without exposing internals
✅ **Environment Variables** - Sensitive data in .env (not in code)
✅ **Transaction Support** - Database transactions for order creation

---

## Scalability Considerations

✅ **Connection Pooling** - Efficient database connections
✅ **RESTful Design** - Stateless API endpoints
✅ **Separated Concerns** - Frontend/Backend/Database separation
✅ **Async Operations** - Non-blocking async/await
✅ **Error Recovery** - Transaction rollback on failures

---

## Development Workflow

1. **Database Layer** - MySQL running in XAMPP
2. **Backend Layer** - Express API server
3. **Frontend Layer** - React development server
4. **Integration** - API calls connect frontend to backend

---

## Production Considerations

For production deployment, consider:
- Use environment-based configuration
- Add authentication/authorization
- Implement rate limiting
- Add logging system
- Use HTTPS
- Deploy backend separately (Heroku, AWS, etc.)
- Use production database (not XAMPP)
- Add monitoring and analytics
- Implement backup strategy

---

**📚 For detailed setup instructions, see `QUICK_START.md`**


