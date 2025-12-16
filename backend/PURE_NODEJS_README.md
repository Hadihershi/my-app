# 🟢 Pure Node.js Server (No Express)

## What Changed

I've created a **pure Node.js HTTP server** without Express framework.

### Files:
- ✅ `server-pure-nodejs.js` - Pure Node.js implementation
- ✅ `server.js` - Express version (kept as backup)

## Key Differences

### Pure Node.js (`server-pure-nodejs.js`)
```javascript
// Uses native Node.js modules only
const http = require('http');
const url = require('url');

// Manual routing
const server = http.createServer((req, res) => {
    // Handle requests manually
});
```

### Express Version (`server.js`)
```javascript
// Uses Express framework
const express = require('express');
const app = express();

// Express routing
app.get('/api/pizzas', (req, res) => {
    // Express handles request/response
});
```

## Benefits of Pure Node.js

✅ **No dependencies** - Just native Node.js
✅ **Smaller footprint** - No framework overhead
✅ **Full control** - Handle everything manually
✅ **Learning** - Understand how HTTP servers work

## How to Use

### Start Pure Node.js Server
```powershell
cd backend
npm start
```

This now runs `server-pure-nodejs.js` by default!

### Start Express Server (if needed)
```powershell
npm run start:express
```

## What's Included

### All API Endpoints Work:
- ✅ GET /api/pizzas
- ✅ GET /api/pizzas/:id
- ✅ GET /api/customers
- ✅ POST /api/customers
- ✅ GET /api/orders
- ✅ GET /api/orders/:id
- ✅ POST /api/orders

### Features:
- ✅ CORS handling
- ✅ JSON parsing
- ✅ Route parameters (:id)
- ✅ Error handling
- ✅ MySQL connection
- ✅ Transaction support

## Code Comparison

### Express (Old):
```javascript
app.get('/api/pizzas', async (req, res) => {
    const [pizzas] = await db.query('SELECT * FROM pizzas');
    res.json({ data: pizzas });
});
```

### Pure Node.js (New):
```javascript
'GET:/api/pizzas': async (req, res) => {
    const [pizzas] = await db.query('SELECT * FROM pizzas');
    sendJSON(res, 200, { data: pizzas });
}
```

## Dependencies

### Pure Node.js Version:
- mysql2 (database driver)
- dotenv (environment variables)
- **No Express needed!**

### Express Version (backup):
- mysql2
- dotenv
- express
- cors
- body-parser

## Testing

```powershell
# Test the server
cd backend
npm start

# In browser:
http://localhost:5000
http://localhost:5000/api/pizzas
```

You should see:
```json
{
    "message": "🍕 Pizza Ordering API is running (Pure Node.js)!"
}
```

## Performance

Pure Node.js is:
- ⚡ **Faster** - No framework overhead
- 💾 **Lighter** - Smaller memory footprint
- 🎯 **Direct** - No middleware chain

## React Integration

**No changes needed!** The React frontend works exactly the same:

```javascript
import api from '../services/api';

// Same API calls work
const pizzas = await api.pizzas.getAll();
const order = await api.orders.create(orderData);
```

## Switch Between Versions

### Use Pure Node.js (default):
```powershell
npm start
```

### Use Express:
```powershell
npm run start:express
```

Both servers work identically from the frontend perspective!

## What You Learned

With pure Node.js, you now understand:
1. How HTTP servers work at a low level
2. Manual request parsing
3. Manual routing
4. Response handling
5. CORS implementation
6. URL parameter extraction

## Summary

✅ **Pure Node.js server created**
✅ **No Express dependency**
✅ **All API endpoints working**
✅ **Same functionality**
✅ **React app still works**
✅ **Express version kept as backup**

**Default is now pure Node.js HTTP server!** 🎉

