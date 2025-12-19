# 🔧 Troubleshooting Guide

## Error: EADDRINUSE - Port 5000 Already in Use

### Problem
```
Error: listen EADDRINUSE: address already in use :::5000
```

This means another process is already using port 5000 (likely the old Express server).

---

## Solutions

### Solution 1: Stop Running Server (Easiest)

1. Find the terminal window where you started the server
2. Press `Ctrl + C` to stop it
3. Run `npm start` again

---

### Solution 2: Use PowerShell Script

I've created a script to automatically kill the process:

```powershell
# In backend folder
powershell -ExecutionPolicy Bypass -File stop-server.ps1
```

Then start your server:
```powershell
npm start
```

---

### Solution 3: Manual Kill (Windows)

#### Step 1: Find the Process ID (PID)
```powershell
netstat -ano | findstr :5000
```

You'll see something like:
```
TCP    0.0.0.0:5000           0.0.0.0:0              LISTENING       12345
```

The last number (12345) is the PID.

#### Step 2: Kill the Process
```powershell
taskkill /PID 12345 /F
```

Replace `12345` with your actual PID.

---

### Solution 4: Use Different Port

Update your backend to use port 5001 instead:

**Option A: Environment Variable**

Start server with different port:
```powershell
$env:PORT=5001; npm start
```

**Option B: Edit Code**

In `server-pure-nodejs.js`, line 6, change:
```javascript
const PORT = process.env.PORT || 5001; // Changed from 5000
```

**Then update React API:**

In `src/services/api.js`, line 2, change:
```javascript
const API_BASE_URL = 'http://localhost:5001/api';
```

---

### Solution 5: Check Running Node Processes

See all running Node processes:
```powershell
tasklist | findstr node.exe
```

Kill all Node processes (⚠️ This stops ALL Node apps):
```powershell
taskkill /IM node.exe /F
```

---

## Quick Commands Reference

```powershell
# Check what's using port 5000
netstat -ano | findstr :5000

# Kill process by PID
taskkill /PID <PID> /F

# Kill all Node processes
taskkill /IM node.exe /F

# Use stop script
powershell -ExecutionPolicy Bypass -File stop-server.ps1

# Start server
npm start
```

---

## Prevention Tips

### 1. Always Stop Server Properly
Press `Ctrl + C` in the terminal before closing it.

### 2. Use One Terminal
Keep one terminal for backend, one for frontend.

### 3. Check Before Starting
Run this before starting server:
```powershell
netstat -ano | findstr :5000
```

If it shows nothing, port is free!

---

## Common Issues

### Issue: "Cannot find module"
**Solution:** Run `npm install` in backend folder

### Issue: "Database connection failed"
**Solution:** 
1. Start MySQL in XAMPP
2. Check database exists: `pizza_app`
3. Verify .env settings

### Issue: "CORS error in browser"
**Solution:**
1. Backend must be on port 5000
2. Frontend must be on port 3000
3. Check CORS headers in code

---

## Step-by-Step: Clean Start

1. **Stop Everything:**
```powershell
taskkill /IM node.exe /F
```

2. **Start MySQL:**
- Open XAMPP
- Start MySQL

3. **Start Backend:**
```powershell
cd backend
npm start
```

4. **Start Frontend (new terminal):**
```powershell
cd C:\xampp\htdocs\my-app
npm start
```

---

## Verify Everything Works

### ✅ Backend Running
Visit: http://localhost:5000

Should see:
```json
{
    "message": "🍕 Pizza Ordering API is running (Pure Node.js)!"
}
```

### ✅ API Working
Visit: http://localhost:5000/api/pizzas

Should see: 25 pizzas in JSON

### ✅ Frontend Running
Visit: http://localhost:3000

Should see: Your React app

---

## Still Having Issues?

1. **Check Node.js version:**
```powershell
node --version
```
Should be v14+ (you have v24.11.1 ✅)

2. **Check npm version:**
```powershell
npm --version
```

3. **Reinstall dependencies:**
```powershell
cd backend
rm -rf node_modules
npm install
```

4. **Check MySQL running:**
- XAMPP Control Panel → MySQL should be green

---

## Contact Info

If issues persist:
1. Check all documentation files
2. Review error messages carefully
3. Try the stop-server.ps1 script
4. Use different port (5001)

---

**Most Common Fix:** Just press `Ctrl + C` in the old server terminal! 😊

