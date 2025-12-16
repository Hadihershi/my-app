# Pizza Ordering System - Backend API

## Setup Instructions

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Database
- Make sure MySQL is running in XAMPP
- Create database `pizza_app` using the SQL script provided
- Update `.env` file if needed (default settings work with XAMPP)

### 3. Start the Server
```bash
npm start
```

Server will run on: http://localhost:5000

## API Endpoints

### Pizzas
- `GET /api/pizzas` - Get all available pizzas
- `GET /api/pizzas/:id` - Get pizza by ID
- `GET /api/pizzas/name/:name` - Get pizza by name

### Customers
- `GET /api/customers` - Get all customers
- `GET /api/customers/:id` - Get customer by ID
- `GET /api/customers/email/:email` - Get customer by email
- `POST /api/customers` - Create new customer

### Orders
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get order by ID with items
- `GET /api/orders/customer/:email` - Get orders by customer email
- `POST /api/orders` - Create new order
- `PATCH /api/orders/:id/status` - Update order status

## Environment Variables

Create a `.env` file in the backend directory:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=pizza_app
DB_PORT=3306
PORT=5000
FRONTEND_URL=http://localhost:3000
```

## Testing the API

Visit http://localhost:5000 to see if the server is running.

Test endpoints using:
- Browser: http://localhost:5000/api/pizzas
- Postman
- curl commands


