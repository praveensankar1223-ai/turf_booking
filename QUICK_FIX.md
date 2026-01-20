# Quick Fix: Using JSON File Storage (No MongoDB Required)

## Problem
MongoDB is not installed, causing "Add Turf" to fail.

## Immediate Solution - Use JSON File Storage

This allows you to test your app immediately without installing MongoDB!

### Step 1: Stop the Current Server
Press `Ctrl+C` in the terminal running the backend server.

### Step 2: Start JSON-Based Server
```powershell
cd c:\Users\Laabam\turf_booking\backend
node server-json.js
```

You should see:
```
🚀 Server is running on http://localhost:5000
📁 Using JSON file storage
📂 Data directory: C:\Users\Laabam\turf_booking\backend\data
```

### Step 3: Seed Sample Data (Optional)
```powershell
node seed-json.js
```

This creates 6 sample turfs for testing.

### Step 4: Test Your App
1. Make sure your frontend is running
2. Open http://localhost:5173 (or your frontend port)
3. Try adding a turf - it should work now! ✅

## What Changed?

- Data is now stored in JSON files instead of MongoDB
- Files are located in: `backend/data/`
  - `turfs.json` - stores all turfs
  - `bookings.json` - stores all bookings
- All features work the same way
- Perfect for development and testing

## When to Switch to MongoDB?

Use JSON storage for:
- ✅ Quick testing
- ✅ Development
- ✅ Small projects

Switch to MongoDB when you need:
- ⚡ Better performance with lots of data
- 🔍 Advanced queries
- 📈 Scalability
- 🏢 Production deployment

## Switch Back to MongoDB Later

When you install MongoDB, simply:
1. Stop the JSON server
2. Run `node server.js` (the original server)
3. Run `node seed.js` to populate MongoDB

---

## Files Created

1. `server-json.js` - Backend server using JSON file storage
2. `seed-json.js` - Seed script for sample data
3. `data/turfs.json` - Auto-created when server runs
4. `data/bookings.json` - Auto-created when server runs

The original `server.js` and `seed.js` files remain unchanged for when you want to use MongoDB.
