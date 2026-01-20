# MongoDB Setup Guide for Turf Booking System

## Problem
The "Add Turf" feature is not working because MongoDB is not installed or running on your system.

## Solution 1: Install MongoDB (Recommended)

### Step 1: Download MongoDB
1. Visit: https://www.mongodb.com/try/download/community
2. Download MongoDB Community Server for Windows (MSI file)
3. Choose the latest stable version

### Step 2: Install MongoDB
1. Run the downloaded .msi installer
2. Choose "Complete" installation type
3. **Important:** Check "Install MongoDB as a Service"
4. Use default data directory or choose your own
5. Optionally install MongoDB Compass (GUI tool)

### Step 3: Verify Installation
Open PowerShell and run:
```powershell
Get-Service MongoDB
```
Status should be "Running"

### Step 4: Test Connection
```powershell
mongosh
```
This should connect to MongoDB shell. Type `exit` to quit.

### Step 5: Restart Your Backend Server
```powershell
cd c:\Users\Laabam\turf_booking\backend
node server.js
```
You should see:
```
✅ Connected to MongoDB
🚀 Server is running on http://localhost:5000
```

### Step 6: Seed Initial Data (Optional)
```powershell
cd c:\Users\Laabam\turf_booking\backend
node seed.js
```

---

## Solution 2: Quick Alternative - Use JSON File Storage

If you want to test without installing MongoDB, I can modify the backend to use a JSON file for storage instead.

This is suitable for:
- Quick testing
- Development without MongoDB
- Small-scale deployments

Would you like me to implement this alternative?

---

## Troubleshooting

### MongoDB Service Not Starting
```powershell
# Start MongoDB service
net start MongoDB

# Check status
Get-Service MongoDB
```

### Connection Issues
- Ensure MongoDB is running on port 27017
- Check firewall settings
- Verify .env file has: `MONGODB_URI=mongodb://localhost:27017/turf_booking`

### Port Already in Use
```powershell
# Find what's using port 27017
netstat -ano | Select-String ":27017"

# Kill the process if needed (replace PID with actual process ID)
Stop-Process -Id PID -Force
```
