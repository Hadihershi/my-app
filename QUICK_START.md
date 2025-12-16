# 🚀 Quick Start Guide - Pizza Ordering System with Database

## ⚡ 3-Minute Setup

### 1️⃣ Setup Database (1 minute)
```
1. Open XAMPP → Start MySQL ✅
2. Open http://localhost/phpmyadmin
3. Click "Import" tab
4. Choose file: database.sql
5. Click "Go"
```

**OR manually:**
```sql
-- In phpMyAdmin SQL tab:
CREATE DATABASE pizza_app;
USE pizza_app;
-- Then paste contents from database.sql
```

### 2️⃣ Start Backend (1 minute)
```powershell
cd backend
npm install        # First time only
npm start
```

**Expected:** `✅ Connected to MySQL database successfully!`

### 3️⃣ Start Frontend (1 minute)
```powershell
cd ..             # Back to my-app folder
npm start
```

**Done!** 🎉

---

## 🧪 Quick Test

### Test Backend
```
Open: http://localhost:5000/api/pizzas
Should see: JSON with 25 pizzas
```

### Test Frontend
```
Open: http://localhost:3000
Add pizza to cart → Place order
Check phpMyAdmin → Should see order in database
```

### Test Database Connection
```powershell
cd backend
npm test
```

---

## 📝 What You Have Now

✅ **Frontend:** React app (port 3000)
✅ **Backend:** Express API (port 5000)
✅ **Database:** MySQL with 4 tables
✅ **Data:** 25 pizzas pre-loaded

---

## 🔗 Connect Frontend to Backend

### Save Orders to Database

In `src/components/Cart.jsx`, line 1, add:
```javascript
import api from '../services/api';
```

In `src/components/Cart.jsx`, line 23, replace `handlePlaceOrder`:
```javascript
const handlePlaceOrder = async () => {
    if (!customerInfo.name || !customerInfo.email || !customerInfo.phone || !customerInfo.address) {
        alert('Please fill in all customer information fields.');
        return;
    }

    try {
        const subtotal = getTotalPrice();
        const tax = subtotal * 0.08;
        const delivery_fee = 2.99;
        const total = subtotal + tax + delivery_fee;

        const response = await api.orders.create({
            customer: customerInfo,
            items: cartItems,
            subtotal,
            tax,
            delivery_fee,
            total_amount: total
        });

        alert(`Order #${response.data.order_id} placed successfully!`);
        setOrderPlaced(true);
        clearCart();
    } catch (error) {
        alert('Failed to place order. Please try again.');
    }
};
```

**That's it!** Orders now save to database. 🎉

---

## 🛠️ Troubleshooting

| Problem | Solution |
|---------|----------|
| Backend won't start | 1. Check MySQL is running in XAMPP<br>2. Run `npm install` in backend folder |
| Database error | 1. Create database: `CREATE DATABASE pizza_app;`<br>2. Import database.sql |
| Can't see pizzas | Visit http://localhost:5000/api/pizzas to check backend |
| CORS error | Backend must be port 5000, frontend port 3000 |

---

## 📂 Important Files

| File | Purpose |
|------|---------|
| `database.sql` | Complete database setup |
| `backend/.env` | Database configuration |
| `src/services/api.js` | API calls for frontend |
| `DATABASE_SETUP_GUIDE.md` | Detailed setup instructions |
| `BACKEND_INTEGRATION_SUMMARY.md` | Complete documentation |

---

## 🎯 Useful Commands

```powershell
# Test database connection
cd backend
npm test

# Start backend
cd backend
npm start

# Start frontend
cd ..
npm start

# Check what's in database
# Visit phpMyAdmin → pizza_app → Browse tables
```

---

## 📊 Verify Setup

Run in phpMyAdmin SQL tab:
```sql
USE pizza_app;
SELECT COUNT(*) FROM pizzas;    -- Should return 25
SELECT COUNT(*) FROM customers; -- Returns number of customers
SELECT COUNT(*) FROM orders;    -- Returns number of orders
```

---

## 🌐 URLs

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Pizzas API: http://localhost:5000/api/pizzas
- phpMyAdmin: http://localhost/phpmyadmin

---

## ✅ Success Checklist

- [ ] XAMPP MySQL running (green)
- [ ] Database `pizza_app` exists
- [ ] Backend starts without errors
- [ ] Can access http://localhost:5000/api/pizzas
- [ ] Frontend loads at http://localhost:3000
- [ ] Can place order
- [ ] Order appears in phpMyAdmin

---

**Need more help?** See `DATABASE_SETUP_GUIDE.md`

**🍕 Enjoy your fully database-connected pizza ordering system!**


