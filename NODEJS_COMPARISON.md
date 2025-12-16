# Node.js Implementation Comparison

## 🎯 Your Server Options

You now have **2 server implementations** - both are Node.js, one with Express, one without.

---

## Comparison Table

| Feature | Pure Node.js | Express.js |
|---------|-------------|------------|
| **File** | `server-pure-nodejs.js` | `server.js` |
| **Framework** | ❌ None (native only) | ✅ Express |
| **Dependencies** | mysql2, dotenv | mysql2, dotenv, express, cors, body-parser |
| **Code Lines** | ~350 lines | ~55 lines |
| **Learning Curve** | Harder (manual everything) | Easier (framework helpers) |
| **Performance** | ⚡ Slightly faster | ⚡ Very fast |
| **Memory** | 💾 Lighter | 💾 Slightly more |
| **Routing** | Manual pattern matching | Built-in router |
| **Middleware** | Manual implementation | Built-in middleware |
| **JSON Parsing** | Manual parsing | Automatic |
| **CORS** | Manual headers | cors package |
| **Error Handling** | Manual try-catch | Built-in error handlers |
| **Recommended For** | Learning, minimal apps | Production, scalability |

---

## Code Examples

### 1. Server Setup

#### Pure Node.js
```javascript
const http = require('http');

const server = http.createServer((req, res) => {
    // Handle everything manually
    const parsedUrl = url.parse(req.url);
    // ... routing logic
});

server.listen(5000);
```

#### Express
```javascript
const express = require('express');
const app = express();

app.get('/api/pizzas', (req, res) => {
    // Express handles parsing
    res.json({ data: pizzas });
});

app.listen(5000);
```

---

### 2. Handling JSON Body

#### Pure Node.js
```javascript
function parseBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            resolve(JSON.parse(body));
        });
    });
}

const data = await parseBody(req);
```

#### Express
```javascript
app.use(express.json());

app.post('/api/orders', (req, res) => {
    const data = req.body; // Automatically parsed!
});
```

---

### 3. Routing

#### Pure Node.js
```javascript
const routes = {
    'GET:/api/pizzas': async (req, res) => {
        // Handler
    }
};

// Manual matching
for (const [route, handler] of Object.entries(routes)) {
    const [method, path] = route.split(':');
    if (req.method === method && pathname === path) {
        await handler(req, res);
    }
}
```

#### Express
```javascript
app.get('/api/pizzas', async (req, res) => {
    // Automatic routing
});
```

---

### 4. Route Parameters

#### Pure Node.js
```javascript
// Manual regex matching for /api/pizzas/:id
const regex = new RegExp('^/api/pizzas/([^/]+)$');
const match = pathname.match(regex);
const id = match ? match[1] : null;
```

#### Express
```javascript
app.get('/api/pizzas/:id', (req, res) => {
    const id = req.params.id; // Automatic extraction
});
```

---

### 5. CORS Headers

#### Pure Node.js
```javascript
res.writeHead(200, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': 'http://localhost:3000',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE',
    'Access-Control-Allow-Headers': 'Content-Type'
});
```

#### Express
```javascript
const cors = require('cors');
app.use(cors({
    origin: 'http://localhost:3000'
}));
```

---

## Which One to Use?

### ✅ Use Pure Node.js If:
- 🎓 You want to learn how HTTP works
- 🏃 You want minimal dependencies
- 🔧 You need complete control
- 📦 Building a very small API
- 💡 Understanding Node.js internals

### ✅ Use Express If:
- 🚀 Building production applications
- ⏱️ Want to develop faster
- 📈 Planning to scale
- 🛠️ Need middleware ecosystem
- 👥 Working in a team

---

## Current Setup

### Default (npm start):
```powershell
npm start          # Runs pure Node.js server
```

### Alternative:
```powershell
npm run start:express    # Runs Express server
```

---

## File Structure

```
backend/
├── server-pure-nodejs.js   ← Pure Node.js (DEFAULT)
├── server.js               ← Express version (backup)
├── db.js                   ← MySQL connection (shared)
├── routes/                 ← Express routes (for Express version)
│   ├── pizzas.js
│   ├── customers.js
│   └── orders.js
└── package.json
```

---

## Dependencies Needed

### Pure Node.js:
```json
{
  "dependencies": {
    "mysql2": "^3.15.3",      // Database
    "dotenv": "^17.2.3"        // Environment variables
  }
}
```

### Express (if you switch back):
```json
{
  "dependencies": {
    "mysql2": "^3.15.3",
    "dotenv": "^17.2.3",
    "express": "^5.2.1",       // Framework
    "cors": "^2.8.5",          // CORS middleware
    "body-parser": "^2.2.1"    // Body parsing
  }
}
```

---

## Performance Comparison

### Request/Response Cycle:

#### Pure Node.js:
```
Request → Parse URL → Match Route → Execute Handler → Send Response
(~0.5ms overhead)
```

#### Express:
```
Request → Express Router → Middleware Chain → Route Handler → Response
(~1-2ms overhead)
```

**Difference:** Negligible for most applications!

---

## Frontend Integration

### Both work identically with React:

```javascript
// In your React components
import api from '../services/api';

// Same API calls for both servers
const pizzas = await api.pizzas.getAll();
const order = await api.orders.create(orderData);
```

**No React code changes needed!** Both servers respond the same way.

---

## Testing Both Versions

### Test Pure Node.js:
```powershell
cd backend
npm start
# Visit: http://localhost:5000/api/pizzas
```

### Test Express:
```powershell
cd backend
npm run start:express
# Visit: http://localhost:5000/api/pizzas
```

**Both return identical results!**

---

## My Recommendation

### For Learning: **Pure Node.js** ✅
- Understand HTTP fundamentals
- See how frameworks work under the hood
- Learn request/response handling

### For Production: **Express** ✅
- Battle-tested framework
- Large community support
- Extensive middleware ecosystem
- Easier maintenance

---

## Summary

| Aspect | Pure Node.js | Express |
|--------|-------------|---------|
| **Current Default** | ✅ Yes | ❌ No |
| **API Endpoints** | ✅ All working | ✅ All working |
| **React Compatible** | ✅ Yes | ✅ Yes |
| **Database Connection** | ✅ Yes | ✅ Yes |
| **CORS Support** | ✅ Manual | ✅ Package |
| **Code Complexity** | Higher | Lower |
| **Dependencies** | 2 packages | 5 packages |

---

## Quick Commands

```powershell
# Start pure Node.js (current default)
npm start

# Start Express version
npm run start:express

# Test database connection
npm test

# Check Node.js version
node --version
```

---

## What You Have Now

✅ **Pure Node.js HTTP server** (default)
✅ **Express server** (backup option)
✅ **Both fully functional**
✅ **Same API endpoints**
✅ **React app works with both**
✅ **Easy to switch between them**

---

**🎉 You're now running a pure Node.js HTTP server with no Express framework!**

**Questions?** Check `backend/PURE_NODEJS_README.md`

