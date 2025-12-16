# API Services

This folder contains the API integration for connecting the React frontend to the backend.

## Usage Example

### In your components:

```javascript
import api from '../services/api';

// Get all pizzas
const pizzas = await api.pizzas.getAll();

// Create an order
const order = await api.orders.create({
    customer: {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '555-0123',
        address: '123 Main St'
    },
    items: cartItems,
    subtotal: 20.00,
    tax: 1.60,
    delivery_fee: 2.99,
    total_amount: 24.59
});
```

## Configuration

Set the API URL in your `.env` file:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

If not set, it defaults to `http://localhost:5000/api`


